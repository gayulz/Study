import { useEffect, useState } from "react";

/* 미디어 쿼리 결과를 따라간다. 기기 설정이나 주 입력 장치가 바뀌면 CSS 와 같은 때에 다시 그린다. */
export function useMediaQuery(query: string): boolean {
	const [matches, setMatches] = useState(() => matchMedia(query).matches);
	useEffect(() => {
		const media = matchMedia(query);
		const update = () => setMatches(media.matches);
		media.addEventListener("change", update);
		return () => media.removeEventListener("change", update);
	}, [query]);
	return matches;
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
