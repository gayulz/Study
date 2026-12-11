import type { ProjectDetail } from "./detail.ts";

export interface Section { id: string; token: string }

export const homeSections: Section[] = [
	{ id: "intro", token: "intro" }, { id: "about", token: "about" },
	{ id: "skills", token: "skills" }, { id: "projects", token: "projects" },
	{ id: "experience", token: "experience" }, { id: "education", token: "education" },
	{ id: "github", token: "github" }, { id: "contact", token: "contact" },
];

/* 상세 화면의 메뉴. 시연이 없는 프로젝트(회사 프로젝트)는 demo 를 빼고 만든다. */
export function detailSections(detail: ProjectDetail): Section[] {
	return [
		{ id: "detail-intro", token: `project/${detail.number}` }, ...(detail.demo ? [{ id: "demo", token: "demo" }] : []),
		{ id: "records", token: "records" }, { id: "results", token: "results" },
	];
}
