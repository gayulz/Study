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

const golfSteps = {
	query: step("query", "날짜와 지역 선택", "input-api", "검색 화면", "검색 API", "조건", "라운드 날짜와 지역을 선택합니다. 서버는 조회할 수 있는 날짜와 지역인지 확인합니다.", "날짜 범위와 지역 코드 확인"),
	fetch: step("fetch", "예약 사이트 조회", "api-sites", "검색 API", "예약 사이트", "조회", "선택한 지역을 각 사이트에서 쓰는 코드로 바꿔 동시에 조회합니다.", "사이트마다 최대 8초 대기"),
	map: step("map", "형식 통일", "sites-check", "예약 사이트", "공통 검증", "요금", "사이트마다 다른 시간과 금액 표기를 맞춥니다. 예를 들어 0740과 07:40은 같은 출발 시각입니다.", "시각은 시와 분, 금액은 원 단위로 변환"),
	prices: step("prices", "같은 시간의 두 요금", "check-merge", "공통 검증", "결과 정렬", "두 요금", "예시로 같은 골프장의 오전 7시 40분 요금이 한 곳은 89,000원이고 다른 곳은 85,000원입니다.", "출발 시각이 같아도 두 사이트의 요금을 모두 유지"),
	show: step("show", "가격 비교", "merge-view", "결과 정렬", "비교 화면", "가격순", "85,000원부터 두 가격을 보여 줍니다. 원하는 항목을 누르면 해당 예약 사이트로 이동합니다.", "가격별로 원래 사이트 링크 유지"),
};

export const golfDemo: DemoData = {
	heading: "여섯 곳의 요금을 한 화면에 모으기", label: "골캐너의 검색 처리 예시", sceneLabel: "검색 조건을 받은 API가 여러 예약 사이트를 조회하고 검증한 결과를 가격순으로 보여 주는 흐름", checkLabel: "처리 기준",
	nodes: [
		{ id: "input", kind: "device", label: "검색 화면", sub: "라운드 날짜와 지역", at: [0, 0] },
		{ id: "api", kind: "server", label: "검색 API", sub: "FastAPI, 비동기 조회", at: [5, 0] },
		{ id: "sites", kind: "gateway", label: "예약 사이트", sub: "사이트별 응답", at: [10, 0] },
		{ id: "check", kind: "server", label: "공통 검증", sub: "시간과 요금", at: [10, 7] },
		{ id: "merge", kind: "server", label: "결과 정렬", sub: "가격순, 시간순", at: [5, 7] },
		{ id: "view", kind: "device", label: "비교 화면", sub: "가격과 조회 상태", at: [0, 7] },
	],
	links: [
		{ id: "input-api", from: "input", to: "api", via: [] },
		{ id: "api-sites", from: "api", to: "sites", via: [] },
		{ id: "sites-check", from: "sites", to: "check", via: [] },
		{ id: "check-merge", from: "check", to: "merge", via: [] },
		{ id: "merge-view", from: "merge", to: "view", via: [] },
		{ id: "api-merge", from: "api", to: "merge", via: [] },
	],
	scenarios: [
		{ id: "compare", title: "같은 시간, 다른 요금", description: "같은 골프장의 같은 시각에 두 사이트가 다른 가격을 보낸 예시입니다.", steps: [
			golfSteps.query, golfSteps.fetch, golfSteps.map, golfSteps.prices, golfSteps.show,
		] },
		{ id: "unpriced", title: "0원으로 온 요금", description: "한 응답에 미공개 요금과 정상 요금이 섞여 있는 예시입니다.", steps: [
			golfSteps.query, golfSteps.fetch,
			step("zero", "미공개 요금 제외", "sites-check", "예약 사이트", "공통 검증", "0원", "요금을 공개하지 않은 항목에 0원이 들어왔습니다. 이 항목을 가격 비교에서 뺍니다.", "부킹 요금은 0원보다 커야 함", "blocked"),
			step("keep", "정상 요금 유지", "check-merge", "공통 검증", "결과 정렬", "정상가", "같은 응답에서 요금이 확인된 다른 티타임은 그대로 정렬합니다.", "개별 항목 단위로 검증"),
			step("visible", "최저가 표시", "merge-view", "결과 정렬", "비교 화면", "최저가", "실제로 요금이 나온 항목 중 가장 낮은 금액을 보여 줍니다.", "미공개 요금은 최저가 계산에서 제외"),
		] },
		{ id: "timeout", title: "일부 사이트 시간 초과", description: "세 곳에서 각각 12건, 0건, 시간 초과가 발생하도록 구성한 테스트 예시입니다.", steps: [
			golfSteps.query, golfSteps.fetch,
			step("late", "한 곳의 시간 초과", "api-sites", "예약 사이트", "검색 API", "시간 초과", "세 곳 중 한 곳에서 제한 시간 안에 응답이 오지 않습니다. 해당 사이트의 조회만 중단합니다.", "시간 초과와 정상 응답 0건을 따로 기록", "blocked", true),
			step("partial", "정상 응답 반영", "api-merge", "검색 API", "결과 정렬", "12건", "한 곳은 12건을 보냈고 다른 한 곳에는 조건에 맞는 티타임이 없습니다. 정상 요금 12건을 정렬합니다.", "성공한 사이트의 결과 유지"),
			step("status", "사이트별 상태 표시", "merge-view", "결과 정렬", "비교 화면", "상태", "티타임 목록과 함께 각 사이트에 12건, 0건, 조회 실패를 표시합니다.", "조회에 실패하면 다시 시도 버튼 표시"),
		] },
	],
};

