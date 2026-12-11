import { useEffect, useLayoutEffect } from "react";
import { clamp } from "../lib/demo.ts";
import type { Route } from "./useRoute.ts";

/* 이름 크기와 소개 글 아래 끝을 맞춘다. 첫 화면이 가로 틈 연출로 작아져 있어도 실제 배치 크기로 잰다. 이름 테두리 사본도 같은 크기로 맞춘다. */
function fitIntro() {
	const names = Array.from(document.querySelectorAll<HTMLElement>(".intro-name"));
	const name = names[0];
	const intro = document.getElementById("intro");
	if (!name?.getClientRects().length || !intro) return;
	const scale = intro.getBoundingClientRect().width / intro.offsetWidth || 1;
	const style = getComputedStyle(name);
	const words = Array.from(name.querySelectorAll<HTMLElement>(".name-word"));
	const width = words.reduce((sum, word) => sum + word.getBoundingClientRect().width / scale, 0) + parseFloat(style.columnGap) * (words.length - 1);
	if (width > 0) {
		const fontSize = `${clamp(parseFloat(style.fontSize) * name.clientWidth * .98 / width, 64, 360)}px`;
		names.forEach((element) => { element.style.fontSize = fontSize; });
	}
	/* 세로로 긴 화면에서 인물이 소개 글을 덮지 않도록 글 아래 끝 위치를 CSS 에 알려 준다. */
	const introTop = intro.getBoundingClientRect().top;
	const copy = document.querySelector(".intro-copy");
	if (copy) intro.style.setProperty("--copy-bottom", `${Math.ceil((copy.getBoundingClientRect().bottom - introTop) / scale)}px`);
}

/* 화면(홈 또는 프로젝트 상세)이 바뀔 때마다 이름 크기를 맞추고 새 화면의 나타남 연출을 등록한다. */
export function usePageEffects(route: Route, locked: boolean) {
	useLayoutEffect(() => {
		let active = true;
		const fit = () => { if (active) fitIntro(); };
		fit(); window.addEventListener("resize", fit);
		document.fonts.addEventListener("loadingdone", fit);
		void document.fonts.ready.then(fit);
		return () => { active = false; window.removeEventListener("resize", fit); document.fonts.removeEventListener("loadingdone", fit); };
	}, [route]);
	useEffect(() => {
		const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
			if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
		}), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
		document.querySelectorAll<HTMLElement>(".reveal").forEach((element) => {
			const siblings = Array.from(element.parentElement?.children ?? []).filter((sibling) => sibling.classList.contains("reveal"));
			element.style.transitionDelay = `${siblings.indexOf(element) * 80}ms`;
			observer.observe(element);
		});
		return () => observer.disconnect();
	}, [route]);
	useLayoutEffect(() => {
		document.body.classList.toggle("locked", locked);
		/* 잠금 중에는 스크롤 막대가 빠져 폭이 넓다. 잠금이 풀려 막대가 돌아오면 이름 크기를 다시 맞춘다. */
		if (!locked) fitIntro();
		if (locked && document.activeElement instanceof HTMLElement) document.activeElement.blur();
		const onKey = (event: KeyboardEvent) => { if (locked) { event.preventDefault(); event.stopImmediatePropagation(); } };
		document.addEventListener("keydown", onKey, true);
		return () => { document.body.classList.remove("locked"); document.removeEventListener("keydown", onKey, true); };
	}, [locked]);
}
