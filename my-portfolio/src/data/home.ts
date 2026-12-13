export const strengths = [
	{
		number: "01", title: "“TV가 안 나와요”",
		paragraphs: [
			"통신사 고객센터에서 자주 듣던 말입니다. 이럴 땐 셋톱박스에 무슨 색 불이 들어와 있는지부터 여쭤봤습니다. 전화로도 하나씩 원인을 좁힐 수 있었습니다.",
			"같은 문의를 거듭 받다 보니 왜 이런 문제가 계속 생기는지 궁금했습니다. 시스템을 고치는 일까지 해 보고 싶어 개발자가 됐습니다.",
		],
		pills: ["고객 서비스 경력 약 9년", "2024년 4월부터 백엔드 개발"],
	},
	{
		number: "02", title: "로그인 화면으로 돌아간 이유",
		paragraphs: [
			"로그인을 해도 다시 로그인 화면이 뜬다는 문의가 왔습니다. 요청을 시간순으로 맞춰 보니 접속 경로에 따라 새 세션이 발급되고 있었습니다.",
			"서버에서만 재현되는 문제를 살펴보려고 미리 남겨 둔 로그가 이때 도움이 됐습니다.",
		],
		pills: ["요청별 로그 추적", "DB와 매퍼, 화면을 나눠 검증"],
	},
	{
		number: "03", title: "쓰지 않는 기능도 기록합니다",
		paragraphs: [
			"사내 앱스토어를 옮길 때 기존 엔드포인트 361개를 표에 한 줄씩 적었습니다. 더는 쓰지 않는 기능에는 ‘폐기’라고 표시했습니다.",
			"목록에서 지워 버리면 검토해서 뺀 건지, 실수로 빠뜨린 건지 다음 사람이 알 수 없으니까요.",
		],
		pills: ["부분 일치 104개 코드 대조", "배포 전 가입 인증 누락 수정"],
	},
];

export const skills = [
	{"title": "Language / Framework", "pills": ["Java 17", "JavaScript", "Spring Boot 3.3.2", "Spring Security"]},
	{"title": "Testing", "pills": ["JUnit 5", "Mockito"]},
	{"title": "Database / ORM", "pills": ["MariaDB", "MySQL", "MyBatis", "JPA / Hibernate"]},
	{"title": "Infra / Build / VCS", "pills": ["Linux", "Apache Tomcat", "Gradle", "Maven", "Git", "GitLab"]},
	{"title": "개인 프로젝트", "pills": ["Python", "FastAPI", "Cloud Run", "Java 21", "Lucene (Nori)", "SQLite", "Ollama"]},
];

export const marquee = [
	"Java",
	"Spring Boot",
	"MariaDB",
	"JUnit 5",
	"MyBatis",
	"Python",
	"Lucene",
];

export const timeline = [
	{ date: "2026.08 ~ 현재", description: "의존성 45개의 보안 공지와 실제 사용 경로를 대조했습니다. 내장 Tomcat을 업데이트하고 배포 파일과 기동 로그에서 적용 여부를 확인했습니다." },
	{ date: "2026.06 ~ 2026.08", description: "비밀번호 재설정과 로그인 2차 인증의 백엔드를 전담했습니다. 모바일 앱팀과 연동 방식을 정하고 QA를 거쳐 8월 20일 상용 배포했습니다." },
	{ date: "2025.11 ~ 2026.05", description: "사내 앱스토어 백엔드를 Java 17과 Spring Boot 3.3.2로 옮겼습니다. 기존 엔드포인트 361개의 동작을 대조한 뒤 운영 환경에 배포했습니다." },
	{ date: "2024 ~ 2025", description: "오래된 라이브러리를 교체하고 앱별 식별값을 검증하는 기능과 요청 필터를 구현했습니다." },
];

export const education = [
	{"category": "학력", "description": "서울디지털대학교 컴퓨터공학과 학사 (학점 3.91 / 4.5)", "date": "2020.08 ~ 2024.02 졸업"},
	{"category": "교육", "description": "휴먼교육센터 자바 기반 웹 개발자 프로그래밍 과정 (과정평가형 정보처리산업기사)", "date": "2023.08 ~ 2024.01 수료"},
	{"category": "자격", "description": "정보처리기사", "date": "2024.09"},
	{"category": "자격", "description": "SQL 개발자(SQLD)", "date": "2025.04"},
];

export const heroLead = "임직원 약 11만 명이 가입한 사내 앱스토어와\n통합 로그인 서비스의 백엔드를 맡고 있습니다.";

export const aboutIntro = "장애를 고치고 나면 어디서 문제가 시작됐는지, 왜 그렇게 고쳤는지 남깁니다. 다음 개발자가 덜 고생했으면 해서요.";

export const experienceIntro = "사원(정규직) / 2024.04 ~ 재직 중";

export const priorWork = "개발자가 되기 전에는 고객 서비스 분야에서 약 9년간 일했습니다. 통신사 고객센터에서는 네트워크 장애 상담을 맡았습니다.";