const hubSteps = {
	collect: step("collect", "매시 수집", "source-collector", "작업 원천", "수집기", "수집", "AI 대화 원문과 등록한 저장소의 커밋을 매시 훑습니다.", "원천은 읽기만 하고 고치지 않음"),
	note: step("note", "노트 기록", "collector-vault", "수집기", "노트 볼트", "노트", "1차로 정리한 기록을 정해진 위치의 노트로 남깁니다.", "정해진 위치에만 씀"),
	index: step("index", "색인", "vault-search", "노트 볼트", "검색 엔진", "색인", "노트를 조각내 Lucene(Nori 한국어 분석기)으로 색인하고 로컬 임베딩(bge-m3)을 만듭니다.", "비밀 노트는 읽지 않음"),
	query: step("query", "기억 검색", "search-agents", "AI 도구", "검색 엔진", "검색", "여러 AI 도구가 같은 검색 도구 하나로 기억을 찾습니다.", "개인 노트 결과만 돌려줌", "pass", true),
	answer: step("answer", "결과 합치기", "search-agents", "검색 엔진", "AI 도구", "RRF", "BM25 순위와 의미 검색 순위를 RRF로 섞어 돌려줍니다.", "임베딩은 로컬에서만 계산"),
	implement: step("implement", "구현", "agents-verify", "AI 도구", "기계 검증", "변경", "구현 AI가 작업 가지에서 만든 변경을 기계 검증에 넘깁니다.", "허용 경로, 500줄 제한, 시험을 검사"),
	review: step("review", "독립 검토", "agents-verify", "기계 검증", "AI 도구", "검토", "구현에 쓰지 않은 다른 AI가 기계 검증 결과와 변경을 함께 검토합니다.", "검토 AI는 읽기 전용", "pass", true),
	apply: step("apply", "반영", "verify-source", "기계 검증", "작업 원천", "반영", "기계 검증과 독립 검토를 모두 통과한 변경만 본 저장소에 한 커밋으로 반영합니다.", "작업 중인 파일과 겹치면 반영하지 않음"),
};
const blogSteps = {
	pick: step("pick", "소재 채택", "news-pipeline", "뉴스 소재", "원고 파이프라인", "소재", "사람이 큐에서 고른 소재로 원고 작업을 시작합니다.", "고른 소재만 진행"),
	draft: step("draft", "초안", "pipeline-cloud", "원고 파이프라인", "클라우드 LLM", "초안", "기사에서 뽑은 사실 원장을 근거로 클라우드 LLM이 초안을 씁니다.", "확인된 사실이 모자라면 초안을 시작하지 않음"),
	gate: step("gate", "형식 게이트", "pipeline-state", "원고 파이프라인", "상태 DB", "게이트", "LLM을 쓰지 않는 형식 게이트를 윤문보다 먼저 돌리고 결과를 상태로 남깁니다.", "게이트를 통과해야 윤문으로 넘어감"),
	ledger: step("ledger", "수치 대조", "pipeline-state", "원고 파이프라인", "상태 DB", "원장 대조", "초안의 수치를 기사에서 뽑아 둔 사실 원장과 대조합니다.", "원장에 없는 수치가 남으면 윤문으로 넘기지 않음"),
	polish: step("polish", "윤문", "pipeline-local", "원고 파이프라인", "로컬 LLM", "윤문", "게이트를 통과한 원고의 문장을 로컬 LLM(gemma4)으로 먼저 다듬습니다.", "게이트가 깨지면 직전 통과본으로 되돌림"),
	fact: step("fact", "사실 확인", "pipeline-cloud", "원고 파이프라인", "클라우드 LLM", "사실 확인", "검수를 마친 원고를 클라우드 LLM이 출처 기사와 웹 검색으로 대조합니다.", "사실과 다르면 자동으로 고치지 않고 실패로 남김"),
	stage: step("stage", "임시저장", "pipeline-editor", "원고 파이프라인", "블로그 편집기", "임시저장", "사람이 시작하면 브라우저 자동화로 네이버 편집기에 임시저장까지만 합니다. 네이버 공개 발행 버튼은 사람이 누릅니다.", "저장 개수가 늘어야 완료로 기록"),
};
const settleSteps = {
	https: step("https", "HTTPS 접속", "client-proxy", "관리자 화면", "Nginx", "HTTPS", "80 포트 요청은 443으로 돌리고 HTTPS로만 받습니다.", "HTTP 요청은 HTTPS로 리다이렉트"),
	request: step("request", "정산 요청", "client-app", "관리자 화면", "SettleTree 서버", "정산 요청", "대리점 사용자가 정산을 요청합니다.", "USER 역할인지(@PreAuthorize)"),
	save: step("save", "요청 저장", "app-db", "SettleTree 서버", "PostgreSQL", "PENDING", "요청을 PENDING 상태, 승인 단계 1로 저장합니다.", "선택한 정산 노드가 있는지"),
	agency: step("agency", "대리점 관리자 승인", "client-app", "관리자 화면", "SettleTree 서버", "1단계 승인", "PENDING을 AGENCY_APPROVED로 넘깁니다.", "현재 승인 단계와 승인자 조직 레벨이 맞는지"),
	branch: step("branch", "지사 관리자 승인", "client-app", "관리자 화면", "SettleTree 서버", "2단계 승인", "AGENCY_APPROVED를 BRANCH_APPROVED로 넘깁니다.", "현재 승인 단계와 승인자 조직 레벨이 맞는지"),
	hq: step("hq", "본사 최종 승인", "client-app", "관리자 화면", "SettleTree 서버", "최종 승인", "BRANCH_APPROVED를 COMPLETED로 넘깁니다. 승인 처리에서는 분배를 계산하지 않습니다.", "현재 승인 단계와 승인자 조직 레벨이 맞는지"),
	detail: step("detail", "정산 상세 조회", "client-app", "관리자 화면", "SettleTree 서버", "상세 조회", "관리자가 정산 상세 화면을 엽니다.", "로그인한 사용자인지"),
	split: step("split", "분배 내역 계산", "app-db", "SettleTree 서버", "PostgreSQL", "조직 트리", "상세 화면을 열 때마다 조직 트리를 읽어 DFS로 수수료를 계산합니다. 계산 결과는 저장하지 않습니다.", "나눗셈에서 남은 자투리는 본사(루트) 몫에 더함"),
};

