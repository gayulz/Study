export const profile = {
	title: "김가율 | 백엔드 개발자",
	text: "백엔드 개발자 김가율의 포트폴리오입니다.",
	url: "https://gayul.vercel.app/",
};

export function canShareProfile(browser: Partial<Pick<Navigator, "share" | "canShare">>) {
	return typeof browser.share === "function" && (browser.canShare?.(profile) ?? true);
}
