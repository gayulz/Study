import { blogDemo, hubDemo, settleDemo, type DemoData } from "./demo.ts";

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
		number: "01", kind: "회사 프로젝트", title: "통합 로그인 플랫폼", subtitle: "비밀번호 재설정과 로그인 2차 인증",
		meta: [
			["Period", "2026.06 ~ 2026.08"],
			["Team", "백엔드 1인 전담. 모바일 앱팀과 QA 협업"],
			["Role", "인증 설계와 구현, 테스트, 상용 배포 및 후속 점검"],
			["Technology", "Java 17, Spring Boot 3.3.2, Spring Security, JPA, MyBatis, MariaDB, JUnit 5, Mockito"],
		],
		overview: [
			"관계사 임직원이 비밀번호를 재설정하는 기능을 개발했습니다. 브라우저와 웹뷰 로그인에 추가한 2차 인증은 전 관계사를 대상으로 했습니다.",
			"앱과 웹뷰, 브라우저의 요청을 한 서버에서 처리했습니다. 인증을 마친 뒤 앱에 어떤 결과를 보내고 어디로 돌아갈지 모바일 앱팀과 연동 문서를 다섯 차례 고쳐 확정했습니다.",
		],
		links: [],
		demo: null,
		recordsTitle: "개발과 운영 기록",
		records: [
			{ title: "로그를 남기는 데 2.6초가 걸린 이유", steps: [
				{ label: "발견", text: "세 곳에 흩어져 있던 로그 마스킹 코드를 합치면서 기존 정규식의 처리 시간을 재봤습니다. 로컬에서 48KB 입력 하나를 처리하는 데 2.6초가 걸렸습니다." },
				{ label: "수정", text: "정규식의 반복 범위에 상한을 두고 같은 입력으로 다시 측정했습니다." },
				{ label: "결과", text: "마스킹 처리 시간이 0.63ms로 줄었습니다.", comparison: ["2.6초", "0.63ms", "로컬 환경에서 동일한 48KB 입력으로 측정"] },
			] },
			{ title: "외부 인증 시스템과의 연동", steps: [
				{ label: "재현", text: "인증 시스템에서 HTTP 400을 반환한 요청을 재현했습니다. 양쪽이 기대한 요청 규격이 달라 전송 방식을 맞췄습니다." },
				{ label: "검증", text: "인증 결과에 따라 사용자에게 보여 줄 화면을 정했습니다. 응답을 성공과 실패, 오류, 무응답으로 나눠 단위 테스트를 작성했습니다." },
			] },
			{ title: "로그인하면 다시 로그인 화면이 뜬다는 문의", steps: [
				{ label: "추적", text: "접속 경로별로 요청 로그를 맞춰 보니 특정 경로에서 기존 세션이 유지되지 않고 새 세션이 발급되고 있었습니다." },
				{ label: "대응안", text: "로그로 재현 조건을 확인하고 처음 접속하는 경로를 통일하는 방안을 정리했습니다." },
			] },
		],
		resultsTitle: "테스트와 배포",
		results: [
			"JUnit 5와 Mockito로 테스트 158개를 추가했습니다. 기존 테스트를 포함해 모듈 전체는 199개입니다.",
			"OWASP 기준 자체 점검에서 위험도가 높다고 판정한 2건을 배포 전 수정했습니다.",
			"2026년 8월 20일 상용 배포했습니다. 당일 발견한 문제 3건을 수정해 롤백 없이 안정화했습니다.",
			"배포 이튿날 변경 사항을 모두 자체 점검했습니다. 치명 등급과 중대 등급의 결함은 각각 0건이었습니다.",
		],
	},
	"appstore-migration": {
		number: "02", kind: "회사 프로젝트", title: "사내 모바일 앱스토어", subtitle: "Java 17과 Spring Boot 3로 전환",
		meta: [
			["Period", "2025.11 ~ 2026.05"],
			["Team", "백엔드 전환 1인 전담"],
			["Role", "전환 설계와 구현, 기존 동작 대조, 운영 배포와 안정화"],
			["Technology", "Java 17, Spring Boot 3.3.2, Spring Security 6, MyBatis, JPA, MariaDB, Gradle 8.8"],
		],
		overview: [
			"약 10년간 운영한 사내 모바일 앱스토어의 백엔드를 맡았습니다. Java 1.7과 구형 Spring Framework로 작성한 코드를 Java 17과 Spring Boot 3.3.2로 옮겼습니다.",
			"구버전에서 쓰던 기능이 새 버전에서도 똑같이 동작하는지 확인해야 했습니다. 검증표에 기능을 하나씩 적고 옮긴 항목과 폐기한 항목을 구분했습니다.",
		],
		links: [],
		demo: null,
		recordsTitle: "전환 과정과 검증",
		records: [
			{ title: "어디서부터 동작이 달라졌을까?", steps: [
				{ label: "전환 순서", text: "기반 설정을 옮긴 뒤 인증과 권한 처리, 업무 로직, 화면 순으로 작업했습니다. 한 계층을 옮길 때마다 빌드하고 서버가 기동되는지 확인했습니다." },
				{ label: "원인 추적", text: "사내 인증과 실제 데이터가 연결된 서버에서만 재현되는 문제가 있었습니다. 요청마다 추적 ID를 남기고 DB와 매퍼, 화면을 따로 테스트할 수 있게 했습니다." },
			] },
			{ title: "기존 엔드포인트 361개를 한 줄씩 대조한 이유", steps: [
				{ label: "분류", text: "새 시스템의 엔드포인트 108개와 비교했습니다. 기존 361개 중 완전 일치가 85개, 부분 일치가 104개, 폐기가 172개였습니다. 새로 추가한 27개는 별도로 기록했습니다." },
				{ label: "대조", text: "더는 쓰지 않는 기능도 표에 남겨야 빠뜨린 항목과 구분할 수 있습니다. 부분 일치 104개는 코드를 한 줄씩 대조하면서 화면이 동적으로 넘기는 값까지 추적했습니다." },
				{ label: "결과", text: "가입 인증번호 확인과 사용자 등록 처리가 누락된 것을 찾아 배포 전에 수정했습니다." },
			] },
			{ title: "로그인 이력 테이블을 통합한 뒤", steps: [
				{ label: "조회", text: "운영 쿼리에서 실제로 쓰는 조회 조건을 모아 복합 인덱스를 설계했습니다. EXPLAIN으로 전체 테이블 스캔이 인덱스 범위 스캔으로 바뀐 것을 확인했습니다." },
				{ label: "변경", text: "동적 쿼리는 MyBatis로 처리하고 단순 조회와 변경에는 JPA를 사용했습니다. 한 트랜잭션에서 예외가 나면 양쪽 변경이 함께 롤백되는지 검증했습니다." },
			] },
		],
		resultsTitle: "배포 전 확인한 것",
		results: [
			"Jakarta 패키지 변경과 Spring Security 설정, MyBatis 바인딩 등 호환성 문제 53건을 해결했습니다.",
			"QA 시나리오 22개와 테스트 케이스 16개를 작성했습니다. 코드만으로 확인하기 어려운 외부 연동은 수동 점검 항목으로 분리했습니다.",
			"10개 영역을 수동 점검한 뒤 2026년 5월 운영 환경에 배포했습니다.",
		],
	},
	"ai-hub": {
		number: "03", kind: "개인 프로젝트", title: "ai-hub", subtitle: "작업 기록 수집과 한국어 검색",
		meta: [
			["Period", "2026.10.22 ~ 운영 중"], ["Team", "개인 프로젝트, 1인"],
			["Role", "설계, 구현, 운영"], ["Technology", "Python, Java 21, Spring Boot, Lucene, SQLite, Ollama, MCP"],
		],
		overview: [
			"개발에 쓰는 AI 도구가 달라도 같은 작업 기록을 찾을 수 있게 만든 개인 검색 시스템입니다. PC에 저장한 대화와 등록한 저장소의 커밋을 한 시간마다 읽어 Obsidian 노트로 정리합니다.",
			"검색 기능을 MCP 도구로 연결해 여러 AI가 같은 노트에서 이전 결정을 찾습니다. 기록을 수집할 때 원본 대화와 작업 폴더는 읽기만 합니다.",
		],
		links: [],
		demo: hubDemo,
		recordsTitle: "검색과 변경 검토",
		records: [
			{ title: "표현이 달라도 같은 기록을 찾으려면", steps: [
				{ text: "한국어 노트는 Lucene의 Nori 분석기로 색인합니다. 단어가 일치하는 글을 찾는 BM25 검색과 의미가 비슷한 글을 찾는 임베딩 검색을 함께 실행합니다." },
				{ text: "두 검색에서 각 노트가 몇 번째로 나왔는지를 기준으로 RRF를 적용합니다. 임베딩은 PC에서 bge-m3 모델로 계산합니다." },
			] },
			{ title: "코드를 쓴 AI와 검토하는 AI의 역할", steps: [
				{ text: "코드 변경이 허용된 파일 안에 있는지 확인하고 자동 시험을 실행합니다. 별도의 AI가 읽기 전용으로 변경 내용과 검사 결과를 검토합니다." },
				{ text: "두 검사를 통과한 변경만 반영합니다. 단위 테스트 결과와 실제로 실행해 확인한 결과는 따로 남깁니다." },
			] },
			{ title: "테스트가 실제 저장소 설정을 덮어쓴 날", steps: [
				{ label: "원인", text: "테스트용 저장소를 따로 만들어도 Git 훅에서 시작한 하위 프로세스에 기존 저장소의 환경 변수가 전달되고 있었습니다." },
				{ label: "수정", text: "Git 훅과 관련 테스트 실행기에서 GIT_로 시작하는 환경 변수를 제거한 다음 시험을 실행하도록 고쳤습니다." },
			] },
		],
		resultsTitle: "운영 기록",
		results: ["노트가 바뀐 부분만 다시 색인합니다.", "검색 평가 점수를 기록해 결과가 어떻게 달라지는지 확인합니다.", "2026년 12월 기준 커밋 900여 개와 자동 테스트 4,400여 개를 관리합니다."],
	},
	"blog-automation": {
		number: "04", kind: "개인 프로젝트", title: "블로그 운영 자동화", subtitle: "소재 선정부터 검수와 임시저장까지",
		meta: [
			["Period", "2026.09.01 ~ 운영 중"], ["Team", "개인 프로젝트, 1인"],
			["Role", "설계, 구현, 운영"], ["Technology", "Python, SQLite, 브라우저 자동화, Ollama, 클라우드 LLM"],
		],
		overview: [
			"뉴스 소재를 고른 뒤 초안을 작성하고 수치와 형식을 검사합니다. 문장을 다듬고 사실을 확인한 뒤 편집기에 저장합니다. 각 단계의 결과는 원고별로 기록합니다.",
			"네이버 글은 편집기에 임시저장한 뒤 사람이 발행합니다. 티스토리는 사람이 승인한 글에 한해 자동으로 게시합니다.",
		],
		links: [],
		demo: blogDemo,
		recordsTitle: "원고가 멈췄을 때",
		records: [
			{ title: "어디서부터 다시 시작할지 정하기", steps: [
				{ text: "SQLite에 원고가 어느 단계를 통과했는지 기록합니다. 프로세스 재시작이나 모델 호출 시간 초과로 멈춘 원고는 한 번 자동으로 재개합니다." },
				{ text: "문장을 다듬거나 검수하던 중에 멈췄다면 기존 초안을 유지하고 형식 검사부터 다시 시작합니다." },
			] },
			{ title: "초안의 숫자가 기사와 다를 때", steps: [
				{ text: "문장을 다듬기 전에 초안의 수치를 기사에서 추린 사실 목록과 대조합니다. 근거가 없는 수치가 남아 있으면 다음 단계로 보내지 않습니다." },
				{ text: "문장을 고친 뒤 형식 검사에서 탈락하면 직전에 통과한 원고로 되돌립니다." },
			] },
			{ title: "로컬 모델과 클라우드 모델의 역할", steps: [
				{ text: "문장 다듬기와 댓글 답글에는 PC에서 실행하는 gemma4를 먼저 씁니다. 로컬 모델이 실패할 때만 클라우드로 넘깁니다." },
				{ text: "초안 작성과 사실 확인, 검수에는 클라우드 모델을 씁니다." },
			] },
		],
		resultsTitle: "운영 기록",
		results: ["저장 여부가 불분명하면 자동 재시도를 멈추고 사람이 편집기에서 확인하도록 합니다.", "실패한 단계와 사유를 기록해 중단된 원고를 이어서 처리합니다.", "2026년 12월 기준 커밋 880여 개와 자동 테스트 4,400여 개를 관리합니다."],
	},
	settletree: {
		number: "05", kind: "개인 프로젝트", title: "SettleTree", subtitle: "조직별 정산 승인과 수수료 배분",
		meta: [
			["Period", "2026.02 ~ 2026.05"], ["Team", "개인 프로젝트, 1인"],
			["Role", "설계, 구현, 배포 환경 구성"], ["Technology", "Java 17, Spring Boot 3.3.2, Spring Security 6, JPA, QueryDSL, PostgreSQL, Docker, Nginx"],
		],
		overview: [
			"본사 아래에 지사가 있고 그 아래에 대리점이 있는 조직의 정산 시스템입니다. 대리점에서 올린 요청이 지사를 거쳐 본사에 도착합니다.",
			"각 조직은 받은 금액에 자기 요율을 적용해 수수료를 계산합니다. 수수료를 뺀 나머지는 하위 조직에 균등하게 나눕니다.",
		],
		links: [["GitHub 저장소", "https://github.com/gayulz/multi-level-fee"]],
		demo: settleDemo,
		recordsTitle: "승인 순서와 분배 계산",
		records: [
			{ title: "단계를 건너뛴 승인 요청", steps: [
				{ text: "대리점과 지사, 본사 순으로 승인합니다. 현재 단계와 승인자의 조직 수준이 맞지 않으면 요청을 거절합니다." },
				{ text: "본사가 최종 승인하면 요청을 완료로 표시합니다. 각 조직이 받을 금액은 상세 화면을 열 때마다 조직 구조를 읽어 계산합니다." },
			] },
			{ title: "원 단위로 나누고 남은 금액", steps: [
				{ text: "조직 트리를 깊이 우선으로 순회하며 수수료의 소수점 아래를 버립니다. 하위 조직에 균등하게 나누고 남은 금액은 본사 몫에 더합니다." },
				{ text: "하위 조직의 요율은 상위 조직보다 높게 등록할 수 없도록 제한했습니다." },
			] },
		],
		resultsTitle: "구현 범위",
		results: ["사용자의 역할과 소속 조직에 따라 조회할 수 있는 정산 내역을 구분했습니다.", "Docker와 Nginx로 실행 환경을 구성했습니다.", "GitHub Actions로 Oracle Cloud 서버에 배포하는 절차를 구성했습니다."],
	},
};