export const hubDemo: DemoData = {
	heading: "작업 기록이 AI의 기억이 되기까지", label: "AI-HUB 흐름 시연", sceneLabel: "작업 원천, 수집기, 노트 볼트, 검색 엔진, AI 도구, 기계 검증 사이의 흐름", checkLabel: "확인하는 것",
	nodes: [
		{ id: "source", kind: "device", label: "작업 원천", sub: "AI 대화 기록, 작업 폴더", at: [0, 0] },
		{ id: "collector", kind: "server", label: "수집기", sub: "매시 실행, 원천은 읽기만", at: [5, 0] },
		{ id: "vault", kind: "database", label: "노트 볼트", sub: "작업 기록 노트", at: [10, 0] },
		{ id: "search", kind: "gateway", label: "검색 엔진", sub: "BM25와 로컬 임베딩, RRF", at: [10, 7] },
		{ id: "agents", kind: "messenger", label: "AI 도구", sub: "기억 검색, 구현 AI, 검토 AI", at: [5, 7] },
		{ id: "verify", kind: "server", label: "기계 검증", sub: "시험, 허용 경로, 500줄 검사", at: [0, 7] },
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
		{ id: "memory", title: "작업 기록 검색", description: "PC의 작업 기록이 노트가 되고 AI 도구의 검색 결과로 돌아오는 과정", steps: [hubSteps.collect, hubSteps.note, hubSteps.index, hubSteps.query, hubSteps.answer] },
		{ id: "change", title: "코드 변경 검토", description: "구현 AI의 변경이 기계 검증과 독립 검토를 거쳐 저장소에 반영되는 과정", steps: [hubSteps.implement, hubSteps.review, hubSteps.apply] },
		{ id: "isolate", title: "테스트 환경 분리", description: "커밋 훅이 띄운 시험 안의 git 명령이 실제 저장소 설정에 쓰려고 함", steps: [hubSteps.implement, step("isolate-block", "테스트 환경 분리", "verify-source", "기계 검증", "작업 원천", "git 명령", "커밋 훅이 띄운 시험 안의 git 명령이 실제 저장소 설정에 쓰려고 합니다.", "훅과 관련 시험 실행기가 GIT_ 변수를 지우고 시험을 띄움", "blocked")] },
		{ id: "company", title: "회사 노트 조회 제한", description: "회사 노트가 기억 검색 도구와 검색 서버에서 각각 막히는 과정", steps: [step("company-tool", "기억 검색 도구", "search-agents", "AI 도구", "검색 엔진", "검색어", "기억 검색 도구는 검색어, 개수, 방식만 받습니다. 회사 노트를 고르는 인자는 보낼 수 없습니다.", "개인 노트 결과만 돌려줌", "pass", true), step("company-block", "검색 서버 직접 호출", "search-agents", "AI 도구", "검색 엔진", "회사 노트", "도구를 거치지 않고 검색 서버를 직접 불러 회사 노트를 요청합니다.", "기본 설정에서는 403으로 거부", "blocked", true)] },
	],
};

