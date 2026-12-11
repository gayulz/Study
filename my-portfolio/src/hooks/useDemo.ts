import { useEffect, useRef, useState } from "react";
import type { DemoData } from "../data/demo.ts";
import { advance, autoAdvance, isFinished, reset, stepTo, type DemoState } from "../lib/demo.ts";

/* 시연 재생. 상세 화면이 열릴 때마다 새로 만들어져 첫 시나리오부터 자동 재생을 준비한다. 화면에 30% 이상 보이면 재생하고, 시나리오가 끝나면 잠시 멈췄다가 다음 시나리오로 넘어가 계속 돈다. 화면 밖이나 숨은 탭에서는 멈췄다가 돌아오면 이어서 재생한다. 사용자가 멈추거나 단계를 고르면 자동 재생을 끈다. 움직임 줄이기 설정이면 저절로 재생하지 않는다. */
export function useDemo(demo: DemoData, reduced: boolean) {
	const [state, setState] = useState<DemoState>(() => ({ scenarioId: demo.scenarios[0].id, stepIndex: -1, progress: 0, playing: false, speed: 1, auto: !reduced, hold: 0 }));
	const [inView, setInView] = useState(false);
	const [tabHidden, setTabHidden] = useState(() => document.hidden);
	const playerRef = useRef<HTMLDivElement>(null);
	const stepCount = (id: string) => demo.scenarios.find((item) => item.id === id)?.steps.length ?? 0;
	const scenario = demo.scenarios.find((item) => item.id === state.scenarioId) ?? demo.scenarios[0];
	const shown = inView && !tabHidden;
	const waiting = shown && state.auto && !state.playing && isFinished(state, scenario.steps.length);
	const running = state.playing || waiting;
	useEffect(() => {
		if (!running) return;
		const ids = demo.scenarios.map((item) => item.id);
		let frame = 0, last = 0;
		const tick = (now: number) => {
			const elapsed = last ? Math.max(0, now - last) : 0; last = now;
			setState((current) => current.playing ? advance(current, elapsed, stepCount(current.scenarioId)) : autoAdvance(current, elapsed, ids, stepCount(current.scenarioId)));
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [running, demo]);
	useEffect(() => {
		const player = playerRef.current;
		if (!player) return;
		const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= .3), { threshold: [0, .3] });
		observer.observe(player);
		const onVisibility = () => setTabHidden(document.hidden);
		document.addEventListener("visibilitychange", onVisibility);
		return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
	}, []);
	/* 안 보이면 멈추고, 다시 보이면 자동 재생 중일 때만 이어서 재생한다. 끝난 시나리오는 다음 시나리오로 넘어가는 대기가 이어 맡는다. */
	useEffect(() => {
		if (!shown) setState((current) => current.playing ? { ...current, playing: false } : current);
		else if (!reduced) setState((current) => current.auto && !current.playing && !isFinished(current, stepCount(current.scenarioId)) ? { ...current, playing: true } : current);
	}, [shown, reduced]);
	useEffect(() => {
		if (reduced) setState((current) => current.playing || current.auto ? { ...current, playing: false, auto: false } : current);
	}, [reduced]);
	const toggle = () => setState((current) => {
		if (current.playing) return { ...current, playing: false, auto: false };
		const restarted = isFinished(current, stepCount(current.scenarioId)) ? reset(current) : current;
		return { ...restarted, playing: true, auto: !reduced };
	});
	return {
		state, scenario, playerRef, toggle,
		select: (index: number) => setState((current) => ({ ...stepTo(current, index, stepCount(current.scenarioId)), auto: false })),
		chooseScenario: (id: string) => setState((current) => ({ ...reset({ ...current, scenarioId: id }), auto: !reduced, playing: !reduced && shown })),
		reset: () => setState((current) => ({ ...reset(current), auto: false })),
		setSpeed: (speed: number) => setState((current) => ({ ...current, speed })),
	};
}
