import { test } from "node:test";
import assert from "node:assert/strict";
import { routeFromHash, shouldReturnThroughHistory, viewOf } from "./route.ts";

test("프로젝트 해시는 각 프로젝트 상세로 연결된다", () => {
	for (const slug of ["login-2fa", "appstore-migration", "golcanner", "ai-hub", "blog-automation", "settletree"]) {
		assert.equal(routeFromHash(`#/project/${slug}`), slug);
		assert.equal(viewOf(slug), "detail");
	}
});
test("홈과 모르는 해시는 홈으로 연결된다", () => {
	for (const hash of ["#/", "", "#/project/unknown", "#/project/", "#about"]) assert.equal(routeFromHash(hash), "home");
	assert.equal(viewOf("home"), "home");
});
test("홈에서 상세로 진입했을 때만 방문 기록으로 돌아간다", () => {
	assert.equal(shouldReturnThroughHistory({ portfolioFromHome: true }), true);
	assert.equal(shouldReturnThroughHistory(null), false);
	assert.equal(shouldReturnThroughHistory({ portfolioFromHome: false }), false);
});
