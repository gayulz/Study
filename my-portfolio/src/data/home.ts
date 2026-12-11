export const strengths = [
	{"number": "01", "title": "폐쇄망에서 길을 찾는 법", "paragraphs": ["제가 운영하는 시스템은 폐쇄망입니다. 문제 대부분은 서버에서만 재현되고, 서버에서 일어나는 일은 로그로만 볼 수 있습니다.", "그래서 클라이언트 IP, 세션 ID, 추적 ID가 모든 로그에 자동으로 찍히는 계층별 로깅 구조를 직접 설계했습니다. DB, Mapper, View를 따로 검증하는 계층별 테스트 환경도 만들었습니다."], "pills": ["호환성 이슈 53건 해결", "엔드포인트 361개 전수 기록", "부분일치 104건 라인 단위 대조"]},
	{"number": "02", "title": "당연해 보이는 곳을 한 번 더 의심합니다", "paragraphs": ["기존 정규식을 그대로 옮기면 끝나는 일처럼 보였지만 그 정규식부터 다시 확인했습니다. 마스킹 정규식에 ReDoS 취약점이 있었고, 반복 범위에 상한을 두는 방식으로 고쳤습니다. 이미 돌아가는 코드와 당연해 보이는 설정일수록 한 번 더 확인합니다."], "pills": ["로컬 48KB 입력 기준 2.6초 → 0.63ms", "HTTP 400 장애를 curl 재현으로 원인 확정"]},
	{"number": "03", "title": "진단의 습관, 통역의 습관", "paragraphs": ["약 9년간 고객 서비스에서 일하며, 가능성을 전부 열어 두고 상대가 답할 수 있는 질문으로 하나씩 좁혀 가는 법을 익혔습니다. 지금도 운영 장애를 만나면 로그를 시간순으로 맞춰 가설을 하나씩 지워 갑니다. 기획이나 운영 담당자와 이야기할 때는 상대의 단어로 먼저 번역해 말합니다."], "pills": ["고객 서비스 약 9년", "기술블로그 공개 글 70편+ (2023~)"]},
];

export const skills = [
	{"title": "Language / Framework", "pills": ["Java 17", "JavaScript", "Spring Boot 3.3.2", "Spring Security"]},
	{"title": "Testing", "pills": ["JUnit 5", "Mockito"]},
	{"title": "Database / ORM", "pills": ["MariaDB", "MySQL", "MyBatis", "JPA/Hibernate"]},
	{"title": "Infra / Build / VCS", "pills": ["Linux(폐쇄망)", "Apache Tomcat", "Gradle", "Maven", "Git", "GitLab"]},
	{"title": "개인 프로젝트", "pills": ["Python", "Java 21", "Lucene(Nori)", "SQLite", "Ollama(gemma4, bge-m3)"]},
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
	{"date": "2026.08 ~", "description": "보안 고도화. 의존성 45개의 CVE와 도달성을 전수 분석했습니다. 내장 Tomcat을 10.1.54로 올려 09.03 배포했습니다."},
	{"date": "2026.06 ~ 2026.08", "description": "비밀번호 재설정과 로그인 2차 인증(2FA) 신규 개발을 단독 수행했습니다. 2026.08.20 상용 배포를 마쳤습니다."},
	{"date": "2025.11 ~ 2026.05", "description": "레거시 백엔드 마이그레이션을 단독 수행했습니다. Java 17, Spring Boot 3.3.2 전환과 엔드포인트 361개 전수 정합성 검증을 했습니다."},
	{"date": "2024 ~ 2025", "description": "노후 라이브러리를 교체하고 보안 로직(앱별 고유 해시값 인증, XSS 및 SQL Injection 방어 필터)을 구현했습니다."},
	{"date": "상시", "description": "관리자 및 사용자 페이지 백엔드를 개발하고, Apache 액세스 로그와 DB 쿼리 분석으로 VoC 기반 장애에 대응합니다."},
];

export const education = [
	{"category": "학력", "description": "서울디지털대학교 컴퓨터공학과 학사 (학점 3.91 / 4.5)", "date": "2020.08 ~ 2024.02 졸업"},
	{"category": "교육", "description": "휴먼교육센터 자바기반 웹 개발자 프로그래밍 과정 (과정평가형 정보처리산업기사, 6개월)", "date": "2023.08 ~ 2024.01 수료"},
	{"category": "자격", "description": "정보처리기사", "date": "2024.09"},
	{"category": "자격", "description": "SQL 개발자 SQLD", "date": "2025.04"},
];

export const heroLead = "장애가 나기 전에 구조를 손보고, 다음 개발자가 덜 고생하도록 흔적을 남기는 백엔드 개발자입니다.";

export const heroSupport = "약 11만 명(가입 임직원 기준)이 사용하는 사내 모바일 앱스토어와 통합 로그인 플랫폼의 백엔드를 운영합니다.";

export const experienceIntro = "사원(정규직), 2024.04 ~ 재직 중";

export const priorWork = "개발 전 경력: 고객 서비스 약 9년. 통신사 고객센터에서 네트워크 장애 상담을 했습니다.";
