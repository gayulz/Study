import { useEffect, useRef, useState } from "react";
import type { ProjectDetail } from "../../data/detail.ts";
import { scrollPage, scrollToSection, useProgress } from "../../hooks/useProgress.ts";
import type { View } from "../../hooks/useRoute.ts";
import { Icon } from "./Icon.tsx";
import { ProfileShare } from "./ProfileShare.tsx";

export function Topbar({ view, detail, reduced, locked, onHome }: {
	view: View; detail?: ProjectDetail; reduced: boolean; locked: boolean; onHome: () => void;
}) {
	const { current, progress, sections } = useProgress(view, detail);
	const [expanded, setExpanded] = useState(false);
	const trigger = useRef<HTMLButtonElement>(null);
	const percent = Math.round(progress * 100);
	const toTop = () => scrollPage(0, reduced ? "instant" : "smooth");
	useEffect(() => { setExpanded(false); }, [view, locked]);
	useEffect(() => {
		if (!expanded) return;
		const dismiss = (event: Event) => {
			if (event.target instanceof Element && !event.target.closest(".topbar")) setExpanded(false);
		};
		document.addEventListener("pointerdown", dismiss);
		document.addEventListener("focusin", dismiss);
		return () => {
			document.removeEventListener("pointerdown", dismiss);
			document.removeEventListener("focusin", dismiss);
		};
	}, [expanded]);
	const top = view === "home" && current === 0;
	return <header className={`topbar${top ? " at-intro" : ""}${expanded ? " menu-open" : ""}`} inert={locked} onKeyDown={(event) => {
		if (expanded && event.key === "Escape") { setExpanded(false); trigger.current?.focus(); }
	}}>
		<div className="container topbar-inner">
			<button type="button" className="brand" id="brand" onClick={() => { setExpanded(false); detail ? onHome() : toTop(); }}>
				{detail ? <><Icon name="arrow" />프로젝트 목록</> : <><img src="/mark.svg" width="67" height="36" alt="Gayul Kim 홈" /><span className="brand-name">김가율</span></>}
			</button>
			<button className="menu-toggle" type="button" ref={trigger} aria-expanded={expanded} aria-controls="nav-tokens" aria-label={expanded ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setExpanded(!expanded)}><span /><span /></button>
			<nav className="nav-tokens" id="nav-tokens" aria-label="페이지 섹션">
				{sections.map(({ id, token }, index) => <a key={id} className="nav-token" href={`#${id}`} data-section={id}
					aria-current={index === current ? "location" : undefined}
					onClick={(event) => {
						event.preventDefault();
						if (expanded) trigger.current?.focus();
						setExpanded(false);
						scrollToSection(id, sections[0].id, reduced);
					}}>
					{id === "detail-intro" ? "Overview" : token === "github" ? "GitHub" : token}
					{id === "contact" && <Icon name="arrow" />}
				</a>)}
			</nav>
			{detail && <span className="detail-index mono">Project / {detail.number}</span>}
			<ProfileShare onOpen={() => setExpanded(false)} />
		</div>
		<div className="progress-track" aria-hidden="true"><div className="progress-fill" id="progress-fill" style={{ transform: `scaleX(${progress})` }} /></div>
		{progress > .04 && <button type="button" className="top-button" id="top-button" aria-label={`맨 위로, ${percent}% 읽음, 남은 ${100 - percent}%`} onClick={toTop}>
			<Icon name="up" /><span id="read-percent">{percent}%</span>
		</button>}
	</header>;
}
