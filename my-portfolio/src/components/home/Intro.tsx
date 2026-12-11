import { heroLead, heroSupport } from "../../data/home.ts";

const portrait = { src: "/image/portrait-hero.webp", srcSet: "/image/portrait-hero-540.webp 540w, /image/portrait-hero.webp 1079w", sizes: "(max-width: 640px) 100vw, 68vw", width: 1079, height: 1700 };
/* 큰 이름의 두 단어. 진한 이름과 그 위의 테두리 사본이 같은 모양을 쓴다. */
const nameWords = <><span className="name-word"><span>Gayul</span></span><span className="name-word"><span>Kim</span></span></>;

export function Intro() {
	return <section id="intro" className="intro">
		<div className="container intro-inner">
			<p className="intro-role">Backend Developer<br /><span>Java, Spring Boot</span></p>
			<div className="intro-copy"><p className="intro-lead">{heroLead}</p><p className="small">{heroSupport}</p></div>
			<h1 className="intro-name">{nameWords}</h1>
			{/* 인물 위에서만 드러나는 이름 테두리. 화면 낭독기에는 이름을 한 번만 읽힌다. */}
			<div className="intro-name intro-name-outline" aria-hidden="true">{nameWords}</div>
		</div>
		<div className="intro-figure">
			<img className="intro-portrait" {...portrait} alt="김가율 인물 사진" decoding="async" fetchPriority="high" />
		</div>
	</section>;
}
