<div align="center">

# 📝 DevTrack

**개발하며 모은 개념, 실무 메모, 도구와 학습 자료를 주제별로 정리한 지식 저장소**

![Markdown](https://img.shields.io/badge/Markdown-000000?style=flat-square&logo=markdown&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)
![Last commit](https://img.shields.io/github/last-commit/seo-gali/devTrack?style=flat-square&label=last%20commit)
![Repo size](https://img.shields.io/github/repo-size/seo-gali/devTrack?style=flat-square&label=repo%20size)

[개발 · 설계](#development) · [인프라 · 운영 · 도구](#operations) · [AI](#ai)<br>
[프론트엔드 · 디자인](#frontend-design) · [분류 기준](CATEGORIES.md) · [메모 추가](#add-notes) · [저장소 구조](#structure)

</div>

---

<h2>노트 읽는 법</h2>

| 하고 싶은 일 | 방법 |
| --- | --- |
| 메모 펼치기 | 메모 제목 누르기 |
| 가장 최근 메모 보기 | 노트 상단의 **최신 메모 ↓** |
| 같은 영역의 다른 노트로 이동 | 노트 상단의 카테고리 링크, 하단의 **이전 · 다음** |
| 이미지 크게 보기 | **첨부 이미지 N장 보기**를 펼친 뒤 이미지 누르기 |

<a name="development"></a>

## 개발 · 설계

| 카테고리 | 담는 내용 |
| --- | --- |
| [백엔드](backend/notes.md) | API 설계, 서버 프레임워크(Spring, Laravel), 서버 성능 개선 |
| [프로그래밍 언어](programming-languages/notes.md) | 언어의 특징과 비교, 코드 품질, 주석과 작성 습관 |
| [데이터베이스](database/notes.md) | SQL, PostgreSQL, 스키마 설계, 인덱스, 데이터베이스 선택 |
| [Redis](database/redis/notes.md) | Redis와 캐시 |
| [Kafka](database/kafka/notes.md) | Kafka와 메시지 스트리밍 |
| [네트워크](networking/notes.md) | 네트워크 기초, 포트, DNS, VPN, Tailscale |
| [보안](security/notes.md) | 해킹 경로와 사고 사례, 취약점, 인증, 프롬프트 인젝션, 서버 점검 |
| [시스템 디자인](system-design/notes.md) | 아키텍처 선택, 확장성, 로드 밸런서와 게이트웨이, 설계 결정의 맥락 |
| [소프트웨어](software/notes.md) | 소프트웨어 엔지니어링의 역할과 전망, 테스트, 개발 도구 |
| [인터뷰 질문](interview/notes.md) | 기술 면접 문답. 구조, 성능, 데이터베이스, API, 보안 등은 [주제별 인터뷰 목차](interview/README.md)에 정리 |

<a name="operations"></a>

## 인프라 · 운영 · 도구

| 카테고리 | 담는 내용 |
| --- | --- |
| [인프라](infrastructure/notes.md) | 서버 운영, 데이터센터, 인프라 엔지니어의 일 ([인프라 목차](infrastructure/README.md)) |
| [클라우드](infrastructure/cloud/notes.md) | AWS, Cloudflare 등 클라우드 서비스의 구성과 비용, 재해 복구 |
| [Kubernetes](infrastructure/kubernetes/notes.md) | 클러스터 개념, Ingress, 컨테이너 네트워킹 |
| [Docker](infrastructure/docker/notes.md) | Dockerfile, 이미지 크기 줄이기, 컨테이너 보안, 명령어 |
| [리눅스](infrastructure/linux/notes.md) | 터미널 명령어, 로그 분석, 파일 시스템, 시스템 상태 확인 |
| [데브옵스](devops/notes.md) | 역할과 로드맵, 모니터링, 운영 자동화 |
| [CI/CD](devops/ci-cd/notes.md) | Git, GitHub Actions, Jenkins, 배포 방식 |
| [데이터 엔지니어링](data-engineering/notes.md) | 데이터 분석과 파이프라인, 데이터 사이언스 학습 자료 |
| [오픈소스](open-source/notes.md) | 바로 써 볼 만한 무료 도구와 공개 프로젝트 |

## AI

도구 이름보다 메모의 주제로 나눕니다. 분류별 목록은 [AI 전체 목차](ai/README.md)에 있습니다.

### 기반·활용

| 카테고리 | 담는 내용 |
| --- | --- |
| [AI 일반](ai/notes.md) | AI 시대의 학습과 일, 용어, 여러 분야에 걸친 이야기 |
| [LLM](ai/llm-models/notes.md) | 모델 비교와 선택, 로컬 LLM, 파인튜닝, 동작 원리 |
| [프롬프트·컨텍스트](ai/prompt-context/notes.md) | 지시문 쓰는 법, 대화 관리, `AGENTS.md` 같은 규칙 파일 |
| [RAG](ai/rag/notes.md) | 문서 검색과 임베딩을 이용한 답변 |
| [바이브코딩](ai/vibe-coding/notes.md) | AI로 코드를 짜는 방법과 태도, 만든 코드의 품질 |
| [AX](ai/AX/notes.md) | 조직의 AI 도입, 비개발자의 AI 활용 |

### 에이전트·연동

| 카테고리 | 담는 내용 |
| --- | --- |
| [AI 에이전트](ai/agents/notes.md) | 에이전트 구조, 하네스, 결과 검증, 소프트웨어 팩토리 |
| [MCP&Skill](ai/mcp-skill/notes.md) | 스킬, 플러그인, MCP 등 AI에 붙이는 도구 |

### 제품·프로젝트

| 카테고리 | 담는 내용 |
| --- | --- |
| [Codex](ai/codex/notes.md) | Codex, ChatGPT, GPT의 사용법 |
| [Claude](ai/claude/notes.md) | Claude, Claude Code의 사용법 |
| [Jev](ai/jev/notes.md) | Jev의 사용법과 LLM 비교 |
| [REA](ai/rea/notes.md) | AI로 앱을 분석하고 역설계하는 일 |

<a name="frontend-design"></a>

## 프론트엔드 · 디자인

| 카테고리 | 담는 내용 |
| --- | --- |
| [프론트엔드](frontend/notes.md) | HTML과 CSS 구현, 브라우저 동작, 웹사이트 출시 점검 |
| [디자인](design/notes.md) | UI와 UX, 디자인 용어, 디자인 프롬프트, 브랜드 가이드 |

---

<a name="add-notes"></a>

<h2>메모 추가</h2>

```mermaid
flowchart TD
  A["index.html<br/>메모 입력"] --> B["drafts.json<br/>임시 저장"]
  B --> C["plan<br/>검사"]
  C --> D["publish<br/>반영 · 커밋 · 푸시"]
  D --> E["카테고리/notes.md"]
  B --> F["노션 페이지<br/>자동 등록을 켠 경우"]
```

1. 브라우저에서 `index.html`을 열고 카테고리를 골라 메모를 저장합니다. 기존 메모와 비교한 [추천 카테고리](CATEGORIES.md#카테고리-추천)가 5개까지 표시됩니다. 카테고리는 [분류 기준](CATEGORIES.md)을 따릅니다.
2. 「저장된 자료」 탭의 [노션 자동 등록]을 켜면 그 뒤에 저장한 메모가 노션에 바로 등록됩니다. Windows에서 `node scripts/notion-sync.mjs register`를 한 번 실행한 뒤 사용할 수 있습니다.
3. GitHub에는 저장소 폴더에서 명령을 실행해 반영합니다.

```bash
node scripts/local-drafts.mjs plan      # 반영할 내용 미리 확인
node scripts/local-drafts.mjs publish   # 노트 반영, 검증, 커밋, 푸시
```

커밋 없이 반영하는 방법과 실패했을 때의 절차는 [로컬 자료 추가 안내](.codex/instructions/local-drafts.md)에 있습니다.

<a name="structure"></a>

<h2>저장소 구조</h2>

```text
devTrack/
├─ backend/ database/ networking/ …   개발 · 설계 노트
├─ infrastructure/ devops/ …          인프라 · 운영 노트
├─ ai/                                AI 노트
├─ frontend/ design/                  프론트엔드 · 디자인 노트
├─ interview/                         주제별 인터뷰 문답
├─ assets/                            노트에 쓰는 이미지
├─ scripts/                           메모 반영과 목차 갱신
├─ source/                            옮겨 오기 전의 Notion 원본
├─ index.html                         메모 입력 화면
├─ CATEGORIES.md                      카테고리 정하는 기준
└─ AGENTS.md                          작업 지침
```

모든 노트는 `<카테고리>/notes.md` 한 파일에 모읍니다. Notion에서 옮겨 온 과정은 [마이그레이션 기록](migration-report.md)에 있습니다.
