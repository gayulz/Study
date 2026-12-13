import { useLayoutEffect } from "react";
import { followTarget, slitGeometry } from "../lib/cinema.ts";
import { clamp } from "../lib/demo.ts";
import type { View } from "./useRoute.ts";

/* 가로 틈이 열리는 문서 위치 범위. end 는 경력이 다 열린 지점이다. 연출이 꺼져 있으면 null 이다. */
export function cinemaRange(): { start: number; end: number } | null {
	const cinema = document.getElementById("cinema");
	const runway = cinema?.querySelector<HTMLElement>(".cinema-runway");
	if (!cinema || !runway || !document.body.classList.contains("cinematic")) return null;
	const start = cinema.getBoundingClientRect().top + window.scrollY;
	return { start, end: start + runway.offsetHeight };
}

/* 첫 화면에서 경력으로 넘어가는 가로 틈 연출. 목표 진행률은 스크롤 위치로 정하고, 화면은 매 프레임 목표를 조금씩 따라간다. 움직임 줄이기 설정이면 켜지 않고 예전처럼 경력이 첫 화면 위로 올라온다. */
export function useCinema(view: View, reduced: boolean) {
	useLayoutEffect(() => {
		const body = document.body;
		const cinema = document.getElementById("cinema");
		const runway = cinema?.querySelector<HTMLElement>(".cinema-runway");
		const experience = document.getElementById("experience");
		const intro = document.getElementById("intro");
		if (!cinema || !runway || !experience || !intro) return;
		const on = !reduced;
		body.classList.toggle("cinematic", on);
		const target = () => {
			if (!on || view !== "home") return 1;
			const start = cinema.getBoundingClientRect().top + window.scrollY;
			return clamp((window.scrollY - start) / Math.max(1, runway.offsetHeight), 0, 1);
		};
		const apply = (progress: number) => {
			if (!on) { experience.style.clipPath = ""; intro.style.transform = ""; intro.style.borderRadius = ""; return; }
			const eased = 1 - (1 - progress) ** 2;
			intro.style.transform = progress > 0 ? `scale(${(1 - .06 * eased).toFixed(4)})` : "";
			intro.style.borderRadius = progress > 0 ? `${(18 * eased).toFixed(1)}px` : "";
			if (progress >= 1) experience.style.clipPath = "none";
			else {
				const { halfWidth, halfHeight } = slitGeometry(progress, window.innerHeight);
				const box = experience.getBoundingClientRect();
				const center = window.innerHeight / 2 - box.top;
				const top = Math.max(0, center - halfHeight);
				const bottom = Math.max(0, box.height - (center + halfHeight));
				const side = ((.5 - halfWidth) * 100).toFixed(3);
				experience.style.clipPath = `inset(${top.toFixed(1)}px ${side}% ${bottom.toFixed(1)}px ${side}%)`;
			}
			/* 틈이 어느 정도 열리면 경력의 나타남 연출을 풀어 준다. 한 번 풀면 다시 붙잡지 않는다. */
			if (progress >= .35) body.classList.add("experience-open");
		};
		let shown = target();
		let frame = 0;
		let last = 0;
		const tick = (now: number) => {
			frame = 0;
			const dt = last ? Math.min(64, now - last) : 16;
			last = now;
			const goal = target();
			shown = followTarget(shown, goal, dt);
			apply(shown);
			if (shown !== goal) frame = requestAnimationFrame(tick);
			else last = 0;
		};
		const request = () => { if (!frame) frame = requestAnimationFrame(tick); };
		/* 화면 크기가 바뀌면 따라가지 않고 바로 맞춘다. */
		const sync = () => { cancelAnimationFrame(frame); frame = 0; last = 0; shown = target(); apply(shown); };
		apply(shown);
		window.addEventListener("scroll", request, { passive: true });
		window.addEventListener("resize", sync, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", request);
			window.removeEventListener("resize", sync);
			body.classList.remove("cinematic");
		};
	}, [view, reduced]);
}
