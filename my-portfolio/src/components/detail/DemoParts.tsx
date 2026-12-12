import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import type { DemoData, Scenario, Step } from "../../data/demo.ts";
import type { DemoState } from "../../lib/demo.ts";
import { Icon } from "../shared/Icon.tsx";

type SelectStep = (index: number) => void;

export function StepList({ scenario, state, select }: { scenario: Scenario; state: DemoState; select: SelectStep }) {
	const list = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const row = list.current;
		if (!row || row.scrollWidth <= row.clientWidth) return;
		const button = row.children[state.stepIndex];
		if (!button) { row.scrollLeft = 0; return; }
		const { left, right } = button.getBoundingClientRect();
		const bounds = row.getBoundingClientRect();
		row.scrollLeft += Math.min(0, left - bounds.left) + Math.max(0, right - bounds.right);
	}, [scenario.id, state.stepIndex]);
	return <div className="step-list" ref={list} id="step-list" role="group" aria-label="단계 목록">{scenario.steps.map((step, index) => {
		const completed = index < state.stepIndex || (index === state.stepIndex && state.progress === 1);
		const blocked = completed && step.outcome === "blocked";
		const active = index === state.stepIndex && !completed;
		return <button type="button" key={step.id} className={`step-button${active ? " active" : ""}${blocked ? " blocked" : ""}`} data-step={index} aria-current={index === state.stepIndex ? "step" : "false"} onClick={() => select(index)}>
			<span className="step-mark">{!completed ? <span className="step-number">{String(index + 1).padStart(2, "0")}</span> : <Icon name={blocked ? "cross" : "check"} className={blocked ? "step-cross" : "step-check"} />}</span><span>{step.title}</span>
		</button>;
	})}</div>;
}

export function DemoPanel({ demo, scenario, step, index, auto }: { demo: DemoData; scenario: Scenario; step?: Step; index: number; auto: boolean }) {
	/* 낭독 영역은 바뀌지 않는 바깥 상자에 둔다. 단계마다 새로 만드는 안쪽 내용이 추가될 때 읽힌다. 자동 재생 중에는 단계마다 낭독하지 않고, 사용자가 직접 고른 단계만 읽힌다.
	 * 소개와 단계마다 글 길이가 달라 상자 높이가 바뀌지 않도록 모든 소개와 단계의 글을 보이지 않게 같은 자리에 겹쳐 두어 가장 긴 글에 맞춘다. 겹친 글은 시연마다 한 번만 그려지고 바뀌지 않아 읽히지 않는다. */
	const sizers = useMemo(() => demo.scenarios.flatMap((item) => [-1, ...item.steps.keys()].map((i) => <div className="panel-content panel-sizer" key={`sizer-${item.id}:${i}`} aria-hidden="true" inert><PanelBody demo={demo} scenario={item} step={item.steps[i]} index={i} /></div>)), [demo]);
	return <div className="demo-panel" aria-live={auto ? "off" : "polite"}>
		<div id="panel-content" className="panel-content" key={`${scenario.id}:${index}`}><PanelBody demo={demo} scenario={scenario} step={step} index={index} /></div>
		{sizers}
	</div>;
}

function PanelBody({ demo, scenario, step, index }: { demo: DemoData; scenario: Scenario; step?: Step; index: number }) {
	return step ? <><span className="number">{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.desc}</p><h4>{demo.checkLabel}</h4><p>{step.check}</p></> :
		<><h3>{scenario.title}</h3><p>{scenario.description}</p><dl className="panel-definitions">{demo.nodes.map((node) => <div key={node.id}><dt>{node.label}</dt><dd>{node.sub}</dd></div>)}</dl></>;
}

/* sizer 는 다른 시나리오의 표를 보이지 않게 그려 자리만 잡는다(Demo 의 flow-stack 참고). */
export function FlowTable({ checkLabel, scenario, state, sizer = false }: { checkLabel: string; scenario: Scenario; state: DemoState; sizer?: boolean }) {
	const [expanded, setExpanded] = useState<number[]>([]);
	return <div className={`flow-table-wrap${sizer ? " flow-sizer" : ""}`} aria-hidden={sizer || undefined} inert={sizer || undefined}><h3 className="flow-table-title">흐름 표</h3><table className="data-table"><thead><tr><th scope="col">번호</th><th scope="col" className="desktop-column">출발</th><th scope="col" className="desktop-column">도착</th><th scope="col">내용</th><th scope="col" className="desktop-column">{checkLabel}</th><th scope="col">판정</th></tr></thead>
		<tbody>{scenario.steps.map((step, index) => <Fragment key={step.id}>
			<tr className={`flow-row${state.stepIndex >= 0 && index > state.stepIndex ? " future" : ""}${index === state.stepIndex ? " current" : ""}`} data-flow={index}>
				<td>{String(index + 1).padStart(2, "0")}</td><td className="desktop-column">{step.from}</td><td className="desktop-column">{step.to}</td>
				<td><span className="desktop-flow">{step.title}</span><button type="button" className="flow-expand" data-expand={index} aria-expanded={expanded.includes(index)} aria-controls={`flow-extra-${scenario.id}-${index}`} onClick={() => setExpanded((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])}>{step.title}</button></td>
				<td className="desktop-column">{step.check}</td><td className={step.outcome === "blocked" ? "blocked-verdict" : ""}>{step.outcome === "blocked" ? "차단" : "통과"}</td>
			</tr>
			<tr className={`flow-extra${expanded.includes(index) ? " open" : ""}`} id={`flow-extra-${scenario.id}-${index}`} data-extra={index}><td colSpan={3}><dl><dt>출발</dt><dd>{step.from}</dd><dt>도착</dt><dd>{step.to}</dd><dt>{checkLabel}</dt><dd>{step.check}</dd></dl></td></tr>
		</Fragment>)}</tbody>
	</table></div>;
}
