import type { MouseEvent } from "react";
import type { ProjectDetail, RecordStep } from "../../data/detail.ts";
import { scrollToSection } from "../../hooks/useProgress.ts";
import { ProjectArt } from "../shared/ProjectArt.tsx";
import { Icon } from "../shared/Icon.tsx";

export function DetailIntro({ detail, reduced }: { detail: ProjectDetail; reduced: boolean }) {
	const next = detail.demo ? "demo" : "records";
	return <section id="detail-intro" className="detail-hero"><div className="container">
		<div className="detail-cover">
			<div>
				<p className="detail-eyebrow">{detail.number} / {detail.kind}</p>
				<h1>{detail.title}</h1>
				<p className="detail-subtitle">{detail.subtitle}</p>
				<button className="button" type="button" onClick={() => scrollToSection(next, "detail-intro", reduced)}>
					{detail.demo ? "시연 보기" : "문제 해결 기록 보기"}<Icon name="arrow" />
				</button>
			</div>
			<ProjectArt number={detail.number} />
		</div>
		<dl className="detail-meta">{detail.meta.map(([term, value]) => <div className="meta-item" key={term}><dt className="label">{term}</dt><dd>{value}</dd></div>)}</dl>
		<div className="detail-overview">{detail.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
		{detail.links.length > 0 && <div className="detail-links">{detail.links.map(([label, href]) => <a className="text-link" key={href} href={href} target="_blank" rel="noopener noreferrer">{label}<Icon name="arrow" /></a>)}</div>}
	</div></section>;
}

function RecordStepView({ step }: { step: RecordStep }) {
	return <div className={`record-step${step.label === "결과" ? " result" : ""}`}>
		{step.label && <span className="record-label">{step.label}</span>}
		{step.comparison ? <div><p>{step.text}</p><div className="comparison"><div><strong>{step.comparison[0]}</strong></div><div><strong>{step.comparison[1]}</strong></div><small>{step.comparison[2]}</small></div></div> : <p>{step.text}</p>}
	</div>;
}

export function Records({ detail }: { detail: ProjectDetail }) {
	return <section id="records" className="section alt"><div className="container">
		<div className="detail-heading reveal"><span className="label">Records</span><h2 id="records-heading">{detail.recordsTitle}</h2></div>
		{detail.records.map((record, index) => <article className="record reveal" key={record.title}><div className="record-heading"><span className="number">{String(index + 1).padStart(2, "0")}</span><h3>{record.title}</h3></div><div>
			{record.steps.map((step) => <RecordStepView key={step.text} step={step} />)}
		</div></article>)}
	</div></section>;
}

export function Results({ detail, onHome }: { detail: ProjectDetail; onHome: (event: MouseEvent<HTMLAnchorElement>) => void }) {
	return <section id="results" className="section"><div className="container">
		<div className="detail-heading reveal"><span className="label">Results</span><h2 id="results-heading">{detail.resultsTitle}</h2></div>
		<ol className="results-list">{detail.results.map((result) => <li key={result}><span>{result}</span></li>)}</ol>
		<a className="back-projects text-link" href="#/" data-route="home" onClick={onHome}>프로젝트 목록으로<Icon name="arrow" /></a>
	</div></section>;
}
