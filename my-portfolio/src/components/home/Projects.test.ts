import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { tsImport } from "tsx/esm/api";
import { projects } from "../../data/projects.ts";

test("처음에는 모바일에서 프로젝트를 모두 접고 PC에서는 첫 설명만 보여 준다", async (t) => {
	const { Projects } = await tsImport("./Projects.tsx", import.meta.url);
	t.after(() => { Reflect.deleteProperty(globalThis, "matchMedia"); });
	for (const wide of [false, true]) {
		Object.assign(globalThis, { matchMedia: () => ({ matches: wide }) });
		const html = renderToStaticMarkup(createElement(Projects, { onDetail: () => {} }));
		const expanded = Array.from(html.matchAll(/aria-expanded="(true|false)"/g), ([, value]) => value === "true");
		assert.deepEqual(expanded, projects.map((_, index) => wide && index === 0));
	}
});
