# DevTrack 작업 지침

## 문서 구조

- 기술 노트는 하위 주제를 포함해 `<category>/notes.md`에 모으고 기존 문서 끝에 추가한다. README는 목차로 사용하며 같은 주제의 별도 Markdown 문서를 만들지 않는다.
- 문서를 옮기거나 통합할 때 README·문서 링크와 첨부 상대 경로를 함께 갱신한다.

## 분류와 목차

- 루트 `README.md`에서는 네 영역의 저장 대상 노트에 상대 경로로 직접 연결한다. 하위 목차가 필요한 경우 노트 링크 옆에 두고 하위 목차에서는 전체 목차로 돌아갈 수 있게 한다.
- AI는 기반·활용, 에이전트·연동, 제품·프로젝트 순으로 정리한다. 하네스와 결과 검증은 AI 에이전트에, 조직의 AI 도입 사례는 AX에 둔다.
- 카테고리를 추가하거나 이름·경로를 변경하면 루트 README, 관련 하위 README, `index.html`의 선택 항목, 로컬 자료 추가 대응표를 함께 확인한다. 저장에 쓰는 카테고리 값과 노트 경로의 대소문자를 그대로 유지한다. AX의 값과 경로는 `ai/AX`와 `ai/AX/notes.md`다.
- 목차를 수정한 뒤 상대 링크의 대상 파일, 경로의 대소문자, 영역 링크가 가리키는 위치를 검증한다.

## 원본 보존과 문서 표시

- `source/notion-export/`는 원본이다. 파일을 수정하거나 삭제하지 않는다.
- 기존 제목과 본문의 기술적 의미·텍스트, URL, 이미지, 코드, 목록 순서, 줄바꿈과 중복 메모를 보존하며 원문을 임의로 교정하거나 보완하지 않는다.
- 허용하는 표시 변경은 Toggle 구성, 일반 문단의 줄바꿈 표시, 코드 블록·들여쓰기 코드·표 밖에 있는 첨부 이미지 참조의 상대 경로 조정, 빈 제목 생성이다.
- 개별 기술 메모는 `<details>`와 `<summary><strong>제목</strong></summary>`로 작성한다. GitHub에서 제목 처리와 충돌하지 않도록 summary 안에 h1~h6 Heading을 넣지 않는다. Toggle 바깥에는 `---` 구분선을 둔다.
- 일반 문단에서 유지해야 할 줄바꿈은 줄 끝의 공백 두 개로 표시한다. 코드 블록·들여쓰기 코드·표의 내용은 수정하지 않고, 첨부 이미지는 삭제하거나 바이트를 변경하지 않는다.

## Local drafts

Before handling `index.html`, `drafts.json`, `assets/drafts/`, or any request to collect, save, import, organize or process local drafts, read `.codex/instructions/local-drafts.md` in full and follow it. Do not process or delete drafts without those instructions.

자료 반영에는 `node scripts/local-drafts.mjs plan`으로 미리보기한 뒤 `apply`와 `verify`를 실행한다. 사용자가 커밋과 푸시를 요청한 경우 `publish`로 반영·검증·커밋·푸시를 수행한다. 원격 커밋과 초안 스냅샷이 확인되면 `publish`가 `drafts.json`을 삭제한다. 각 명령과 실패 시 재실행 절차는 `.codex/instructions/local-drafts.md`를 따른다.
