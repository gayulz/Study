import { education, experienceIntro, priorWork, timeline } from "../../data/home.ts";
import { SectionHead } from "../shared/SectionHead.tsx";

export function Experience() {
	return <section id="experience" className="section alt"><div className="container">
		<SectionHead number="01" label="Experience">회사 경력</SectionHead>
		<div className="experience-intro reveal"><div><h3>(주)포커스원 그룹사 운영팀</h3><p className="small">{experienceIntro}</p></div><p>사내 모바일 앱스토어의 관리자 화면과 사용자 화면을 개발합니다. 장애 문의가 들어오면 Apache 접근 로그와 DB 쿼리를 대조해 원인을 찾습니다.</p></div>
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
