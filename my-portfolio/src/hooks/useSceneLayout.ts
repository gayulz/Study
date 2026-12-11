import { useLayoutEffect, useState, type RefObject } from "react";
import type { DemoData } from "../data/demo.ts";
import { settleRatio } from "../lib/geometry.ts";

type Box = { x: number; y: number; width: number; height: number };
const overlaps = (a: Box, b: Box) => a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;

function placeLabel(node: SVGGElement, art: DOMRect, occupied: Box[], ratio: number) {
	const label = node.querySelector<SVGGElement>(".node-label")!;
	const name = label.querySelector<SVGTextElement>(".node-name")!;
	const sub = label.querySelector<SVGTextElement>(".node-sub")!;
	const showSub = getComputedStyle(sub).display !== "none";
	const nameSize = parseFloat(getComputedStyle(name).fontSize);
	const subSize = parseFloat(getComputedStyle(sub).fontSize);
	const nameY = Math.ceil(nameSize * 1.1) + 4;
	const subY = nameY + Math.ceil(subSize * 1.5);
	name.setAttribute("y", String(nameY)); sub.setAttribute("y", String(subY));
	const width = Math.ceil(Math.max(name.getComputedTextLength(), showSub ? sub.getComputedTextLength() : 0)) + 12;
	const height = showSub ? subY + Math.ceil(subSize * .4) + 4 : nameY + Math.ceil(nameSize * .3) + 4;
	const boxWidth = width * ratio;
	const boxHeight = height * ratio;
	let chosen: Box | undefined;
	for (let gap = 12 * ratio; !chosen; gap += 20 * ratio) {
		const candidates = [
			{ x: art.x + (art.width - boxWidth) / 2, y: art.y + art.height + gap, width: boxWidth, height: boxHeight },
			{ x: art.x + (art.width - boxWidth) / 2, y: art.y - boxHeight - gap, width: boxWidth, height: boxHeight },
			{ x: art.x + art.width + gap, y: art.y + (art.height - boxHeight) / 2, width: boxWidth, height: boxHeight },
			{ x: art.x - boxWidth - gap, y: art.y + (art.height - boxHeight) / 2, width: boxWidth, height: boxHeight },
		];
		chosen = candidates.find((candidate) => !occupied.some((box) => overlaps(candidate, box)));
	}
	occupied.push(chosen);
	label.setAttribute("transform", `translate(${chosen.x} ${chosen.y}) scale(${ratio})`);
	const background = label.querySelector<SVGRectElement>(".node-label-bg")!;
	background.setAttribute("width", String(width)); background.setAttribute("height", String(height));
}

function placeLabels(svg: SVGSVGElement, ratio: number) {
	const nodes = Array.from(svg.querySelectorAll<SVGGElement>(".node"));
	const items = nodes.map((node) => ({ node, art: node.querySelector<SVGGElement>(".node-art")!.getBBox() }));
	const occupied = items.map(({ art }) => ({ x: art.x - 4, y: art.y - 14, width: art.width + 8, height: art.height + 18 }));
	items.forEach(({ node, art }) => placeLabel(node, art, occupied, ratio));
	const left = Math.min(...occupied.map((box) => box.x));
	const top = Math.min(...occupied.map((box) => box.y));
	const right = Math.max(...occupied.map((box) => box.x + box.width));
	const bottom = Math.max(...occupied.map((box) => box.y + box.height));
	svg.setAttribute("viewBox", `${left - 32} ${top - 32} ${right - left + 64} ${bottom - top + 64}`);
}

/* 장면은 viewBox 비율로 줄어 그려진다. 이름표와 요청 글자가 화면에서 CSS 크기 그대로 보이도록 줄어든 만큼 키운다. */
/* 키운 이름표가 viewBox 를 다시 바꾸므로 비율이 거의 멈출 때까지 몇 번 맞추고, 쓴 비율을 돌려준다. 그리지 않았으면 0 이다. */
function layoutScene(svg: SVGSVGElement): number {
	if (!svg.getClientRects().length) return 0;
	const unitsPerPixel = () => 1 / (svg.getScreenCTM()?.a || 1);
	return settleRatio(unitsPerPixel(), (ratio) => { placeLabels(svg, ratio); return unitsPerPixel(); });
}

/* 장면이 바뀌면(다른 프로젝트의 시연) 이름표 자리와 viewBox 를 다시 잡는다. */
export function useSceneLayout(ref: RefObject<SVGSVGElement | null>, demo: DemoData): number {
	const [labelScale, setLabelScale] = useState(1);
	useLayoutEffect(() => {
		let active = true;
		const update = () => {
			if (!active || !ref.current) return;
			const ratio = layoutScene(ref.current);
			if (ratio) setLabelScale(ratio);
		};
		update(); window.addEventListener("resize", update);
		document.fonts.addEventListener("loadingdone", update);
		void document.fonts.ready.then(update);
		return () => { active = false; window.removeEventListener("resize", update); document.fonts.removeEventListener("loadingdone", update); };
	}, [ref, demo]);
	return labelScale;
}
