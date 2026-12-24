# 카테고리 정하는 기준

[전체 목차](README.md)

메모를 어느 노트에 둘지 정하는 기준입니다. 2026년 12월에 메모를 직접 옮기고, 지우고, 남긴 선택에서 뽑았습니다. 카테고리마다 담는 내용은 [README](README.md)에, 저장에 쓰는 값과 경로는 [로컬 자료 추가 대응표](.codex/instructions/local-drafts.md)에 있습니다.

## 기본 원칙

1. **주제로 정한다.** 메모에 나온 도구나 회사 이름보다, 읽고 나서 남는 내용이 무엇인지 본다. Claude가 나와도 API 설계 이야기면 `backend`다.
2. **다시 찾을 곳에 둔다.** 나중에 이 내용이 필요할 때 어느 노트를 먼저 열지 생각한다.
3. **더 구체적인 곳을 고른다.** `ai`보다 `ai/agents`, `devops`보다 `devops/ci-cd`가 맞으면 하위 카테고리에 둔다.
4. **한 곳에만 둔다.** 두 주제가 섞이면 본문에서 비중이 큰 쪽을 고르고 복사본을 만들지 않는다.
5. **애매하면 옮기지 않는다.** 확실히 더 맞는 곳이 없으면 지금 자리에 둔다.

## 정하는 순서

위에서부터 확인하고, 처음 맞는 곳으로 정한다.

| # | 질문 | 카테고리 |
| --- | --- | --- |
| 1 | 번호가 붙은 인터뷰 질문과 답변인가 | `interview/*` (질문의 주제로 하위 선택) |
| 2 | AI에 설치하거나 연결해서 쓰는 스킬 · 플러그인 · MCP를 소개하는가 | `ai/mcp-skill` |
| 3 | 해킹, 취약점, 정보 유출, 프롬프트 인젝션, 안전한 접속이 핵심인가 | `security` |
| 4 | 화면의 모양, UX, 디자인 용어, 디자인 프롬프트가 핵심인가 | `design` |
| 5 | AI와 무관하게도 성립하는 기술 내용인가 | 해당 기술 카테고리 |
| 6 | 특정 AI 제품의 사용법이나 기능인가 | `ai/claude` · `ai/codex` · `ai/jev` |
| 7 | AI를 쓰는 방법이나 구조인가 | 아래 「AI 안에서 나누기」 |
| 8 | AI 시대의 변화, 학습, 일에 대한 생각인가 | `ai` |

## AI 안에서 나누기

| 핵심 내용 | 카테고리 |
| --- | --- |
| AI로 코드를 짜는 방법과 태도, AI가 만든 코드의 품질과 복잡성 | `ai/vibe-coding` |
| 에이전트 구조, 서브에이전트, 하네스, 결과 검증, 자동화 수준, 소프트웨어 팩토리 | `ai/agents` |
| 지시문 쓰는 법, 대화 나누는 법, `AGENTS.md` 같은 규칙 파일, 요청에 쓰는 용어 | `ai/prompt-context` |
| 스킬, 플러그인, MCP와 AI에 붙이는 도구 | `ai/mcp-skill` |
| 모델 비교와 선택, 로컬 LLM, 파인튜닝, LLM의 동작 원리와 한계 | `ai/llm-models` |
| 문서 검색과 임베딩을 이용한 답변 | `ai/rag` |
| 조직의 AI 도입, 비개발자의 AI 활용, 사내 사례 | `ai/AX` |
| AI로 앱을 뜯어보거나 역설계하는 일 | `ai/rea` |
| Claude, Claude Code, Opus 등 Anthropic 제품의 사용법 | `ai/claude` |
| Codex, ChatGPT, GPT 등 OpenAI 제품의 사용법 | `ai/codex` |
| Jev의 사용법과 비교 | `ai/jev` |
| 위에 들지 않는 AI 일반론, 학습 자료, 직업과 미래에 대한 생각 | `ai` |

## 기술 카테고리에서 나누기

상위 카테고리는 여러 하위 주제에 걸치거나 맞는 하위 카테고리가 없을 때 쓴다.

