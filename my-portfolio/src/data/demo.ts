export type Point = [number, number];
export interface Step {
	id: string; title: string; link: string; from: string; to: string;
	packet: string; desc: string; check: string; outcome: "pass" | "blocked";
	reverse?: boolean;
}
export interface Scenario { id: string; title: string; description: string; steps: Step[] }
export interface SceneNode { id: string; kind: string; label: string; sub: string; at: Point }
export interface SceneLink { id: string; from: string; to: string; via: Point[] }
/* 한 프로젝트의 시연. 회사 프로젝트는 보안상 시연을 두지 않고, 개인 프로젝트만 공개 자료와 저장소에서 확인한 사실로 시연을 둔다. */
export interface DemoData {
	heading: string; label: string; sceneLabel: string; checkLabel: string;
	nodes: SceneNode[]; links: SceneLink[]; scenarios: Scenario[];
}

const step = (id: string, title: string, link: string, from: string, to: string, packet: string, desc: string, check: string, outcome: Step["outcome"] = "pass", reverse = false): Step => ({ id, title, link, from, to, packet, desc, check, outcome, reverse });

const hubSteps = {
	collect: step("collect", "매시 수집", "source-collector", "작업 원천", "수집기", "수집", "PC의 작업 기록과 AI 대화 원문을 매시 훑습니다.", "원천은 읽기만 하고 고치지 않음"),
	note: step("note", "노트 기록", "collector-vault", "수집기", "노트 볼트", "노트", "1차로 정리한 기록을 정해진 위치의 노트로 남깁니다.", "정해진 위치에만 씀"),
	index: step("index", "색인", "vault-search", "노트 볼트", "검색 엔진", "색인", "노트를 조각내 Lucene(Nori 한국어 분석기)으로 색인하고 로컬 임베딩(bge-m3)을 만듭니다.", "비밀 노트는 읽지 않음"),
	query: step("query", "기억 검색", "search-agents", "AI 도구", "검색 엔진", "검색", "여러 AI 도구가 같은 검색 도구 하나로 기억을 찾습니다.", "개인 노트 결과만 돌려줌", "pass", true),
	answer: step("answer", "결과 합치기", "search-agents", "검색 엔진", "AI 도구", "RRF", "BM25 점수와 의미 검색 순위를 RRF로 섞어 돌려줍니다.", "임베딩은 로컬에서만 계산"),
	implement: step("implement", "구현", "agents-verify", "AI 도구", "기계 검증", "변경", "구현 AI가 작업 가지에서 만든 변경을 넘깁니다.", "작업 가지 밖은 건드리지 않음"),
	review: step("review", "독립 검토", "agents-verify", "기계 검증", "AI 도구", "검토", "구현에 쓰지 않은 다른 AI가 같은 변경을 독립 검토합니다.", "구현 AI와 검토 AI 분리", "pass", true),
	apply: step("apply", "기계 검증과 반영", "verify-source", "기계 검증", "작업 원천", "반영", "관련 시험을 통과한 변경만 사람이 읽고 작업 폴더에 반영합니다.", "시험 통과와 사람 확인 뒤에만 반영"),
};
const blogSteps = {
	pick: step("pick", "소재 채택", "news-pipeline", "뉴스 소재", "원고 파이프라인", "소재", "사람이 큐에서 고른 소재만 원고 작업을 시작합니다.", "고른 소재만 진행"),
	draft: step("draft", "초안", "pipeline-local", "원고 파이프라인", "로컬 LLM", "초안", "초안은 로컬 LLM(gemma4)으로 먼저 씁니다.", "외부로 나가는 데이터를 줄임"),
	fact: step("fact", "사실 확인", "news-pipeline", "원고 파이프라인", "뉴스 소재", "대조", "초안의 수치와 날짜를 원문 기사와 대조합니다.", "원문과 다르면 다음 단계로 넘기지 않음", "pass", true),
	gate: step("gate", "형식 게이트", "pipeline-state", "원고 파이프라인", "상태 DB", "게이트", "제목, 요약, 소제목 게이트를 값비싼 윤문보다 먼저 돌리고 결과를 상태로 남깁니다.", "게이트를 통과해야 윤문으로 넘어감"),
	polish: step("polish", "윤문", "pipeline-local", "원고 파이프라인", "로컬 LLM", "윤문", "게이트를 통과한 원고의 문장을 다듬습니다.", "마지막 통과본 보존"),
	stage: step("stage", "임시저장", "pipeline-editor", "원고 파이프라인", "블로그 편집기", "임시저장", "브라우저 자동화로 블로그 편집기에 임시저장까지만 합니다. 공개 발행 버튼은 사람이 누릅니다.", "저장 직전에 결과 불확실 상태를 먼저 기록"),
};
const settleSteps = {
	https: step("https", "HTTPS 접속", "client-proxy", "관리자 화면", "Nginx", "HTTPS", "80 포트 요청은 443으로 돌리고 HTTPS로만 받습니다.", "HTTP 요청은 HTTPS로 리다이렉트"),
	request: step("request", "정산 요청", "client-app", "관리자 화면", "SettleTree 서버", "정산 요청", "대리점 사용자가 정산을 요청합니다.", "로그인 사용자의 권한(Spring Security)"),
	save: step("save", "요청 저장", "app-db", "SettleTree 서버", "PostgreSQL", "PENDING", "요청을 PENDING 상태, 승인 단계 1로 저장합니다.", "없음"),
	agency: step("agency", "대리점 관리자 승인", "client-app", "관리자 화면", "SettleTree 서버", "1단계 승인", "PENDING을 AGENCY_APPROVED로 넘깁니다.", "현재 승인 단계와 승인자 조직 레벨이 맞는지"),
	branch: step("branch", "지사 관리자 승인", "client-app", "관리자 화면", "SettleTree 서버", "2단계 승인", "AGENCY_APPROVED를 BRANCH_APPROVED로 넘깁니다.", "현재 승인 단계와 승인자 조직 레벨이 맞는지"),
	hq: step("hq", "본사 최종 승인", "client-app", "관리자 화면", "SettleTree 서버", "최종 승인", "BRANCH_APPROVED를 COMPLETED로 넘깁니다.", "현재 승인 단계와 승인자 조직 레벨이 맞는지"),
	split: step("split", "분배 내역 계산", "app-db", "SettleTree 서버", "PostgreSQL", "분배", "DFS로 조직 트리를 돌며 요율대로 나눕니다. 모든 노드에서 내림하고, 남은 낙전은 본사(루트)에 귀속합니다.", "원금과 분배금 합계 일치"),
};

