import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { routeFromHash, shouldReturnThroughHistory, viewOf, type Route } from "../lib/route.ts";
import { scrollPage } from "./useProgress.ts";
export type { Route, View } from "../lib/route.ts";

type Curtain = { target: Route; phase: "covering" | "leaving" } | null;

/* 화면이 바뀌면 맨 위로 간다. 상세에서 홈으로 돌아올 때만 프로젝트 목록 위치로 돌려놓는다. */
function useViewRestoration(route: Route) {
	const previous = useRef<Route | null>(null);
	useLayoutEffect(() => {
		if (previous.current === route) return;
		const restore = previous.current !== null && previous.current !== "home" && route === "home";
		previous.current = route;
		const target = restore ? document.getElementById("projects") : null;
		const top = target ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - 44) : 0;
		scrollPage(top, "instant");
	}, [route]);
}

export function useRoute(reduced: boolean) {
	const [route, setRoute] = useState<Route>(() => routeFromHash(location.hash));
	const [curtain, setCurtain] = useState<Curtain>(null);
	const routeRef = useRef(route);
	const transitioning = useRef(false);
	const pending = useRef<Route | null>(null);
	const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
	const beginRef = useRef<(next: Route) => void>(() => {});
	useViewRestoration(route);
	const begin = useCallback((next: Route) => {
		if (transitioning.current) { pending.current = next; return; }
		if (next === routeRef.current) return;
		const apply = () => { routeRef.current = next; setRoute(next); };
		if (reduced) { apply(); return; }
		transitioning.current = true; setCurtain({ target: next, phase: "covering" });
		timers.current.push(setTimeout(apply, 620));
		timers.current.push(setTimeout(() => setCurtain({ target: next, phase: "leaving" }), 740));
		timers.current.push(setTimeout(() => {
			/* 기다리던 전환이 있으면 막을 먼저 아래 자리로 돌려놓고 다시 그려야 새 막이 위가 아니라 아래에서 올라온다. 다음 전환도 같은 작업 안에서 그려 그 사이에 잠금이 풀린 화면이 한 프레임도 보이지 않게 한다. */
			flushSync(() => setCurtain(null));
			transitioning.current = false;
			const requested = pending.current; pending.current = null;
			if (requested && requested !== routeRef.current) {
				void document.getElementById("curtain")?.offsetWidth;
				flushSync(() => beginRef.current(requested));
			}
		}, 1540));
	}, [reduced]);
	beginRef.current = begin;
	useEffect(() => {
		const onHash = () => beginRef.current(routeFromHash(location.hash));
		window.addEventListener("hashchange", onHash);
		const previous = history.scrollRestoration;
		history.scrollRestoration = "manual";
		return () => { window.removeEventListener("hashchange", onHash); history.scrollRestoration = previous; timers.current.forEach(clearTimeout); };
	}, []);
	const detail = (event: MouseEvent<HTMLAnchorElement>) => {
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		const next = routeFromHash(event.currentTarget.getAttribute("href") ?? "");
		if (next === "home") return;
		event.preventDefault();
		history.pushState({ ...(history.state || {}), portfolioFromHome: true }, "", `#/project/${next}`);
		begin(next);
	};
	const home = () => {
		if (shouldReturnThroughHistory(history.state)) history.back();
		else location.hash = "#/";
	};
	const homeLink = (event: MouseEvent<HTMLAnchorElement>) => {
		if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault(); home();
	};
	return { route, view: viewOf(route), curtain, detail, home, homeLink };
}
