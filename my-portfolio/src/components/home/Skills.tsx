import { marquee, skills } from "../../data/home.ts";
import { Pills, SectionHead } from "../shared/SectionHead.tsx";

export function Skills() {
	return <section id="skills" className="section alt"><div className="container">
		<SectionHead number="02" label="Skills">기술</SectionHead>
		<div className="skills-marquee reveal" aria-hidden="true"><div className="marquee-track">{[0, 1].map((copy) => <div className="marquee-group" key={copy}>{marquee.map((item) => <span key={item}>{item}</span>)}</div>)}</div></div>
		{skills.map((item) => <div className="skill-row reveal" key={item.title}><h3>{item.title}</h3><Pills items={item.pills} /></div>)}
	</div></section>;
}
