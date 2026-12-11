import { repositories } from "../../data/repositories.ts";
import { Icon } from "../shared/Icon.tsx";
import { SectionHead } from "../shared/SectionHead.tsx";

export function Github() {
	return <section id="github" className="section paper"><div className="container">
		<SectionHead number="06" label="GitHub">GitHub</SectionHead>
		<div className="repo-grid" id="repo-grid">{repositories.map((repo) => <a className="repo" key={repo.name} href={`https://github.com/gayulz/${encodeURIComponent(repo.name)}`} target="_blank" rel="noopener noreferrer">
			<h3>{repo.name}</h3>{repo.description && <p className="repo-description">{repo.description}</p>}
			<div className="repo-meta"><span><i className="language-dot" aria-hidden="true" />{repo.language}</span><span aria-label={`별 ${repo.stars}개`}><Icon name="star" />{repo.stars}</span><span aria-label={`포크 ${repo.forks}개`}><Icon name="fork" />{repo.forks}</span><span>{repo.updated}</span></div>
		</a>)}</div>
		<a className="text-link repo-more" href="https://github.com/gayulz" target="_blank" rel="noopener noreferrer">GitHub에서 전체 보기<Icon name="arrow" /></a>
	</div></section>;
}
