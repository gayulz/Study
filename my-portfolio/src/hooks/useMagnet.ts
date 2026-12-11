import { useEffect } from "react";
import type { ProjectDetail } from "../data/detail.ts";
import { detailSections, homeSections, type Section } from "../data/sections.ts";
import { CINEMA_CLOSE_SNAP, CINEMA_OPEN_SNAP, GLIDE_MS, SECTION_SNAP, glideAt, magnetTarget, sectionZones, type MagnetZone } from "../lib/magnet.ts";
import { cinemaRange } from "./useCinema.ts";
import { useMediaQuery } from "./useMotion.ts";
import { BAR_OFFSET, sectionTop } from "./useProgress.ts";
import type { View } from "./useRoute.ts";

const SCROLL_KEYS = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "];
const MODIFIER_KEYS = ["Shift", "Control", "Alt", "Meta"];

/* 자석 구간. 섹션 사이마다 한 구간이고, 홈의 첫 구간(첫 화면에서 About 까지)은 가로 틈 비율을 쓴다. 앞에 둔 가로 틈 구간이 먼저 골라진다. 맨 아래보다 깊은 자리는 맨 아래로 줄인다. */
function magnetZones(sections: Section[], home: boolean): MagnetZone[] {
	const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
	const points = sections.map(({ id }) => Math.min(sectionTop(id, sections[0].id), max));
	const cinema = home ? cinemaRange() : null;
	return [...(cinema ? [{ start: cinema.start, end: points[1], down: CINEMA_OPEN_SNAP, up: CINEMA_CLOSE_SNAP }] : []), ...sectionZones(points, window.innerHeight - BAR_OFFSET, SECTION_SNAP)];
}

/* 자석 이동. 홈과 상세 화면에서 바퀴, 손가락, 스크롤 키로 직접 움직일 때 섹션 사이는 SECTION_SNAP 만큼 지나면 나머지를 저절로 부드럽게 넘기고, 올라갈 때도 같은 비율에서 되돌아간다. 홈의 가로 틈은 CINEMA_OPEN_SNAP 에서 열고 CINEMA_CLOSE_SNAP 에서 닫는다.
 * 메뉴, 링크, 단추를 누른 뒤의 이동과 움직임 줄이기 설정에는 끼어들지 않는다. 손가락이 주 입력인 기기는 base.css 의 스크롤 스냅이 관성과 한 동작으로 넘기므로 여기서는 켜지 않는다. 터치 화면이 달린 PC 에서 손가락으로 움직일 때는 관성 스크롤이 멈춘 뒤에 넘긴다.
 * 넘기는 동안 사용자가 같은 방향으로 더 빨리 움직이면 막지 않고 늦을 때만 끌어 주며, 반대로 움직이면 멈춘다. 이어지는 입력이 넘기기를 끊어도 스크롤이 잠시 멈추면 한 번 더 확인해 마저 넘긴다. */
export function useMagnet(view: View, reduced: boolean, detail?: ProjectDetail) {
	const coarse = useMediaQuery("(pointer: coarse)");
	useEffect(() => {
		if (reduced || coarse) return;
		const sections = view === "detail" && detail ? detailSections(detail) : homeSections;
		const home = sections === homeSections;
		let input = "";
		let touching = false;
		let touchY = 0;
		let lastY = window.scrollY;
		let direction = 0;
		let timer = 0;
		let frame = 0;
		let glide = 0;
		const stopGlide = () => { cancelAnimationFrame(frame); frame = 0; };
		const startGlide = (target: number) => {
			let from = window.scrollY;
			glide = Math.sign(target - from);
			if (!glide) return;
			let started = performance.now();
			const step = (now: number) => {
				const y = window.scrollY;
				/* 사용자가 같은 방향으로 앞서 갔으면 그 자리부터 남은 거리를 새로 넘긴다. 멈춰 기다리지 않는다. */
				if (glide * (y - glideAt(from, target, now - started)) > 0) { from = y; started = now; }
				const want = glideAt(from, target, now - started);
				if (glide * (want - y) > 0) window.scrollTo({ top: want, behavior: "instant" });
				frame = now - started < GLIDE_MS && glide * (target - window.scrollY) > .5 ? requestAnimationFrame(step) : 0;
			};
			frame = requestAnimationFrame(step);
		};
		const check = (settled: boolean) => {
			const y = window.scrollY;
			if (y !== lastY) direction = Math.sign(y - lastY);
			lastY = y;
			if (frame || !input || touching || (input === "touch" && !settled)) return;
			const target = magnetTarget(magnetZones(sections, home), y, direction);
			if (target !== null) startGlide(target);
			/* 스크롤이 멈췄는데 넘길 것이 없으면 이번 입력은 끝난 것으로 본다. 다음 바퀴, 손가락, 키 입력이 다시 켠다. 스크롤 막대 끌기나 찾기 막대처럼 입력 신호 없이 움직이는 경우에 끼어들지 않게 한다. */
			else if (settled) input = "";
		};
		const onScroll = () => { check(false); clearTimeout(timer); timer = window.setTimeout(() => check(true), 140); };
		const onWheel = (event: WheelEvent) => { input = "wheel"; if (frame && Math.sign(event.deltaY) === -glide) stopGlide(); };
		const onTouchStart = () => { input = "touch"; touching = true; touchY = window.scrollY; stopGlide(); };
		/* 손가락을 떼면 한 번 더 확인한다. 가로로 밀기처럼 페이지가 움직이지 않은 손짓은 넘기지 않는다. */
		const onTouchEnd = () => { touching = false; if (window.scrollY !== touchY) onScroll(); };
		const onKey = (event: KeyboardEvent) => {
			if (MODIFIER_KEYS.includes(event.key)) return;
			stopGlide();
			input = SCROLL_KEYS.includes(event.key) ? "key" : "";
		};
		const stop = () => { input = ""; stopGlide(); };
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("wheel", onWheel, { passive: true });
		window.addEventListener("touchstart", onTouchStart, { passive: true });
		window.addEventListener("touchend", onTouchEnd, { passive: true });
		window.addEventListener("touchcancel", onTouchEnd, { passive: true });
		document.addEventListener("keydown", onKey, true);
		/* 누르기는 클릭이 생기지 않는 스크롤 막대 끌기까지 잡는다. 손가락은 바로 뒤의 touchstart 가 다시 켠다. */
		document.addEventListener("pointerdown", stop, true);
		document.addEventListener("click", stop, true);
		/* 주소가 바뀌면 화면 전환이 시작되므로 넘기기를 멈춘다. */
		window.addEventListener("hashchange", stop);
		return () => {
			stopGlide();
			clearTimeout(timer);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("wheel", onWheel);
			window.removeEventListener("touchstart", onTouchStart);
			window.removeEventListener("touchend", onTouchEnd);
			window.removeEventListener("touchcancel", onTouchEnd);
			document.removeEventListener("keydown", onKey, true);
			document.removeEventListener("pointerdown", stop, true);
			document.removeEventListener("click", stop, true);
			window.removeEventListener("hashchange", stop);
		};
	}, [view, reduced, coarse, detail]);
}
