import { test } from "node:test";
import assert from "node:assert/strict";
import { SLIT_LINE, followTarget, slitGeometry } from "./cinema.ts";

test("가로 틈은 처음에 닫혀 있다", () => assert.deepEqual(slitGeometry(0, 900), { halfWidth: 0, halfHeight: 1 }));
test("앞부분이 끝나면 선이 화면 폭만큼 길어지고 아직 열리지 않는다", () => assert.deepEqual(slitGeometry(SLIT_LINE, 900), { halfWidth: .5, halfHeight: 1 }));
test("남은 진행의 절반에서 틈이 화면 높이의 절반만큼 열린다", () => {
	assert.ok(Math.abs(slitGeometry(SLIT_LINE + (1 - SLIT_LINE) / 2, 900).halfHeight - 225) < 1e-9);
});
test("끝에서는 화면 전체가 열리고 범위 밖 진행률은 끝값으로 자른다", () => {
	assert.deepEqual(slitGeometry(1, 900), { halfWidth: .5, halfHeight: 450 });
	assert.deepEqual(slitGeometry(3, 900), slitGeometry(1, 900));
});
test("목표를 따라가되 한 걸음에 건너뛰지 않는다", () => {
	const next = followTarget(0, 1, 16);
	assert.ok(next > 0 && next < 1);
});
test("목표에 아주 가까우면 목표에 붙는다", () => assert.equal(followTarget(.999, 1, 16), 1));
