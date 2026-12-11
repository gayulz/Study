import type { ProjectDetail } from "../../data/detail.ts";
import { menuFillLength } from "../../lib/progress.ts";
import { scrollToSection, useProgress } from "../../hooks/useProgress.ts";
import type { View } from "../../hooks/useRoute.ts";
import { Icon } from "./Icon.tsx";

export function Topbar({ view, detail, reduced, locked, onHome }: { view: View; detail?: ProjectDetail; reduced: boolean; locked: boolean; onHome: () => void }) {
	const { current, progress, sections } = useProgress(view, detail);
	const lit = menuFillLength(sections, current);
	let offset = 0;
	const percent = Math.round(progress * 100);
	return <header className="topbar" inert={locked}><div className="container topbar-inner">
		<button type="button" className="brand" id="brand" onClick={() => view === "detail" ? onHome() : window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" })}>{view === "home" ? "Gayul Kim" : "프로젝트 목록"}</button>
		<nav className="nav-tokens" id="nav-tokens" aria-label="페이지 섹션">{sections.map((section, index) => {
			const start = offset; const chars = Array.from(`{${section.token}}`); offset += chars.length;
			return <a key={section.id} className="nav-token" href={`#${section.id}`} data-section={section.id} aria-current={index === current ? "location" : "false"} onClick={(event) => { event.preventDefault(); scrollToSection(section.id, sections[0].id, reduced); }}>
				{chars.map((char, i) => <span key={i} className={`nav-char${start + i < lit ? " lit" : ""}${start + i === lit - 1 ? " cursor" : ""}`}>{char}</span>)}
			</a>;
		})}</nav>
		<div className="progress-numbers"><span id="read-percent">{percent}%</span><span id="remaining-percent">남은 {100 - percent}%</span><button type="button" className="top-button" id="top-button" aria-label="맨 위로" onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" })}><Icon name="up" /></button></div>
	</div><div className="progress-track" aria-hidden="true"><div className="progress-fill" id="progress-fill" style={{ transform: `scaleX(${progress})` }} /></div></header>;
}
