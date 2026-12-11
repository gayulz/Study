import { projectDetails } from "../data/detail.ts";

export type View = "home" | "detail";
/* "home" 이거나 프로젝트 상세의 이름(login-2fa 등) */
export type Route = string;

/* 주소의 #/project/<이름> 을 상세 화면 이름으로 바꾼다. 모르는 이름이면 홈이다. */
export function routeFromHash(hash: string): Route {
	const match = /^#\/project\/([a-z0-9-]+)$/.exec(hash);
	return match && Object.hasOwn(projectDetails, match[1]) ? match[1] : "home";
}

export function viewOf(route: Route): View {
	return route === "home" ? "home" : "detail";
}

export function shouldReturnThroughHistory(state: unknown): boolean {
	return !!state && typeof state === "object" && "portfolioFromHome" in state && !!state.portfolioFromHome;
}
