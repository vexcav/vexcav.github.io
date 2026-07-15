# AORR.md

## 1. Target과 완료 기준

Target:

- 정적 프로페셔널 웹사이트를 `vexcav.github.io`용 GitHub Pages 저장소에 구축한다.
- 데스크톱, 태블릿, 모바일 반응형 레이아웃을 지원한다.
- 상단 내비게이션에 `Games` 메뉴를 제공하고 별도 `games.html`로 연결한다.
- `Games`에서 키보드, 모바일 스와이프, 온스크린 버튼으로 조작 가능한 지렁이 게임을 제공한다.
- 사람 승인 후 GitHub Pages에 배포한다.

완료 기준:

- `index.html`과 필요한 정적 자산만으로 실행된다. 빌드 서버나 백엔드가 필요하지 않다.
- 360px 모바일, 768px 태블릿, 1280px 이상 데스크톱에서 주요 UI가 겹치거나 잘리지 않는다.
- `Games` 메뉴가 접근 가능하고, 별도 `games.html` 게임 화면으로 이동한다.
- 지렁이 게임은 시작, 이동, 먹이 획득, 성장, 점수, 충돌, 게임오버, 재시작이 동작한다.
- 키보드 방향키 또는 WASD, 모바일 스와이프, 온스크린 버튼 입력이 모두 동작한다.
- `github_token.txt`는 출력, 코드 저장, Git 커밋, 로그 포함이 없어야 한다.
- Claude Code CLI Sonnet의 전체 검증이 통과해야 `PASSED`로 전이한다.
- 배포는 `DEPLOY_APPROVAL_REQUIRED`에서 사람 승인 후에만 진행한다.

## 2. Act: Codex가 수행할 최소 수정

상태: `READY` -> `ACTING`

- Codex는 한 번에 하나의 개발 루프만 수행한다.
- Codex는 현재 루프의 목표를 만족하는 최소 파일만 수정한다.
- Codex는 기존 저장소 구조를 우선한다. 현재는 정적 파일 중심 구조를 기본값으로 한다.
- Codex는 구현 중 `github_token.txt`를 읽지 않는다. GitHub 인증이 필요한 배포 단계에서만 런타임으로 사용한다.
- Codex는 `push`, 배포, 토큰 사용 전 반드시 `DEPLOY_APPROVAL_REQUIRED` 또는 `HITL_REQUIRED`로 멈춘다.
- Retry에서는 Claude의 실패 분류 중 원인 하나만 선택하고, 그 원인과 직접 관련된 파일만 수정한다.
- 불명확한 개인 정보, 디자인 취향, 프로젝트 내용은 `[사람 확인 필요]`로 남긴다.

## 3. Observe: Claude가 실행할 테스트와 수집할 결과

상태: `ACTING` -> `VERIFYING`

Claude Code CLI Sonnet은 Verifier로서 매 루프 후 동일한 전체 검증을 실행한다.

테스트:

- 저장소 안전성: `git status --short --branch`, `git check-ignore github_token.txt`, `git ls-files github_token.txt` 결과를 수집한다.
- 파일 구조: `rg --files -g '!github_token.txt'`로 정적 자산 목록을 수집한다.
- HTML 검증: 문서 구조, `meta viewport`, 내비게이션, 섹션 id, 접근 가능한 버튼/링크를 확인한다.
- CSS 검증: 360px, 768px, 1280px 이상 viewport에서 레이아웃, 오버플로, 텍스트 잘림, 터치 타깃 크기를 확인한다.
- JavaScript 검증: 문법 오류, 콘솔 오류, 이벤트 리스너, 상태 전환 오류를 확인한다.
- Games 검증: `Games` 메뉴 클릭 또는 탭으로 게임 영역에 접근 가능한지 확인한다.
- Snake 검증: 시작, 이동, 먹이, 성장, 점수, 벽 충돌, 자기 충돌, 게임오버, 재시작을 확인한다.
- 키보드 입력 검증: 방향키와 WASD 중 구현된 입력이 반대 방향 즉시 전환 방지와 함께 동작하는지 확인한다.
- 터치 입력 검증: 모바일 viewport에서 스와이프 또는 온스크린 버튼이 동작하고 페이지 스크롤과 충돌하지 않는지 확인한다.
- 접근성 검증: 키보드 포커스, visible focus, 버튼 이름, 색 대비, reduced motion 고려 여부를 확인한다.
- 배포 준비 검증: 외부 빌드 의존성 없이 GitHub Pages에서 제공 가능한 상대 경로 정적 파일인지 확인한다.

