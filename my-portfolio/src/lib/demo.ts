export const STEP_MS = 2600;
/* 자동 재생에서 시나리오 하나가 끝난 뒤 다음 시나리오로 넘어가기 전에 멈춰 보여 주는 시간 */
export const HOLD_MS = 1800;

export interface DemoState {
	scenarioId: string;
	stepIndex: number;
	progress: number;
	playing: boolean;
	speed: number;
	/* 자동 재생 중인지. 사용자가 멈추거나 단계를 고르면 꺼진다. */
	auto: boolean;
	/* 끝난 시나리오를 멈춰 보여 준 시간(ms) */
	hold: number;
}

export const initialDemoState: DemoState = {
	scenarioId: "", stepIndex: -1, progress: 0, playing: false, speed: 1, auto: false, hold: 0,
};

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function isFinished(state: DemoState, stepCount: number): boolean {
	return state.stepIndex === stepCount - 1 && state.progress === 1;
}

export function advance(state: DemoState, dt: number, stepCount: number): DemoState {
	const next = { ...state };
	if (!next.playing || stepCount <= 0) return next;
	if (next.stepIndex < 0) { next.stepIndex = 0; next.progress = 0; }
	next.progress += Math.max(0, dt) * next.speed / STEP_MS;
	while (next.progress >= 1 && next.playing) {
		if (next.stepIndex >= stepCount - 1) {
			next.progress = 1;
			next.playing = false;
		} else {
			next.progress -= 1;
			next.stepIndex += 1;
		}
	}
	return next;
}

export function stepTo(state: DemoState, index: number, stepCount: number): DemoState {
	return { ...state, stepIndex: clamp(index, -1, Math.max(-1, stepCount - 1)), progress: 0, playing: false, hold: 0 };
}

export function reset(state: DemoState): DemoState {
	return { ...state, stepIndex: -1, progress: 0, playing: false, hold: 0 };
}

/* 자동 재생 중 시나리오가 끝나면 HOLD_MS 동안 멈춰 보여 준 뒤 다음 시나리오를 처음부터 재생한다. 마지막 다음은 처음이다. 넘어갈 때가 아니면 받은 상태를 그대로 돌려준다. */
export function autoAdvance(state: DemoState, dt: number, scenarioIds: string[], stepCount: number): DemoState {
	if (!state.auto || state.playing || !isFinished(state, stepCount) || scenarioIds.length === 0) return state;
	const hold = state.hold + Math.max(0, dt);
	if (hold < HOLD_MS) return { ...state, hold };
	const index = scenarioIds.indexOf(state.scenarioId);
	return { ...state, scenarioId: scenarioIds[(index + 1) % scenarioIds.length], stepIndex: -1, progress: 0, playing: true, hold: 0 };
}
