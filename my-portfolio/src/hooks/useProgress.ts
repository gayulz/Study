import { useEffect, useMemo, useState } from "react";
import type { ProjectDetail } from "../data/detail.ts";
import { detailSections, homeSections } from "../data/sections.ts";
import { clamp } from "../lib/demo.ts";
import { currentSectionIndex } from "../lib/progress.ts";
import { cinemaRange } from "./useCinema.ts";
import type { View } from "./useRoute.ts";

/* 상단 막대 높이. 섹션은 이 아래에 맞춘다. */
export const barHeight = () => document.querySelector<HTMLElement>("header.topbar")!.offsetHeight;

/* 섹션으로 갈 때의 스크롤 위치. 첫 섹션은 0, 가로 틈 연출 중의 경력은 틈이 다 열린 지점, 나머지는 상단 막대 아래다. */
export function sectionTop(id: string, firstId: string): number {
	if (id === firstId) return 0;
	const end = id === "experience" ? cinemaRange()?.end : undefined;
	if (end !== undefined) return end;
	return Math.max(0, (document.getElementById(id)?.getBoundingClientRect().top ?? 0) + window.scrollY - barHeight());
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
	const target = document.getElementById(id);
	if (!target) return;
	if (document.activeElement?.matches(":focus-visible")) {
		const heading = target.querySelector<HTMLElement>("h1, h2");
		if (heading) {
			heading.tabIndex = -1;
			heading.focus({ preventScroll: true });
		}
	}
	scrollPage(sectionTop(id, firstId), reduced ? "instant" : "smooth");
}

/* 스크롤이 이만큼 멈추면 끝난 것으로 본다. scrollend 를 쓰지 않는 것은 이 처리가 필요한 iOS 사파리의 지원이 확실하지 않아서다. */
export const SNAP_RESTORE_MS = 200;
let snapTimer: ReturnType<typeof setTimeout> | undefined;

/* 코드로 페이지를 옮긴다. 손가락 기기는 화면 전체에 스크롤 스냅이 걸려 있는데, iOS 사파리는 스냅이 걸린 화면을 코드로 옮기면
 * 이전 자리로 되돌린다(WebKit 245722 은 26.4 까지 재현, 300086 은 미해결). 그래서 옮기는 동안만 스냅을 끄고 스크롤이 멈추면 다시 켠다.
 * 목적지는 모두 스냅 자리라 다시 켤 때 움직이지 않는다. */
export function scrollPage(top: number, behavior: ScrollBehavior) {
	if (matchMedia("(pointer: coarse)").matches) {
		document.documentElement.style.scrollSnapType = "none";
		window.addEventListener("scroll", restoreSnapLater, { passive: true });
		restoreSnapLater();
	}
	window.scrollTo({ top, behavior });
}

function restoreSnapLater() {
	clearTimeout(snapTimer);
	snapTimer = setTimeout(() => {
		window.removeEventListener("scroll", restoreSnapLater);
		document.documentElement.style.scrollSnapType = "";
	}, SNAP_RESTORE_MS);
}
