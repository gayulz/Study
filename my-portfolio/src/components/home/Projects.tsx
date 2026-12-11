import { useEffect, useRef, useState, type MouseEvent } from "react";
import { projects, type Project, type ProjectAction } from "../../data/projects.ts";
import { Icon } from "../shared/Icon.tsx";
import { Pills, SectionHead } from "../shared/SectionHead.tsx";

function ActionLink({ action, onDetail }: { action: ProjectAction; onDetail: (event: MouseEvent<HTMLAnchorElement>) => void }) {
	const external = !action.href.startsWith("#");
	return <a className={action.className} href={action.href} data-route={external ? undefined : "detail"} onClick={external ? undefined : onDetail}
		target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{action.label}<Icon name="arrow" /></a>;
}

function ProjectPanel({ project, open, onDetail }: { project: Project; open: boolean; onDetail: (event: MouseEvent<HTMLAnchorElement>) => void }) {
	return <div className="project-panel" id={`project-panel-${project.number}`} inert={!open}>
		<div className="project-panel-inner"><div className="project-content">
			{project.scale ? <div><p className="project-lead">{project.lead}</p><span className="scale-note">{project.scale}</span></div> : <p className="project-lead">{project.lead}</p>}
			{project.problem && <div className="key-problem"><span className="label">Key Problem</span><p>{project.problem}</p></div>}
			{project.details.length > 0 && <ul className="project-details">{project.details.map((item) => <li key={item}>{item}</li>)}</ul>}
			<Pills items={project.tags} className="project-tags" />
			{project.actions.length > 0 && <div className="project-actions">{project.actions.map((action) => <ActionLink key={action.href} action={action} onDetail={onDetail} />)}</div>}
		</div></div>
	</div>;
}

export function Projects({ onDetail }: { onDetail: (event: MouseEvent<HTMLAnchorElement>) => void }) {
	const [open, setOpen] = useState<string | null>("01");
	const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	useEffect(() => () => clearTimeout(hoverTimer.current), []);
	return <section id="projects" className="section"><div className="container">
		<SectionHead number="03" label="Projects" description="줄을 펼치면 그 프로젝트에서 풀어야 했던 핵심 문제가 보입니다.">프로젝트</SectionHead>
		<div id="project-list">{projects.map((project) => <article key={project.number} className={`project-row${open === project.number ? " open" : ""}`}
			onPointerEnter={(event) => {
				if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
				clearTimeout(hoverTimer.current); hoverTimer.current = setTimeout(() => setOpen(project.number), 120);
			}} onPointerLeave={() => clearTimeout(hoverTimer.current)}>
			<button className="project-toggle" type="button" aria-expanded={open === project.number} aria-controls={`project-panel-${project.number}`}
				onClick={() => setOpen((current) => current === project.number ? null : project.number)}>
				<span className="number">{project.number}</span><span className="project-meta">{project.meta}</span><span className="project-title">{project.title}</span><Icon name="arrow" />
			</button><ProjectPanel project={project} open={open === project.number} onDetail={onDetail} />
		</article>)}</div>
	</div></section>;
}
