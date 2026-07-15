# MEMORY.md

## Goal
- Static professional GitHub Pages site with responsive layout, separate `games.html`, and keyboard/touch Snake game.

## Scope / Out of Scope
- Scope: static HTML/CSS/JS, profile content from `nicatio.github.io`, no Contact section, Games menu, Snake with keyboard + swipe + buttons, GitHub Pages readiness.
- Out of Scope: backend, external services, frontend frameworks, unapproved push/deploy, token exposure, generated personal facts not in confirmed sources.

## Execution
- Mode: `CODEX_WORKER + CLAUDE_VERIFIER`
- Claude model: `claude-sonnet-5`
- Last test: `PASS`; subdued ambient gradient pushed and CSS verified.

## Current State
- 상태: `DEPLOYED`
- 완료 루프: content/nav, Contact removal, full Snake game, black/white reveal design, ambient network background.
- 다음 루프: post-deploy visual review in browser.
- Retry: `0/3`
- fingerprint: `gradient-subtle-edge017-center0119`
- blocker: none.
- 마지막 정상 commit·URL: `930cc5d Subdue ambient line gradient`; `https://vexcav.github.io/` and `https://vexcav.github.io/games.html`.

## Acceptance
- Static relative-path site runs without build/backend.
- Responsive at `375px`, `768px`, `1440px`.
- `Games` menu opens separate `games.html`.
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
| Focus/dot-line visibility | PASS | CODEX_WORKER + Claude `claude-sonnet-5` | `styles.css`, `script.js`, `MEMORY.md`, `AORR_LOG.md` | post PASS | 0 | Deploy |
| Deploy + ambient fade push | PASS | CODEX_WORKER, no wait | `script.js`, `styles.css`, `MEMORY.md`, `AORR_LOG.md` | HTTP 200, cache-bust script OK | 0 | Visual review |
| Subdue ambient gradient | PASS | CODEX_WORKER, no wait | `styles.css`, `script.js`, `MEMORY.md`, `AORR_LOG.md` | pushed, cache propagation pending | 0 | Verify cache refresh |