수집 결과:

- 상태: `PASSED`, `RETRYING`, `BLOCKED`, `HITL_REQUIRED` 중 하나
- 실패 분류: `HTML`, `CSS`, `JAVASCRIPT`, `GAME`, `CONTENT`, `TEST`, `ENVIRONMENT`, `GITHUB`, `DEPLOYMENT`, `UNKNOWN`
- 실패 위치: 파일과 가능한 경우 줄 번호
- 재현 절차: 실행 명령, viewport, 입력 이벤트
- 관찰 자료: 콘솔 오류, 스크린샷 설명, DOM 상태, 게임 상태
- Claude CLI 사용 불가 시: 결과에 `CODEX_FALLBACK`을 기록하고 Codex가 동일 검증을 수행한다.

## 4. Reason: 실패 원인 분류

상태: `VERIFYING` -> `RETRYING` 또는 `HITL_REQUIRED` 또는 `BLOCKED`

- `HTML`: 문서 구조, 잘못된 태그, 내비게이션 연결, viewport meta, 접근성 속성 문제
- `CSS`: 반응형 깨짐, 오버플로, 텍스트 잘림, 터치 타깃, focus 표시, 색 대비 문제
- `JAVASCRIPT`: 문법 오류, 런타임 오류, 이벤트 바인딩, 상태 초기화, DOM 참조 문제
- `GAME`: 지렁이 규칙, 충돌 판정, 먹이 생성, 점수, 속도, 재시작, 입력 큐 문제
- `CONTENT`: 개인 소개, 경력, 프로젝트, 공개 가능 정보가 불명확한 문제
- `TEST`: Verifier 테스트 자체의 오류, 잘못된 기대값, 재현 절차 누락 문제
- `ENVIRONMENT`: Claude CLI, 브라우저, 로컬 서버, Node, Python 등 실행 환경 문제
- `GITHUB`: 원격 저장소, 인증, 브랜치, 토큰, 권한 문제
- `DEPLOYMENT`: GitHub Pages 설정, 배포 지연, 배포 URL, 캐시, 정적 경로 문제
- `UNKNOWN`: 원인이 하나로 좁혀지지 않은 문제. 이 경우 추가 관찰 후 한 원인으로 재분류한다.

Reason 규칙:

- Claude는 실패마다 하나의 주 실패 분류를 지정한다.
- 여러 실패가 있으면 사용자 영향이 가장 큰 실패 하나를 우선한다.
- 원인이 사람 정보 부족이면 `CONTENT`가 아니라 `HITL_REQUIRED`로 멈춘다.
- 토큰 노출 가능성, 인증 실패, 배포 승인 필요는 즉시 `HITL_REQUIRED` 또는 `DEPLOY_APPROVAL_REQUIRED`로 멈춘다.

## 5. Repeat: Codex 최소 수정 -> Claude 동일 테스트 재실행

상태: `RETRYING` -> `ACTING` -> `VERIFYING`

