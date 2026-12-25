# DevTrack 작업 지침

## 문서 구조

- 기술 노트는 하위 주제를 포함해 `<category>/notes.md`에 모으고 마지막 메모 뒤, 하단 내비게이션 앞에 추가한다. README는 목차로 사용하며 같은 주제의 별도 Markdown 문서를 만들지 않는다.
- 문서를 옮기거나 통합할 때 README·문서 링크와 첨부 상대 경로를 함께 갱신한다.

## 분류 방법

메모의 카테고리를 정하거나 옮길 곳을 추천할 때 `CATEGORIES.md`를 읽고 따른다. 아래는 요약이다.

1. 도구나 회사 이름보다 본문의 핵심 주제로 정한다. 제목과 본문의 주제가 다르면 본문을 따른다.
2. 인터뷰 문답 → AI용 스킬·MCP 소개 → 보안 → 화면 디자인 → AI와 무관한 기술 → AI 제품 사용법 → AI 활용 방법 → AI 일반론 순서로 확인하고 처음 맞는 곳을 고른다.
3. 상위보다 구체적인 하위 카테고리를 고르고, 한 메모는 한 곳에만 둔다.
4. 확실히 더 맞는 곳이 없으면 지금 자리에 둔다. 사용자가 입력한 카테고리는 바꾸지 않고 제안만 한다.
5. 중복되거나 곧 쓸모없어지는 메모는 삭제 후보로만 표시한다. 이동과 삭제는 사용자가 고른 것만 한다.

사용자가 기준과 다르게 고르는 일이 되풀이되면 `CATEGORIES.md`의 기준을 고치자고 제안한다.

## 분류와 목차

- 루트 `README.md`에서는 네 영역의 저장 대상 노트에 상대 경로로 직접 연결한다. 하위 목차가 필요한 경우 노트 링크 옆에 두고 하위 목차에서는 전체 목차로 돌아갈 수 있게 한다. `scripts/note-layout.mjs`가 `## ` 제목 네 개와 노트 링크의 이름·순서를 읽으므로 README의 다른 구역에는 `<h2>`를 쓰고, 같은 노트를 두 번 연결하지 않는다.
- AI는 기반·활용, 에이전트·연동, 제품·프로젝트 순으로 정리한다. 하네스와 결과 검증은 AI 에이전트에, 조직의 AI 도입 사례는 AX에 둔다.
- 카테고리를 추가하거나 이름·경로를 변경하면 루트 README의 링크와 설명, `CATEGORIES.md`, 관련 하위 README, `index.html`의 선택 항목, 로컬 자료 추가 대응표를 함께 확인한다. 저장에 쓰는 카테고리 값과 노트 경로의 대소문자를 그대로 유지한다. AX의 값과 경로는 `ai/AX`와 `ai/AX/notes.md`다.
- 목차를 수정한 뒤 상대 링크의 대상 파일, 경로의 대소문자, 영역 링크가 가리키는 위치를 검증한다.

## 원본 보존과 문서 표시

- `source/notion-export/`는 원본이다. 파일을 수정하거나 삭제하지 않는다.
- 기존 제목과 본문의 기술적 의미·텍스트, URL, 이미지, 코드, 목록 순서, 줄바꿈과 중복 메모를 보존하며 원문을 임의로 교정하거나 보완하지 않는다.
- 허용하는 표시 변경은 Toggle 구성, 일반 문단의 줄바꿈 표시, 아래의 첨부 표시와 내비게이션, 빈 제목 생성이다.
- 개별 기술 메모는 `<details>`와 `<summary><strong>제목</strong></summary>`로 작성한다. GitHub에서 제목 처리와 충돌하지 않도록 summary 안에 h1~h6 Heading을 넣지 않는다. Toggle 바깥에는 `---` 구분선을 둔다.
- 일반 문단에서 유지해야 할 줄바꿈은 줄 끝의 공백 두 개로 표시한다. 코드 블록·들여쓰기 코드·표의 내용은 수정하지 않고, 첨부 이미지는 삭제하거나 바이트를 변경하지 않는다.

## GitHub 노트 표시

- `scripts/note-layout.mjs`에서 문서 표시를 관리한다. 제목 아래에 전체·영역 목차, 같은 영역의 카테고리, 메모 수와 최신 메모 링크를 둔다. 문서 끝에는 맨 위, 전체·영역 목차와 해당 영역에서 이동 가능한 이전·다음 노트 링크를 둔다. 순서는 루트 README와 인터뷰 하위 README를 따른다.
- `devtrack-header`와 `devtrack-footer` 주석 사이의 각 자동 영역, `devtrack-top`과 `devtrack-latest` 앵커만 내비게이션 갱신 대상으로 삼는다. 최신 메모는 마지막 메모의 ID 주석 또는 토글 바로 앞에 연결한다. 이미지 묶음은 메모 개수에 포함하지 않는다.
- 코드와 표 밖의 독립된 로컬 이미지에는 원본으로 연결되는 `<a href="…"><img src="…" alt="…" width="…"></a>`를 사용한다. 일반 너비는 최대 600px, 대체 텍스트나 파일명에서 코드·터미널 캡처로 확인되는 경우 최대 800px이다. 세로 길이가 800px 이내가 되도록 비율을 유지하고 작은 이미지는 확대하지 않는다. GIF를 포함한 원본 파일과 대체 텍스트를 보존한다.
- 빈 줄만 사이에 있는 독립된 이미지 2장 이상은 그 자리에서 `<details>`와 `<summary>🖼️ 첨부 이미지 N장 보기</summary>`로 한 번만 묶는다. 설명이나 목록을 가로질러 이미지를 모으지 않는다. 이미지 토글은 메모 안에 두며 별도 구분선이나 제목 태그를 넣지 않는다.
- 목차 링크나 카테고리 순서를 변경한 경우 `node scripts/local-drafts.mjs layout`으로 확인한다. 갱신이 필요하면 `node scripts/local-drafts.mjs layout --write` 후 다시 확인한다. 이 명령은 초안이나 기존 메모 본문을 변경하지 않는다.

## Local drafts

Before handling `index.html`, `drafts.json`, `assets/drafts/`, or any request to collect, save, import, organize or process local drafts, read `.codex/instructions/local-drafts.md` in full and follow it. Do not process or delete drafts without those instructions.

자료 반영에는 `node scripts/local-drafts.mjs plan`으로 미리보기한 뒤 `apply`와 `verify`를 실행한다. 사용자가 커밋과 푸시를 요청한 경우 `publish`로 반영·검증·커밋·푸시를 수행한다. 노션 등록은 `index.html`의 [노션 자동 등록]이 맡으며, 켜져 있으면 `publish`가 아직 등록되지 않은 대상 자료만 마저 등록한다. 원격 커밋과 초안 스냅샷이 확인되고 남은 노션 등록이 없으면 `publish`가 `drafts.json`을 삭제한다. 각 명령과 실패 시 재실행 절차는 `.codex/instructions/local-drafts.md`를 따른다.
