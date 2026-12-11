import { useRef } from "react";
import type { DemoData, Step } from "../../data/demo.ts";
import { clamp, type DemoState } from "../../lib/demo.ts";
import { easing, pointOnPath, project } from "../../lib/geometry.ts";
import { useSceneLayout } from "../../hooks/useSceneLayout.ts";
import { SceneGeometry } from "./SceneGeometry.tsx";

function Packet({ demo, step, state, reduced, labelScale }: { demo: DemoData; step: Step; state: DemoState; reduced: boolean; labelScale: number }) {
	const link = demo.links.find((item) => item.id === step.link)!;
	const from = demo.nodes.find((node) => node.id === link.from)!;
	const to = demo.nodes.find((node) => node.id === link.to)!;
	const points = [from.at, ...link.via, to.at].map(([x, y]) => project(x, y));
	const along = (fraction: number) => pointOnPath(points, step.reverse ? 1 - fraction : fraction);
	const motion = reduced ? 1 : easing(clamp((state.progress - .08) / .52, 0, 1));
	const end = step.outcome === "blocked" ? .86 : 1;
	const [x, y] = along(motion * end);
	const blocked = step.outcome === "blocked" && (reduced || state.progress >= .60);
	const grow = reduced ? 1 : clamp(state.progress / .08, 0, 1);
	const size = 1 + 2.70158 * ((grow - 1) ** 3) + 1.70158 * ((grow - 1) ** 2);
	const shrink = reduced ? 1 : 1 - clamp((state.progress - .60) / .08, 0, 1);
	const ringProgress = reduced ? 0 : clamp((state.progress - .60) / .25, 0, 1);
	const showTails = state.progress >= .08 && state.progress < .68 && !reduced;
	return <>
		{[.45, .3, .18].map((opacity, index) => {
			const [cx, cy] = along(Math.max(0, motion * end - .035 * (index + 1)));
			return <circle key={opacity} r={3 - index * .6} className="packet-tail" opacity={opacity} display={showTails ? "inline" : "none"} cx={cx} cy={cy} style={{ fill: blocked ? "var(--danger)" : "var(--accent)" }} />;
		})}
		<g className={`packet${blocked ? " blocked" : ""}`} transform={`translate(${x} ${y})`}>
			<circle className="arrival-ring" r={14 + 42 * ringProgress} opacity={state.progress >= .60 && state.progress < .85 && !reduced ? .6 * (1 - ringProgress) : 0} />
			<g className="packet-visual" transform={`scale(${size * shrink})`}><path d="M0 -7 L9 0 L0 7 L-9 0 Z" className="packet-diamond" /><g className="packet-tag" transform={`scale(${labelScale})`}><rect x="14" y="-36" width={Math.min(220, Math.max(60, step.packet.length * 13 + 16))} height="25" rx="4" className="packet-label" /><text x="22" y="-19" className="packet-text">{step.packet}</text></g></g>
		</g>
	</>;
}

export function Scene({ demo, state, step, reduced }: { demo: DemoData; state: DemoState; step?: Step; reduced: boolean }) {
	const ref = useRef<SVGSVGElement>(null);
	const labelScale = useSceneLayout(ref, demo);
	const link = demo.links.find((item) => item.id === step?.link);
	const blocked = !!step && step.outcome === "blocked" && (reduced || state.progress >= .60);
	const fromId = link && (step?.reverse ? link.to : link.from);
	const toId = link && (step?.reverse ? link.from : link.to);
	return <svg ref={ref} id="demo-scene" className={`scene-svg${!state.playing || reduced ? " paused" : ""}`} viewBox="0 0 900 600" role="img" aria-label={demo.sceneLabel} strokeLinejoin="round" strokeLinecap="round">
		<SceneGeometry nodes={demo.nodes} links={demo.links} linkId={link?.id} fromId={fromId} toId={toId} blocked={blocked} />
		{step && <Packet demo={demo} step={step} state={state} reduced={reduced} labelScale={labelScale} />}
	</svg>;
}
