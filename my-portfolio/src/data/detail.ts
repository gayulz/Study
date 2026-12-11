import { blogDemo, hubDemo, settleDemo, type DemoData } from "./demo.ts";

/* 기록 한 단계. 이름표가 없으면 문장만, comparison 이 있으면 결과 아래에 전후 비교 상자를 둔다. */
export interface RecordStep { label?: string; text: string; comparison?: [string, string, string] }
export interface ProjectRecord { title: string; steps: RecordStep[] }
export interface ProjectDetail {
	number: string; kind: string; title: string; subtitle: string;
	meta: [string, string][]; overview: string[]; links: [string, string][];
	demo: DemoData | null;
	recordsTitle: string; records: ProjectRecord[];
	resultsTitle: string; results: string[];
}

export const projectDetails: Record<string, ProjectDetail> = {
	"login-2fa": {
		number: "01", kind: "회사 프로젝트", title: "통합 로그인 플랫폼", subtitle: "비밀번호 재설정과 로그인 2차 인증(2FA) 신규 개발",
		meta: [["Period", "2026.06 ~ 2026.08, 2026.08.20 상용 배포 완료"], ["Team", "백엔드 1인 전담 (모바일 앱팀, QA와 협업)"], ["Role", "설계, 구현, 단위 테스트, 보안 검증, 배포 계획 수립, 상용 배포, 배포 후 감사"], ["Technology", "Java 17, Spring Boot 3.3.2, Spring Security, JPA, MyBatis, MariaDB, JUnit 5, Mockito, Gradle(멀티모듈), Linux(폐쇄망)"]],
		overview: ["그룹 임직원이 사용하는 통합 로그인 및 본인확인 플랫폼에서, 관계사 임직원 대상 비밀번호 재설정 전체 흐름과 전 관계사 대상 로그인 2차 인증(2FA)을 새로 개발했습니다.", "앱, 웹뷰, 브라우저 3개 진입 채널을 단일 서버 흐름으로 통합하고 그룹 인증 게이트웨이(AD)와 실제로 연동했습니다. 신규 Java 클래스 24종, 약 8,600라인(테스트 포함)입니다."],
		links: [],
		/* 회사 시스템의 내부 흐름은 보안상 시연으로 공개하지 않는다. */
		demo: null,
		recordsTitle: "문제 해결 기록",
		records: [
			{ title: "마스킹 정규식의 ReDoS", steps: [{ label: "문제", text: "로그 3채널에 흩어진 비밀번호류 마스킹을 유틸 하나로 합치던 중, 기존 정규식이 로컬에서 48KB 입력 하나에 2.6초가 걸리는 것을 확인했습니다." }, { label: "원인", text: "반복 범위에 상한이 없는 패턴이었습니다. 로그를 남길 때마다 도는 코드라 긴 요청 하나가 응답 전체를 붙잡을 수 있었습니다." }, { label: "해결", text: "반복 범위에 상한을 두는 방식으로 패턴을 고쳤습니다." }, { label: "결과", text: "같은 입력이 로컬 측정 기준 0.63ms로 줄었습니다.", comparison: ["2.6초", "0.63ms", "로컬 48KB 입력 기준"] }] },
			{ title: "로그인해도 로그인 화면으로 돌아오는 문의", steps: [{ label: "문제", text: "상용에서 \"로그인해도 로그인 화면으로 되돌아온다\"는 문의가 들어왔습니다." }, { label: "원인", text: "http로 진입한 접속에서 Secure 쿠키가 전송되지 않아 새 세션이 발급되고 있었습니다. 미리 심어 둔 세션 소실 원인 판정 로그가 이 상황을 가리켰습니다." }, { label: "해결", text: "80 → 443 리다이렉트와 HSTS 대책을 수립했습니다." }, { label: "결과", text: "추정이 아닌 로그 증거로 원인을 확정했습니다." }] },
			{ title: "인증 게이트웨이 연동의 HTTP 400", steps: [{ label: "문제", text: "그룹 인증 게이트웨이 연동에서 HTTP 400 장애가 났습니다." }, { label: "원인", text: "프로토콜 불일치였습니다. curl로 요청을 그대로 재현해 확정했습니다." }, { label: "해결", text: "요청 방식을 맞춰 해결했습니다. 응답 코드별(성공, 오입력, 계정 잠김) 화면 라우팅 계약도 설계했습니다." }, { label: "결과", text: "게이트웨이의 비밀번호 변경 API와 실제 연동을 마쳤습니다." }] },
		],
		resultsTitle: "성과",
		results: ["2026.08.20 상용 배포", "익일 전수 감사에서 치명 및 중대 결함 0건, 롤백 없음", "단위 테스트 158개 신규 작성 (모듈 총 199개)", "OWASP 기준 자체 보안 점검에서 찾은 HIGH 등급 2건을 상용 전에 해결", "마스킹 ReDoS를 로컬 측정 기준 2.6초 → 0.63ms로 개선"],
	},
	"ai-hub": {
		number: "03", kind: "개인 프로젝트", title: "ai-hub", subtitle: "PC 작업 기록 수집과 AI 공유 검색",
		meta: [["Period", "2026.10.22 ~ 운영 중"], ["Team", "개인 프로젝트, 1인"], ["Role", "설계, 구현, 운영"], ["Technology", "Python(표준 라이브러리), Java 21, Spring Boot, Lucene(Nori 한국어 분석기), SQLite, Ollama(로컬 임베딩 bge-m3), launchd"]],
		overview: ["PC의 AI 대화 기록과 등록한 작업 저장소의 커밋을 매시 수집해 기록합니다. 여러 AI 도구가 같은 기억을 검색해 쓰도록 만든 개인 기억 시스템입니다.", "수집기는 AI 대화 기록과 작업 폴더를 읽기만 합니다. 정리한 노트는 검색 엔진이 색인합니다. 여러 AI 도구는 같은 검색 도구 하나로 이 기억을 찾습니다."],
		links: [],
		demo: hubDemo,
		recordsTitle: "핵심 문제와 구현",
		records: [
			{ title: "AI가 만든 결과를 어디까지 믿을지", steps: [{ text: "구현 AI와 독립 검토 AI를 분리했습니다. 구현 AI의 변경은 먼저 기계 검증(시험, 허용 경로, 500줄 제한)을 거칩니다." }, { text: "검토 AI는 읽기 전용으로 기계 검증 결과와 변경을 함께 봅니다. 둘 다 통과한 변경만 본 저장소에 반영합니다." }] },
			{ title: "하이브리드 검색 엔진", steps: [{ text: "Java, Spring Boot, Lucene으로 만들었습니다. 노트를 Nori 한국어 분석기로 색인합니다." }, { text: "BM25 검색 순위와 로컬 임베딩 의미 검색 순위를 RRF로 섞습니다." }] },
			{ title: "시험이 실제 저장소 설정을 덮어쓴 사고", steps: [{ label: "문제", text: "git 훅 안에서 돌린 시험이 실제 저장소 설정을 덮어썼습니다." }, { label: "원인", text: "훅이 넘긴 GIT_ 환경 변수가 시험의 하위 프로세스까지 그대로 전달되었습니다." }, { label: "해결", text: "git 훅과 관련 시험 실행기가 GIT_ 환경 변수를 지우고 시험을 띄우도록 고쳤습니다." }] },
		],
		resultsTitle: "규모",
		results: ["2026.10.22 시작, 운영 중", "커밋 900여 개", "자동 시험 4,400여 개"],
	},
	"blog-automation": {
		number: "04", kind: "개인 프로젝트", title: "블로그 운영 자동화", subtitle: "소재 발굴부터 초안, 검증, 임시저장까지",
		meta: [["Period", "2026.09.01 ~ 운영 중"], ["Team", "개인 프로젝트, 1인"], ["Role", "설계, 구현, 운영"], ["Technology", "Python, SQLite, 브라우저 자동화, Ollama(로컬 LLM gemma4), 클라우드 LLM"]],
		overview: ["뉴스 소재 발굴부터 초안, 형식 게이트, 윤문, 사실 확인, 임시저장까지 이어지는 원고 파이프라인입니다. 네이버 글은 임시저장까지만 하고 공개 발행 버튼은 사람이 누릅니다. 티스토리에는 사람이 승인한 글만 자동으로 공개합니다.", "원고의 단계는 DB 상태 전이로 남습니다. 멈춘 원고를 사람이 다시 진행할 때 초안 파일이 있으면 초안을 다시 쓰지 않고 게이트부터 이어 갑니다."],
		links: [],
		demo: blogDemo,
		recordsTitle: "핵심 문제와 구현",
		records: [
			{ title: "재기동과 시간 초과로 멈춰도 다시 이어 가게", steps: [{ text: "원고 파이프라인을 상태 기계(DB 상태 전이)로 설계했습니다. 고친 결과가 게이트를 깨면 직전 통과본으로 되돌립니다." }, { text: "재기동이나 AI 호출 시간 초과로 멈춘 원고는 감독기가 한 번 자동으로 다시 진행합니다. 윤문이나 검수 중에 멈췄으면 초안을 다시 쓰지 않고 게이트부터 이어 갑니다." }] },
			{ title: "윤문은 로컬 LLM을 먼저 씁니다", steps: [{ text: "윤문과 댓글 답글은 로컬 LLM(Ollama gemma4)을 먼저 씁니다. 로컬이 실패할 때만 클라우드 LLM으로 넘깁니다." }, { text: "초안, 사실 확인, 검수는 클라우드 LLM이 맡습니다." }] },
			{ title: "윤문과 검수 앞에 검사를 둡니다", steps: [{ text: "LLM을 쓰지 않는 형식 게이트와 사실 원장 수치 대조를 윤문과 검수 AI 호출보다 먼저 돌립니다." }, { text: "결과가 불확실한 저장은 자동으로 다시 하지 않습니다. 사람이 화면을 확인하도록 실패로 남깁니다." }] },
		],
		resultsTitle: "규모",
		results: ["2026.09.01 시작, 운영 중", "커밋 880여 개", "자동 시험 4,400여 개"],
	},
	settletree: {
		number: "05", kind: "개인 프로젝트", title: "SettleTree", subtitle: "계층형 정산 시스템",
		meta: [["Period", "2026.02 ~ 2026.05"], ["Team", "개인 프로젝트, 1인"], ["Role", "설계, 구현, 배포"], ["Technology", "Java 17, Spring Boot 3.3.2, Spring Security 6.x, Spring Data JPA, QueryDSL 5.0, RabbitMQ, PostgreSQL, Docker, Nginx"]],
		overview: ["본사, 지사, 대리점으로 이어지는 계층형 조직에서 정산 요청을 처리하고 승인 흐름을 전산화한 웹 애플리케이션입니다.", "하위 조직의 요청은 대리점, 지사, 본사 순서로 승인됩니다. 각 조직은 받은 금액에 자기 요율을 곱한 만큼 수수료로 가져갑니다. 남은 금액은 하위 조직에 똑같이 나눠 내려보냅니다."],
		links: [["GitHub 저장소", "https://github.com/gayulz/multi-level-fee"]],
		demo: settleDemo,
		recordsTitle: "기술적 도전과 해결",
		records: [
			{ title: "정산 정합성(낙전)", steps: [{ label: "문제", text: "수수료를 요율대로 나누면 소수점 아래 금액이 남아 원금과 분배금의 합이 어긋납니다." }, { label: "해결", text: "DFS로 트리를 돌며 모든 노드의 수수료를 내림(RoundingMode.FLOOR)으로 계산했습니다. 하위 조직에 똑같이 나누고 남은 자투리는 루트(본사) 몫에 더했습니다." }] },
			{ title: "1GB 메모리 서버", steps: [{ label: "문제", text: "무료 티어 서버(1/8 OCPU, 1GB RAM)에서 앱, DB, Nginx, RabbitMQ를 함께 띄우자 메모리가 모자랐습니다(OOM)." }, { label: "해결", text: "2GB 스왑 파일을 잡아 네 가지를 함께 돌릴 수 있게 했습니다." }] },
		],
		resultsTitle: "구성",
		results: ["GitHub Actions로 Oracle Cloud 무료 티어 서버에 배포하도록 구성했습니다.", "Docker와 Nginx(HTTPS, Certbot)로 배포 환경을 구성했습니다.", "정산 내역 목록은 역할(USER, ADMIN, SUPER_ADMIN)과 소속 조직(하위 조직 포함)에 따라 나눠 보여 줍니다."],
	},
};