export const blogDemo: DemoData = {
	heading: "소재가 임시저장 원고가 되기까지", label: "블로그 원고 파이프라인 시연", sceneLabel: "뉴스 소재, 원고 파이프라인, 상태 DB, 로컬 LLM, 클라우드 LLM, 블로그 편집기 사이의 흐름", checkLabel: "확인하는 것",
	nodes: [
		{ id: "news", kind: "messenger", label: "뉴스 소재", sub: "소재 후보, 사람이 고름", at: [-2, 4] },
		{ id: "pipeline", kind: "server", label: "원고 파이프라인", sub: "상태 기계(DB 상태 전이)", at: [5, 4] },
		{ id: "state", kind: "database", label: "상태 DB", sub: "SQLite, 단계와 실패 원인", at: [7, -3] },
		{ id: "local", kind: "server", label: "로컬 LLM", sub: "Ollama gemma4, 윤문에 먼저 사용", at: [11, 1] },
		{ id: "cloud", kind: "gateway", label: "클라우드 LLM", sub: "초안, 사실 확인, 검수", at: [11, 8] },
		{ id: "editor", kind: "device", label: "블로그 편집기", sub: "브라우저 자동화, 네이버는 임시저장까지", at: [5, 11] },
	],
	links: [
		{ id: "news-pipeline", from: "news", to: "pipeline", via: [] },
		{ id: "pipeline-state", from: "pipeline", to: "state", via: [[5, -3]] },
		{ id: "pipeline-local", from: "pipeline", to: "local", via: [[10, 4], [10, 1]] },
		{ id: "pipeline-cloud", from: "pipeline", to: "cloud", via: [[11, 4]] },
		{ id: "pipeline-editor", from: "pipeline", to: "editor", via: [] },
	],
	scenarios: [
		{ id: "normal", title: "원고 임시저장", description: "고른 소재가 초안, 형식 게이트, 수치 대조, 윤문, 사실 확인을 거쳐 임시저장되는 과정", steps: [blogSteps.pick, blogSteps.draft, blogSteps.gate, blogSteps.ledger, blogSteps.polish, blogSteps.fact, blogSteps.stage] },
		{ id: "fallback", title: "로컬 모델 오류", description: "로컬 윤문이 실패했을 때만 클라우드로 넘기는 과정", steps: [blogSteps.gate, step("local-fail", "로컬 윤문 실패", "pipeline-local", "원고 파이프라인", "로컬 LLM", "윤문", "로컬 LLM 윤문이 실패하거나 빈 응답을 돌려줍니다.", "실패를 호출 기록에 남김", "blocked"), step("cloud", "클라우드로 넘김", "pipeline-cloud", "원고 파이프라인", "클라우드 LLM", "윤문", "로컬이 실패했을 때만 클라우드 LLM으로 윤문을 넘깁니다.", "클라우드도 실패하면 원고를 그대로 둠")] },
		{ id: "resume", title: "중단된 원고 재개", description: "멈춘 원고를 초안을 다시 쓰지 않고 게이트부터 다시 이어 가는 과정", steps: [step("stop", "작업 중단", "pipeline-local", "원고 파이프라인", "로컬 LLM", "윤문", "윤문 중에 데몬이 재기동되어 작업이 멈춥니다.", "다음 기동 때 중단 원인을 상태 DB에 기록", "blocked"), step("read-state", "상태 읽기", "pipeline-state", "상태 DB", "원고 파이프라인", "상태", "감독기가 DB에 남은 실패 기록을 읽고 재개할 단계를 정합니다.", "프로세스 중단은 한 번만 자동 재개", "pass", true), step("continue", "이어서 윤문", "pipeline-local", "원고 파이프라인", "로컬 LLM", "윤문", "초안을 다시 쓰지 않고 게이트를 다시 통과한 뒤 윤문을 이어 갑니다.", "처음부터 다시 만들지 않음"), blogSteps.fact, blogSteps.stage] },
		{ id: "mismatch", title: "기사와 다른 수치", description: "초안에 사실 원장에 없는 수치가 있음", steps: [blogSteps.pick, blogSteps.draft, blogSteps.gate, step("ledger-block", "기사와 다른 수치", "pipeline-state", "원고 파이프라인", "상태 DB", "원장 대조", "초안에 사실 원장에 없는 수치가 있습니다.", "한 번 지우게 한 뒤에도 남으면 윤문으로 넘기지 않음", "blocked")] },
	],
};