| 핵심 내용 | 카테고리 |
| --- | --- |
| SQL, PostgreSQL, 스키마, 인덱스 | `database` |
| Redis가 주제인 캐시와 저장소 이야기 | `database/redis` |
| Kafka가 주제인 메시지 처리 | `database/kafka` |
| 데이터 분석, 데이터 파이프라인, 데이터 사이언스 | `data-engineering` |
| 컨테이너 이미지, Dockerfile, Docker 명령어 | `infrastructure/docker` |
| 클러스터와 오케스트레이션 | `infrastructure/kubernetes` |
| 터미널 명령어, 파일 시스템, 리눅스 상태 확인 | `infrastructure/linux` |
| 서버와 데이터센터 전반, 인프라 엔지니어의 일 | `infrastructure` |
| 다른 주제에 들지 않는 공개 프로젝트와 무료 도구 | `open-source` |

## 헷갈리는 경계

| 경계 | 나누는 기준 |
| --- | --- |
| `ai/claude`와 다른 카테고리 | 제품을 쓰는 법이면 `ai/claude`. 제품은 예시이고 에이전트 구조가 핵심이면 `ai/agents`, 디자인 결과가 핵심이면 `design` |
| `ai/vibe-coding`과 `design` | 바이브코딩으로 만든 화면을 예쁘게 다듬는 이야기는 `design` |
| `ai/vibe-coding`과 `security` | 바이브코딩한 서비스의 해킹 경로와 점검은 `security` |
| `ai/vibe-coding`과 `software` | AI로 코드를 짜는 개발자의 일하는 방식은 `ai/vibe-coding`. 소프트웨어 엔지니어링이라는 분야의 전망과 논쟁은 `software` |
| `ai`와 `ai/agents` | 에이전트가 나와도 결론이 공부, 사고력, 직업이면 `ai`. 에이전트를 구성하고 운영하는 방법이면 `ai/agents` |
| `ai/prompt-context`와 `ai/mcp-skill` | 복사해서 쓰는 지시문은 `ai/prompt-context`. 설치해서 쓰는 스킬은 `ai/mcp-skill` |
| `security`와 `ai/mcp-skill` | 위험과 사고를 설명하면 `security`. 점검해 주는 스킬이나 도구를 소개하면 `ai/mcp-skill` |
| `frontend`와 `design` | 브라우저 동작, CSS 구현, SEO, 출시 점검은 `frontend`. 배치, 색, UX, 랜딩 페이지 구성은 `design` |
| `backend`와 `programming-languages` | Spring, Laravel 같은 서버 프레임워크와 API는 `backend`. 언어의 특징과 비교, 코드 품질은 `programming-languages` |
| `backend`와 `system-design` | 한 서버 안의 API와 성능은 `backend`. 여러 구성 요소의 배치와 선택, 설계 결정의 맥락은 `system-design` |
| `devops`와 `devops/ci-cd` | Git, GitHub Actions, Jenkins, 배포 방식은 `devops/ci-cd`. 역할과 로드맵, 모니터링, 운영 자동화는 `devops` |
| `infrastructure/cloud`와 `networking` | 클라우드 서비스의 구성은 `infrastructure/cloud`. 포트, DNS, 터널, VPN은 `networking` |
| `interview/*`와 기술 카테고리 | 번호가 붙은 질문과 답변은 `interview/*`. 「면접에 나오는 개념 모음」은 해당 기술 카테고리 |

### 인터뷰 질문의 하위 카테고리

지금 놓인 묶음보다 질문이 묻는 기술을 따른다. 메모 입력 화면에서는 `interview`만 고를 수 있으므로, 하위 카테고리는 정리할 때 정한다.