- Codex는 Claude의 주 실패 분류 하나만 처리한다.
- Codex는 해당 실패와 직접 관련된 파일만 수정한다.
- Codex는 수정 후 자체적으로 범위를 요약하되, 최종 판정은 Claude의 동일 전체 검증에 맡긴다.
- Claude는 이전에 실패한 테스트만이 아니라 전체 검증을 다시 실행한다.
- 전체 검증이 모두 통과하면 `PASSED`로 전이한다.
- 새 실패가 발생하면 새 실패 분류를 기록하고 `RETRYING`으로 전이한다.
- Claude CLI 사용 불가 시 `CODEX_FALLBACK`을 기록하고 Codex가 수정과 테스트를 모두 수행한다.

## 6. Stop과 HITL 조건

Stop 상태:

- `PASSED`: Claude 전체 검증 통과. 배포 전 상태이며, 다음 상태는 `DEPLOY_APPROVAL_REQUIRED`이다.
- `DEPLOY_APPROVAL_REQUIRED`: push와 GitHub Pages 배포 전에 사람 승인이 필요하다.
- `DEPLOYED`: 승인 후 배포가 완료되고 GitHub Pages URL 검증이 통과한 상태이다.
- `BLOCKED`: 환경, 권한, 원격 저장소, 도구 문제로 더 진행할 수 없는 상태이다.
- `HITL_REQUIRED`: 사람 확인 없이는 안전하게 결정할 수 없는 상태이다.

HITL 조건:

- 개인 이름, 직함, 소개, 경력, 프로젝트가 불명확한 경우
- `nicatio.github.io`에 없는 추가 개인 정보나 새 콘텐츠가 필요한 경우
- Contact 섹션이나 공개 연락처를 다시 추가하려는 경우
- 최고점 저장 같은 localStorage 사용을 추가하려는 경우
- `github_token.txt` 사용, GitHub 인증, push, 배포가 필요한 경우
- 토큰이 Git에 포함되었거나 포함될 가능성이 있는 경우
- 원격 브랜치와 로컬 변경 충돌이 있는 경우
- Claude CLI Sonnet 사용 불가가 반복되어 검증 신뢰도가 낮은 경우

## 7. 개발 루프 표

