import { aboutIntro, strengths } from "../../data/home.ts";
import { Pills, SectionHead } from "../shared/SectionHead.tsx";

export function About() {
	return <section id="about" className="section"><div className="container">
		<SectionHead number="01" label="About" description={aboutIntro}>제가 일하는 방식</SectionHead>
		<div className="strength-list">{strengths.map((item) => <article className="strength-row reveal" key={item.number}>
			<h3><span className="number">{item.number}</span>{item.title}</h3>
			<div>{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
			<Pills items={item.pills} />
		</article>)}</div>
	</div></section>;
}
