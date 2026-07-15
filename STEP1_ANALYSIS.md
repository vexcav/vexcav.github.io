# STEP 1 Analysis: vexcav.github.io Personal Website

## Current State

- Repository: `/Users/pome/Documents/LoopTest`
- Target: static GitHub Pages site at `vexcav/vexcav.github.io`
- Current site file: `index.html` exists and is a minimal placeholder.
- `github_token.txt` exists locally and is listed in `.gitignore`; its contents were not read.
- Profile reference source: `http://nicatio.github.io`
- No code changes, push, or deployment were performed in this step.

## Profile Reference

Use `http://nicatio.github.io` as the primary profile reference for content planning.

Publicly visible reference items:

- Name: Sanghun Lee
- Credential: PhD EE
- Current/Recent role: IT & Mobile Communications, Samsung Electronics (2019~)
- Education/research background: HDSP Lab, School of Electrical and Electronic Engineering, Yonsei University (2013~2019)
- Education: School of Electrical and Electronic Engineering, Yonsei University (2007~2013)
- Public links: Scopus, ORCiD, Google Scholar, GitHub
- Publication themes: computer vision, image processing, CNN regularization, dental/medical imaging, banknote analysis, face recognition, hyperspectral image segmentation
- Contact: no Contact section or public contact details on `vexcav.github.io`.

## Confirmed Decisions

- Use the content from `nicatio.github.io` for the profile.
- Do not include a Contact section or public contact details.
- Put `Games` on a separate `games.html` page.
- Support both mobile swipe and onscreen buttons for Snake.
- Do not use high-score persistence.
- Require final human approval before push/deploy.

## Goal

Build a responsive static personal professional website with a top navigation tab named `Games`, linking to a separate `games.html` page that includes a snake game with keyboard, mobile swipe, and onscreen button controls.

## Development Loops

