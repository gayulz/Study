import { Icon } from "../shared/Icon.tsx";
import { SectionKicker } from "../shared/SectionHead.tsx";

export function Contact() {
	return <section id="contact" className="section"><div className="container">
		<SectionKicker number="07" label="Contact" />
		<div className="contact-grid reveal"><div><h2 className="contact-title">연락 주세요</h2><p className="contact-copy">채용 제안이나 프로젝트에 관한 질문은 메일로 보내 주세요.</p></div>
			<a className="mail-button" id="mail-button" href="mailto:gayulz@kakao.com" onPointerMove={(event) => {
				if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
				const box = event.currentTarget.getBoundingClientRect();
				event.currentTarget.style.transform = `translate(${(event.clientX - (box.left + box.width / 2)) * .35}px, ${(event.clientY - (box.top + box.height / 2)) * .35}px)`;
			}} onPointerLeave={(event) => { event.currentTarget.style.transform = ""; }}>메일 보내기<Icon name="arrow" /></a>
		</div>
		<div className="contact-links"><a className="text-link" href="https://github.com/gayulz" target="_blank" rel="noopener noreferrer">GitHub<Icon name="arrow" /></a><a className="text-link" href="https://yurizzy.tistory.com/" target="_blank" rel="noopener noreferrer">기술 블로그<Icon name="arrow" /></a></div>
	</div></section>;
}
