<div align="center">
  <h1>Gayul Kim | Backend Developer Portfolio</h1>
  <p>장애가 나기 전에 구조를 손보고, 다음 개발자가 덜 고생하도록 흔적을 남기는 백엔드 개발자입니다.</p>

**[포트폴리오 웹사이트 바로가기](https://gayul.vercel.app/)**

</div>

## 소개

백엔드 개발자 김가율의 포트폴리오 사이트 소스입니다. 사이트에는 회사 프로젝트 2개와 개인 프로젝트 3개를 정리했습니다.

| 번호 | 프로젝트 | 구분 |
|---|---|---|
| 01 | 통합 로그인 플랫폼: 비밀번호 재설정과 로그인 2차 인증(2FA) 신규 개발 | 회사 |
| 02 | 사내 모바일 앱스토어 Spring Boot 3.x 전환: 단독 마이그레이션과 전수 정합성 검증 | 회사 |
| 03 | ai-hub: PC 작업 기록 수집과 AI 공유 검색 | 개인 |
| 04 | 블로그 운영 자동화: 소재 발굴부터 초안, 검증, 임시저장까지 | 개인 |
| 05 | SettleTree: 계층형 정산 시스템 | 개인 |

회사 프로젝트는 보안상 시연을 두지 않습니다. 개인 프로젝트는 저장소 코드에서 확인한 흐름을 시연으로 보여 줍니다.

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
