import { useEffect, useRef, useState, type MouseEvent } from "react";
import { projects, type Project } from "../../data/projects.ts";
import { useMediaQuery } from "../../hooks/useMotion.ts";
import { barHeight, scrollPage } from "../../hooks/useProgress.ts";
import { Icon } from "../shared/Icon.tsx";
import { ProjectArt } from "../shared/ProjectArt.tsx";
import { Pills, SectionHead } from "../shared/SectionHead.tsx";

function ProjectPanel({ project, open, onDetail }: { project: Project; open: boolean; onDetail: (event: MouseEvent<HTMLAnchorElement>) => void }) {
	return <div className="project-panel" id={`project-panel-${project.number}`} inert={!open}>
		<div className="project-heading">
			<div>
				<p className="project-meta">{project.meta}</p>
				<p className="key-problem">{project.problem}</p>
			</div>
			<ProjectArt number={project.number} />
		</div>
		<p className="project-lead">{project.lead}</p>
		<ul className="project-details">{project.details.map((item) => <li key={item}>{item}</li>)}</ul>
		<Pills items={project.tags} className="project-tags" />
		<div className="project-actions">
			<a className="button" href={`#/project/${project.slug}`} data-route="detail" onClick={onDetail}>
				{project.hasDemo ? "상세와 시연 보기" : "상세 보기"}<Icon name="arrow" />
			</a>
			{project.links.map(([label, href]) => <a className="text-link" key={href} href={href} target="_blank" rel="noopener noreferrer">{label}<Icon name="arrow" /></a>)}
		</div>
	</div>;
}

export function Projects({ onDetail }: { onDetail: (event: MouseEvent<HTMLAnchorElement>) => void }) {
	const wide = useMediaQuery("(min-width: 981px)");
	const [selected, setSelected] = useState<string | null>(projects[0].number);
	const active = wide && !selected ? projects[0].number : selected;
	const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const cancelHover = () => clearTimeout(hoverTimer.current);
	useEffect(() => cancelHover, [wide]);
	const choose = (button: HTMLButtonElement, number: string) => {
		cancelHover();
		setSelected(!wide && selected === number ? null : number);
		/* 휴대폰에서 위에 펼쳤던 글이 접혀도 방금 누른 제목을 놓치지 않게 한다. */
		if (!wide && selected !== number) requestAnimationFrame(() => {
			const offset = button.getBoundingClientRect().top - barHeight();
			if (offset < 0) scrollPage(window.scrollY + offset, "instant");
		});
	};
	return <section id="projects" className="section paper"><div className="container" style={{ gridTemplateRows: `auto repeat(${projects.length}, auto)` }}>
		<SectionHead number="03" label="Projects">프로젝트</SectionHead>
		<div id="project-list">{projects.map((project) => {
			const open = active === project.number;
			return <article key={project.number} className={`project-row${open ? " open" : ""}`}>
				<button className="project-toggle" type="button" aria-expanded={open} aria-controls={`project-panel-${project.number}`}
					onPointerEnter={(event) => {
						if (!wide || event.pointerType !== "mouse" || !matchMedia("(hover: hover)").matches) return;
						cancelHover();
						hoverTimer.current = setTimeout(() => setSelected(project.number), 180);
					}} onPointerLeave={cancelHover} onClick={(event) => choose(event.currentTarget, project.number)}>
					<span className="number">{project.number}</span>
					<span className="project-title">{project.title}<span>{project.subtitle}</span></span>
					<Icon name="arrow" />
				</button>
				<ProjectPanel project={project} open={open} onDetail={onDetail} />
			</article>;
		})}</div>
	</div></section>;
}
