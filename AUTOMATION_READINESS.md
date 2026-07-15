# AUTOMATION_READINESS.md

## Automation Readiness

| 루프 | 자동화 수준 | Codex 역할 | Claude Verifier | 위험도 | 권한 | Rollback | 준비 상태 | 보완점 |
|---|---|---|---|---|---|---|---|---|
| 1. 안전/기준 확인 | AUTO | 토큰 제외와 작업 범위 문서화 | Git 상태, ignore, 추적 여부 확인 | 낮음 | 로컬 읽기 | 문서 이전 상태 복원 | 완료 가능 | 반복 실행 기준 유지 |
| 2. 정적 사이트 골격 | AUTO | 최소 HTML/CSS/JS 골격 수정 | 구조, viewport, 상대 경로, HTTP 200 확인 | 낮음 | 로컬 파일 쓰기 | `git restore` 또는 파일 diff 되돌림 | 완료: PASS | 없음 |
| 3. 반응형 내비게이션 | AUTO | nav와 모바일 CSS 최소 조정 | 375/768/1440 레이아웃, 내부 링크 확인 | 낮음 | 로컬 파일 쓰기 | CSS/HTML 변경분 되돌림 | 준비됨 | 시각 스냅샷 기준 필요 |
| 4. 프로페셔널 콘텐츠 | HITL | `nicatio.github.io` 기반 콘텐츠 정리 | 공개 출처 일치, 연락처 숨김 확인 | 중간 | 로컬 파일 쓰기 | 콘텐츠 블록 되돌림 | 부분 준비 | 추가 개인정보 생성 금지 |
| 5. Games 페이지 라우팅 | AUTO | `games.html` 연결과 왕복 링크 보강 | 링크, 상대 경로, HTTP 200 확인 | 낮음 | 로컬 파일 쓰기 | HTML 변경분 되돌림 | 대부분 완료 | active nav/접근성 확인 |
| 6. 게임 보드 렌더링 | AUTO | 보드, 점수, 시작/재시작 UI 최소 구현 | canvas 표시, 크기, 겹침, 콘솔 확인 | 중간 | 로컬 파일 쓰기 | `games.html`/JS/CSS 되돌림 | 지금 가장 적합 | 픽셀/모바일 시각 검증 필요 |
| 7. Snake 핵심 로직 | AUTO | 이동, 먹이, 성장, 충돌 최소 구현 | 규칙 시뮬레이션, 점수, 게임오버 확인 | 중간 | 로컬 파일 쓰기 | JS 변경분 되돌림 | 보드 후 준비 | 결정적 테스트 훅 필요 |
| 8. 키보드 조작 | AUTO | 방향키/WASD와 역방향 방지 구현 | 키 이벤트, 스크롤 방지 확인 | 중간 | 로컬 파일 쓰기 | JS 변경분 되돌림 | 로직 후 준비 | 빠른 입력 재현 케이스 필요 |
| 9. 모바일 터치 조작 | HITL | 스와이프와 온스크린 버튼 구현 | 터치 이벤트, 버튼 크기, 스크롤 충돌 확인 | 중간~높음 | 로컬 파일 쓰기 | JS/CSS 변경분 되돌림 | 기술적으로 준비 | 실제 기기 감각은 사람 확인 |
| 10. 게임 상태 UX | AUTO | 시작/일시정지/재시작, 저장 미사용 보장 | 상태 전환, localStorage 미사용 확인 | 중간 | 로컬 파일 쓰기 | JS/HTML 되돌림 | 로직 후 준비 | 상태 전이 표 필요 |
| 11. 접근성/마감 검증 | HITL | 자동 지적사항 최소 수정 | focus, labels, 대비, 콘솔, 반응형 확인 | 중간 | 로컬 파일 쓰기 | 변경분 되돌림 | 후반 준비 | 디자인 취향은 사람 확인 |
| 12. GitHub Pages 최종 확인 | MANUAL | 승인 후 commit/push/deploy 지원 | 원격, URL, 모바일 배포 확인 | 중간 | GitHub 인증, 네트워크 | revert commit 또는 추가 수정 commit | 승인 전 대기 | push/deploy 명시 승인 필요 |

## 핵심 판단

- 지금 자동화하기 가장 좋은 루프: **루프 6. 게임 보드 렌더링**. 정적 shell이 Claude 검증을 통과했고, 전체 게임 로직 전의 작은 UI 단위라 실패 범위가 작다.
- 사람이 반드시 승인해야 하는 지점: GitHub token 사용, commit/push/deploy, 공개 연락처 정책 변경, `nicatio.github.io`에 없는 개인정보 추가, 대규모 재작성, 실제 모바일 조작감 최종 판단.
- Claude Verifier 확인 항목: 토큰 미추적, 상대 경로, HTML 구조, 375/768/1440 반응형, 콘솔 오류, HTTP 200, Games 링크, canvas 표시, 접근성 focus/labels, GitHub Pages 호환성.
- Claude 사용 불가 시 Fallback: `CODEX_FALLBACK`으로 기록하고 Codex가 같은 검증 범위를 실행하되, 결과와 fingerprint를 `AORR_LOG.md`에 남긴다.
- 운영 전 필요한 테스트·권한·모니터링: Claude verifier 예산/로그, 로컬 HTTP 검증, 모바일 viewport 검증, token ignore 확인, GitHub push 승인, Pages URL smoke check, 배포 후 수동 모바일 확인.
- 현업 적용 다음 액션 3개: 1. 루프 6을 한 번의 Act로 자동화한다. 2. Claude verifier 출력 JSON 형식을 고정한다. 3. push/deploy 승인 체크리스트를 별도 단계로 잠근다.
