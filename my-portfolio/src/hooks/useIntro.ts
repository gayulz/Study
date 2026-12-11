import { useEffect, useLayoutEffect, useState } from "react";

function seenIntro() {
	try { return sessionStorage.getItem("pf-intro-seen") === "1"; } catch { return false; }
}
function saveIntro() {
	try { sessionStorage.setItem("pf-intro-seen", "1"); } catch { /* 저장을 지원하지 않는 환경 */ }
}

export function useIntro(reduced: boolean) {
	const [loading, setLoading] = useState(() => !reduced && !seenIntro());
	const [ready, setReady] = useState(() => reduced || seenIntro());
	const [leaving, setLeaving] = useState(false);
	const [word, setWord] = useState("문제");
	useLayoutEffect(() => {
		document.body.classList.toggle("intro-ready", ready);
		return () => document.body.classList.remove("intro-ready");
	}, [ready]);
	useEffect(() => {
		if (!loading) return;
		if (reduced) { setReady(true); setLoading(false); return; }
		const timers = ["원인", "해결", "결과", "Gayul Kim"].map((item, index) => setTimeout(() => setWord(item), (index + 1) * 170));
		timers.push(setTimeout(() => setLeaving(true), 1100));
		timers.push(setTimeout(() => setReady(true), 1400));
		timers.push(setTimeout(() => { setLoading(false); saveIntro(); }, 2000));
		return () => timers.forEach(clearTimeout);
	}, [loading, reduced]);
	return { loading, leaving, word };
}
