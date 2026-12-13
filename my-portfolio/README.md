<div align="center">
  <h1>Gayul Kim | Backend Developer Portfolio</h1>
  <p>사내 모바일 앱스토어와 통합 로그인 서비스를 개발하고 운영합니다.</p>

**[포트폴리오 웹사이트 바로가기](https://gayul.vercel.app/)**

</div>

## 소개

백엔드 개발자 김가율의 포트폴리오 사이트 소스입니다. 사이트에는 회사 프로젝트 2개와 개인 프로젝트 4개를 정리했습니다.

| 번호 | 프로젝트 | 구분 |
|---|---|---|
| 01 | 통합 로그인 플랫폼의 비밀번호 재설정과 로그인 2차 인증 | 회사 |
| 02 | 사내 모바일 앱스토어의 Java 17 및 Spring Boot 3 전환 | 회사 |
| 03 | [골캐너](https://gol-scanner.store/) 골프 예약 사이트 6곳의 티타임과 그린피 비교 | 개인 |
| 04 | AI-HUB 작업 기록 수집과 한국어 검색 | 개인 |
| 05 | 블로그 및 SNS 자동화, 원고 검수와 채널별 게시 | 개인 |
| 06 | SettleTree 조직별 정산 승인과 수수료 배분 | 개인 |

여섯 프로젝트의 상세 페이지에서 개발 과정과 검증 결과를 읽을 수 있습니다. 개인 프로젝트 네 건에는 저장소 코드에서 확인한 동작을 담은 시연 14개가 있습니다. 회사 프로젝트는 시연을 제공하지 않습니다.

## 기술 구성

- React 19, TypeScript, Vite
- 화면 효과와 시연 장면은 CSS와 SVG로 그립니다.
- 사이트 내용은 `src/data/*.ts`에 있습니다. `npm test`가 데이터 규칙을 검사합니다.
- 이 저장소의 main 브랜치에 push하면 Vercel이 빌드해 배포합니다.

## 로컬 실행

```bash
git clone https://github.com/gayulz/Study.git
cd Study/my-portfolio
npm install
npm run dev     # 개발 서버 (포트 3000)
npm test        # 데이터 검사
npm run build   # 배포용 빌드
```

<br />
<div align="center">
  <i>"Crafted with ❤️ by Gayul Kim"</i><br />
  <a href="mailto:gayulz@kakao.com">gayulz@kakao.com</a>
</div>