| 루프 | 입력 | Codex Act | Claude Verify | 통과 기준 | 다음 상태 |
|---|---|---|---|---|---|
| 1. 안전/기준 확인 | `STEP1_ANALYSIS.md`, 저장소 구조, `.gitignore` | 토큰 제외 기준과 정적 사이트 변경 범위를 확인한다. 필요 시 문서만 최소 수정한다. | 토큰 파일 미추적, `.gitignore` 포함, 작업트리 상태, 정적 파일 목록 확인 | 토큰 미노출, 토큰 미커밋, 루프 기준 명확 | `READY` 또는 `HITL_REQUIRED` |
| 2. 정적 사이트 골격 | 현재 `index.html`, 목표 사이트 구조 | `index.html` 중심의 정적 골격 또는 필요한 최소 정적 자산을 만든다. | HTML 구조, viewport, 기본 섹션, 콘솔 오류 없음 확인 | 페이지가 로컬에서 열리고 기본 섹션이 표시됨 | `READY` 또는 `RETRYING` |
| 3. 반응형 내비게이션 | 상단 메뉴 요구, `Games` 메뉴 | 데스크톱/모바일 내비게이션과 `Games` 메뉴를 최소 구현한다. | 360px, 768px, 1280px에서 nav 오버플로와 탭 접근 확인 | 모든 viewport에서 메뉴가 보이고 조작 가능 | `READY` 또는 `RETRYING` |
| 4. 프로페셔널 콘텐츠 | 개인 소개, 경력, 프로젝트, 연구 링크 | 확인된 내용만 반영하고 불명확한 항목은 `[사람 확인 필요]`로 표시한다. | 콘텐츠 가독성, 공개 정보, 링크, placeholder 여부 확인 | 전문적 톤과 반응형 가독성 충족, Contact 섹션 없음 | `READY`, `RETRYING`, 또는 `HITL_REQUIRED` |
| 5. Games 접근 흐름 | 내비게이션, 별도 `games.html` 결정 | `Games` 메뉴에서 별도 게임 페이지로 접근하는 흐름을 구현한다. | 클릭, 탭, 키보드 포커스로 `games.html` 접근 확인 | Games 접근이 명확하고 상대 경로가 안전함 | `READY` 또는 `RETRYING` |
| 6. 게임 보드 렌더링 | 게임 영역, 화면 크기 기준 | 지렁이 게임 보드, 점수, 시작/재시작 UI를 최소 구현한다. | desktop/mobile viewport에서 보드 비율, 선명도, UI 겹침 확인 | 보드가 화면에 맞고 조작 UI가 보임 | `READY` 또는 `RETRYING` |
| 7. 게임 핵심 로직 | Snake 규칙 | 이동 tick, 먹이, 성장, 점수, 충돌, 게임오버를 구현한다. | 반복 플레이로 규칙, 점수, 충돌, 재시작 확인 | 핵심 게임 루프가 일관되게 동작 | `READY` 또는 `RETRYING` |
| 8. 키보드 조작 | 데스크톱 입력 | 방향키와 WASD 중 정한 입력을 구현하고 반대 방향 즉시 전환을 막는다. | 키 입력, 스크롤 방지, 빠른 입력 안정성 확인 | 키보드로 플레이 가능하고 입력 오류 없음 | `READY` 또는 `RETRYING` |
| 9. 모바일 터치 조작 | 스와이프와 온스크린 버튼 결정 | 스와이프와 온스크린 방향 버튼을 모두 구현한다. | 모바일 viewport에서 두 입력, 스크롤 충돌, 버튼 크기 확인 | 터치로 플레이 가능하고 UI가 겹치지 않음 | `READY` 또는 `RETRYING` |
| 10. 게임 상태 UX | 점수, 일시정지, 최고점 미사용 결정 | 시작, 일시정지, 게임오버, 재시작을 구현하고 localStorage는 사용하지 않는다. | 상태 전환, 점수 초기화, 저장 흔적 없음, 재시작 확인 | 반복 플레이에서 상태가 꼬이지 않고 저장을 남기지 않음 | `READY` 또는 `RETRYING` |
| 11. 접근성/마감 검증 | 완성 후보 정적 사이트 | 레이아웃, focus, labels, reduced motion, 오류 정리를 최소 수정한다. | 전체 검증, 접근성, 콘솔, 반응형, 정적 경로 확인 | Claude 전체 검증 통과 | `PASSED` 또는 `RETRYING` |
| 12. 배포 | `PASSED` 상태, 사람 승인, GitHub 원격 | 승인 후에만 commit, push, GitHub Pages 확인을 수행한다. | 원격 커밋, Pages URL, 배포 화면, 모바일 접근 확인 | 배포 URL에서 사이트와 게임 정상 동작 | `DEPLOYED`, `DEPLOYMENT`, `GITHUB`, 또는 `BLOCKED` |

## 8. Self-Correcting TDD Loop

Verifier runtime discovery:

- `claude` command in current PATH: unavailable.
- Claude CLI binary found: `/Users/pome/.local/bin/claude`
- Claude Code version: `2.1.210`
- Login status: `loggedIn=true`, `authMethod=claude.ai`, `apiProvider=firstParty`.
- Sonnet model probe: `--model sonnet` reached `modelUsage.claude-sonnet-5`; the probe ended with `error_max_budget_usd`, not an auth or model-availability error.
- Sonnet 5 availability: confirmed usable.
- Available usable Sonnet model: `claude-sonnet-5`.
- Actual verifier model for this state machine: `claude-sonnet-5`.
- Fallback status: `CODEX_FALLBACK` available but inactive.
- Fallback reason: none; Claude Code CLI Sonnet is authenticated and executable.

Model selection rule:

