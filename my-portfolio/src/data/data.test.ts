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
test("홈은 회사 경력을 먼저 보여 주고 회사 프로젝트 뒤에 운영 중인 개인 서비스를 배치한다", () => {
	assert.equal(homeSections[1].id, "experience");
	const personal = projectData.projects.filter(({ slug }) => detail.projectDetails[slug].kind === "개인 프로젝트");
	const company = projectData.projects.filter(({ slug }) => detail.projectDetails[slug].kind === "회사 프로젝트");
	assert.ok(company.length > 0);
	assert.deepEqual(projectData.projects, [...company, ...personal]);
	assert.deepEqual(personal.slice(0, 3).map(({ slug }) => slug), ["golcanner", "ai-hub", "blog-automation"]);
	assert.ok(personal[0].links.some(([, url]) => url === "https://gol-scanner.store/"));
});
test("홈의 GitHub 목록에는 선정한 공개 프로젝트 네 개만 표시한다", () => {
	assert.deepEqual(repoData.repositories.map(({ name }) => name), ["multi-level-fee", "WhatDevice", "wedding", "DevLog_Vault"]);
});
test("모든 프로젝트는 목록과 상세에서 한 번씩 보이고 같은 번호를 쓴다", () => {
	assert.deepEqual(projectData.projects.map(({ slug }) => slug).sort(), Object.keys(detail.projectDetails).sort());
	for (const [i, project] of projectData.projects.entries()) {
		assert.equal(project.number, String(i + 1).padStart(2, "0"));
		assert.ok(project.title && project.subtitle && project.problem && project.details.length);
		assert.equal(project.hasDemo, detailSections(detail.projectDetails[project.slug]).some(({ id }) => id === "demo"));
	}
});
test("앱스토어 전환 내역은 기존 항목과 새로 추가한 항목을 구분한다", () => {
	const migration = detail.projectDetails["appstore-migration"];
	assert.deepEqual(detailSections(migration).map(({ id }) => id), ["detail-intro", "records", "results"]);
	const text = migration.records.flatMap(({ steps }) => steps.map(({ text }) => text)).join(" ");
	assert.match(text, /361개.+85개.+104개.+172개.+27개는 별도로/);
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

test("프로젝트 시연은 상세에서만 쓰고 모든 시나리오에 단계가 있다", () => {
	const scenarios = details.flatMap((item) => item.demo?.scenarios ?? []);
	assert.ok(details.every(({ demo }) => !demo || demo.scenarios.length > 0));
	assert.equal(scenarios.length, 14);
	assert.ok(scenarios.every(({ steps }) => steps.length > 0));
});
test("골캐너는 미공개 요금이나 지연된 응답을 제외한 뒤에도 비교 결과를 보여 준다", () => {
	const examples = detail.projectDetails.golcanner.demo!.scenarios;
	assert.deepEqual(examples.map(({ id }) => id), ["compare", "unpriced", "timeout"]);
	for (const id of ["unpriced", "timeout"]) {
		const steps = examples.find((example) => example.id === id)!.steps;
		const excluded = steps.findIndex(({ outcome }) => outcome === "blocked");
		assert.ok(excluded >= 0 && excluded < steps.length - 1);
		assert.equal(steps.at(-1)?.outcome, "pass");
		assert.equal(steps.at(-1)?.to, "비교 화면");
	}
});
test("공유 이미지와 아이콘은 배포 폴더에 있고 예전 템플릿 설명은 남지 않는다", () => {
	const page = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
	const meta = JSON.parse(readFileSync(new URL("../../metadata.json", import.meta.url), "utf8"));
	assert.match(meta.name, /김가율/);
	const image = page.match(/property="og:image" content="([^"]+)"/)?.[1];
	assert.ok(image);
	const url = new URL(image);
	assert.equal(url.origin, "https://gayul.vercel.app");
	for (const path of [url.pathname, "/mark.svg"]) assert.ok(readFileSync(new URL(`../../public${path}`, import.meta.url)).length);
});