export const hubDemo: DemoData = {
	heading: "작업 기록이 AI의 기억이 되기까지", label: "ai-hub 흐름 시연", sceneLabel: "작업 원천, 수집기, 노트 볼트, 검색 엔진, AI 도구, 기계 검증 사이의 흐름", checkLabel: "확인하는 것",
	nodes: [
		{ id: "source", kind: "device", label: "작업 원천", sub: "AI 대화 기록, 작업 폴더", at: [0, 0] },
		{ id: "collector", kind: "server", label: "수집기", sub: "매시 실행, 원천은 읽기만", at: [5, 0] },
		{ id: "vault", kind: "database", label: "노트 볼트", sub: "작업 기록 노트", at: [10, 0] },
		{ id: "search", kind: "gateway", label: "검색 엔진", sub: "BM25와 로컬 임베딩, RRF", at: [10, 7] },
		{ id: "agents", kind: "messenger", label: "AI 도구", sub: "구현 AI, 검토 AI", at: [5, 7] },
		{ id: "verify", kind: "server", label: "기계 검증", sub: "관련 시험, 격리 실행", at: [0, 7] },
	],
	links: [
		{ id: "source-collector", from: "source", to: "collector", via: [] },
		{ id: "collector-vault", from: "collector", to: "vault", via: [] },
		{ id: "vault-search", from: "vault", to: "search", via: [] },
		{ id: "search-agents", from: "search", to: "agents", via: [] },
		{ id: "agents-verify", from: "agents", to: "verify", via: [] },
		{ id: "verify-source", from: "verify", to: "source", via: [] },
	],
	scenarios: [
		{ id: "memory", title: "기록에서 검색까지", description: "PC의 작업 기록이 노트가 되고 AI 도구의 검색 결과로 돌아오는 과정", steps: [hubSteps.collect, hubSteps.note, hubSteps.index, hubSteps.query, hubSteps.answer] },
		{ id: "change", title: "AI 변경이 반영되기까지", description: "구현 AI의 변경이 독립 검토와 기계 검증을 거쳐 사람에게 반영되는 과정", steps: [hubSteps.implement, hubSteps.review, hubSteps.apply] },
		{ id: "isolate", title: "시험이 실제 저장소를 건드리면", description: "시험 안의 git 명령이 실제 저장소 설정에 쓰려고 함", steps: [hubSteps.implement, step("isolate-block", "시험이 실제 저장소를 건드리면", "verify-source", "기계 검증", "작업 원천", "git 명령", "시험 안의 git 명령이 실제 저장소 설정에 쓰려고 합니다.", "하위 프로세스 환경에서 GIT_ 변수를 지워 실제 저장소에 닿지 않음", "blocked")] },
		{ id: "company", title: "회사 노트 조회", description: "AI 도구가 회사 노트까지 찾으려고 함", steps: [step("company-block", "회사 노트 조회", "search-agents", "AI 도구", "검색 엔진", "회사 노트", "AI 도구가 회사 노트까지 찾으려고 합니다.", "기본 설정에서는 거부(403)하고 개인 노트만 돌려줌", "blocked", true)] },
	],
};

