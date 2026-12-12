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
	useLayoutEffect(() => {
		document.body.classList.toggle("intro-ready", ready);
		return () => document.body.classList.remove("intro-ready");
	}, [ready]);
	useEffect(() => {
		if (!loading) return;
		if (reduced) { setReady(true); setLoading(false); return; }
		const timers = [
			setTimeout(() => setLeaving(true), 360),
			setTimeout(() => setReady(true), 510),
			setTimeout(() => { setLoading(false); saveIntro(); }, 970),
		];
		return () => timers.forEach(clearTimeout);
	}, [loading, reduced]);
	return { loading, leaving };
}
