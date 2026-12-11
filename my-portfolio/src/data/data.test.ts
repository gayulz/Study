import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import * as demo from "./demo.ts";
import * as home from "./home.ts";
import * as detail from "./detail.ts";
import * as projectData from "./projects.ts";
import * as repoData from "./repositories.ts";
import { detailSections, homeSections } from "./sections.ts";

const details = Object.values(detail.projectDetails);

test("모든 시연 단계의 선과 연결 노드가 정의되어 있고 단계 id 는 시나리오 안에서 겹치지 않는다", () => {
	for (const item of details) {
		if (!item.demo) continue;
		const nodes = new Set(item.demo.nodes.map((node) => node.id));
		const links = new Map(item.demo.links.map((link) => [link.id, link]));
		for (const scenario of item.demo.scenarios) {
			assert.equal(new Set(scenario.steps.map((step) => step.id)).size, scenario.steps.length, `${item.number} ${scenario.id}`);
			for (const step of scenario.steps) {
				const link = links.get(step.link);
				assert.ok(link, `${item.number} ${scenario.id}: ${step.id}`);
				assert.ok(nodes.has(link.from) && nodes.has(link.to), step.id);
			}
		}
	}
});
test("시나리오 id 는 시연 안에서 겹치지 않는다(겹쳐 둔 흐름 표와 설명 글의 id 와 key 에 쓰인다)", () => {
	for (const item of details) {
		if (!item.demo) continue;
		const ids = item.demo.scenarios.map((scenario) => scenario.id);
		assert.equal(new Set(ids).size, ids.length, item.number);
	}
});
test("회사 프로젝트는 시연을 두지 않고 개인 프로젝트는 모두 시연을 둔다", () => {
	for (const item of details) assert.equal(!!item.demo, item.kind === "개인 프로젝트", item.number);
});
test("목록의 상세 연결은 모두 같은 번호의 상세 화면을 가리킨다", () => {
	for (const project of projectData.projects) for (const action of project.actions) {
		if (!action.href.startsWith("#")) continue;
		const slug = action.href.replace("#/project/", "");
		assert.ok(Object.hasOwn(detail.projectDetails, slug), action.href);
		assert.equal(detail.projectDetails[slug].number, project.number, action.href);
	}
});
test("홈과 상세의 섹션 id와 메뉴 토큰은 빠짐없이 짝을 이룬다", () => {
	for (const sections of [homeSections, ...details.map(detailSections)]) {
		assert.equal(new Set(sections.map((section) => section.id)).size, sections.length);
		assert.equal(new Set(sections.map((section) => section.token)).size, sections.length);
		assert.ok(sections.every((section) => section.id && section.token));
	}
});
test("홈 메뉴의 모든 id가 실제 홈 섹션과 일치한다", () => {
	const folder = new URL("../components/home/", import.meta.url);
	const ids = readdirSync(folder).filter((name) => name.endsWith(".tsx"))
		.flatMap((name) => [...readFileSync(new URL(name, folder), "utf8").matchAll(/<section\s+id="([^"]+)"/g)].map((match) => match[1]));
	assert.equal(new Set(ids).size, ids.length);
	assert.deepEqual([...ids].sort(), homeSections.map((section) => section.id).sort());
});
test("화면 데이터에 금지된 문장 부호가 없다", () => {
	assert.doesNotMatch(JSON.stringify({ demo, home, detail, projectData, repoData, homeSections }), /[·ㆍ—–]/);
});
