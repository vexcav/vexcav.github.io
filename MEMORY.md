# MEMORY.md

## Goal
- Static professional GitHub Pages site with responsive layout, same-page Games section, and keyboard/touch Snake game.

## Scope / Out of Scope
- Scope: static HTML/CSS/JS, profile content from `nicatio.github.io`, no Contact section, same-page Games menu, Snake with keyboard + swipe + buttons, GitHub Pages readiness.
- Out of Scope: backend, external services, frontend frameworks, unapproved push/deploy, token exposure, generated personal facts not in confirmed sources.

## Execution
- Mode: `CODEX_WORKER + CLAUDE_VERIFIER`
- Claude model: `claude-sonnet-5`
- Last test: `PASS`; same-page Games migration static check and JS syntax verified.

## Current State
- 상태: `DEPLOYED`
- 완료 루프: content/nav, full Snake game, black/white reveal design, 2.5D cube Snake, same-page Games.
- 다음 루프: post-deploy visual review in browser.
- Retry: `0/3`
- fingerprint: `same-page-games-section`
- blocker: none.
- 마지막 정상 commit·URL: `545de61 Render snake game as tilted cube blocks`; `https://vexcav.github.io/` and `https://vexcav.github.io/games.html`.

## Acceptance
- Static relative-path site runs without build/backend.
- Responsive at `375px`, `768px`, `1440px`.
- `Games` menu opens same-page `#games`; `games.html` redirects to that section.
- Snake supports keyboard, swipe, and onscreen buttons.
- No high-score persistence.
- `github_token.txt` is never printed, logged, committed, or stored in source/docs.
- Claude full verification must pass before `PASSED`; human approval required before push/deploy.

## Guardrails
- 확인되지 않은 개인 정보 생성 금지.
- 기존 콘텐츠 임의 삭제 금지.
- 테스트 삭제·완화 금지.
- 대규모 재작성 금지.
- 백엔드·외부 서비스·프레임워크 임의 추가 금지.
- 토큰 출력·로그·코드·문서·Git 저장 금지.

## Retry / HITL
- Retry: one root cause, minimum related files only, max `3` per error.
- Stop: same fingerprint appears `2` times.
- HITL: push/deploy, token use, GitHub auth issue, content ambiguity, destructive change, repeated verifier/tool failure.

## Recent Loops
| Loop | 상태 | 실행 모드·모델 | 변경 파일 | 테스트 결과 | Retry | 다음 작업 |
|---|---|---|---|---|---|---|
| 2.5D cube Snake render | PASS | CODEX_WORKER, no wait | `script.js`, `MEMORY.md`, `AORR_LOG.md` | node syntax OK, pushed | 0 | Verify cache refresh |
| Project/publication update | PASS | CODEX_WORKER, no wait | `index.html`, `styles.css`, `script.js`, `MEMORY.md`, `AORR_LOG.md` | static check OK | 0 | Push/deploy |
| Same-page Games | PASS | CODEX_WORKER, no wait | `index.html`, `games.html`, `script.js`, `MEMORY.md`, `AORR_LOG.md` | node syntax + static grep OK | 0 | Push/deploy |
