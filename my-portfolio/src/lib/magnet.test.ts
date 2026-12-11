import { test } from "node:test";
import assert from "node:assert/strict";
import { slitGeometry } from "./cinema.ts";
import { CINEMA_CLOSE_SNAP, CINEMA_OPEN_SNAP, GLIDE_MS, SECTION_SNAP, glideAt, magnetTarget, sectionZones } from "./magnet.ts";

const cinema = [{ start: 0, end: 900, down: CINEMA_OPEN_SNAP, up: CINEMA_CLOSE_SNAP }];

test("틈을 40% 넘게 열면 끝까지 연다", () => assert.equal(magnetTarget(cinema, 360, 1), 900));
test("40% 전에는 그대로 둔다", () => assert.equal(magnetTarget(cinema, 350, 1), null));
test("당기기 시작할 때 위아래 틈이 눈에 보인다", () => assert.ok(slitGeometry(CINEMA_OPEN_SNAP, 1000).halfHeight * 2 >= 40));
test("다 열린 뒤 위로 20% 되돌아오면 닫는다", () => {
	assert.equal(magnetTarget(cinema, 720, -1), 0);
	assert.equal(magnetTarget(cinema, 730, -1), null);
});
test("경계에서는 소수점 아래 픽셀 차이를 너그럽게 본다", () => {
	assert.equal(magnetTarget([{ start: .4, end: 1000.4, down: CINEMA_OPEN_SNAP, up: CINEMA_CLOSE_SNAP }], 400, 1), 1000.4);
	assert.equal(magnetTarget([{ start: -.4, end: 999.6, down: CINEMA_OPEN_SNAP, up: CINEMA_CLOSE_SNAP }], 800, -1), -.4);
});
test("자리 위에서는 움직이지 않는다", () => {
	assert.equal(magnetTarget(cinema, 900, 1), null);
	assert.equal(magnetTarget(cinema, 0, -1), null);
});
test("섹션 구간은 화면 높이까지이고 짧은 섹션은 앞 자리부터다", () => {
	assert.deepEqual(sectionZones([900, 3000, 3500], 856, SECTION_SNAP), [
		{ start: 2144, end: 3000, down: SECTION_SNAP, up: SECTION_SNAP },
		{ start: 3000, end: 3500, down: SECTION_SNAP, up: SECTION_SNAP },
	]);
});
test("넘기기는 처음과 끝이 정확하고 끝에서 느려진다", () => {
	assert.equal(glideAt(100, 900, 0), 100);
	assert.equal(glideAt(100, 900, GLIDE_MS), 900);
	assert.equal(glideAt(100, 900, GLIDE_MS * 3), 900);
	assert.ok(glideAt(0, 1000, GLIDE_MS / 2) > 500);
});
