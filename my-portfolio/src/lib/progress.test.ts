import { test } from "node:test";
import assert from "node:assert/strict";
import { currentSectionIndex, menuFillLength } from "./progress.ts";
import { homeSections } from "../data/sections.ts";

const tops = [0, 100, 300];
test("맨 위는 첫 섹션이다", () => assert.equal(currentSectionIndex(tops, 500, 0), 0));
test("섹션 위치를 기준으로 현재 섹션을 찾는다", () => assert.equal(currentSectionIndex(tops, 500, 200), 1));
test("섹션 경계에서 1px을 허용한다", () => assert.equal(currentSectionIndex(tops, 500, 99.56), 1));
test("맨 아래에서 1px을 허용한다", () => assert.equal(currentSectionIndex(tops, 500, 499.56), 2));
test("지나온 토큰과 현재 토큰의 괄호를 포함해 채운다", () => {
	assert.equal(menuFillLength(homeSections, 2), "{intro}{about}{skills}".length);
	assert.equal(menuFillLength(homeSections, 0), "{intro}".length);
});
