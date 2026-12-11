import type { KeyboardEvent } from "react";
import type { DemoData } from "../../data/demo.ts";
import { useDemo } from "../../hooks/useDemo.ts";
import { Icon } from "../shared/Icon.tsx";
import { Scene } from "./Scene.tsx";
import { DemoPanel, FlowTable, StepList } from "./DemoParts.tsx";

type Player = ReturnType<typeof useDemo>;
function Controls({ player }: { player: Player }) {
	const { state, scenario } = player;
	return <div className="demo-controls" id="demo-controls">
		<button type="button" className="control" id="play-button" aria-label={state.playing ? "일시 정지" : "재생"} onClick={player.toggle}><Icon name={state.playing ? "pause" : "play"} /><span>{state.playing ? "일시 정지" : "재생"}</span></button>
		<button type="button" className="control" id="previous-button" aria-label="이전 단계" disabled={state.stepIndex <= 0} onClick={() => player.select(state.stepIndex - 1)}><Icon name="prev" /><span>이전</span></button>
		<button type="button" className="control" id="next-button" aria-label="다음 단계" disabled={state.stepIndex >= scenario.steps.length - 1} onClick={() => player.select(state.stepIndex + 1)}><Icon name="next" /><span>다음</span></button>
		<button type="button" className="control" id="reset-button" aria-label="처음으로" onClick={player.reset}><Icon name="reset" /><span>처음으로</span></button>
		<label className="speed-control">속도 <select id="speed-select" aria-label="재생 속도" value={state.speed} onChange={(event) => player.setSpeed(Number(event.target.value))}><option value="0.5">0.5x</option><option value="1">1x</option><option value="2">2x</option></select></label>
	</div>;
}

function handleKeys(event: KeyboardEvent<HTMLDivElement>, player: Player) {
	const target = event.target as HTMLElement;
	if (target.closest("select")) return;
	if (event.code === "Space" && !target.closest("button, a")) { event.preventDefault(); player.toggle(); }
	if (event.key === "ArrowLeft") { event.preventDefault(); player.select(Math.max(0, player.state.stepIndex - 1)); }
	if (event.key === "ArrowRight") { event.preventDefault(); player.select(player.state.stepIndex + 1); }
}

export function Demo({ demo, reduced }: { demo: DemoData; reduced: boolean }) {
	const player = useDemo(demo, reduced);
	const { state, scenario } = player;
	const step = scenario.steps[state.stepIndex];
	const fraction = state.stepIndex < 0 ? 0 : (state.stepIndex + state.progress) / scenario.steps.length;
	return <section id="demo" className="section demo-section"><div className="container">
		<div className="detail-heading reveal"><span className="label">Demo</span><h2 id="demo-heading">{demo.heading}</h2></div>
		<div id="demo-player" ref={player.playerRef} tabIndex={0} role="region" aria-label={demo.label} onKeyDown={(event) => handleKeys(event, player)}>
			<div className="scenarios" id="scenarios" role="group" aria-label="시나리오 선택">{demo.scenarios.map((item) => <button type="button" className="scenario-button" key={item.id} data-scenario={item.id} aria-pressed={item.id === scenario.id} onClick={() => player.chooseScenario(item.id)}>{item.title}</button>)}</div>
			<div className="demo-layout"><StepList scenario={scenario} state={state} select={player.select} /><div className="demo-stage"><Scene demo={demo} state={state} step={step} reduced={reduced} /></div><DemoPanel demo={demo} scenario={scenario} step={step} index={state.stepIndex} auto={state.auto} /></div>
			<Controls player={player} /><div className="demo-progress" aria-hidden="true"><span id="demo-progress-fill" style={{ transform: `scaleX(${Math.min(1, Math.max(0, fraction))})` }} /></div>
			<FlowTable key={scenario.id} checkLabel={demo.checkLabel} scenario={scenario} state={state} />
		</div>
	</div></section>;
}
