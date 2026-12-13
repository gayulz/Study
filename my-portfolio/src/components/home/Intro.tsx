import { heroLead } from "../../data/home.ts";
import { scrollToSection } from "../../hooks/useProgress.ts";
import { Icon } from "../shared/Icon.tsx";

const portrait = {
	src: "/image/portrait-hero.webp",
	srcSet: "/image/portrait-hero-540.webp 540w, /image/portrait-hero.webp 1079w",
	sizes: "(max-width: 720px) 90vw, (max-aspect-ratio: 1/1) 70vw, 48vw", width: 1079, height: 1700,
};

/* 타원의 기울기와 폭을 조금씩 달리해 인물 뒤에 꼬이는 선을 만든다. */
const contours = Array.from({ length: 36 }, (_, i) => (
	<ellipse key={i} cx="400" cy="400" rx={382 - i * 2.6} ry={138 + i * 2.2} transform={`rotate(${-42 + i * 1.92} 400 400)`} />
));

export function Intro({ reduced }: { reduced: boolean }) {
	return <section id="intro" className="intro" onPointerMove={(event) => {
		if (reduced || event.pointerType !== "mouse") return;
		const tilt = (event.clientX / window.innerWidth - .5) * 28;
		event.currentTarget.style.setProperty("--tilt", `${tilt.toFixed(1)}deg`);
	}} onPointerLeave={(event) => event.currentTarget.style.removeProperty("--tilt")}>
		<div className="container intro-inner">
			<div className="intro-copy">
				<p className="intro-role">Backend Developer<span>Java / Spring Boot</span></p>
				<h1 className="intro-name" lang="en" aria-label="Gayul Kim, 김가율">
					<span className="name-word">Gayul</span>{" "}
					<span className="name-word"><i>Kim</i><span className="name-dot" aria-hidden="true" /></span>
					<span className="name-ko" lang="ko">김가율</span>
				</h1>
				<p className="intro-lead">{heroLead}</p>
				<div className="intro-actions">
					<a className="button" href="#projects" onClick={(event) => {
						event.preventDefault();
						scrollToSection("projects", "intro", reduced);
					}}>프로젝트 보기<Icon name="arrow" /></a>
					<a className="text-link" href="https://github.com/gayulz" target="_blank" rel="noopener noreferrer">GitHub<Icon name="arrow" /></a>
				</div>
			</div>
			<div className="intro-figure">
				<svg aria-hidden="true" className="contours" viewBox="0 0 800 800" fill="none" stroke="currentColor">{contours}</svg>
				<img className="intro-portrait" {...portrait} alt="김가율 인물 사진" decoding="async" fetchPriority="high" />
			</div>
			<button className="intro-scroll" type="button" onClick={() => scrollToSection("experience", "intro", reduced)} aria-label="회사 경력으로 스크롤">
				<Icon name="up" />Scroll down
			</button>
		</div>
	</section>;
}
