import { education, experienceIntro, priorWork, timeline } from "../../data/home.ts";
import { SectionHead } from "../shared/SectionHead.tsx";

export function Experience() {
	return <section id="experience" className="section alt"><div className="container">
		<SectionHead number="04" label="Experience">경력</SectionHead>
		<div className="experience-intro reveal"><div><h3>(주)포커스원 그룹사 운영팀</h3><p className="small">{experienceIntro}</p></div><p>S그룹 약 11만 명(가입 임직원 기준)이 사용하는 사내 모바일 앱스토어 및 통합 인증 플랫폼의 백엔드를 개발하고 운영합니다.</p></div>
		{timeline.map((item) => <div className="timeline-row reveal" key={item.date}><span className="timeline-date">{item.date}</span><p>{item.description}</p></div>)}
		<p className="prior-work">{priorWork}</p>
	</div></section>;
}

export function Education() {
	return <section id="education" className="section"><div className="container">
		<SectionHead number="05" label="Education">학력, 교육, 자격</SectionHead>
		{education.map((item) => <div className="education-row reveal" key={item.description}><span className="number">{item.category}</span><p>{item.description}</p><time>{item.date}</time></div>)}
	</div></section>;
}
