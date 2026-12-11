import { useEffect, useMemo, useState } from "react";
import type { ProjectDetail } from "../data/detail.ts";
import { detailSections, homeSections } from "../data/sections.ts";
import { clamp } from "../lib/demo.ts";
import { currentSectionIndex } from "../lib/progress.ts";
import { cinemaRange } from "./useCinema.ts";
import type { View } from "./useRoute.ts";

/* 상단 막대 높이. 섹션은 이 아래에 맞춘다. */
export const BAR_OFFSET = 44;

/* 섹션으로 갈 때의 스크롤 위치. 첫 섹션은 0, 가로 틈 연출 중의 About 은 틈이 다 열린 지점, 나머지는 상단 막대 아래다. */
export function sectionTop(id: string, firstId: string): number {
	if (id === firstId) return 0;
	const end = id === "about" ? cinemaRange()?.end : undefined;
	if (end !== undefined) return end;
	return Math.max(0, (document.getElementById(id)?.getBoundingClientRect().top ?? 0) + window.scrollY - BAR_OFFSET);
}

export function useProgress(view: View, detail?: ProjectDetail) {
	const [state, setState] = useState({ current: 0, progress: 0 });
	const sections = useMemo(() => view === "detail" && detail ? detailSections(detail) : homeSections, [view, detail]);
	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
			const y = clamp(window.scrollY, 0, max);
			const tops = sections.map((section) => sectionTop(section.id, sections[0].id));
			const next = { current: currentSectionIndex(tops, max, y), progress: max > 0 ? y / max : 0 };
			setState((current) => current.current === next.current && current.progress === next.progress ? current : next);
		};
		const request = () => { if (!frame) frame = requestAnimationFrame(update); };
		window.addEventListener("scroll", request, { passive: true });
		window.addEventListener("resize", request, { passive: true });
		const observer = new ResizeObserver(request);
		sections.forEach(({ id }) => { const element = document.getElementById(id); if (element) observer.observe(element); });
		request();
		return () => { window.removeEventListener("scroll", request); window.removeEventListener("resize", request); observer.disconnect(); cancelAnimationFrame(frame); };
	}, [sections]);
	return { ...state, sections };
}

export function scrollToSection(id: string, firstId: string, reduced: boolean) {
	if (!document.getElementById(id)) return;
	window.scrollTo({ top: sectionTop(id, firstId), behavior: reduced ? "instant" : "smooth" });
}