export const settleDemo: DemoData = {
	heading: "정산 요청이 승인되고 나뉘기까지", label: "SettleTree 정산 흐름 시연", sceneLabel: "관리자 화면, Nginx, SettleTree 서버, PostgreSQL 사이의 흐름", checkLabel: "서버가 확인하는 것",
	nodes: [
		{ id: "client", kind: "device", label: "관리자 화면", sub: "대리점, 지사, 본사 관리자", at: [5, 11] },
		{ id: "proxy", kind: "gateway", label: "Nginx", sub: "HTTPS, 80 → 443", at: [5, 7.5] },
		{ id: "app", kind: "server", label: "SettleTree 서버", sub: "Spring Security, 승인 단계 검사", at: [5, 3] },
		{ id: "db", kind: "database", label: "PostgreSQL", sub: "조직 트리, 정산 요청", at: [11, 3] },
	],
	links: [
		{ id: "client-proxy", from: "client", to: "proxy", via: [] },
		{ id: "client-app", from: "client", to: "app", via: [] },
		{ id: "app-db", from: "app", to: "db", via: [] },
	],
	scenarios: [
		{ id: "approve", title: "정산 승인과 분배", description: "대리점의 정산 요청이 대리점, 지사, 본사 순서로 승인되고 상세 화면에서 분배 내역을 계산해 보여 주는 과정", steps: [settleSteps.https, settleSteps.request, settleSteps.save, settleSteps.agency, settleSteps.branch, settleSteps.hq, settleSteps.detail, settleSteps.split] },
		{ id: "skip", title: "승인 순서 오류", description: "대리점 승인 전인 요청을 지사 관리자가 승인하려고 함", steps: [settleSteps.request, step("skip-block", "승인 순서 오류", "client-app", "관리자 화면", "SettleTree 서버", "2단계 승인", "대리점 승인 전인 요청을 지사 관리자가 승인하려고 합니다.", "승인 단계와 조직 레벨이 맞지 않아 거부", "blocked")] },
		{ id: "rate", title: "상위 요율 초과", description: "상위 조직보다 높은 수수료율로 하위 조직을 추가하려고 함", steps: [settleSteps.https, step("rate-block", "상위 요율 초과", "client-app", "관리자 화면", "SettleTree 서버", "조직 추가", "상위 조직보다 높은 수수료율로 하위 조직을 추가하려고 합니다.", "하위 요율이 상위 요율보다 크면 거부", "blocked")] },
	],
};
