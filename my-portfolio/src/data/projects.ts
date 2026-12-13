import { projectDetails } from "./detail.ts";

export const projects = [
	{
		slug: "login-2fa",
		meta: "회사 / 2026.06 ~ 2026.08 / 백엔드 전담",
		problem: "앱에서 시작한 인증을 어디에서 마칠까?",
		lead: "관계사 임직원의 비밀번호 재설정 기능을 만들었습니다. 전 관계사의 브라우저와 웹뷰 로그인에는 2차 인증을 추가했습니다.",
		details: [
			"모바일 앱팀과 연동 문서를 다섯 차례 고쳐 복귀 방식을 정했습니다.",
			"단위 테스트 158개를 추가했습니다. 인증 시스템이 응답하지 않을 때도 확인했습니다.",
			"8월 20일 상용 배포 후 당일 발견한 문제 3건을 수정했습니다.",
		],
		tags: ["Java 17", "Spring Boot", "Spring Security", "JUnit 5", "Mockito"],
	},
	{
		slug: "appstore-migration",
		meta: "회사 / 2025.11 ~ 2026.05 / 백엔드 전담",
		problem: "10년 된 서비스를 옮기며 없앤 기능까지 기록한 이유",
		lead: "Java 1.7로 만든 사내 앱스토어를 Java 17과 Spring Boot 3.3.2로 전환했습니다. 기존 엔드포인트 361개의 처리 결과를 한 줄씩 기록했습니다.",
		details: [
			"동작이 일부만 일치한 104개는 두 버전의 코드를 대조했습니다.",
			"가입 인증번호 확인 절차가 빠진 것을 찾아 배포 전에 고쳤습니다.",
			"호환성 문제 53건을 해결하고 2026년 5월 운영 환경에 배포했습니다.",
		],
		tags: ["Java 17", "Spring Boot", "MyBatis", "JPA", "MariaDB"],
	},
	{
		slug: "golcanner",
		meta: "개인 / 2026.11 ~ 운영 중",
		problem: "요금을 공개하지 않은 골프장이 최저가로 뜬 이유",
		lead: "골프 예약 사이트 6곳의 티타임과 그린피를 비교하는 서비스를 만들고 운영합니다. 날짜와 지역을 한 번만 고르면 같은 골프장의 시간대별 요금을 비교할 수 있습니다.",
		details: [
			"미공개 요금이 0원으로 들어와 최저가에 섞이는 문제를 공통 검증 단계에서 고쳤습니다.",
			"한 곳이 응답하지 않아도 다른 사이트의 결과는 보여 줍니다.",
			"조회에 실패한 곳과 조건에 맞는 티타임이 없는 곳을 구분해 표시합니다.",
		],
		tags: ["Python", "FastAPI", "asyncio", "Pydantic", "Cloud Run"],
	},
	{
		slug: "ai-hub",
		meta: "개인 / 2026.10 ~ 운영 중",
		problem: "여러 AI 도구에서 같은 작업 기록 찾기",
		lead: "PC에 남은 AI 대화와 등록한 저장소의 커밋을 한 시간마다 노트로 정리합니다. 어떤 도구를 열어도 같은 기록을 검색할 수 있도록 만들었습니다.",
		details: [
			"한국어 키워드 검색과 의미 검색 결과의 순위를 결합합니다.",
			"임베딩은 PC 안에서 bge-m3 모델로 계산합니다.",
			"코드를 작성하는 AI와 변경 내용을 검토하는 AI를 분리했습니다.",
		],
		tags: ["Java 21", "Lucene", "Python", "SQLite", "Ollama", "MCP"],
	},
	{
		slug: "blog-automation",
		meta: "개인 / 2026.09 ~ 운영 중",
		problem: "중간에 멈춘 원고를 어디서부터 다시 처리할까?",
		lead: "블로그 원고를 작성하고 검수하는 과정과 SNS 게시 절차를 자동화했습니다. 원고마다 어느 단계까지 마쳤는지 SQLite에 기록합니다.",
		details: [
			"검수 중 멈춘 글은 초안을 보존하고 형식 검사부터 다시 시작합니다.",
			"개발 블로그에 새 글이 올라오면 승인받은 소개 글을 Threads에 게시합니다.",
			"인스타그램 카드뉴스의 게시 여부가 불분명하면 자동 게시를 중단합니다.",
		],
		tags: ["Python", "SQLite", "Ollama", "브라우저 자동화"],
	},
	{
		slug: "settletree",
		meta: "개인 / 2026.02 ~ 2026.05",
		problem: "수수료를 나누고 남은 1원은 누구 몫일까?",
		lead: "본사, 지사, 대리점이 있는 조직에서 정산을 요청하고 승인하는 웹 서비스입니다. 승인 순서와 분배 금액을 계산하는 시점을 구분했습니다.",
		details: [
			"대리점부터 지사와 본사 순서로 정산을 승인합니다.",
			"상세 화면을 열 때 조직별 요율에 따라 수수료를 계산합니다.",
			"원 단위로 나누고 남은 금액은 본사 몫에 더합니다.",
		],
		tags: ["Spring Boot", "JPA", "QueryDSL", "PostgreSQL", "Docker"],
	},
].map((project) => {
	const { number, title, subtitle, demo, links } = projectDetails[project.slug];
	return { ...project, number, title, subtitle, hasDemo: !!demo, links };
});

export type Project = typeof projects[number];