export const blogDemo: DemoData = {
	heading: "소재가 임시저장 원고가 되기까지", label: "블로그 원고 파이프라인 시연", sceneLabel: "뉴스 소재, 원고 파이프라인, 상태 DB, 로컬 LLM, 클라우드 LLM, 블로그 편집기 사이의 흐름", checkLabel: "확인하는 것",
	nodes: [
		{ id: "news", kind: "messenger", label: "뉴스 소재", sub: "소재 후보, 사람이 고름", at: [-2, 4] },
		{ id: "pipeline", kind: "server", label: "원고 파이프라인", sub: "상태 기계(DB 상태 전이)", at: [5, 4] },
		{ id: "state", kind: "database", label: "상태 DB", sub: "SQLite, 단계와 실패 원인", at: [7, -3] },
		{ id: "local", kind: "server", label: "로컬 LLM", sub: "Ollama gemma4, 먼저 사용", at: [11, 1] },
		{ id: "cloud", kind: "gateway", label: "클라우드 LLM", sub: "로컬이 실패할 때만", at: [11, 8] },
		{ id: "editor", kind: "device", label: "블로그 편집기", sub: "브라우저 자동화, 임시저장까지", at: [5, 11] },
	],
	links: [
		{ id: "news-pipeline", from: "news", to: "pipeline", via: [] },
		{ id: "pipeline-state", from: "pipeline", to: "state", via: [[5, -3]] },
		{ id: "pipeline-local", from: "pipeline", to: "local", via: [[10, 4], [10, 1]] },
		{ id: "pipeline-cloud", from: "pipeline", to: "cloud", via: [[11, 4]] },
		{ id: "pipeline-editor", from: "pipeline", to: "editor", via: [] },
	],
	scenarios: [
		{ id: "normal", title: "소재에서 임시저장까지", description: "고른 소재가 초안, 사실 확인, 형식 게이트, 윤문을 거쳐 임시저장되는 과정", steps: [blogSteps.pick, blogSteps.draft, blogSteps.fact, blogSteps.gate, blogSteps.polish, blogSteps.stage] },
		{ id: "fallback", title: "로컬 LLM이 실패하면", description: "로컬 초안이 실패했을 때만 클라우드로 넘기는 과정", steps: [blogSteps.pick, step("local-fail", "로컬 초안 실패", "pipeline-local", "원고 파이프라인", "로컬 LLM", "초안", "로컬 LLM 초안이 실패합니다.", "실패 원인을 기록", "blocked"), step("cloud", "클라우드로 넘김", "pipeline-cloud", "원고 파이프라인", "클라우드 LLM", "초안", "로컬이 실패했을 때만 클라우드 LLM으로 넘깁니다.", "로컬 실패 때만 사용")] },
		{ id: "resume", title: "재기동으로 멈추면", description: "멈춘 원고를 마지막 통과 단계에서 다시 이어 가는 과정", steps: [step("stop", "작업 중단", "pipeline-local", "원고 파이프라인", "로컬 LLM", "윤문", "윤문 중에 재기동이나 시간 초과로 작업이 멈춥니다.", "실패 원인을 상태 DB에 기록", "blocked"), step("read-state", "상태 읽기", "pipeline-state", "상태 DB", "원고 파이프라인", "상태", "DB에 남은 상태 전이로 마지막 통과 단계를 찾습니다.", "마지막 통과본 보존", "pass", true), step("continue", "이어서 윤문", "pipeline-local", "원고 파이프라인", "로컬 LLM", "윤문", "실패한 가장 가까운 단계에서 다시 이어 갑니다.", "처음부터 다시 만들지 않음"), blogSteps.stage] },
		{ id: "mismatch", title: "사실이 다르면", description: "초안의 수치나 날짜가 원문과 다름", steps: [blogSteps.pick, blogSteps.draft, step("fact-block", "사실이 다르면", "news-pipeline", "원고 파이프라인", "뉴스 소재", "대조", "초안의 수치나 날짜가 원문과 다릅니다.", "다음 단계로 넘기지 않고 실패 원인을 남김", "blocked", true)] },
	],
};

