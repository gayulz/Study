import { test } from "node:test";
import assert from "node:assert/strict";
import { HOLD_MS, advance, autoAdvance, initialDemoState, reset, stepTo } from "./demo.ts";

const sample = { ...initialDemoState, scenarioId: "normal", playing: true };
test("재생 시작 시 첫 단계에 진입한다", () => assert.equal(advance(sample, 0, 3).stepIndex, 0));
test("재생 시간에 따라 진행 비율을 계산한다", () => assert.equal(advance(sample, 1300, 3).progress, .5));
test("한 단계가 끝나면 다음 단계로 이동한다", () => assert.equal(advance(sample, 2600, 3).stepIndex, 1));
test("마지막 단계가 끝나면 정지한다", () => {
	const state = advance(sample, 7800, 3);
	assert.deepEqual([state.stepIndex, state.progress, state.playing], [2, 1, false]);
});
test("일시 정지 상태에서는 진행하지 않는다", () => {
	assert.equal(advance({ ...sample, playing: false, stepIndex: 0, progress: .4 }, 1000, 3).progress, .4);
});
test("단계를 직접 선택하면 진행과 재생을 초기화한다", () => {
	const state = stepTo(sample, 2, 3);
	assert.deepEqual([state.stepIndex, state.progress, state.playing], [2, 0, false]);
});
test("처음으로 돌아가면 시나리오와 속도를 보존한다", () => {
	const state = reset({ ...sample, scenarioId: "direct", speed: 2, stepIndex: 2, progress: .5, hold: 300 });
	assert.deepEqual(state, { scenarioId: "direct", speed: 2, stepIndex: -1, progress: 0, playing: false, auto: false, hold: 0 });
});
test("재생 속도를 시간 계산에 반영한다", () => assert.equal(advance({ ...sample, speed: 2 }, 650, 3).progress, .5));
test("단계 선택 범위를 제한한다", () => {
	assert.equal(stepTo(sample, 99, 3).stepIndex, 2);
	assert.equal(stepTo(sample, -99, 3).stepIndex, -1);
});

const finished = { ...sample, playing: false, auto: true, stepIndex: 2, progress: 1 };
const ids = ["normal", "next"];
test("자동 재생은 끝난 시나리오를 잠시 멈춰 보여 준다", () => {
	const state = autoAdvance(finished, 1000, ids, 3);
	assert.deepEqual([state.scenarioId, state.hold, state.playing], ["normal", 1000, false]);
});
test("멈춤 시간이 지나면 다음 시나리오를 처음부터 재생한다", () => {
	const state = autoAdvance({ ...finished, hold: 1000 }, HOLD_MS - 1000, ids, 3);
	assert.deepEqual([state.scenarioId, state.stepIndex, state.progress, state.playing, state.hold], ["next", -1, 0, true, 0]);
});
test("마지막 시나리오 다음은 첫 시나리오다", () => {
	assert.equal(autoAdvance({ ...finished, scenarioId: "next", hold: HOLD_MS }, 0, ids, 3).scenarioId, "normal");
});
test("사용자가 자동 재생을 끄면 다음 시나리오로 넘어가지 않는다", () => {
	const state = { ...finished, auto: false };
	assert.equal(autoAdvance(state, 5000, ids, 3), state);
});
test("시나리오가 끝나기 전에는 넘어가지 않는다", () => {
	const state = { ...finished, stepIndex: 1, progress: .4 };
	assert.equal(autoAdvance(state, 5000, ids, 3), state);
});
