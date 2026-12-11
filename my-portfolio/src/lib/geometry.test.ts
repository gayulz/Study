import { test } from "node:test";
import assert from "node:assert/strict";
import { easing, pointOnPath, project, settleRatio } from "./geometry.ts";

test("입체 투영은 높이에 따라 화면 위로 이동한다", () => {
	const ground = project(1, 1, 0);
	const raised = project(1, 1, 1);
	assert.equal(raised[0], ground[0]);
	assert.equal(raised[1], ground[1] - 44);
});
test("패킷은 연결선의 꺾인 길이를 따라 이동한다", () => {
	const points: [number, number][] = [[0, 0], [3, 0], [3, 4]];
	assert.deepEqual(pointOnPath(points, 0), [0, 0]);
	assert.deepEqual(pointOnPath(points, .5), [3, .5]);
	assert.deepEqual(pointOnPath(points, 1), [3, 4]);
});
test("이동 보간은 시작과 끝을 유지한다", () => {
	assert.equal(easing(0), 0);
	assert.equal(easing(1), 1);
	assert.ok(easing(.5) > 0 && easing(.5) < 1);
});
test("이름표 비율은 값이 멈추면 그 값을 돌려준다", () => {
	const placed: number[] = [];
	const ratio = settleRatio(1, (value) => { placed.push(value); return 2; });
	assert.equal(ratio, 2);
	assert.deepEqual(placed, [1, 2]);
});
test("이름표 비율은 멈추지 않아도 네 번에서 끝나고 마지막에 쓴 값을 돌려준다", () => {
	const placed: number[] = [];
	const ratio = settleRatio(1, (value) => { placed.push(value); return value * 1.5; });
	assert.equal(placed.length, 4);
	assert.equal(ratio, placed[3]);
});