export const settleDemo: DemoData = {
	heading: "정산 요청이 승인되고 나뉘기까지", label: "SettleTree 정산 흐름 시연", sceneLabel: "관리자 화면, Nginx, SettleTree 서버, PostgreSQL, RabbitMQ 사이의 흐름", checkLabel: "서버가 확인하는 것",
	nodes: [
		{ id: "client", kind: "device", label: "관리자 화면", sub: "대리점, 지사, 본사 관리자", at: [5, 11] },
		{ id: "proxy", kind: "gateway", label: "Nginx", sub: "HTTPS, 80 → 443", at: [5, 7.5] },
		{ id: "app", kind: "server", label: "SettleTree 서버", sub: "Spring Security, 승인 단계 검사", at: [5, 3] },
		{ id: "db", kind: "database", label: "PostgreSQL", sub: "조직 트리, 정산 요청", at: [11, 3] },
		{ id: "mq", kind: "messenger", label: "RabbitMQ", sub: "정산 요청 큐", at: [9, -2] },
	],
	links: [
		{ id: "client-proxy", from: "client", to: "proxy", via: [] },
		{ id: "client-app", from: "client", to: "app", via: [] },
		{ id: "app-db", from: "app", to: "db", via: [] },
		{ id: "app-mq", from: "app", to: "mq", via: [[5, -2]] },
	],
	scenarios: [
		{ id: "approve", title: "요청부터 최종 승인까지", description: "대리점의 정산 요청이 대리점, 지사, 본사 순서로 승인되는 과정", steps: [settleSteps.https, settleSteps.request, settleSteps.save, settleSteps.agency, settleSteps.branch, settleSteps.hq, settleSteps.split] },
		{ id: "skip", title: "단계를 건너뛴 승인", description: "대리점 승인 전인 요청을 지사 관리자가 승인하려고 함", steps: [settleSteps.request, step("skip-block", "단계를 건너뛴 승인", "client-app", "관리자 화면", "SettleTree 서버", "2단계 승인", "대리점 승인 전인 요청을 지사 관리자가 승인하려고 합니다.", "승인 단계와 조직 레벨이 맞지 않아 거부", "blocked")] },
		{ id: "rate", title: "상위보다 높은 수수료율", description: "상위 조직보다 높은 수수료율로 하위 조직을 추가하려고 함", steps: [settleSteps.https, step("rate-block", "상위보다 높은 수수료율", "client-app", "관리자 화면", "SettleTree 서버", "조직 추가", "상위 조직보다 높은 수수료율로 하위 조직을 추가하려고 합니다.", "하위 요율이 상위 요율보다 크면 거부", "blocked")] },
		{ id: "queue", title: "큐로 들어온 정산 계산", description: "RabbitMQ 큐의 정산 요청을 받아 분배를 계산하는 과정", steps: [step("consume", "메시지 수신", "app-mq", "RabbitMQ", "SettleTree 서버", "정산 요청", "큐의 정산 요청을 @RabbitListener가 받습니다.", "요청 흐름과 계산을 분리", "pass", true), step("tree", "트리 조회", "app-db", "SettleTree 서버", "PostgreSQL", "fetch join", "루트와 하위 노드를 QueryDSL fetch join으로 함께 읽습니다.", "N+1 쿼리 방지"), settleSteps.split] },
	],
};
