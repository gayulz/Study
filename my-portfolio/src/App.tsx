import { About } from "./components/home/About.tsx";
import { Education, Experience } from "./components/home/Background.tsx";
import { Contact } from "./components/home/Contact.tsx";
import { Github } from "./components/home/Github.tsx";
import { Intro } from "./components/home/Intro.tsx";
import { Projects } from "./components/home/Projects.tsx";
import { Skills } from "./components/home/Skills.tsx";
import { Demo } from "./components/detail/Demo.tsx";
import { DetailIntro, Records, Results } from "./components/detail/DetailContent.tsx";
import { IconSymbols } from "./components/shared/Icon.tsx";
import { Topbar } from "./components/shared/Topbar.tsx";
import { projectDetails } from "./data/detail.ts";
import { useCinema } from "./hooks/useCinema.ts";
import { useMagnet } from "./hooks/useMagnet.ts";
import { useIntro } from "./hooks/useIntro.ts";
import { useReducedMotion } from "./hooks/useMotion.ts";
import { usePageEffects } from "./hooks/usePageEffects.ts";
import { useRoute } from "./hooks/useRoute.ts";

export default function App() {
	const reduced = useReducedMotion();
	const intro = useIntro(reduced);
	const route = useRoute(reduced);
	const locked = intro.loading || !!route.curtain;
	usePageEffects(route.route, locked);
	useCinema(route.view, reduced);
	/* 상세 화면은 열 때마다 새로 만들어 시연이 첫 시나리오부터 다시 재생되게 한다. */
	const detail = route.view === "detail" ? projectDetails[route.route] : undefined;
	useMagnet(route.view, reduced, detail);
	const curtainTarget = route.curtain?.target;
	const curtainDetail = curtainTarget && curtainTarget !== "home" ? projectDetails[curtainTarget] : undefined;
	return <>
		<IconSymbols />
		<div id="loading" className={`loading${intro.leaving ? " leaving" : ""}`} hidden={!intro.loading} aria-hidden="true"><div className="loading-word">Gayul <i>Kim</i></div></div>
		<div id="curtain" className={`curtain${route.curtain ? ` ${route.curtain.phase}` : ""}`} aria-hidden="true"><div className="curtain-label"><span className="number" id="curtain-number" hidden={!curtainDetail}>{curtainDetail?.number}</span><span className="curtain-title" id="curtain-title">{curtainDetail ? curtainDetail.title : "Projects"}</span></div></div>
		<div id="interaction-shield" className="interaction-shield" hidden={!locked} aria-hidden="true" />
		<Topbar view={route.view} detail={detail} reduced={reduced} locked={locked} onHome={route.home} />
		<main id="home-view" hidden={route.view !== "home"} inert={locked}><Intro reduced={reduced} /><div className="cinema" id="cinema"><Experience /><div className="cinema-runway" aria-hidden="true" /><div className="snap-mark snap-intro" aria-hidden="true" /><div className="snap-mark snap-experience" aria-hidden="true" /></div><Projects onDetail={route.detail} /><About /><Skills /><Education /><Github /><Contact /></main>
		<footer className="site-footer" id="home-footer" hidden={route.view !== "home"} inert={locked}><div className="container">© 2026 Gayul Kim</div></footer>
		{detail && <main id="detail-view" key={route.route} inert={locked}><DetailIntro detail={detail} reduced={reduced} />{detail.demo && <Demo demo={detail.demo} reduced={reduced} />}<Records detail={detail} /><Results detail={detail} onHome={route.homeLink} /></main>}
		{detail && <footer className="site-footer" id="detail-footer" inert={locked}><div className="container">© 2026 Gayul Kim</div></footer>}
	</>;
}