- If Claude login becomes available, use Sonnet 5 when the CLI can actually execute it.
- If Sonnet 5 cannot execute, use the newest Sonnet model that the CLI can actually execute.
- Record the exact executed model name in `AORR.md` and `MEMORY.md` before using it as Verifier.
- If no Sonnet model can execute, keep `CODEX_FALLBACK` and record the reason.

Default roles:

- Codex is `Worker`: code analysis and minimal source changes only.
- Claude Code CLI Sonnet is `Verifier`: pre-change and post-change tests only.
- Codex does not duplicate tests already executed by Claude.
- Claude unavailable mode is `CODEX_FALLBACK`: Codex performs both the minimal fix and verification only if Claude stops being executable, and records fallback use.

Execution order:

1. `READY` -> `VERIFYING`: Claude runs the pre-change full verifier test suite before Codex edits code.
2. Claude reports failing items, core error, related files and lines, command, exit code, and fingerprint.
3. `VERIFYING` -> `ACTING`: Codex chooses one root cause and modifies only the minimum related file set.
4. `ACTING` -> `VERIFYING`: Claude reruns the same full verifier test suite.
5. If tests fail, Claude reports the new result and fingerprint.
6. `VERIFYING` -> `RETRYING` -> `ACTING`: Codex performs the next minimum correction for one cause only.
7. Claude's full test suite must pass before the state can become `PASSED`.

Verifier test scope:

- File existence and relative paths.
- HTML structure and internal links.
- CSS responsive behavior at `375px`, `768px`, and `1440px`.
- JavaScript parse/runtime errors.
- Snake game behavior and inputs.
- Local HTTP response.
- GitHub Pages compatibility for static relative-path hosting.
- Token safety: `github_token.txt` must not be printed, tracked, committed, or referenced by source.

Required failure record:

- Execution subject: `Claude Code CLI Sonnet` or `CODEX_FALLBACK`.
- Actual model: exact Sonnet model name or `CODEX_FALLBACK`.
- Command.
- Exit code.
- Core error.
- Related file and line.
- Fingerprint.
- Final state.

Fingerprint rule:

- A fingerprint is a stable string made from failure classification, command, exit code, core error summary, and related file path.
- Claude must report the fingerprint after every verifier run.
- Codex must compare the new fingerprint with prior fingerprints before retrying.

Retry rule:

- Maximum retries per error: `3`.
- Stop if the same fingerprint appears `2` times.
- One retry may address only one root cause.
- One retry may modify only the minimum files directly related to that cause.
- Tests may not be deleted, skipped, weakened, or rewritten to hide a failure.
- Verifier scope must remain the same across retries unless a `TEST` failure classification proves the test itself is invalid.

State transitions:

- `READY` -> `VERIFYING`: request Claude pre-change verification.
- `VERIFYING` -> `ACTING`: Claude reports a failure that Codex can fix.
- `ACTING` -> `VERIFYING`: Codex finishes a minimal correction.
- `VERIFYING` -> `RETRYING`: verification fails after a Codex change.
- `RETRYING` -> `ACTING`: choose one cause and perform the next minimal correction.
- `VERIFYING` -> `PASSED`: Claude full verification passes.
- `PASSED` -> `DEPLOY_APPROVAL_REQUIRED`: deployment is ready but not approved.
- `DEPLOY_APPROVAL_REQUIRED` -> `DEPLOYED`: human approves push/deploy and deployment verification passes.
- Any state -> `HITL_REQUIRED`: unclear content, token use, authentication, push, or deployment requires human decision.
- Any state -> `BLOCKED`: required tools, credentials, or environment are unavailable and no safe fallback remains.

Fallback operation:

- Use `CODEX_FALLBACK` only when Claude CLI cannot execute verifier prompts.
- Record fallback reason before running fallback verification.
- In fallback mode, Codex may run the same verifier scope, but must label all results with `CODEX_FALLBACK`.
- If Claude later becomes available, switch back to Claude Verifier after recording the actual executable Sonnet model.