| 루프 | 입력 | Act | Observe | 통과 기준 | 위험도 | HITL | 첫 루프 적합성 |
|---|---|---|---|---|---|---|---|
| 1. 안전/기준 확인 | 현재 repo, `.gitignore`, `index.html`, GitHub Pages 제약 | 토큰 파일 제외 상태 확인, 변경 범위 확정, 로컬 전용 작업 원칙 정리 | `github_token.txt`가 Git에 들어가지 않는지, 작업트리가 예상 가능한지 확인 | 토큰 미노출, 토큰 미커밋, 구현 전 기준 명확화 | 낮음 | GitHub 토큰 사용이 필요한 순간 승인 필요 | 매우 높음 |
| 2. 정적 사이트 골격 | 현재 `index.html`, 개인 사이트 목표 | 단일 정적 HTML 또는 `index.html`+`style.css`+`script.js` 구조 결정, 기본 문서 구조 작성 | 데스크톱/모바일에서 페이지가 깨지지 않는지 확인 | 페이지가 로컬에서 열리고, 기본 섹션과 상단 nav가 표시됨 | 낮음 | 이름, 직함, 소개 문구 확인 필요 | 높음 |
| 3. 반응형 상단 내비게이션 | 섹션 목록, `Games` 탭 요구 | 상단 nav에 Home/About/Experience/Projects/Research/Games 탭 구성, 모바일 레이아웃 적용 | 작은 화면에서 탭 줄바꿈/오버플로 확인 | 320px 폭에서도 nav와 본문이 겹치지 않음 | 낮음 | 탭 이름과 순서 확인 필요 | 높음 |
| 4. 프로페셔널 콘텐츠 섹션 | `http://nicatio.github.io`, 이력, 프로젝트, 링크, 사진/아바타 여부 | Hero, About, Projects, Experience, Research 섹션 작성 | 공개 프로필 참고 자료와 내용이 일치하는지, placeholder가 과하지 않은지 확인 | 전문적인 톤, 모바일 가독성, 링크 동작, 공개 자료 기반 정확성 | 중간 | 실명/소개/프로젝트 최종 공개 범위 확인 필요 | 중간 |
| 5. Games 페이지 라우팅 | 정적 사이트 구조, Games 탭, `games.html` 결정 | `Games` 탭이 별도 `games.html`로 이동하도록 구성 | nav 클릭/탭 이동과 상대 경로가 GitHub Pages에서 안전한지 확인 | 클릭 시 `games.html` 접근 가능, 뒤로가기/홈 이동 가능 | 낮음 | 없음 | 높음 |
| 6. Snake 게임 보드 렌더링 | HTML canvas 또는 DOM grid, 목표 게임 크기 | 고정 비율 게임판, 점수 표시, 시작/재시작 UI 작성 | 모바일/데스크톱에서 게임판 비율과 위치 확인 | 게임판이 화면 밖으로 넘치지 않고 선명하게 보임 | 중간 | 게임판 스타일 선호 확인 가능 | 중간 |
| 7. Snake 핵심 로직 | 게임 규칙, 보드 크기, 속도 | 이동 tick, 먹이 생성, 충돌, 성장, 점수 로직 구현 | 반복 플레이하며 충돌/성장/게임오버 상태 확인 | 자기충돌/벽충돌/먹이 획득이 일관되게 동작 | 중간 | 난이도/속도 선호 확인 가능 | 중간 |
| 8. 키보드 조작 | 데스크톱 입력 기준 | 방향키/WASD, pause/restart 키 처리 | 빠른 입력, 반대 방향 즉시 전환 방지 확인 | 키 입력이 안정적이고 페이지 스크롤을 방해하지 않음 | 중간 | WASD 포함 여부 확인 가능 | 중간 |
| 9. 모바일 터치 조작 | 터치 기기, 작은 화면, 스와이프+온스크린 버튼 결정 | 스와이프와 온스크린 방향 버튼 모두 구현 | iPhone/Android 폭에서 입력 정확도와 버튼 크기 확인 | 두 터치 방식 모두 방향 전환 가능, 스크롤과 충돌 최소화 | 중간~높음 | 없음 | 낮음~중간 |
| 10. 게임 상태 UX | 점수, 시작/일시정지/게임오버, 최고점 저장 미사용 결정 | start/pause/restart를 추가하고 high score/localStorage는 사용하지 않음 | 상태 전환과 재시작 반복 테스트 | 새 게임 시작이 명확하고 점수가 정확하며 저장 흔적 없음 | 중간 | 없음 | 낮음 |
| 11. 접근성/성능 점검 | 완성된 HTML/CSS/JS | 색 대비, focus 상태, reduced motion, JS 오류 확인 | 브라우저 콘솔, 키보드 탐색, 모바일 뷰 확인 | 콘솔 오류 없음, 탭 이동 가능, 텍스트 대비 양호 | 중간 | 디자인 선호 확인 가능 | 낮음 |
| 12. GitHub Pages 최종 확인 | 완성 파일, 원격 repo | 커밋 전 diff 검토, 토큰 제외 확인, 필요 시 push | `git status`, 배포 URL, 모바일 확인 | 토큰 미포함, 정적 파일만 배포, Pages에서 정상 표시 | 중간 | push 전 최종 승인 필수 | 낮음 |

## Recommended First Loop

가장 안전한 첫 번째 개발 루프는 **루프 1. 안전/기준 확인**입니다.

이유:

- 현재 폴더에 `github_token.txt`가 있으므로, 어떤 구현보다 먼저 토큰이 Git에 포함되지 않는지 확인하는 것이 안전합니다.
- 아직 사이트가 거의 빈 상태라서 이후 구조를 바꾸는 비용이 낮습니다.
- 인증, push, 배포 없이도 완료할 수 있어 요청한 "분석만" 범위와 맞습니다.

첫 번째 실제 코드 구현 루프로는 **루프 2. 정적 사이트 골격**을 추천합니다.

이유:

- 게임 로직보다 위험도가 낮고, 전체 페이지 구조와 반응형 기준을 먼저 고정할 수 있습니다.
- 이후 `Games` 탭과 Snake 게임을 추가할 위치가 명확해집니다.
- 모바일 레이아웃 문제를 초기에 발견할 수 있습니다.

## Human Confirmation Points

- `nicatio.github.io`에 없는 추가 개인 정보나 새 프로젝트 문구를 넣을지
- 외부 학술/프로필 링크 표시 범위
- 디자인 톤과 색상 선호
- push/deploy 전 최종 승인

## Token Handling Rule

If GitHub authentication becomes necessary later, use the value in `github_token.txt` only at runtime. Do not print it, copy it into source files, commit it, or include it in logs.
