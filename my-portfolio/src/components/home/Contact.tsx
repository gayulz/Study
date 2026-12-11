import { Icon } from "../shared/Icon.tsx";
import { SectionHead } from "../shared/SectionHead.tsx";

export function Contact() {
	return <section id="contact" className="section"><div className="container">
		<SectionHead number="07" label="Contact">연락</SectionHead>
		<div className="contact-grid reveal"><div><p className="contact-title">함께 일할 이야기를 기다립니다</p><p className="contact-copy">운영 중인 시스템을 오래 가게 만드는 일에 관심이 있습니다.</p></div>
			<a className="mail-button" id="mail-button" href="mailto:gayulz@kakao.com" onPointerMove={(event) => {
				if (event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
				const box = event.currentTarget.getBoundingClientRect();
				event.currentTarget.style.transform = `translate(${(event.clientX - (box.left + box.width / 2)) * .35}px, ${(event.clientY - (box.top + box.height / 2)) * .35}px)`;
			}} onPointerLeave={(event) => { event.currentTarget.style.transform = ""; }}>메일 보내기<Icon name="arrow" /></a>
		</div>
		<div className="contact-links"><a className="text-link" href="https://github.com/gayulz" target="_blank" rel="noopener noreferrer">GitHub<Icon name="arrow" /></a><a className="text-link" href="https://yurizzy.tistory.com/" target="_blank" rel="noopener noreferrer">기술블로그<Icon name="arrow" /></a></div>
	</div></section>;
}
