import { useEffect, useLayoutEffect } from "react";
import { projectDetails } from "../data/detail.ts";
import type { Route } from "./useRoute.ts";

export function usePageEffects(route: Route, locked: boolean) {
	useEffect(() => {
		const homeTitle = document.title;
		if (route !== "home") document.title = `${projectDetails[route].title} | 김가율`;
		const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
			if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
		}), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
		document.querySelectorAll<HTMLElement>(".reveal").forEach((element) => {
			const siblings = Array.from(element.parentElement?.children ?? []).filter((sibling) => sibling.classList.contains("reveal"));
			element.style.transitionDelay = `${siblings.indexOf(element) * 80}ms`;
			observer.observe(element);
		});
		return () => { observer.disconnect(); document.title = homeTitle; };
	}, [route]);
	useLayoutEffect(() => {
		document.body.classList.toggle("locked", locked);
		if (locked && document.activeElement instanceof HTMLElement) document.activeElement.blur();
		const onKey = (event: KeyboardEvent) => { if (locked) { event.preventDefault(); event.stopImmediatePropagation(); } };
		document.addEventListener("keydown", onKey, true);
		return () => { document.body.classList.remove("locked"); document.removeEventListener("keydown", onKey, true); };
	}, [locked]);
}
