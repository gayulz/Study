# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

유우리(gayul.kim)의 개인 포트폴리오 사이트입니다. 홈과 프로젝트 상세 화면 6개(01 통합 로그인, 02 사내 모바일 앱스토어, 03 골캐너, 04 AI-HUB, 05 블로그 및 SNS 자동화, 06 SettleTree)를 제공합니다. 회사 프로젝트 두 건에는 시연이 없습니다. 개인 프로젝트는 화면에 시연 그림이 보일 때 자동 재생합니다. 움직임 줄이기 설정을 켜면 직접 재생할 수 있습니다.

## 기술 스택

- **프레임워크**: React 19, TypeScript, Vite
- **스타일링**: 목업 디자인 토큰과 일반 CSS
- **애니메이션**: CSS와 브라우저 애니메이션 프레임
- **글꼴**: Pretendard CDN
- **배포**: Vercel

## 주요 명령어

```bash
# 개발 서버 실행 (포트 3000, 모든 호스트 접근 허용)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview

# 타입 체크 (린트)
npm run lint

# 단위 시험
npm test

# 빌드 결과물 제거
npm run clean
```

## 프로젝트 구조 및 아키텍처

### 컴포넌트 구성

- `src/App.tsx`: 홈과 상세 화면을 조합하고 전환 상태를 연결합니다.
- `src/components/home/`: 홈의 회사 경력, 프로젝트, 소개, 기술, 학력, 저장소와 연락 화면입니다.
- `src/components/detail/`: 프로젝트 상세, 시연, 기록과 성과 화면입니다.
- `src/components/shared/`: 상단 메뉴와 공통 화면 요소입니다.
- `src/data/`: 화면 데이터와 시연 시나리오입니다.
- `src/lib/`: 시연 재생, 진행 상태와 장면 좌표 계산입니다.
- `src/hooks/`: 경로, 감시자, 로딩과 재생 수명주기입니다.
- `src/styles/`: 공통, 홈, 상세 및 반응형 CSS입니다.

### 섹션 렌더링 순서

홈 화면은 첫 화면, 회사 경력, 프로젝트, 소개, 기술, 학력, GitHub, 연락 순서입니다. 상세 화면은 프로젝트 정보, 시연(개인 프로젝트만), 문제 해결 기록, 성과 순서입니다. 주소는 `#/project/<이름>`이고 프로젝트별 글과 시연 자료는 `src/data/detail.ts`, `src/data/demo.ts`에 있습니다.

### 스타일링 시스템

- 목업의 색상과 간격을 CSS 변수로 관리합니다.
- 강조색은 `#FF6A1A`입니다.
- 움직임 줄이기 설정과 화면 폭에 따른 배치를 CSS에서 처리합니다.

### 환경변수

- `GEMINI_API_KEY`: Gemini API 키 (`.env.local`에 설정)
- Vite 설정에서 `process.env.GEMINI_API_KEY`로 주입됨

## 개발 시 주의사항

### 컨텐츠 수정

- 화면 글과 반복 자료는 `src/data/`와 해당 화면 컴포넌트에서 관리합니다.
- 시연 시나리오가 사용하는 연결선과 장면 노드는 함께 확인합니다.

### Vercel 배포 준비

- `npm run build` 실행하여 빌드 오류 확인
- 환경변수 `.env.local`은 Vercel 대시보드에서 설정 필요
- Vercel은 Vite 프로젝트를 자동 감지하여 빌드함

### 타입 안정성

- `npm run lint` 명령으로 타입 체크 (tsc --noEmit)
- 빌드 전 반드시 타입 오류 해결
