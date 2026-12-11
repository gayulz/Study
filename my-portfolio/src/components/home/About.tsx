import { strengths } from "../../data/home.ts";
import { Pills, SectionHead } from "../shared/SectionHead.tsx";

export function About() {
	return <section id="about" className="section"><div className="container">
		<SectionHead number="01" label="About">문제를 끝까지<br />따라가는 방식</SectionHead>
		<div className="strength-list">{strengths.map((item) => <article className="strength-row reveal" key={item.number}>
			<span className="number">{item.number}</span><div><h3>{item.title}</h3>{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
			<Pills items={item.pills} />
		</article>)}</div>
	</div></section>;
}
