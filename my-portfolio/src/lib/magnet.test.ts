import { test } from "node:test";
import assert from "node:assert/strict";
import { CINEMA_SNAP, GLIDE_MS, SECTION_SNAP, glideAt, magnetTarget, sectionZones } from "./magnet.ts";

const cinema = [{ start: 0, end: 900, threshold: CINEMA_SNAP }];

test("틈을 20% 넘게 열면 끝까지 연다", () => assert.equal(magnetTarget(cinema, 180, 1), 900));
test("20% 전에는 그대로 둔다", () => assert.equal(magnetTarget(cinema, 170, 1), null));
test("다 열린 뒤 위로 20% 되돌아오면 닫는다", () => assert.equal(magnetTarget(cinema, 720, -1), 0));
test("자리 위에서는 움직이지 않는다", () => {
	assert.equal(magnetTarget(cinema, 900, 1), null);
	assert.equal(magnetTarget(cinema, 0, -1), null);
});
test("섹션 구간은 화면 높이까지이고 짧은 섹션은 앞 자리부터다", () => {
	assert.deepEqual(sectionZones([900, 3000, 3500], 856, SECTION_SNAP), [
		{ start: 2144, end: 3000, threshold: SECTION_SNAP },
		{ start: 3000, end: 3500, threshold: SECTION_SNAP },
	]);
});
test("넘기기는 처음과 끝이 정확하고 끝에서 느려진다", () => {
	assert.equal(glideAt(100, 900, 0), 100);
	assert.equal(glideAt(100, 900, GLIDE_MS), 900);
	assert.equal(glideAt(100, 900, GLIDE_MS * 3), 900);
	assert.ok(glideAt(0, 1000, GLIDE_MS / 2) > 500);
});