| 질문의 주제 | 카테고리 |
| --- | --- |
| CORS, HTTP, REST, GraphQL | `interview/api-http` |
| 구조와 기술 스택 선택, 분산 시스템 | `interview/architecture` |
| 인덱스, 트랜잭션, 저장 방식 | `interview/database` |
| 리눅스, 디스크, 프로세스, 컨테이너, 배포 | `interview/infrastructure` |
| 느려짐, 중복 실행, 장애 원인 찾기 | `interview/performance` |
| 인증, 세션, 파일 업로드, CSRF | `interview/security` |
| 언어, 런타임, 자료구조, 운영체제 기초 | `interview/languages-cs` |
| 개발자의 역할과 판단 | `interview/mindset` |

## 실제로 옮긴 예

| 메모 | 처음 | 옮긴 곳 | 이유 |
| --- | --- | --- | --- |
| 백엔드 엔지니어라면 누구나 알아야 할 API 설계 핵심 개념 10가지 | `ai/claude` | `backend` | 내용이 API 설계 |
| Anthropic 에이전트 시대에 맞춰 다시 설계한 소스 컨트롤 | `ai/claude` | `devops/ci-cd` | 핵심이 버전 관리 |
| 바이브 코딩 후 UX가 고민될 때 | `ai/vibe-coding` | `design` | 핵심이 UX |
| 바이브 코딩 사용자가 반드시 알아야 할 7가지 해킹 경로 | `backend` | `security` | 핵심이 해킹 경로 |
| 소프트웨어 팩토리를 향한 점진적 경로 | `software` | `ai/agents` | 에이전트 자동화의 단계 |
| 솔직히 바이브 코딩은 이제 비개발자 직장인 숙제라고 봄 | `ai/vibe-coding` | `ai/AX` | 비개발자의 AI 활용 |
| 스킬 깔기 전에 한 번 의심해주는 보안 도구 | `ai/agents` | `ai/mcp-skill` | 스킬에 쓰는 도구 소개 |
| API 게이트웨이 vs 로드 밸런서 vs 리버스 프록시 | `devops` | `system-design` | 구성 요소의 역할 비교 |
| 젠킨스 인터뷰 질문 | `devops` | `devops/ci-cd` | 면접 개념 모음이며 주제가 Jenkins |

## 지울 메모

아래에 해당하면 삭제 후보로 표시한다. 실제 삭제는 사용자가 고른 메모만 한다.

- 같은 글이나 거의 같은 번역이 이미 있다.
- 특정 버전의 출시 소식이나 명령처럼 곧 쓸모없어진다.
- 제품 홍보이거나 링크만 있고 배울 내용이 없다.
- 한두 줄의 감상이라 다시 볼 이유가 없다.

## 정하기 어려울 때

- 제목만 보고 정하지 않는다. 제목과 본문의 주제가 다르면 본문을 따른다.
- 후보가 둘이면 「정하는 순서」에서 먼저 나오는 쪽을 고른다.
- 그래도 정하지 못하면 후보 두 곳과 이유를 적어 사용자에게 묻는다.
- 사용자가 직접 입력한 카테고리는 바꾸지 않는다. 더 맞는 곳이 있으면 제안만 한다.

## 카테고리 추천

`index.html`에 제목이나 내용을 입력하면 기존 메모와 낱말을 비교해 후보 5개를 버튼으로 보여 준다. 버튼을 누르면 그 카테고리가 선택된다. 자동으로 고르지 않으므로 마지막 판단은 위 기준을 따른다.

- 브라우저가 폴더 권한을 다시 물으면 [폴더 접근 허용]을 한 번 누른다.
- 계산은 브라우저 안에서만 하고 글을 밖으로 보내지 않는다. 새로 쌓인 메모는 페이지를 다시 열 때 반영된다.
- 메모가 적은 카테고리도 후보에 들도록, 카테고리 이름이 글에 나오면 점수를 더 준다.

2026년 12월 25일에 메모 2,214건으로 잰 정확도다. 메모의 일부를 빼고 학습한 뒤, 뺀 메모의 실제 카테고리를 맞히는지 확인했다.

| 대상 | 1위로 추천 | 5개 안에 포함 |
| --- | --- | --- |
| 전체 메모 | 63.1% | 92.5% |
| 메모가 40건 미만인 카테고리 | 재지 않음 | 약 78% |
