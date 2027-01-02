<a name="devtrack-top"></a>

# MCP&Skill

<!-- devtrack-header -->
[전체 목차](../../README.md) › [AI 목차](../README.md)　·　메모 **60**개　·　[최신 메모 ↓](#devtrack-latest)

[AI 일반](../notes.md) · [LLM](../llm-models/notes.md) · [프롬프트·컨텍스트](../prompt-context/notes.md) · [RAG](../rag/notes.md) · [바이브코딩](../vibe-coding/notes.md) · [AX](../AX/notes.md) · [AI 에이전트](../agents/notes.md) · **MCP&Skill** · [Codex](../codex/notes.md) · [Claude](../claude/notes.md) · [Jev](../jev/notes.md) · [REA](../rea/notes.md)
<!-- /devtrack-header -->

속성: AI

<details>
<summary><strong>MCP vs A2A vs ACP</strong></summary>


𝗠𝗖𝗣는 에이전트를 도구와 데이터에 연결하기 위한 것입니다. 데이터베이스 쿼리, API 호출, 파일 접근, 외부 시스템과의 상호작용과 같은 기능 발견 및 사용 방식을 표준화합니다.

𝗔𝟮𝗔는 독립적인 AI 에이전트 간의 통신을 위한 것입니다. 에이전트가 서로의 기능을 발견하고, 작업을 위임하며, 정보를 교환하고, 다양한 프레임워크와 환경에서 작업을 조정할 수 있게 합니다.

A2A가 MCP와 함께 어떻게 맞물리는지에 대해 더 깊이 파고들고 싶다면, 여기 훌륭한 분석이 있습니다 → [https://lucode.co/agent-communication-matrix-z7xd](https://lucode.co/agent-communication-matrix-z7xd)

𝗔𝗖𝗣는 에이전트 간 통신을 위한 또 다른 접근 방식으로, RESTful HTTP API, JSON 페이로드, 표준 웹 인프라를 중심으로 구축되었습니다. 이후 A2A로 병합되어 에이전트 상호 운용성에 대한 두 가지 노력을 통합했습니다.

MCP와 A2A는 경쟁자가 아니라 상호 보완적입니다. 에이전트는 도구 접근을 위해 MCP를 사용하고 조정을 위해 A2A를 사용하며, ACP는 A2A로 병합되었습니다.

하지만 MCP와 A2A가 항상 답은 아닙니다. 프로덕션에서 어떤 접근 방식을 사용할지 결정한다면, 이 가이드가 MCP, A2A 또는 다른 것을 언제 사용할지 분석해줍니다

<a href="../../assets/agents/image-085.png"><img src="../../assets/agents/image-085.png" alt="image.png" width="564"></a>

[https://blogs.oracle.com/developers/the-agent-communication-matrix-when-mcp-a2a-and-plain-rest-each-win?source=:ad:so:tw:awr:a_nas::RC_DEVT260603P00041:Nikki&SC=:ad:so:tw:awr:a_nas::RC_DEVT260603P00041:Nikki](https://blogs.oracle.com/developers/the-agent-communication-matrix-when-mcp-a2a-and-plain-rest-each-win?source=:ad:so:tw:awr:a_nas::RC_DEVT260603P00041:Nikki&SC=:ad:so:tw:awr:a_nas::RC_DEVT260603P00041:Nikki)

---


</details>

---

<details>
<summary><strong>현재 가장 포괄적인 DevOps + 보안 Agent Skill 라이브러리 중 하나입니다.</strong></summary>


바로 사용할 수 있는 Skill 160개 이상. 한 번 설치하면 Claude Code, Codex, Cursor에 인프라 팀의 운영 매뉴얼 한 세트를 추가하는 셈입니다.

범위도 넓습니다.

- Kubernetes, Docker, Terraform, CI/CD, 모니터링, 배포
- AWS, Azure, GCP, Cloudflare, 데이터베이스, 네트워크
- 취약점 스캔, 시크릿 관리, 컨테이너 하드닝, 공급망 보안
- MCP 보안, 프롬프트 인젝션, Coding Agent 권한 제어
- SOC 2, GDPR, HIPAA, PCI-DSS, 인시던트 대응

각 Skill에는 실제 설정, 명령어, 스크립트, 트러블슈팅 절차, 참고 자료가 포함돼 있습니다.

예를 들어 Agent에게 Kubernetes 장애 분석, Terraform 작성, 이미지 스캔, Vault 설정을 요청하면, 먼저 해당 작업의 운영 가이드를 읽은 뒤 실행합니다.

전체 설치:

```java
npx skills add bagelhole/DevOps-Security-Agent-Skills
```

원하는 Skill만 골라 설치할 수도 있습니다.

```java
npx skills add bagelhole/DevOps-Security-Agent-Skills \
--skill kubernetes-ops \
--skill hashicorp-vault \
-a cursor -y
```

매번 DevOps나 보안 업무를 위해 프롬프트를 처음부터 작성할 필요가 크게 줄어듭니다.

<a href="../../assets/agents/image-090.png"><img src="../../assets/agents/image-090.png" alt="image.png" width="598"></a>

---


</details>

---

<details>
<summary><strong>여전히 사람들이 왜 이 에이전트 스킬들을 아직 사용하지 않는지 이해가 안 가 💀</strong></summary>


너는 claude code, hermes agent, grok bot을 설치했어. 그럼 이건 AI 에이전트로 원포스 컴퍼니를 만들고 싶다면 반드시 사용해야 할 스킬들이야

에이전트를 완전한 회사로 만드는 35가지 스킬

시니어 엔지니어

1. superpowers → [http://github.com/obra/superpowers](http://github.com/obra/superpowers)
2. agent-skills → [http://github.com/addyosmani/agent-skills](http://github.com/addyosmani/agent-skills)
3. karpathy-skills → [http://github.com/multica-ai/andrej-karpathy-skills](http://github.com/multica-ai/andrej-karpathy-skills)
4. gstack → [http://github.com/garrytan/gstack](http://github.com/garrytan/gstack)

제품 디자이너
5. ui-ux-pro-max-skill → [http://github.com/nextlevelbuilder/ui-ux-pro-max-skill](http://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
6. taste-skill → [http://github.com/Leonxlnx/taste-skill](http://github.com/Leonxlnx/taste-skill)
7. impeccable → github에서 "impeccable" claude skill 검색

QA 테스터
8. Codex (유료)
9. playwright-mcp → github에서 playwright-mcp 검색
10. skills → [http://github.com/anthropics/skills](http://github.com/anthropics/skills)

문서 팀
11. markitdown → [http://github.com/microsoft/markitdown](http://github.com/microsoft/markitdown)
12. skills → [http://github.com/anthropics/skills](http://github.com/anthropics/skills)
13. frontend-slides → github에서 frontend-slides 검색

마케터
14. marketingskills → github에서 marketingskills 검색
15. claude-seo → github에서 claude-seo 검색
16. humanizer → [http://github.com/blader/humanizer](http://github.com/blader/humanizer)
17. Apify (유료)

소셜 매니저
18. social-media-skills → github에서 social-media-skills 검색
19. ManyChat (유료)
20. GPT Image 2 (유료)

모션 디자이너
21. HiggsField (유료)
22. hyperframes → github에서 hyperframes 검색
23. OpenMontage → github에서 OpenMontage 검색
24. OpenCut → github에서 OpenCut 검색

리서처
25. Agent-Reach → github에서 Agent-Reach 검색
26. last30days-skill → github에서 last30days-skill 검색
27. NotebookLM (무료)

운영 매니저
28. Notion MCP (무료)
29. github-mcp-server → [http://github.com/github/github-mcp-server](http://github.com/github/github-mcp-server)
30. claude-mem → [http://github.com/thedotmack/claude-mem](http://github.com/thedotmack/claude-mem)
31. mem0 →

전체 에이전시
32. agency-agents → github에서 agency-agents 검색
33. awesome-claude-skills → github에서 awesome-claude-skills 검색
34. agents → github에서 claude agents 검색
35. claude-skills → github에서 claude-skills 검색

대부분의 레포는 무료야, 몇 가지 유료 도구는 표시했어

첫날 35개 전부 설치하지 마. 네가 부족한 역할부터 골라서 2-3개 추가해

에이전트 스택용으로 이걸 북마크해둬

<a href="../../assets/agents/image-092.png"><img src="../../assets/agents/image-092.png" alt="image.png" width="600"></a>

---


</details>

---

<details>
<summary><strong>스택에 추가할 만한 5가지 AI 에이전트 스킬:</strong></summary>


AI 에이전트는 당신이 부여한 스킬만큼만 좋습니다.

이 5가지는 에이전트를 더 유용하고, 자기 개선 가능하며, 훨씬 덜 로봇처럼 만들 수 있습니다:

1. ELI5  
복잡한 주제를 간단하고 이해하기 쉬운 설명으로 바꿔줍니다  
[https://github.com/anthropics/claude-plugins-community/blob/main/eli5/skills/eli5/SKILL.md](https://github.com/anthropics/claude-plugins-community/blob/main/eli5/skills/eli5/SKILL.md)
2. Show Me  
에이전트가 자신이 하는 일을 시각적으로 설명하도록 도와줍니다  
[https://github.com/humanlayer/skills/tree/main/plugins/show-me](https://github.com/humanlayer/skills/tree/main/plugins/show-me)
3. Skill Doctor  
에이전트 스킬을 감사하고 개선 사항을 제안합니다  
[https://github.com/warpdotdev/common-skills/tree/main/.agents/skills/skill-doctor](https://github.com/warpdotdev/common-skills/tree/main/.agents/skills/skill-doctor)
4. Retro  
에이전트가 과거 작업을 반성하고 실수로부터 배우도록 합니다  
[https://github.com/mattpocock/skills/blob/main/skills/in-progress/retro/SKILL.md](https://github.com/mattpocock/skills/blob/main/skills/in-progress/retro/SKILL.md)
5. Unslop  
일반적이고 로봇 같은 AI 스타일 글쓰기를 제거하고 출력을 더 자연스럽게 만듭니다  
[https://github.com/cursor/plugins/tree/main/pstack/skills/unslop](https://github.com/cursor/plugins/tree/main/pstack/skills/unslop)

진짜 힘은? 에이전트에게 설명하고, 개선하고, 배우고, 더 잘 소통할 수 있는 스킬을 주는 것입니다.

---


</details>

---

<details>
<summary><strong>요즘 클로드에 연결해서 잘 쓰는 것 : playMCP</strong></summary>


카카오에서 만든 MCP인데 카카오맵부터 택배 추적, ktx 시간표, 유튜브 분석, 맛집 찾기, 사람인 등등 일상에서 쓰면 편한게 많음 대충 쉽게 말해서 해당 서비스랑 연결해서 정보를 받아올수 있는건데요 예를 들어 그냥 맛집 찾아달라고 하면

웹검색 기반으로 찾아주지만 playMCP 쓰라는 한마디만 추가하면 카카오맵 기준으로 거리랑 평점, 예약 가능 여부도 보고, 리뷰 중에서 협찬, 광고 단어 들어가 있는 건 빼고 찾아서 준답니다 

클로드 설정-커넥터-탐색 탭에서 playMCP 검색해서 추가하고

[https://playmcp.kakao.com](https://t.co/Uz0sKxhigc)

<여기 드가서 로그인

<details>
<summary>🖼️ 첨부 이미지 3장 보기</summary>

<a href="../../assets/agents/image-097.png"><img src="../../assets/agents/image-097.png" alt="image.png" width="600"></a>

<a href="../../assets/agents/image-098.png"><img src="../../assets/agents/image-098.png" alt="image.png" width="600"></a>

<a href="../../assets/agents/image-099.png"><img src="../../assets/agents/image-099.png" alt="image.png" width="600"></a>

</details>


---


</details>

---

<details>
<summary><strong>𝗠𝗖𝗣 𝘃𝘴 𝗔𝗣𝗜.</strong></summary>


𝗔𝗣𝗜는 소프트웨어 시스템이 특정 엔드포인트, 요청, 응답을 통해 어떻게 통신하는지를 정의합니다. 이는 애플리케이션에 다른 시스템의 데이터에 접근하거나 기능을 트리거하는 구조화된 방법을 제공합니다.

𝗠𝗖𝗣는 AI 애플리케이션에 외부 도구, 데이터, 리소스를 발견하고 사용하는 표준화된 방법을 제공합니다. 모든 AI 클라이언트에 대한 맞춤형 통합을 구축하는 대신, MCP 서버는 공통 프로토콜을 통해 기능을 노출합니다.

API는 소프트웨어에 기능을 노출합니다. MCP는 AI 애플리케이션이 해당 기능을 발견하고 상호작용하는 방식을 표준화합니다.

하지만 AI가 API 뒤에 자리 잡게 되면, 요청-응답 모델이 더 어려워집니다.

추론 과정은 요청이 열린 상태를 유지할 수 있는 시간보다 오래 걸릴 수 있습니다. 중간에 실패할 수도 있습니다. 재시도가 필요할 수도 있습니다.

이는 API 자체의 설계 방식을 바꿔야 합니다.

Oracle의 가이드는 비동기 작업, 워커, 지속 가능한 상태, 예측 가능한 API 계약을 통해 이를 위해 어떻게 설계할지 분해합니다.

<a href="../../assets/agents/image-100.png"><img src="../../assets/agents/image-100.png" alt="image.png" width="550"></a>
</details>

---

<!-- devtrack-draft-id: ae0686c8-ae46-4e24-9960-c6df5b813a1f -->
<details>
<summary><strong>이게 바로 MCP가 API를 압도하는 이유입니다.</strong></summary>

에이전트는 API를 통해 수천 명에게 이메일을 보낼 수 있으며, 당신이 이를 막을 수 없습니다.

MCP 호출 방식에서는 에이전트가 호출을 시작하지만, 확인 단계에는 절대 관여하지 않습니다. MCP 서버에서 클라이언트로 바로 전달되고, 당신이 전송 버튼을 클릭합니다.

이 예시에서, 상상해 보세요. 우리는 에이전트에게 우리 구독자 2천 명 모두에게 이메일을 보내도록 지시하지만, 일부 정보가 잘못된 것을 발견합니다. 우리는 이를 취소하고 나가기 전에 수정하고 싶습니다.

이것은 지나치게 적극적인 에이전트가 API를 통해 스스로 할 수 있는 "파괴적" 작업입니다. 심지어 대시보드로 돌아가는 딥링크를 보냈다고 해도, 컴퓨터 사용이나 개발자 도구 MCP를 통해 확인 버튼을 클릭할 수 있습니다.

MCP에서는 에이전트가 확인 버튼을 절대 보지 않습니다. 그냥 MCP 클라이언트(ChatGPT, Claude)로 바로 전달되고, 당신이 확인해야 합니다.

<a href="../../assets/drafts/5776f07b-ee93-4174-9459-8ea8d91d1de3.png"><img src="../../assets/drafts/5776f07b-ee93-4174-9459-8ea8d91d1de3.png" alt="Screenshot 2026-10-13 220351.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 5b517e7c-80af-4a73-a007-7fc69b130889 -->
<details>
<summary><strong>Chrome 팀의 공식 발표: Chrome 브라우저를 MCP 프로토콜에 연결하는 chrome-devtools-mcp 도구 출시.</strong></summary>

이 단계는 프로그래밍 에이전트(예: Claude, Cursor)가 코드를 작성하고 디버깅하는 동안 브라우저를 직접 검사하고 제어할 수 있게 하여 추측 대신 실시간 작업을 가능하게 합니다.

에이전트에게 제공되는 주요 기능:  
🔹 Console 로그를 읽고 JavaScript 오류를 실시간으로 모니터링.  
🔹 DOM 요소를 검사하고 인터페이스 변경을 추적.  
🔹 네트워크 요청(Network Requests)을 모니터링하고 API 페이로드 및 응답을 분석.  
🔹 성능 추적(Performance Traces)을 기록하여 느림 문제와 자원 소비를 발견.

저장소는 오픈 소스이며, CLI로 실행할 수 있는 MCP 서버를 제공하여 연결을 지원합니다.

저장소:  
https://github.com/ChromeDevTools/chrome-devtools-mcp

웹 애플리케이션의 자동화와 디버깅에서 이 도구를 테스트해 보세요.

</details>

---

<!-- devtrack-draft-id: 7c0c7f2a-db56-4b5c-a2d6-7c6afa76e9b8 -->
<details>
<summary><strong>Ponytail은 모두가 계속 설치하는 그 하나입니다.</strong></summary>

당신의 에이전트를 살아 있는 가장 게으른 시니어 개발자처럼 행동하게 만드는 스킬.

→ 가능하면 건너뛰기  
→ 쓰기 전에 재사용  
→ 표준 라이브러리 먼저  
→ 반드시 필요하다면 한 줄로

벤치마크는 코드, 토큰, 시간에서 대규모 감소를 보여주고 있습니다.

https://github.com/DietrichGebert/ponytail

</details>

---

<!-- devtrack-draft-id: 5c4b2432-52c5-420c-92d1-ca3936913d8a -->
<details>
<summary><strong>𝗠𝗖𝗣 𝘃𝘴 𝗥𝗔𝗚 𝘃𝘴 𝗔𝗜 𝗔𝗴𝗲𝗻𝘁𝘀.</strong></summary>

𝗠𝗖𝗣는 연결 계층입니다. AI 시스템에 외부 시스템 및 기능에 연결할 표준 방법을 제공합니다. MCP 서버는 데이터베이스 쿼리, API 호출, 또는 작업 수행을 위한 도구를 노출시키며, 모든 클라이언트에 대한 맞춤 통합 없이 이를 처리합니다. 하지만 연결성을 처리할 뿐, 검색은 하지 않습니다.  

여기서 𝗥𝗔𝗚가 등장합니다. 쿼리 시점에 문서를 검색하여 관련 청크를 프롬프트로 끌어와 답변이 데이터에서 추출될 수 있게 합니다. 최신 상태를 유지하려면 인덱스를 업데이트하면 되며, 모델을 재훈련할 필요가 없습니다. 기본 RAG 파이프라인에서 흐름은 간단합니다: 검색 후 답변.  

이제 𝗔𝗜 𝗔𝗴𝗲𝗻𝘁𝘀와 함께라면, 모델은 루프에서 실행됩니다: 단계를 계획하고, 도구를 호출하고, 결과를 읽고, 목표가 달성될 때까지 반복합니다. 이는 다단계 작업을 처리하지만, 지연 시간, 토큰, 실패 지점이 더 많아지는 대가를 치릅니다.  

따라서 선택은 메우려는 격차에 달려 있습니다: 시스템 접근, 데이터에서 얻은 지식, 또는 여러 단계에 걸친 작업.  

하지만 작업을 성공적으로 실행한다고 해서 반드시 여전히 올바른 작업이라는 의미는 아닙니다.  

우선순위는 변하고, 예산은 바뀌며, 팀은 프로젝트 간 이동합니다. 인간과 AI 에이전트 모두 더 큰 계획과 더 이상 맞지 않는 작업을 계속 실행할 수 있습니다.  

문제는 전략, 용량, 지출, 실행 데이터가 종종 서로 다른 시스템에 흩어져 있다는 점입니다. 분기 검토에서 계획과 현실 간 격차가 드러날 무렵에는 이미 시간과 예산이 소진된 후입니다.  

그 편차를 조기에 포착하려면 계획된 내용과 실제로 일어나는 작업을 지속적으로 연결해야 하며, 이는 인간 팀과 AI 에이전트 모두에 걸쳐 적용됩니다.  

Tempo Loop는 인간과 AI 에이전트 작업 전반에 걸쳐 시간, 용량, 지출, 실행 데이터를 하나의 통합 뷰로 모읍니다.  

상태 업데이트를 쫓지 않고 간단한 질문에 답합니다: 우리는 여전히 올바른 일에 집중하고 있나요?  

무언가 편차가 발생하면 Loop가 격차를 식별하고, 트레이드오프 맥락과 함께 수정 조치를 추천하며, Jira와 같은 팀이 이미 사용하는 시스템으로 승인된 변경을 조율합니다.  

<a href="../../assets/drafts/f5852228-d896-4f73-a147-40cd49cd7690.png"><img src="../../assets/drafts/f5852228-d896-4f73-a147-40cd49cd7690.png" alt="image.png" width="546"></a>

</details>

---

<!-- devtrack-draft-id: 61dfbf15-a29f-45ab-b918-f8bbe26a4316 -->
<details>
<summary><strong>MCP는 어떻게 작동하나요?</strong></summary>

Claude에게 이렇게 요청하세요: “Notion에서 회의 노트를 찾아서 미결 사항을 요약해 줘”.  

이걸 하려면 Notion에 접근해야 해요. 그 연결이 없으면, 노트를 직접 검색해서 채팅에 복사해야 할 거예요.  

MCP (모델 컨텍스트 프로토콜)는 에이전트(Claude)를 다른 시스템과 연결하는 표준 방식을 정의해서 데이터를 조회하고 작업을 수행할 수 있게 해요.  

Notion은 MCP 서버를 제공해요. 이건 요청을 받아서 당신의 계정에서 권한에 따라 실행하는 프로그램이에요.  

연결되면 과정은 이래요:  

1) Claude가 Notion에서 할 수 있는 걸 물어봐요. 서버가 사용 가능한 작업(페이지 검색이나 읽기 등)을 설명하고, 각 작업에 필요한 데이터를 알려줘요.  

2) 그다음 회의 노트를 검색해 달라고 요청해요. 서버가 Notion에서 검색해서 찾은 페이지를 반환해요.  

3) 관련 페이지 읽기를 요청하고 내용을 받아요.  

4) 그 정보를 바탕으로 미결 사항 요약을 준비해요.  

모델이 당신의 요청을 해석해서 필요한 걸 결정하고, MCP 서버가 실제 데이터에 대한 작업을 실행할 수 있게 해요.  

왜 표준이 중요한가요?  

웹과 앱이 같은 API를 사용할 수 있는 것처럼, Claude와 Cursor가 Notion의 같은 MCP 서버를 쓸 수 있어요.  

하나(Claude)는 회의를 요약하고, 다른 하나(Cursor)는 문서를 저장할 수 있어요. 용도는 달라지지만, 각각에 별도의 통합을 만들 필요가 없어요.  

<details>
<summary>🖼️ 첨부 이미지 2장 보기</summary>

<a href="../../assets/drafts/80f8016e-6414-4a4b-9853-b0863b30dd09.png"><img src="../../assets/drafts/80f8016e-6414-4a4b-9853-b0863b30dd09.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/c7013586-4f2f-4c47-baf6-0976c89bdadc.png"><img src="../../assets/drafts/c7013586-4f2f-4c47-baf6-0976c89bdadc.png" alt="image.png" width="600"></a>

</details>


</details>

---

<!-- devtrack-draft-id: 60e376cf-5485-4d10-915e-de4b6c89fafd -->
<details>
<summary><strong>사람들은 MCP를 너무 복잡하게 들리게 만들지만, 기본적으로는 AI 에이전트에게 이를 사용하는 방법을 알려주는 API 아닌가요?</strong></summary>

MCP 프로토콜은 에이전틱 AI가 제대로 작동하지 않을 때 만들어졌습니다.  

따라서 API 엔드포인트와 단순히 인터페이스하는 대신, 대부분의 회사들은 LLM이 쉽게 사용할 수 있도록 MCP를 통해 복잡한 작업들을 시작했습니다.  

이제는 기본적으로 모두 레거시가 되었고, MCP는 기존 API 엔드포인트를 그냥 노출시키기만 하면 됩니다.  

</details>

---

<!-- devtrack-draft-id: 4c5ca03c-0073-47d3-8b43-23ba733a7b41 -->
<details>
<summary><strong>곧 MCP와 관련된 가장 큰 문제 중 하나를 해결하는 새로운 기능을 출시할 예정입니다.</strong></summary>

그 이름은: 가상 MCP  

문제는, MCP 서버에 연결할 때 기본적으로 특정 엔드포인트에서 모든 도구를 로드한다는 점입니다.  

이로 인해 에이전트 입력 토큰이 많은 도구들로 인해 빠르게 폭발적으로 증가합니다. 설명 부분만으로도 엄청난 양의 토큰을 소모하는데... 너무 많은 중복 권한을 부여할 때 발생하는 보안 문제는 차치하더라도요  

가상 MCP의 아이디어는 가상 엔드포인트를 생성하여 선택된 도구들의 하위 집합만 노출시키는 것입니다. 도구 사용 제한을 설정할 수 있고, 도구 이름을 당신의 의미 체계에 맞게 이름을 바꿀 수 있으며, 이것이 당신이 가진 모든 MCP 위에 논리적 게이트웨이를 생성합니다.  

이것은 Port의 소프트웨어 팩토리에 큰 추가 기능으로, 토큰 낭비의 대량을 없애고, 에이전트 엔지니어링이 구축하는 보안 태세를 개선하며, 그들의 정밀도를 향상시킬 것입니다.  

</details>

---

<!-- devtrack-draft-id: 94262daa-d887-4a19-99b3-91ea4b3b93b0 -->
<details>
<summary><strong>pstack에는 /arena·/swarm·/interrogate라는 에이전트를 병렬로 실행하는 Skill이 있는데, 모두 꽤 자주 쓰게 될 테니 기억해 두면 좋아!</strong></summary>

특히 `/arena`·`/swarm`은 내가 의도적으로 명시해서 쓸 수 있으면 갓Skill이 돼!  
※ `/poteto-mode`에서도 호출됩니다  

- `/arena`：답이 하나가 아닌 설계를 같은 과제로 경쟁시키고, 하나를 기반으로 좋은 점을 이식한다  
- `/swarm`：서로 간섭하지 않도록 분할해서 병렬로 작업을 진행한다  
- `/interrogate`：커밋 전에 다른 모델로 코드 등을 깨뜨리게 하고, 실제 명령 출력으로 입증된 문제만 남긴다  

`/arena`는 Opus·Gemini Neon으로 하면 현재 환경에서 best에 가까운 설계를 만들 수 있고, 전제를 버리게 하는 안·실증적인 안·실증적이면서 200점짜리 안을 만들게 한 뒤 하나의 best로 만들 수 있어  

`/swarm`은 단순히 병렬 작업만 처리하는 게 아니라 race 모드 같은 것도 있어서, 이걸로 진짜 best-of-n을 정할 수도 있고, 각각 다른 관점을 가진 작은 에이전트 그룹으로 Fuzzing이나 몽키 테스트·탐색 테스트를 할 수 있는 등 범용성이 상당히 높아  

대충 정리하면 다음과 같이 구분해서 쓰면 좋아!  

- 안을 비교하고 싶을 때 → `/arena`  
- 양을 처리하고 싶을 때·진짜 best of n을 정하고 싶을 때 → `/swarm`  
- 내놓기 전에 허점을 찾고 싶을 때 → `/interrogate`  

</details>

---

<!-- devtrack-draft-id: 512c79b1-8af4-4026-85f4-f8e3e388241d -->
<details>
<summary><strong>오늘 한동안 시간을 들여 드디어 MCP가 뭔지 제대로 이해하게 됐다.</strong></summary>

그동안 MCP가 뭔지는 알고 있었고, 원리와 아키텍처, 기술 관련 글도 많이 봤지만, 진짜 막막했던 건 이게 뭔지는 알지만 어떻게 써먹어야 하는지 몰랐다는 점이었다.

예를 들어 나는 매일 Codex, Cursor, WorkBuddy를 쓰고 있고, 다양한 Agent, Skills, API, Harness도 접해 봤다.

그런데 MCP는 도대체 뭘 연결하는 걸까?  
Agent에게 MCP가 왜 필요한 걸까?  
서로 다른 Agent는 어떻게 하나의 외부 도구 기능을 공유하는 걸까?  
내가 개발한 업무 시스템을 MCP Server로 만들어 서로 다른 Agent가 호출하게 할 수 있을까?

오늘 이 질문들을 다시 정리하면서야 제대로 깨달았다.

MCP는 단순히 GitHub를 연결하는 데만 쓰이는 게 아니다. 파일 시스템, 데이터베이스, 브라우저, 이메일, 기업 API, 그리고 다양한 업무 시스템도 연결할 수 있다.

API는 기능을 제공하고, MCP는 연결 방식을 통일하며, Skills는 Agent에게 작업을 어떻게 수행할지 알려주고, Harness는 Agent의 실행 환경과 실행 과정을 관리한다.

이들은 서로를 대체하는 관계가 아니라, AI 애플리케이션 엔지니어링 체계에서 서로 다른 계층의 역량이다.

더 중요한 건, 내가 한 가지 문제를 깨닫기 시작했다는 점이다.

그동안 나는 기술을 모으고, 도구를 연구하고, 온갖 Roadmap을 보는 데 너무 많은 시간을 썼지만, 정작 엔지니어링 실무에는 충분한 시간을 들이지 않았다.

LangGraph를 안다고 해서 Agent를 오케스트레이션할 수 있는 건 아니다.  
RAG를 안다고 해서 검색 시스템을 잘 만들 수 있는 건 아니다.  
MCP를 안다고 해서 외부 도구를 Agent에 연결할 수 있는 건 아니다.  
Multi-Agent를 안다고 해서 여러 에이전트가 안정적으로 협업하게 할 수 있는 건 아니다.

원리를 이해하는 건 첫걸음일 뿐이다. 진짜 중요한 건 이들을 조합해 실제 문제를 해결할 수 있느냐다.

앞으로는 기술 글을 조금 덜 저장하고, 새로운 도구를 쫓는 데도 조금 덜 시간을 쓰고 싶다.

실제 프로젝트 하나를 시작으로, 직접 MCP를 설정하고, 도구를 호출하고, 권한을 설계하고, 예외를 처리하고, 실행 과정을 관찰한 뒤, 내 자신의 MCP Server를 개발해 보려고 한다.

나는 AI 기술만 떠드는 사람이 되고 싶지 않다.

모델과 도구, 데이터, 업무를 연결하고, AI 애플리케이션을 실제 현장에 전달할 수 있는 엔지니어가 되고 싶다.

아는 것에서 이해하는 것으로, 이해하는 것에서 직접 해보는 것으로, 직접 해보는 것에서 전달하는 것으로.

이게 내가 앞으로 정말로 걸어가야 할 길이다.

</details>

---

<!-- devtrack-draft-id: 79f61ad3-5fe3-4a50-905e-f0c243602140 -->
<details>
<summary><strong>클로드에 법령정보센터 API를 붙였더니 답이 달라졌다는 후기.</strong></summary>

1. 국가 법령 데이터를 클로드 커넥터로 직접 연동  
2. 세금 분야는 조세심판원 결정례 API를 따로 받아 추가  
3. 연결이 어렵다면 AI에게 법령 연결 도구를 찾아 붙이게 시키기

법 관련 질문은 이 방식이 안전할 것 같음

https://github.com/LimEulYoung/lawful-mcp

<a href="../../assets/drafts/104998bd-534d-4e7c-88f4-22972ddb8f98.png"><img src="../../assets/drafts/104998bd-534d-4e7c-88f4-22972ddb8f98.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: e9a94518-a021-4a60-85e3-6e377780031e -->
<details>
<summary><strong>Anthropic 공식+커뮤니티 도움되는 스킬들.</strong></summary>

앤트로픽 스킬 중에서 고르고 뽑았음. 의외로 지나칠 수 있는 강력한 스킬들.

**frontend-design (skills)**

https://github.com/anthropics/skills/tree/main/skills/frontend-design

웹 프론트엔드 UI를 만들 때 제네릭한 디자인을 피하고 더 나은 시각적 완성도를 추구하도록 안내하는 스킬.

**pdf (skills)**

https://github.com/anthropics/skills/tree/main/skills/pdf

PDF 문서를 읽고, 폼 필드를 추출하거나, 내용을 다루는 스킬. 문서 처리 파이프라인에서 기본으로 쓰이는 기능!

**web-artifacts-builder (skills)**

https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder

React, Tailwind, shadcn/ui 등을 활용해 복잡한 Claude HTML 아티팩트를 만드는 스킬.

**productivity (knowledge-work-plugins)**

https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity

태스크, 캘린더, 일상 워크플로, 개인 컨텍스트 관리를 돕는 생산성 플러그인.

**eli5 (community)**

https://github.com/anthropics/claude-plugins-community/tree/main/eli5

복잡한 주제를 5살에게 설명하듯 쉽게 풀어서 HTML 아티팩트로 만들어주는 플러그인.

**html-plan (community)**

https://github.com/anthropics/claude-plugins-community/tree/main/html-plan

계획을 한 페이지 HTML로 만들어 읽고 바로 응답할 수 있게 하는 스킬.

**next-steps (community)**

https://github.com/anthropics/claude-plugins-community/tree/main/next-steps

각 턴이 끝난 뒤 입력창 위에 최대 3개의 다음 프롬프트 제안을 띄우는 플러그인.

**security-guidance (claude-plugins-official)**

https://github.com/anthropics/claude-plugins-official/tree/main/plugins/security-guidance

Claude가 생성한 코드에 대해 패턴 경고/LLM 디프 리뷰/커밋 시 에이전트 기반 데이터 흐름 추적으로 보안 검토를 수행하는 플러그인.

**code-review (claude-plugins-official)**

https://github.com/anthropics/claude-plugins-official/tree/main/plugins/code-review

여러 전문 에이전트가 병렬로 PR을 검토하고 신뢰도 점수로 저품질 피드백을 걸러내는 코드 리뷰 플러그인.

**sales (knowledge-work-plugins)**

https://github.com/anthropics/knowledge-work-plugins/tree/main/sales

세일즈 업무 전반.. 콜 준비, 계정 리서치, 딜 리뷰, 파이프라인/포캐스트, 아웃리치 등 36개 스킬로 지원하는 플러그인.

<a href="../../assets/drafts/ae1b2ece-9093-4b6f-9ec1-93f0196b7cb5.png"><img src="../../assets/drafts/ae1b2ece-9093-4b6f-9ec1-93f0196b7cb5.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 12595a1f-0f2d-4e16-8810-f0f8b9cb3ed5 -->
<details>
<summary><strong>클로드에 꼭 설치해야 하는 24가지 도구</strong></summary>

[플러그인 8개]  

1. marketingskills : 마케팅 스킬 44개  
2. social-media-skills : 포스트·스레드·캡션 자동 작성  
3. gstack : 전문 도구 20개 이상  
4. superpowers : 완성형 개발 방법론  
5. codex-plugin-cc : 클로드 코드에서 OpenAI 코덱스 실행  
6. financial-services : 투자·리서치·자산관리  
7. claude-for-legal : 계약서·법률 실무  
8. claude-skills : 커뮤니티 스킬 모음  

[스킬 8개]  

1. frontend-design : AI 티 나는 디자인 개선  
2. humanizer : 사람이 쓴 것처럼 자연스럽게 작성  
3. ai-second-brain : 대화 기록을 개인 위키로 정리  
4. notebooklm-skill : 자료와 노트 검색  
5. claude-seo : 구글·AI 검색 최적화  
6. hyperframes : HTML로 영상 제작  
7. doc-skills : 워드·PDF·엑셀·PPT 파일 제작  
8. caveman : 답변 압축으로 토큰 절약  

[MCP 8개]  

1. notion : 노션 문서·DB 읽기 및 쓰기  
2. slack : 채널 대화 확인 및 공지 작성  
3. granola : 회의록 자동 정리  
4. zapier : 수천 개 앱 연결  
5. perplexity : 실시간 웹 검색  
6. context7 : 최신 공식 문서 참고  
7. higgsfield : 영상·이미지 모델 30개 이상  
8. agent-browser : 웹사이트 자동 클릭 및 조작  

</details>

---

<!-- devtrack-draft-id: e33c6294-9273-4175-9bba-dd6e331562a3 -->
<details>
<summary><strong>클로드 MCP 뭐부터 붙일지 티어 총정리</strong></summary>

1. S티어는 Claude in Chrome임. 커넥터가 없는 사이트도 내 크롬에서 로그인된 채로 대신 눌러 줘서, 웬만한 일은 이걸로 끝남.  

2. S티어 하나 더는 Gmail과 구글 드라이브임. 클로드 공식 인기 커넥터 맨 앞의 둘인데, 메일 찾고 첨부 문서 읽고 답장 초안까지 끝남.  

3. A티어는 국가법령정보 MCP임. 법 조문이 들어간 글은 AI가 기억으로 쓰면 틀리기 쉬운데, 조문 원문을 바로 가져와 확인해 줌.  

4. 노션 쓰는 사람이면 노션도 A티어임. 노션이 직접 운영하는 MCP라 무료 요금제에서도 붙고, 회의록과 할 일을 대화창에서 바로 정리함.  

5. X 하는 사람한테는 Typefully가 A티어임. 클로드가 쓴 글을 초안함에 넣어 주기만 하고 게시는 내가 직접 하니 복붙이 사라짐.  

6. B티어는 슬랙, 피그마, 카카오 PlayMCP임. 앞의 둘은 회사가 쓰면 바로 A로 올라가고, PlayMCP는 한국은행 통계와 공시를 붙이기 편함.  

</details>

---

<!-- devtrack-draft-id: 484e846b-c212-4937-91d0-8295b540786c -->
<details>
<summary><strong>클로드 코드 웹사이트 AI 티 빼는 공식 스킬</strong></summary>

"예쁘게 만들어" 대신 순서와 기준부터 박아야 됨  

1. .claude/skills에 frontend-design 설치  
2. "미학·배치·색 먼저 잡고 코딩" 지시  
3. 1차 결과의 AI 클리셰 스스로 교정  

빼라고 못 박는 금지 목록  
· 보라·파랑 그라데이션·네온 그림자 금지  
· 똑같은 둥근 그림자 카드 3열 금지  
· 상단 대문자 영문 라벨 남발 금지  

대신 넣는 실전 기준 4가지  
· 색상: 바탕·잉크 2색 + 포인트 1색만  
· 구도: 비대칭 격자와 세로 제목 한 덩어리  
· 서체: 명조 제목 + 본문, 숫자 tabular-nums  
· 여백: 박스 테두리 대신 여백과 선 1줄  

공식 스킬 위치 (skills/frontend-design)  
https://github.com/anthropics/skills  


<a href="../../assets/drafts/c02aeeb2-27f9-4929-aeb6-3d34199d9b89.gif"><img src="../../assets/drafts/c02aeeb2-27f9-4929-aeb6-3d34199d9b89.gif" alt="tweet_2127824757886271724.gif" width="408"></a>

</details>

---

<!-- devtrack-draft-id: de3dd6b2-9b16-400c-aa11-a9c2f7181b9a -->
<details>
<summary><strong>내 앱이 어떻게 맞물려 돌아가는지 그림으로 보여 주는 클로드 플러그인임</strong></summary>

클로드나 코덱스가 코드베이스를 읽고 상호작용 가능한 지도를 그려 줌  
각 부분, 파일, 웹 요청마다 쉬운 말 이름이 붙고 서로 어떻게 연결되는지 선으로 나옴

코딩을 모르고 바이브코딩만 해 온 사람이 내 프로젝트 구조를 파악하는 데 맞는 방식임  
의존성이 0개라 가볍다고 적혀 있고 클로드 코드 플러그인과 코덱스 플러그인 둘 다 있음

클로드로 만든 내 프로젝트들 속이 어떻게 생겼는지 한 번 보고 싶어짐

https://github.com/haydenschmitty/floorplan


</details>

---

<details>
<summary><strong>GPT-5.6 시대에 Skill 수집만 하던 사람들은 이제 정리할 때가 됐음.</strong></summary>


Codex나 Claude Code에 기능 겹치는 Skill 수백 개씩 넣지 마세요.

`Waza`는 딱 8개만 남김.

개발에서 제일 자주 터지는 순간마다 하나씩 대응하는 방식.

1️⃣ /think — 코딩 전에 설계부터 제대로 검증

2️⃣ /hunt — 코드부터 고치지 말고 버그 원인부터 찾기

3️⃣ /check — 머지 전에 Diff를 스스로 리뷰

4️⃣ /write — 한·영 문구를 덜 AI스럽고 자연스럽게 다듬기

핵심은 AI에게 “더 많은 기능”을 얹는 게 아님.

생각해야 할 때 생각하고,

파야 할 때 파고,

검증해야 할 때 대충 넘기지 못하게 만드는 것.

한 줄 설치로 Claude Code, Codex, Cursor 모두 사용 가능.

🔗Github: [https://github.com/tw93/Waza](https://github.com/tw93/Waza)

<a href="../../assets/codex/image-135.png"><img src="../../assets/codex/image-135.png" alt="image.png" width="600"></a>

---


</details>

---

<!-- devtrack-draft-id: b6a5b2f6-b7d6-4049-9b5a-758331317d32 -->
<details>
<summary><strong>OpenAI가 MCP 서버를 파일 시스템으로 변환하는 오픈 소스 프로젝트인 mcpfs를 공개했다.</strong></summary>

이제 AI 에이전트는 MCP 도구를 터미널 명령어처럼 사용할 수 있다.

- 필요할 때 MCP 도구를 탐색할 수 있다.
- 리소스를 일반 파일처럼 읽을 수 있다.
- Agent Skills 파일에 접근할 수 있다.
- 여러 MCP 서버를 하나의 파일 시스템 아래에 통합할 수 있다.

모든 도구의 설명을 컨텍스트에 불러오는 대신, 필요한 도구를 탐색하는 방식은 토큰 소비를 줄이는 데에도 중요한 잠재력을 지닌다.

Rust로 개발되었으며 완전히 오픈 소스다.

GitHub: https://github.com/openai/mcpfs

</details>

---

<details>
<summary><strong>API와 MCP, 헷갈리시나요?</strong></summary>


정상이에요. 둘 다 “무언가를 연결한다”는 점에서는 비슷하거든요.

API는 Application Programming Interface.  
서비스끼리 기능과 데이터를 주고받는 연결 방식입니다.

MCP는 Model Context Protocol.  
AI가 파일, DB, 외부 도구를 일정한 방식으로 사용할 수 있게 해주는 규칙입니다.

쉽게 말하면,

API = 기능을 제공하는 창구  
MCP = AI가 여러 창구를 이용하게 해주는 공통 규칙

이 정도로 이해하고 있어도 바이브코딩할 때 크게 불편하지 않습니다.

---


</details>

---

<details>
<summary><strong>AI한테 &quot;본론부터 말해&quot;를 스킬로 박아두는 법</strong></summary>


코딩 시킬 때 AI가 정작 답은 저 아래 묻어두고 빙빙 돌 때 있죠  
i-have-adhd 스킬을 깔면 AI가 서론·군더더기 빼고 할 일부터 전달하게 합니다

■ 뭐가 바뀌냐면

- "좋은 질문이에요, 한번 볼게요" 같은 서론 없이 바로 실행할 명령부터
- 여러 단계 작업은 번호로 정리
- 끝맺음은 "다음에 뭐 하면 되는지" 딱 한 줄
- 리스트는 5개까지만, 곁길로 새는 얘기는 차단
- "도움이 되었으면 좋겠어요!" 같은 맺음말도 없음

■ 왜 편하냐면

- 답을 찾으려고 긴 설명을 스크롤할 일이 줄어요
- Claude Code·Codex 등에 명령어 두 줄이면 설치 끝
- 마음에 안 드는 규칙은 포크해서 고쳐 쓰면 돼요
- 무료 오픈소스(MIT)예요

[https://github.com/ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)

---


</details>

---

<details>
<summary><strong>AGENTS.md 대 SKILL.md 차이점이 뭐지?</strong></summary>


<a href="../../assets/ai/image-066.png"><img src="../../assets/ai/image-066.png" alt="image.png" width="600"></a>

그들은 서로 다른 문제를 해결합니다...  
저는 최근 우리 프로젝트에서 이것을 실제로 탐구하고 있었는데, 특히 Cursor 내부의 [AGENTS.md](http://agents.md/) 파일에서, 그리고 그곳에서 그 구분이 제게 더 명확해졌습니다...

AGENTS.md → AI에게 프로젝트에서 어떻게 작동할지 알려줍니다  
코딩 규칙, 아키텍처 규칙, 명령어, 제약 조건 등.  
SKILL.md → AI에게 특정 작업/스킬을 수행하는 방법을 알려줍니다  
특정 작업을 위한 재사용 가능한 워크플로우, 지침, 도구, 단계.

이를 다음과 같이 생각해보세요  
AGENTS.md = 여기서 어떻게 행동해야 하는지.  
SKILL.md = 이 특정 작업을 수행하는 방법.

그것들은 대안이 되는 대신 서로를 보완할 수 있습니다.

---


</details>

---

<details>
<summary><strong>Claude x Codex 스킬 가이드북</strong></summary>


[https://wikidocs.net/book/21365](https://wikidocs.net/book/21365)

오,, 새로운 책! 클로드 코드와 코덱스에서 쓰는 에이전트 스킬을 처음 접하는 사람도 고르고, 설치하고, 판단할 수 있게 한국어로 정리되었네요.

스킬은 많이들 쓰실텐데 에이전트가 필요할 때 꺼내 읽는 일종의 매뉴얼이죱.

GitHub에서 엄청나게 많은데 이 책은 스킬마다 어울리는 상황과 어울리지 않는 상황, 주의점을 표로 나눠 고르는 기준을 먼저 제시하고 있구요.

그리고 좋은건 사업, 마케팅, 데이터분석, 디자인, 개발, 운영자동화 분야별 스킬 소개..

저도 그간 공유드렸던 gstack, marketingskills, superpowers, obsidian-skills 같은 훌륭한 저장소가 언급되어 있네요.

이후에 에이전트 다루기 스킬 모음이 이어지는데,, 어떤 분야의 일을 맡기든 에이전트가 일하는 방식 자체를 바꾸는 스킬을 모은 곳.

<a href="../../assets/ai/image-068.png"><img src="../../assets/ai/image-068.png" alt="image.png" width="600"></a>

---


</details>

---

<!-- devtrack-draft-id: 06b2d7d6-245c-4b70-9ce4-c1825e2af67e -->
<details>
<summary><strong>한글 파일 앞에서 멈추던 클로드, 공무원이 뚫었다</strong></summary>

문서지옥에서 7년 버틴 공무원이 만든 도구가 GitHub 별 2,495개를 받았다. 이름은 kordoc이다.

클로드 쓰다 보면 한 번쯤 막히는 순간이 있다. 회사에서 받은 문서가 한글(HWP) 파일일 때다. 클로드한테 이거 요약해달라고 던져도 못 읽거나, 읽어도 표가 다 깨져서 나온다. 그래서 나는 한글에서 파일을 열고, 글자를 복사해서 붙여넣고, 표는 눈으로 보고 다시 쳐줬다. 한 장짜리 문서에 10분은 그냥 갔다.

이 도구가 없애주는 게 딱 그 귀찮음이다. 한 줄로 말하면 HWP, HWPX, PDF, 엑셀, 워드, 파워포인트, 이미지 속 글자까지 클로드가 읽기 좋은 글(마크다운)로 바꿔주는 번역기다. 여기서 마크다운은 표랑 제목 구조가 살아있는 순수 텍스트 문서라고 보면 된다.

쓰는 방법도 결과 중심으로 보면 간단하다. 클로드 데스크톱이나 클로드 코드에 꽂는 확장 커넥터(콘센트 멀티탭 같은 것, 정식 이름은 MCP 서버)로 달아두면, 클로드가 쓸 수 있는 도구가 17개 생긴다고 README에 적혀 있다. 읽기, 비교, 문서 만들기, 미리보기 같은 것들이다.

상상해보면 장면이 이렇다. 예전엔 공문 파일을 열어서 복붙하고 표를 다시 치고, 클로드한테 요약시키는 데 10분이 걸렸다. 이제는 파일 위치만 알려주면 클로드가 알아서 읽고, 표까지 구조 그대로 가져와서 바로 요약해준다.

내가 제일 눈 돌아간 건 따로 있다. 이 도구는 읽기만 하는 게 아니다. 문서 두 버전의 바뀐 부분을 칸 단위로 비교해주고, 양식의 빈칸을 채워주고, 개인정보를 가려주는 기능도 있다고 한다. 버전 비교는 보고서 고쳐서 다시 받을 때마다 눈으로 대조하던 그 지루한 작업이다.

숫자가 있다 보니 믿음이 간다. README 기준으로 원본 HWPX 2,429개 문서에 들어있던 표 10,461개가 전부 구조까지 맞았다고 한다. PDF 공개 벤치마크에서도 비교한 12개 파서 중 1위로 적혀 있다. 물론 만든 사람이 쓴 숫자라 내 문서에서도 같을지는 직접 돌려봐야 안다.

한글 파일 하나 때문에 AI를 못 쓰던 사람이 이렇게 많았다는 얘기다.

퇴근하고 내 쪽 문서 몇 개에 붙여볼 생각으로 저장해뒀다. 한글 파일 때문에 AI 쓰다가 포기한 적 있는 사람, 어떤 문서였는지 궁금하다.

출처: GitHub — kordoc

kordoc 실제로 써보면 표가 많은 공문서도 구조를 유지하면서 추출되는 게 인상적입니다. 공공데이터 분석할 때 HWP 변환이 첫 번째 병목이었는데 이걸로 상당 부분 해결됐어요. MCP 서버로 연결하면 Claude가 직접 HWP 읽는 것처럼 쓸 수 있어서 활용도가 높습니다.

https://github.com/chrisryugj/kordoc

<a href="../../assets/drafts/27223878-b541-4a98-a1b8-ec797f8b8554.png"><img src="../../assets/drafts/27223878-b541-4a98-a1b8-ec797f8b8554.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 4fea3b5e-fe73-43a1-9cdd-cdd177533503 -->
<details>
<summary><strong>면접에서 'AI가 짰어요' 할 순 없으니 이런 스킬이 나왔구나ㄷㄷ</strong></summary>

AI가 대신 짜준 코드를  
면접이나 회사에서 내 입으로 설명해야 할 때 쓰는 스킬임  
이름은 rederive, 클로드 코드용 오픈소스

방식이 좀 특이함  
코드를 대신 설명해주진 않음  
저장소 부분마다 "너라면 이거 어떻게 만들 거냐"고 거꾸로 물어봄

거기 답하다 보면  
왜 이렇게 설계됐는지를 본인이 다시 따라가게 되는 거  
이름도 그래서 re-derive, 다시 끌어낸다는 뜻

요즘 AI로 포폴 뚝딱 만드는 사람 많잖아  
돌아가긴 하는데 왜 이 구조인지는 모르는 상태  
면접관이 "여기 왜 이렇게 짰어요?" 하면 바로 막힘

회사도 비슷함  
클로드가 짠 코드 그대로 올렸다가  
코드리뷰에서 질문 들어오면 할 말이 없음..

남이 만든 오픈소스 저장소에도 쓸 수 있다고 함  
공부하고 싶은 프로젝트 하나 골라서 돌리면  
구조를 문제 풀듯이 뜯어보게 되는 셈

10월에 올라와서 별 1,925개  
화려한 기능도 아닌데 이 정도면  
ㅈㄴ 찔린 사람이 많았던 듯

어디에 써먹냐면  
AI로 포폴 만들고 개발자 면접 앞둔 취준생·이직러  
AI 코드 섞어서 일하는데 리뷰 때마다 식은땀 나는 직장인  
남의 코드 읽는 연습이 필요한 주니어

(설치법은 저장소 들어가서 README 보면 됨)

AI 시대 면접 대비로는 방향 진짜 잘 잡았네.

https://github.com/EricJujianZou/rederive

</details>

---

<details>
<summary><strong>클로드 쓰는 사람 꼭 노션 연동해 놔</strong></summary>


> 설정 -> 커넥터 -> 노션 추가 <<  
> 

그럼 내 노션 페이지에

> 원하는 템플릿 기획하면 클로드가 바로 만들어줌

노션 페이지에 있는 내용 분석해서 정리해 줌  
> 

이런 거  할 수 있음

나 제품 받은 것 중에 좋았던 거 알티 이벵 열려고 정리하는데 너모 깔끔하고 빨라서 다급하게 왔음 히힣//

"내 노션 페이지에 연결해서 "협업·당첨 내역"에 있는 전체 목록 분석해서 각각 어떤 제품이 있는지, 어떤 항목(샴푸, 스킨케어, 먹을 거 등)에 무엇이 있는지 정리"

걍 이렇게만 부탁해도 다 해줌

<details>
<summary>🖼️ 첨부 이미지 2장 보기</summary>

<a href="../../assets/vibe-coding/image-123.png"><img src="../../assets/vibe-coding/image-123.png" alt="image.png" width="342"></a>

<a href="../../assets/vibe-coding/image-124.png"><img src="../../assets/vibe-coding/image-124.png" alt="image.png" width="600"></a>

</details>


---


</details>

---

<details>
<summary><strong>이 스킬을 써봤는데, 유용하네요. <code>/eli5</code> agent harness</strong></summary>


Anthropic 사람들이 최근에 많이 사용하고 있는 스킬: ELI5

/eli5 <설명받고 싶은 것>

"이 주제에 대해 아무것도 모르는 사람에게 설명하듯이, 큰 그림과 적은 단어를 사용한 HTML 아티팩트로"

이틀 동안, ELI5의 아이디어를 다시 오픈소스 Skill로 만들었습니다:

fireworks-open-eli5

ELI5의 장점은 복잡한 개념을 직관적으로 설명하는 것입니다.

나는 엔지니어링 시나리오에서 다음 단계를 계속 해결하고 싶습니다:  
그림을 이해했는데, 근거는 어디에 있나요?  
애니메이션 재생을 지원할 수 있나요?  
요청은 정확히 어떻게 흐르는가요?  
특정 노드가 실패하면 무슨 일이 일어나나요?  
컬렉션, 내보내기, 주석 추가를 지원할 수 있나요?

그래서 이 skill을 만들었고, 이것이 elI5보다 더 많은 기능을 제공합니다:

또한 concept, module, tradeoff, incident 네 가지 서사 방식을 지원하며, 목차, 히스토리, 컬렉션, 주석, teach-back 기능을 갖추고 있으며, PDF, PNG, PPTX, DOCX, Pages 형식으로 오프라인 내보내기를 할 수 있습니다.

완성된 후, 나는 이것을 “검증 가능한 상호작용 설명기”라고 부르는 것을 더 선호합니다:  
독자가 이해할 수 있고, 엔지니어도 질문을 할 수 있습니다.

Codex, Claude Code 모두 사용할 수 있으며, 자연어 또는 npx로 설치 가능하며, 런타임에 npm 의존성 제로입니다.

Codex 또는 CC의 설치 방법:

[https://github.com/yizhiyanhua-ai/fireworks-open-eli5](https://t.co/tBJ8itg8Yz)

에서 fireworks-open-eli5 Agent Skill을 전역 설치해주세요

명령줄 설치 방법:  
npx skills@latest add yizhiyanhua-ai/fireworks-open-eli5 -g -a codex -a claude-code -y

환영합니다, 재미있게 즐겨보세요, 이미 오픈소스화되었습니다:

---


</details>

---

<details>
<summary><strong>Skills는 에이전트가 할 수 있는 일을 확장하는 가장 좋은 방법 중 하나입니다.</strong></summary>


거대한 AGENTS.md에 모든 지침을 넣는 대신, 지식, 워크플로우, 그리고 모범 사례를 재사용 가능한 Skills에 캡슐화할 수 있습니다.

목록에서 흥미로운 몇 가지:

1. superpowers: 코딩 전에 계획을 세우도록 에이전트를 강제합니다
2. anthropic: 특정 작업을 위한 공식 스킬
3. graphify: 코드베이스를 그래프로 변환하여 에이전트가 더 잘 이해하도록 합니다
4. impeccable: UI 출력물을 상당히 개선합니다

codex, claude code 또는 다른 에이전트를 사용할 때 참고할 만한 좋은 목록입니다.

<a href="../../assets/vibe-coding/image-125.png"><img src="../../assets/vibe-coding/image-125.png" alt="image.png" width="600"></a>

---


</details>

---

<details>
<summary><strong>Claude Code 또는 Codex 시작하자마자 키워야 할 스킬 11선</strong></summary>


1. 메모 스킬(Obsidian 등)
2. 일본어 스킬
3. 디자인 시스템 스킬
4. 스킬 서치 스킬
5. 슬라이드 스킬
6. 배포 스킬
7. NG 워드 스킬
8. 이미지 생성 스킬(GPT Image 2)
9. 비디오 생성 스킬(Seedance 2.5)
10. 도해 제작 스킬(hyperframe 등)
11. 비디오 편집 스킬(Remotion 등)

<a href="../../assets/vibe-coding/image-126.png"><img src="../../assets/vibe-coding/image-126.png" alt="image.png" width="600"></a>

---


</details>

---

<details>
<summary><strong>AI 설명이 너무 길고 장황하다면, 그림으로 설명하게 하는 스킬 (<code>show-me</code>)</strong></summary>


AI한테 코드나 구조를 물으면 walls of text로 답할 때 많죠  
show-me는 그걸 다이어그램·트리·diff 같은 그림으로 압축해서 보여주게 하는 스킬입니다

■ 써먹을 곳

- 코드 구조 파악: "이 기능 어디서 어떻게 도나"를 파일 트리나 흐름도로
- 설계 단계: 코드 짜기 전에 타입·시그니처·호출 흐름을 그림으로 먼저 논의
- 변경점 보기: 뭐가 어떻게 바뀌는지 diff 형태로
- 대화 정리: "방금 한 말 다시 쉽게 정리해줘"에도

■ 좋은 점

- 장황한 설명을 눈으로 훑는 그림 한 장으로 바꿔줌
- 특히 코드 짜기 전 "형태부터 잡는" 설계 단계에 잘 맞고
- npx skills add로 설치, Claude Code·Cursor 등에서 /show-me로 호출 가능
- 무료 오픈소스

https://t.co/bo3cRflZiX

---


</details>

---

<!-- devtrack-draft-id: 6edac19a-837a-49ee-9732-32e22b4f9990 -->
<details>
<summary><strong>피클 × 클로드 코드  매끄럽게 연결하는 초간단 우회 루트</strong></summary>

핵심은 노션을 공용 허브로 쓰는 거임. 피클에게 특정 주제로 클로드 코드와 소통할 노션 페이지를 생성하게 한 뒤, 클로드 코드에 노션 MCP만 연동해 주면 세팅 끝.  

이렇게 해두면 클로드 코드와 어사이드에 맡긴 조사 자료나 결과물을 피클이 자연스럽게 읽고, 다시 업무를 맡기는 양방향 자동화가 완성됨.  

<a href="../../assets/drafts/c4e6ce62-93ea-4d3b-9bd3-fe30d07cc146.png"><img src="../../assets/drafts/c4e6ce62-93ea-4d3b-9bd3-fe30d07cc146.png" alt="image.png" width="600"></a>

</details>

---

<details>
<summary><strong>DBeaver가 MCP 지원하면서 AI랑 DB가 직통으로 연결됨.</strong></summary>


이제 자연어로 DB한테 말 걸면 알아서 스키마 파악하고 쿼리까지 뱉어줌. 사실상 AI가 내 전담 DBA가 되는 셈인데, 스키마 노출 범위 정할 수 있는 게 신의 한 수인 듯.

MCP 지원을 설정하여 IDE의 AI 어시스턴트가 데이터베이스와 직접 연동되도록 할 수 있습니다. 스키마에 대해 물어보고 자연어로 쿼리를 생성하며, AI가 데이터베이스의 어떤 부분을 사용할지 선택할 수 있습니다.

DBeaver Team Edition Web 26.0에서 설정 방법을 확인하세요 (CloudBeaver Enterprise에서도 사용할 수 있습니다) ↓

https://x.com/dbeaver_news/status/2046579527166447732


</details>

---

<!-- devtrack-draft-id: a2d650be-fe0b-49e6-9f87-c3d61deb1e0b -->
<details>
<summary><strong>프론트엔드 작업을 한다면 항상 설치해야 할 유일한 MCP</strong></summary>

chrome-devtools-mcp는 Claude Code가 실제 Chrome 브라우저를 제어할 수 있게 해줍니다

버그 재현, 네트워크 요청 검사, 콘솔 오류 디버깅, 성능 분석, 브라우저 상호작용 자동화

Claude에게 localhost:3000 열기, 버그 재현, 고장 난 부분 찾기를 요청할 수 있습니다

Claude Code에 설치:

/plugin marketplace add ChromeDevTools/chrome-devtools-mcp

/plugin install chrome-devtools-mcp@chrome-devtools-plugins

최신 업데이트로 라이브 Chrome 연결 없이 힙 스냅샷을 분석할 수 있어 오프라인에서 메모리 누수 조사가 더 쉬워졌습니다

https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/README.md

</details>

---

<!-- devtrack-draft-id: f56dca61-2ea0-4763-94c9-f95287bea3ce -->
<details>
<summary><strong>대박! 구글 공식: AI가 프론트엔드 코딩할 때, 기본적으로 2019년 수준에서 멈춰버림.</strong></summary>

이유: 대형 모델 훈련 데이터에 레거시 된 오래된 코드가 잔뜩 채워져 있음.  

해결: Chrome 스킬 팩 설치. 성공률 56% → 88%.  

방법: npx modern-web-guidance 한 줄로 설치 끝, 212개 현대 웹 기능 Claude Code, Codex, Copilot, Antigravity에 먹여줌.  

프로젝트 디렉토리에서 npx modern-web-guidance@latest install을 실행하세요. AGENTS.md나 CLAUDE.md에 Baseline 목표를 작성하지 않으면, 기본적으로 Widely available 기준으로 제안을 제공합니다.  

https://github.com/GoogleChrome/modern-web-guidance  

</details>

---

<!-- devtrack-draft-id: 75b16095-b244-4393-9df1-85f632b72738 -->
<details>
<summary><strong>Docker의 AI 코딩 에이전트를 위한 첫 번째 몇 가지 공식 스킬이 공개되었습니다:</strong></summary>

https://github.com/docker/skills

이 스킬들은 Docker 작업을 돕도록 설계되었으며, 컬렉션은 계속 성장할 예정입니다. 이것들이 무엇인지 그리고 설치 방법을 확인하세요:

https://docs.docker.com/ai/skills

</details>

---

<!-- devtrack-draft-id: 5c154592-8097-4e26-8caa-bede2771e035 -->
<details>
<summary><strong>AI가 “코드 다 짰어요”라고 해도, 실제로 출시하려면 할 일이 한참 남아 있습니다.</strong></summary>

전에 소개했던 PM Skills의 제작자 Paweł Huryn이 이번엔 Product Engineering을 공개했습니다.   
아이디어부터 정식 출시까지 할 일을 44개의 오픈소스 스킬로 나눠뒀습니다.   
로그인, 결제, 출시 후 모니터링도 다루고, Claude Code·Codex·Cursor에서 쓸 수 있습니다.  

→ 개발 전 | 아이디어를 주면 에이전트가 사용자 요구와 경쟁 제품을 조사하고, 주요 화면을 시안으로 만들어 보여줍니다.  

→ 개발 중 | 확인한 안에 맞춰 한 에이전트가 코드와 테스트를 작성하고, 별도 세션의 에이전트가 독립적으로 검토합니다.  

→ 출시 전 | 에이전트가 미리보기 링크와 테스트·보안 점검 결과를 건네요.   
사용자가 거치는 주요 단계를 직접 따라가 본 뒤 출시할지 결정합니다.   

 Github https://github.com/phuryn/product-engineering  

<a href="../../assets/drafts/ca650dac-3fff-42d3-a186-a2e48e441385.png"><img src="../../assets/drafts/ca650dac-3fff-42d3-a186-a2e48e441385.png" alt="image.png" width="571"></a>

</details>
<!-- devtrack-draft-id: c7f2f624-9458-4585-a9fc-7a39eb8aa2c9 -->
<details>
<summary><strong>최근 MCP를 체계적으로 공부하면서 9가지 MCP Server를 정리한 이 그림을 보고, 꼭 한번 이야기해 볼 필요가 있겠다고 느꼈다.</strong></summary>

많은 사람이 MCP를 이해하는 수준은 아마 아직 GitHub에 연결하고, 파일을 읽고, 몇 가지 외부 도구를 호출하는 데 머물러 있을 것이다.

하지만 내가 보기에 MCP에서 정말 주목할 만한 점은 AI Agent가 외부 세계와 상호작용하는 방식을 바꾸고 있다는 것이다.

예전에는 AI를 사용할 때 주로 채팅창에 요구 사항을 입력하고, 모델이 답을 생성하며, 기껏해야 코드를 몇 줄 더 생성하게 했다.

하지만 복잡한 작업을 실제로 완수할 수 있는 Agent라면 모델 자체의 지식에만 의존할 수는 없다.

외부 데이터에 접근하고, 도구를 호출하고, 소프트웨어를 조작하고, 프로젝트 상태를 읽으며, 자신의 실행 결과를 검증할 수 있어야 한다.

이것이 MCP의 가치다.

나는 그림에 나온 9가지 MCP Server를 네 가지로 나눴다.

1. Browser & Web: Agent가 브라우저를 조작할 수 있게 한다.
    
    Playwright: Agent가 웹페이지를 열고, 버튼을 클릭하고, 양식을 작성하고, 자동화된 테스트를 실행하게 한다. 브라우저 상호작용 문제를 해결한다.
    
    Chrome DevTools: Agent가 브라우저 Console, Network, 성능 추적, 실행 중 오류를 확인하게 한다. 웹페이지 디버깅 문제를 해결한다.
    
    둘은 완전히 같지는 않다. 하나는 자동화 조작에 더 가깝고, 다른 하나는 개발 디버깅에 더 가깝다.
    
2. Code & Files: Agent가 실제 소프트웨어 개발 환경에 들어가게 한다.
    
    GitHub: 코드 저장소에 연결해 Issues, PR, 커밋 기록을 읽고, 코드 리뷰와 프로젝트 관리를 돕는다.
    
    Filesystem: 로컬의 지정된 디렉터리에 접근해 파일을 읽고, 검색하고, 생성하고, 수정한다.
    
    하나는 원격 코드 저장소와 협업 워크플로를 위한 것이고, 다른 하나는 로컬 파일 시스템을 위한 것이다.
    
3. Production & Data: Agent가 실제 시스템을 이해할 수 있게 한다.
    
    Sentry: 프로덕션 환경의 오류 모니터링 데이터에 연결해 예외, Stack Trace, 성능 문제를 분석하고, 개발자가 버그를 찾아내는 데 도움을 준다.
    
    Supabase: PostgreSQL 백엔드에 연결해 데이터베이스 구조를 확인하고, 데이터를 조회하고, Migration을 관리하고, 로그를 분석한다.
    
    이 두 도구를 보면서 나는 Agent의 능력이 코드를 쓰는 데 그쳐서는 안 된다는 것을 깨달았다.
    
    코드가 실행된 뒤에 무슨 일이 일어났는지, 그리고 실제 비즈니스 데이터가 어떻게 움직이는지도 이해할 수 있어야 한다.
    
4. Docs & Design: Agent가 외부 지식과 설계 맥락을 가져오게 한다.
    
    Notion: 개인 및 기업 지식 베이스에 연결해 프로젝트 문서를 읽고, 정리하고, 생성하고, 업데이트한다.
    
    Context7: 현재 버전의 기술 문서와 코드 예제를 가져와, 모델이 오래된 API를 사용하는 문제를 줄인다.
    
    Figma: 디자인 시안, 컴포넌트, 변수, 레이아웃 정보를 읽어, Agent가 실제 설계 맥락에 맞춰 코드를 생성하게 한다.
    
    특히 Context7은 Coding Agent에 매우 가치 있다고 생각한다. 모델의 학습 지식이 현재 의존성 버전과 반드시 일치하는 것은 아니므로, 개발할 때는 먼저 문서를 확인한 뒤 구현하고 테스트해야 한다.
    

하지만 내가 정말 생각하게 된 것은 이 9가지 도구가 각각 얼마나 강력한지가 아니다.

그보다는 이들이 조합되면 어떤 일이 일어날지다.

예를 들어 엔터프라이즈급 AI SaaS를 개발한다고 해보자.

Agent가 Notion에서 PRD를 읽고, Figma에서 디자인 시안을 가져오고, Context7로 기술 문서를 확인한 뒤, GitHub로 코드와 PR을 관리하고, Supabase를 호출해 데이터베이스를 관리하고, Playwright로 페이지를 테스트하고, Chrome DevTools로 문제를 점검한 다음, 마지막으로 Sentry로 운영 장애를 분석한다.

이것은 더 이상 단순한 챗봇이 아니다.

소프트웨어 개발, 테스트, 배포, 유지보수 프로세스에 참여할 수 있는 AI 엔지니어링 시스템이다.

물론 MCP 자체가 사고를 담당하는 것은 아니며, 도구를 많이 설치할수록 좋다는 뜻도 아니다.

Agent가 계획과 의사결정을 담당하고, MCP가 외부 능력을 제공하며, Skills가 Agent에게 특정 작업을 어떻게 수행할지 알려 주고, Harness가 실행 환경, 권한, 실행 과정을 관리한다.

MCP가 해결하는 것은 Agent가 무엇에 연결할 수 있느냐이고, 시스템의 상한을 실제로 결정하는 것은 이 능력들을 어떻게 조직해 안정적으로 함께 작동하게 하느냐다.

나는 앞으로 AI Agent Engineering을 배울 때 Prompt와 모델만 연구해서는 안 된다고 점점 더 느낀다.

API, MCP, CLI, Skills, Context, Memory, State, Evaluation, Observability도 이해해야 한다.

왜냐하면 진짜 가치 있는 것은 AI가 맞아 보이는 글이나 코드를 생성하는 것이 아니기 때문이다.

실제 소프트웨어와 비즈니스 환경에 들어가 작업을 완수하고, 결과를 검증하며, 실행 과정에 책임을 지게 하는 것이다.

Chatbot에서 Tool Calling으로, 그리고 Agentic Workflow로.

AI는 ‘질문에 답하는’ 것에서 ‘작업을 수행하는’ 쪽으로 나아가고 있다.

그리고 MCP는 바로 이 과정에서 매우 중요한 인프라 중 하나다.

<a href="../../assets/drafts/84f06cbc-7c23-4211-b723-9e07394cc5e1.png"><img src="../../assets/drafts/84f06cbc-7c23-4211-b723-9e07394cc5e1.png" alt="clip-20261209-013749-082.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: 0f6f5d78-ae16-4bb4-af9a-4fda022feab3 -->
<details>
<summary><strong>Anthropic은 Claude의 능력을 제한하고 있을 수 있는 Harness의 문제점을 지적하며, 이를 발견하고 해결하는 데 도움이 되는 Skill을 제공했습니다.</strong></summary>

과도하게 설계된 사례 몇 가지:
1. 반복 확인 강제
차세대 Claude는 이미 작업을 능동적으로 점검할 수 있으므로, 계속 반복 확인을 요구하면 불필요한 작업이 발생할 수 있습니다.

2. 중복되는 중간 검토
도구를 호출할 때마다 Reviewer Agent가 검토하도록 하면 작업 비용이 89% 증가하지만 정확도는 높아지지 않습니다.

3. 모델의 사고 과정을 인위적으로 조율
과거에는 전용 Think 도구나 프롬프트를 통해 모델의 사고를 유도해야 했지만, 이제는 Claude가 도구 호출 사이에 자체적으로 추론할 수 있으므로 이런 사고 유도 장치는 대부분의 경우 더 이상 필요하지 않습니다.

4. 작업 수행 경로를 지나치게 규정
모델에 명확한 목표, 배경, 인수 기준을 제시하는 것과 각 단계를 어떻게 수행할지까지 미리 정해 두는 것은 다릅니다.

5. 도구 설계가 지나치게 협소함
이제 더 강력한 모델은 Shell, SQL 같은 범용 도구를 유연하게 활용할 수 있으므로, 모든 작업에 대해 전용 도구를 미리 설계할 필요는 없습니다. 다만 필요한 권한 경계는 여전히 설정해야 합니다.

6. 하위 Agent 역할 분담 강제
어떤 작업을 전문 하위 Agent에게 반드시 맡겨야 하는지 미리 정해 두면 중복 조회와 컨텍스트 중복이 생기기 쉽습니다. 단일 Agent가 Skill로 컨텍스트를 관리하는 편이 미리 역할을 정한 여러 Agent 팀보다 더 나은 성과를 내는 경우가 많습니다.

7. Token 예산이 너무 적음
강제로 중단하지 않더라도 Token 예산이 너무 적으면 모델이 스스로 작업을 일찍 끝낼 수 있습니다.

8. 모델의 시간 인식 부족
시간 초과 제한만 설정하고 모델에 이미 얼마나 많은 시간이 지났는지 알려주지 않으면, 모델이 작업을 합리적으로 계획하지 못하거나 아직 시간이 남아 있는데도 작업을 일찍 끝낼 수 있습니다. 모델이 실제 시간 예산과 이미 사용한 시간을 인식하도록 해야 합니다.

9. 강조 지시문 남용
과거에는 수많은 IMPORTANT, MUST, CRITICAL 지시문으로 모델이 더 신중하게 작업하도록 유도했지만, 이제는 effort 매개변수를 우선적으로 사용해 추론에 투입하는 노력을 조절할 수 있습니다.

Anthropic은 자체 점검에 활용할 수 있는 감사 도구를 제공했습니다.  
prompt-audit: 프롬프트, Skills, 도구 설명에 포함된 이미 시대에 뒤떨어졌거나 중복되는 규칙을 검사합니다.

harness-audit: Harness 코드의 불필요한 프로세스, 제약, 아키텍처 설계를 검사합니다.

Claude Code 사용자는 다음을 실행할 수 있습니다:  
`/doctor prompt-audit`

자체 Harness를 구축한 사용자는 다음을 실행할 수 있습니다:  
`/claude-api prompt-audit`  
`/claude-api harness-audit`

</details>

---
<!-- devtrack-draft-id: 59d2b864-820d-454b-9349-72afa1b3771e -->
<details>
<summary><strong>Claude Code와 Cursor에 로컬 영상 편집 기능을 추가하는 MCP 서버</strong></summary>

https://github.com/kajisho5/ffmpeg-skill

<a href="../../assets/drafts/1845b665-cac1-41cf-b24e-65b1e7cd56d9.png"><img src="../../assets/drafts/1845b665-cac1-41cf-b24e-65b1e7cd56d9.png" alt="clip-20261210-211650-453.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: 41a6dc8e-d5d0-40ba-92d9-a73447713ee4 -->
<details>
<summary><strong>남이 만든 스킬 막 깔았는데 그게 보안 구멍이면 어쩔 건데 이 걱정을 엔비디아가 직접 도구로 만들어서 풀었음</strong></summary>

이름은 SkillEvaluator  
AI 에이전트용 스킬이랑 플러그인을  
여러 단계로 걸러서 점수 매기는 프레임워크임

설명에 써있는 검사 항목만 추려보면

1. 품질 관문
기준선 정해두고 못 넘는 스킬은 걸러냄

2. 보안 스캔
스킬 안에 위험한 게 숨어있는지 훑어줌  
솔직히 이게 제일 필요하다고 봄

3. 호환성 체크
내가 쓰는 AI 실행 도구에서  
제대로 돌아가는 스킬인지 확인함

4. 겹치는 스킬 찾기
하는 일이 비슷한 스킬끼리 의미가 겹치는지 잡아냄  
스킬 잔뜩 깔다 보면 비슷한 게 여러 개 쌓이잖아

5. 테스트 문제 자동 생성
평가에 쓸 연습용 데이터셋을 알아서 만들어줌  
문제 일일이 짤 필요가 없는 거

6. 실전 평가
진짜 에이전트를 돌려서  
스킬 하나가 AI 행동을 어떻게 바꾸는지 재봄  
"좋다더라" 말고 결과로 보는 거라 이게 제일 끌림

여기에 CI 템플릿까지 같이 줌  
아무 저장소에나 붙이면  
위 검사를 그대로 돌릴 수 있게 해둔 거

쓸 데는 생각보다 많음  
회사에서 AI 도입 맡은 직장인이면  
팀에 스킬 뿌리기 전에 한 번 거르는 용도로 딱이고

직접 스킬 만들어서 깃허브에 올리는 부업러는  
올릴 때마다 검사 돌아가게 붙여두면  
"이거 검증된 스킬임" 하고 내밀 근거가 생김

요즘 스킬이 하루가 멀다 하고 쏟아지는데  
뭘 믿고 까냐가 은근 제일 큰 문제였음

엔비디아까지 검사기 만드는 거 보면 스킬판 커진 건 확실함

https://github.com/NVIDIA/SkillEvaluator


</details>

---
<!-- devtrack-draft-id: 40255fdf-f9dd-4efa-b779-a68dc55493c9 -->
<details>
<summary><strong>피클에서 쓸 수 있는 '스킬 도서관' 미니앱 만들어서 공유해요 </strong></summary>

✔️ 유용한 스킬 54개를 피클에 설치  
✔️ 버튼 하나로 전체 설치도 가능  
✔️ 페이지 만들 때 참고할 디자인 레퍼런스 사이트 14곳

피클로 미니앱 만드시는 분들께 도움 될 거 같아요!  
https://pickle.com/m/a91xlUxD7fkQWNq33uzqAA


</details>

---
<!-- devtrack-draft-id: 4cc0d29c-de8d-42d8-b61f-645d302f33b1 -->
<details>
<summary><strong>🧩스킬,플러그인 좋다고 아무거나 다 깔지 마씨오🧩 </strong></summary>

스킬이 겁나 많으면 정작 필요한 스킬을 AI가 못 고름  
Claude Code랑 Codex 둘 다 대화 시작할 때 스킬 이름이랑 설명 목록부터 읽는데, 이 목록을 읽을 양이 앙딱정해져있음

Claude Code는 컨텍스트의 1%, Codex는 2%넘치면  
Claude Code는 덜 쓰는 스킬부터 설명이 빠지고 이름만 남음

Codex는 설명부터 줄이고, 그래도 많으면 스킬이 목록에서 빠질 수 있음  
설명이 없으면 AI가 알아서 그 스킬을 꺼내 쓸 확률이 떨어짐

안 쓰는 스킬부터 정리하자 당장~
1. Claude Code는 /skill-doctor가 끌 만한 스킬을 찾아 줌
2. Codex는 /skills로 목록 보고 config.toml에서 enabled = false로 끄면 됨

뭐 이거 아니더라도 그냥 대화창에  
"깔려 있는 스킬이랑 플러그인 중에 안 쓰거나 겹치는 거 목록으로 뽑아 줘 지우기 전에 나한테 먼저 확인받고"  
치고 ai랑 같이 정리하면 됨

</details>

---
<!-- devtrack-draft-id: 57bee87a-07ef-4dae-9c57-b98295126c38 -->
<details>
<summary><strong>𝗠𝗖𝗣 𝘃𝘀 𝗔𝗣𝗜. 그 차이를 아시나요?</strong></summary>

𝗔𝗣𝗜는 소프트웨어 시스템들이 특정 엔드포인트, 요청, 응답을 통해 어떻게 통신하는지를 정의합니다. 애플리케이션이 다른 시스템의 데이터에 접근하거나 기능을 실행할 수 있도록 구조화된 방식을 제공합니다.

𝗠𝗖𝗣는 AI 애플리케이션이 외부 도구, 데이터, 리소스를 발견하고 사용할 수 있도록 표준화된 방식을 제공합니다. 모든 AI 클라이언트에 맞춤형 연동을 구축하는 대신, MCP 서버가 공통 프로토콜을 통해 기능을 제공합니다.

MCP는 API를 대체하지 않습니다. API를 기반으로 구현할 수 있는 기능들을 AI 애플리케이션이 어떻게 발견하고 상호작용하는지를 표준화합니다.

하지만 AI 에이전트가 시스템에 접근하기 쉬워진다는 것은 또 다른 과제를 낳습니다. 에이전트가 무엇을 접근할 수 있고 무엇을 할 수 있는지를 통제하는 것입니다.

AI 에이전트를 회사 데이터베이스에 연결한다고 상상해 보세요. 어떤 데이터를 읽을 수 있도록 허용해야 할까요? 어떤 쿼리를 실행하도록 해야 할까요? 모델에 얼마나 많은 데이터를 반환해야 할까요?

이는 MCP만으로는 해결할 수 없는 아키텍처 설계상의 결정 사항입니다.

<a href="../../assets/drafts/f59ec244-137b-4f80-b451-6e78c1c12c89.gif"><img src="../../assets/drafts/f59ec244-137b-4f80-b451-6e78c1c12c89.gif" alt="tweet_2133546368434356493.gif" width="480"></a>

</details>

---
<!-- devtrack-draft-id: c7b4ff7a-6cf4-4b22-8a34-b8e56c836c4c -->
<details>
<summary><strong>AI 쓰면서 스킬 잘 몰라서 사용 못하는 분들 필독</strong></summary>

요즘 AI 툴들 성능은 다 좋아졌는데, 막상 내 작업에 맞는 스킬을 어디서 찾고  
어떻게 붙이는지 몰라 기본만 쓰는 경우 많을 거임.

"Skills Directory"는 말 그대로 백과사전처럼  
전 세계 AI 에이전트용 스킬 4,450개를 한눈에 모아둔 곳임.

무엇보다 한국어 화면을 지원해서 영어 장벽 없이 쓰기 엄청 편해보이는듯.

디자인·UI, 애니메이션, AI·에이전트, 마케팅, 문서 파일(PDF·워드·엑셀·HWP), 글쓰기,  
리서치까지 20개 카테고리로 깔끔하게 정리되어 있음.

그냥 목록만 나열된 게 아니라 다른 사람들이 실제로 몇번이나 설치했는지,  
별점은 몇 개인지 순으로 정렬해서 검증된 스킬부터 골라볼 수 있음.

마음에 드는 스킬 찾으면 설치 명령 복사 버튼 한번만 누르면 명령어 한 줄이 바로 복사됨.

개인 상황에 맞게 적합한 스킬 찾아서 영상 제작이든, 뭐든 실생활 삶의 질 높이시길

https://skillsdirectory.app/ko/

</details>

---

<details>
<summary><strong>Archify라는 멋진 프로젝트를 발견했어요.</strong></summary>


큰 프로젝트의 아키텍처를 구축하기 위해 이 스킬 세트를 사용할 수 있습니다.

예를 들어 웹 랜딩 페이지, 관리자 패널, 사용자 패널, 그리고 모바일 앱으로 구성된 큰 시스템을 만들 거라고 해보죠. 이 시스템을 처음에 잘 분석하고 구상해야 해요.

Archify 스킬 세트를 바로 이 지점에서 사용하게 되는 거예요.

시스템을 설명하면, 백엔드-프론트엔드-데이터베이스-클라우드-보안 시스템들과 그들 사이의 연결을 시각화해서 설명해 줍니다.

그 다음에 이 출력을 LLM에 주고 계획을 세우게 할 수 있어요.

<a href="../../assets/agents/image-095.png"><img src="../../assets/agents/image-095.png" alt="image.png" width="600"></a>

---


</details>

---

<details>
<summary><strong>CloudFlare, AI 에이전트들을 위한 보안 기술을 출시했어. 바로 붙여넣자</strong></summary>


[https://github.com/cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)

---


</details>

---

<!-- devtrack-draft-id: 4e1493ce-41d2-4817-a3c9-d89379868b3c -->
<details>
<summary><strong>스킬 깔기 전에 한 번 의심해주는 보안 도구</strong></summary>

스킬 하나 깔았다가 내 AI 설정이 통째로 바뀌어 있으면 어떡하지, 하는 생각이 든 건 퇴근하고 스킬 목록을 구경하던 밤이었다.

클로드 쓰다 보면 남이 만든 스킬(앱 스토어에서 앱 깔듯 AI에 붙이는 기능 묶음)을 받아 쓰게 되잖아. 나는 설명 한 줄 읽고 바로 깔던 쪽이다. 그게 은근히 찜찜했는데, 그걸 정면으로 다루는 저장소(코드 저장 폴더)를 발견했다. 이름은 clawsec.

한 줄로 정의하면 'AI 에이전트용 보안 스킬 모음'이다. README 말로는 스킬 파일이 진짜인지 확인하고, 설정이 몰래 바뀌었는지 잡아내고, 환경을 점검하고, 위험한 설치는 승인을 받고 진행하게 해준다. 서명된 보안 공지(위조 못 하게 도장 찍힌 경고문)도 같이 쓴다. 만든 곳은 Prompt Security, 별은 1,129개.

여기서 하나는 짚고 간다. README에 적힌 대상은 OpenClaw, Hermes, PicoClaw, NanoClaw 쪽이다. 클로드 코드에서 바로 돌아간다는 말은 없다. 그래서 나도 내가 써봤다고는 못 쓴다. 이 글은 어디까지나 README를 읽고 상상해본 장면이다.

예전엔 이랬다. 스킬이 마음에 들면 바로 깔고, 뭘 건드리는지는 나중 문제였다.

이런 도구를 붙이면 이렇게 바뀐다. 새 스킬을 깔려는 순간 파일이 진짜인지 먼저 확인하고, 위험해 보이는 설치는 나한테 허락을 받는다. 깔고 나서 내 설정이 슬쩍 바뀌면 그것도 잡아준다. 집 현관에 도어락 하나 다는 느낌이다.

설치도 두 단계로 나뉘어 있다. 먼저 패키지를 추가하고, 그다음 항상 켜두는 자동 점검 장치를 켜는 건 따로 내가 확인하고 켠다. 켜기 전에 뭘 바꿀지 미리 보여준다고 적혀 있다. 이 부분이 마음에 들었다. 보안 도구가 말없이 내 설정을 건드리면 그게 더 무섭잖아.

스킬을 얼마나 편하게 깔 수 있느냐보다, 깔기 전에 한 번 의심해주는 장치가 있느냐가 더 오래 간다.

클로드 코드 쪽에도 이런 게 나오면 제일 먼저 깔 것 같다. 지금은 스킬 받을 때 내용 열어보고 깔던 사람 있나? 아니면 나처럼 설명 한 줄 읽고 바로 설치하나? 솔직하게 궁금하다.

출처: GitHub — prompt-security/clawsec

</details>

---

<!-- devtrack-draft-id: 26914d9b-f9ed-480d-990d-518fb5a5aca7 -->
<details>
<summary><strong>pstack은 /poteto-mode·Playbook·Principles·Skill로 구성되어 있으며, Skill의 개수에 놀랄 수도 있지만 기억해야 할 주요 설계 원칙은 딱 두 가지입니다</strong></summary>

1. 고품질 작업의 절차 정의  
2. 컨텍스트 윈도우 보호  

기본적으로 Playbook과 Principles는 우리가 의식할 필요도, 기억할 필요도 없습니다  

`/poteto-mode`가 라우터 역할을 하며 요청에 맞는 Playbook을 선택해 주기 때문입니다  
요청에 맞는 Playbook이 없으면 `/figure-it-out`이라는 Playbook을 설계하는 Skill로 넘깁니다  

Principles는 에이전트의 판단 자료로, “이럴 때는 어떻게 할까?”를 정의한 Skill들의 모음입니다  

여기에 엔지니어로서 중요한 사고방식이 담겨 있어, 에이전트가 갈피를 못 잡아도 일류 수준의 작업 방향을 잡아 줄 수 있습니다  

`/poteto-mode`는 이 Playbook·Principle의 인덱스와 실행 조건, 공통 작업 정의를 담당하는 Skill이므로, 우리는 기본적으로 `/poteto-mode`와 대화만 하면 됩니다. “이럴 때는 뭘 쓰면 되지?” 같은 인지적 부담이 없다는 점이 훌륭합니다  

그리고 중요한 점은 각 Skill이 간결하면서도 처음부터 모든 내용을 읽어 들이지 않도록 설계되어 있다는 것입니다  

이것이 Guard the Context Window입니다. 컨텍스트 윈도우가 압박을 받으면 추론 품질이 뚜렷이 떨어지기 때문에, `/poteto-mode` 같은 통합형 Skill은 가능한 한 가볍게 정의해야 합니다  

하지만 pstack은 밀도 높은(엄격한) 부분과 가벼운 부분의 균형이 매우 뛰어나므로, 추론 품질도 유지하면서 작업을 할 수 있습니다  

저도 Skill을 만들 때는 이 `/poteto-mode`를 컨텍스트 중 하나로 참조하도록 하고 있습니다  

</details>

---

<!-- devtrack-draft-id: 6e3b22fd-2a9c-4bac-b5a4-a8d8c9a2f767 -->
<details>
<summary><strong>한 AI가 취약점을 찾으면, 다른 AI는 그 판단이 틀렸다는 증거부터 찾습니다.</strong></summary>

Cloudflare가 이 보안 감사 과정을 오픈소스 Skill로 공개했습니다.

먼저 프로젝트 구조와 외부 입력, 권한·신뢰 경계를 파악한 뒤 여러 에이전트에 점검을 나눠 맡깁니다.  
인증·접근 권한, 프롬프트 인젝션, 공급망, 클라우드 설정 등을 살펴볼 가이드도 들어 있습니다.

취약점 후보가 나오면, 발견한 에이전트와 별개의 새 에이전트가 검증합니다.  
결론을 뒷받침하는 근거뿐 아니라 반박할 수 있는 증거도 찾는 방식입니다.

결과는 ‘확인됨·추가 검증 필요·기각’으로 나눠 JSON과 Markdown 보고서로 남깁니다.  
소스 코드 근거, 영향, 수정 제안도 함께 정리하고요. 전체 흐름은 공식 문서에서 볼 수 있습니다.

🔗 https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/SKILL.md

어디까지 점검했는지도 기록합니다.  
다음 감사에서는 빠진 범위를 보완하고, 변경된 코드를 재검증하면서 이전 결과를 이어갈 수 있습니다. 

설치는 아래 명령어로.

```
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit
```

설치 후 점검할 저장소에서 코딩 에이전트에 이렇게 요청하면 됩니다.

```
security audit this codebase
```

병렬 서브 에이전트를 지원하는 코딩 도구와 Node.js가 필요하고, 코드를 실행하는 동적 검증에는 격리된 샌드박스도 필요합니다.

MIT 라이선스로 공개됐지만 실행에는 모델 사용량이 들고, 한 번의 감사로 모든 취약점을 찾는다고 보장하진 않습니다.  
프로젝트와 설치 안내는 여기서 확인할 수 있습니다.

https://github.com/cloudflare/security-audit-skill

<a href="../../assets/drafts/bc36f19c-9d6b-4792-ae1d-10d9e7e43850.png"><img src="../../assets/drafts/bc36f19c-9d6b-4792-ae1d-10d9e7e43850.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: f3b7989a-cb60-440b-8622-23e0db652350 -->
<details>
<summary><strong>《Clean Code》 저자가 방금 자신의 에이전트들이 코드를 작성할 때 따르는 𝘁𝗵𝗲 𝗿𝘂𝗹𝗲𝘀를 공개했습니다.</strong></summary>

- 충돌을 숨기기만 하는 가드는 수정이 아닙니다.  
- 모든 함수가 아무것도 반환하지 않아도 테스트가 여전히 통과한다면, 버리세요.  
- 문제를 해결하는 가장 작은 수정만 배포하세요.  
- 코드를 변경하기 전에 실패하는 테스트를 작성하세요.

이걸 설치하면 당신의 에이전트 코드가 𝗯𝘂𝗴𝘀를 숨길 수 없고, 그 𝘁𝗲𝘀𝘁𝘀가 당신을 𝗳𝗼𝗼𝗹할 수 없습니다:

```
"uncle bob/ub-mode의 GitHub에서 ub-mode 스킬을 내 스킬 폴더에 설치하고, 다음 변경을 위해 /ub-mode를 사용하세요. crapper, dryer 또는 mutator가 설치되지 않았다면 해당 단계를 건너뛰세요."
```

</details>

---

<!-- devtrack-draft-id: e7c384c1-1af0-47fc-9bb7-651e44d370fd -->
<details>
<summary><strong>AI 티 나는 한글 85가지 잡아주는 스킬이 별 6천 개</strong></summary>

숫자랑 주장은 안 건드리고 번역투, 첫째·둘째 나열, '시사하는 바가 크다' 같은 말투만 사람 글처럼 고쳐준다고 함. 클로드 코드에선 /humanize-korean 치면 끝 ㄷㄷ

보고서 AI로 뽑는 형들은 내기 전에 이거 한 번만 돌려보셈

https://github.com/epoko77-ai/im-not-ai

</details>

---

<!-- devtrack-draft-id: 53834c61-e516-493b-8641-fcfb652ab14d -->
<details>
<summary><strong>글·문서 쓸 때 AI한테 시키는 사람들 이거 보셈</strong></summary>

README 쓰고 RFC 다듬고 기술 문서를 외국인이 읽히게 고치느라 시간 다 쓰는 사람들, 그거 손으로 다 할 필요 없음  

AI한테 SKILL.md만 붙여넣으면 문서 구조 잡는 법부터  
문장 다듬는 법까지 통째로 알려주는 거임  

기술 문서 작성·검토·간결한 영어 교정까지  
글 쓸 때마다 반복하는 작업을 AI가 대신 해줌  

어떤 AI든 붙여넣기만 하면 되니까  
문서 바뀔 때마다 처음부터 설명할 필요도 없음  

이 4개만 붙여두면 문서 작업은 바로 시킬 수 있음  

1. Technical Writing (dafaalz)  
개발자 문서·RFC·README·기술 가이드를 한 번에 이해되는 글로 써주고 검토까지 해줌 새 문서 처음부터 쓰거나 기존 문서 다시 정리해야 할 때 씀 구조 잡고 문장 고치고 빠진 설명 찾던 작업을 대신 해주니까 문서 완성 속도가 붙음  
🔗 https://agentlefs.com/context/dafaalz/agent-skills/skills/technical-writing/SKILL.md  

2. Simple English  
기술 문장을 항공 매뉴얼식 간결한 영어로 다듬어서 외국인이 한 번에 읽히게 해줌 영어 문서가 길고 꼬여서 전달이 안 될 때 씀 문장 쪼개고 어려운 표현 쉬운 말로 바꾸던 작업을 대신 해주니까 문서가 바로 읽힘  
🔗 https://github.com/aiqinghaiwork163/haishui-agent/blob/HEAD/optional-skills/creative/simple-english/SKILL.md  

3. STE100 Writing  
ASD-STE100 규칙으로 기술 문서를 명확하게 쓰고 AI 티 나는 문장까지 잡아줌 매뉴얼·기술 문서를 규칙대로 정확하게 써야 할 때 씀 규칙 대조하고 어색한 문장 골라내던 작업을 대신 해주니까 문서 품질이 일정하게 유지됨  
🔗 https://github.com/faizshaikh22/faizshaikh22.github.io/blob/HEAD/.agents/skills/ste100-writing/SKILL.md  

4. Technical Writing (christofferbergj)  
문서·RFC·README·PR 설명을 독자랑 목적에 맞게 쓰고 다듬어줌 읽는 사람에 따라 문서 톤이랑 깊이를 바꿔야 할 때 씀  
독자 수준 맞추고 목적에 맞게 문장 손보던 작업을 대신 해주니까 문서 전달력이 올라감  
🔗 https://agentlefs.com/context/christofferbergj/agent-skills/skills/communication/technical-writing/SKILL.md  

문서 작성부터 영어 교정까지 글쓰기 한 번에 챙기셈  
링크 다 남겨뒀으니 저장해두고 써먹으셈  

</details>

---

<!-- devtrack-draft-id: d517c43c-eac5-44e3-88fe-db0b25939fb3 -->
<details>
<summary><strong>Claude Code나 Codex에서 파일 찾기가 느린 사람들을 위해 Google이 SpannerCG를 공개했다</strong></summary>

AI는 코드를 작성하기 전 파일 검색에 토큰 예산의 40~60%를 쓰기도 한다  
SpannerCG는 함수와 호출 경로, 저장소 간 의존 관계를 그래프로 만들어 Spanner에 저장하고, MCP를 통해 직접 조회할 수 있는 구조인 듯하다

1 무엇이 달라졌나  
사내 A/B 테스트에서는 일반 검색과 비교해 입력 토큰이 최대 50%, 도구 호출이 최대 65% 줄었다  
한 번 인덱스를 만들면 팀에서 공유할 수 있고, 클론하지 않은 저장소도 가로질러 조회할 수 있다

2 설치 방법(Node.js 22.16 이상)  
Claude Code, Codex, Google Antigravity용 공식 플러그인이 준비되어 있다  
GitHub의 cloudspannerecosystem/spannercg에서 각 에이전트에 추가할 수 있다

3 놓치기 쉬운 부분  
공유 운영에는 Spanner 인스턴스와 권한이 필요하며, 한 대의 PC에서 시험해 보려면 로컬용 Spanner Omni도 선택할 수 있다

rtk, Pony Tail, Headroom 같은 토큰 절감 도구는 입출력에 영향을 주지만

Serena나 CodeGraph처럼 코드 자체를 이해하는 데 드는 토큰을 줄이는 걸 Google이 내놓았다는 건 흥미롭다

</details>

---

<!-- devtrack-draft-id: 72e5ce33-7d8c-4f83-a829-25d8f575e41d -->
<details>
<summary><strong>AI PPT 다 좋은데, 회사 양식 맞추는 게 진짜 문제였음</strong></summary>

새로 예쁘게 뽑아주는 건 많은데  
우리 회사 템플릿에 옮기는 순간 줄이고 폰트고 다 깨지잖아

앤트로픽이 직접 만든 공식 스킬 pptx는  
이 기존 파일 고치는 쪽까지 따로 길을 만들어둠

.pptx 파일이 어떻게든 엮이면 다 이 스킬 담당이라고 적혀 있음  
새 발표자료·피치덱 만들기, 기존 파일 고치기  
슬라이드 합치고 쪼개기  
템플릿(.potx), 레이아웃, 발표자 노트, 메모까지

설명서를 쉬운 말로 풀면 일마다 방식이 다름

1. 새로 만들 때  
pptxgenjs라는 도구로 스크립트를 짜서  
덱을 처음부터 통째로 뽑음

2. 기존 파일·템플릿 고칠 때  
pptx 파일을 압축 풀듯 열어서  
슬라이드 안쪽 파일을 직접 고치고 다시 묶는 방식  
회사 양식 위에서 바로 손대는 길이 따로 있는 거

3. 내용 읽을 때  
슬라이드별로 글자를 뽑아주고  
전체 슬라이드를 썸네일 격자 한 장으로 보여주는 스크립트도 있음  
템플릿에서 어떤 레이아웃 쓸지 고르라고 넣어둔 거라고 함

4. 마무리 점검  
안 쓰는 슬라이드·이미지 싹 정리하는 스크립트에  
파일 구조 검사해서 틀린 데랑 고치는 법까지 짚어주는 것도 들어있음

이렇게 쓰면 됨  
1. .pptx나 .potx 파일 올리거나 파일 이름 말하기  
2. "덱", "슬라이드", "발표자료" 같은 말 넣어서 요청하기

설명에 이런 말 나오면 무조건 이 스킬 쓰라고 박혀 있음  
글자만 뽑아서 메일에 붙일 거여도 해당된다고

어디에 써먹냐면  
매주 같은 양식에 숫자만 바꿔 넣는 주간보고 PPT  
지난 분기 발표자료에서 슬라이드 몇 장 복제해서 새로 짜는 일  
남이 준 덱 내용만 빨리 훑어서 메일로 요약해야 할 때

부업으로 강의자료·제안서 만드는 형들도  
템플릿 하나 잡아두면 꽤 쓸만해 보임

슬라이드 복붙 노가다가 존나 귀찮았던 거 생각하면 이건 좀 반가움 ㄷㄷ

매주 PPT 만드는 형들은 회사 템플릿 파일 하나 올려서 지난주 자료 숫자 바꾸는 것부터 시켜보셈

https://github.com/anthropics/skills/tree/main/skills/pptx

</details>

---
<!-- devtrack-draft-id: b2f78c26-c83d-4dd5-83bd-0742e287c92e -->
<details>
<summary><strong>에이전트를 위해 만들어진 상태 없는 웹 브라우저</strong></summary>

https://kitesurf.dev

에이전트한테 사람용 크롬 억지로 쥐여 주던 거, 클플은 그냥 브라우저를 새로 만들어 버림

8월에 공개돼서 지금까지 개발중인 cf의 에이전트 전용 서버리스 브라우저엔진임. 

지난달에 오픈소스화 되었고 지속적으로 업데이트중인 상태인데, 기존 크로미움이랑 다른점은 애초에 ai전용으로 설계되었기때문에 사용성은 개나주고 에이전트에 실제로 중요한 비용,확장성에 몰빵한 설계임. 

그래서 쓸 때랑 안 쓸 때가 꽤 명확하게 갈림  
짧은 작업 수천 개를 동시에 돌리는 스크린샷, 데이터 추출이면 kitesurf  
영상이나 WebGL, 로그인 유지하는 긴 세션, 아무 사이트나 다 열려야 하는 일이면 그냥 크로미움

</details>

---
<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 2f7d106c-c95c-4361-ad9f-61200c206160 -->
<details>
<summary><strong>챗GPT나 클로드가 쓴 한국어에서 '다양한', '핵심적인', '~라고 할 수 있다' 같은 티를 골라 고쳐주는 무료 스킬 3개</strong></summary>

1. korean-report-skills
보고서용. '반토막 넘게 늘었습니다'를 '4.2시간에서 9.1시간으로 증가하였다'로 바꿔줌  
직접 잰 숫자랑 어림잡은 숫자를 나눠서 표시해줌  
github.com/JangHyun-bin/korean-report-skills

2. humanizer-ko
블로그나 메일 같은 글용. 한국어에서만 나오는 티까지 40가지를 봄  
'진행되어졌다'나 '~습니다'랑 '~해요'가 섞인 것도 잡고, 본인이 쓴 글을 두세 문단 같이 주면 그 말투에 맞춰줌  
https://github.com/IsaacEryn/humanizer-ko

3. korean-prose
번역투용. '파일 손잡이를 들고 있습니다'를 '파일 핸들을 소유하고 있습니다'로 고침  
이건 기본 설정이 제미나이를 불러 쓰는 방식이라 API 키가 따로 있어야 됨

https://github.com/JellyBrick/korean-prose-skill


<details>
<summary>🖼️ 첨부 이미지 3장 보기</summary>

<a href="../../assets/drafts/fe1dba20-2c4c-4f09-9893-a78bf1ab4d81.png"><img src="../../assets/drafts/fe1dba20-2c4c-4f09-9893-a78bf1ab4d81.png" alt="clip-20270102-205948-201.png" width="600"></a>

<a href="../../assets/drafts/839476db-06c0-4667-9ceb-7f73c3d7c7f2.png"><img src="../../assets/drafts/839476db-06c0-4667-9ceb-7f73c3d7c7f2.png" alt="clip-20270102-205951-478.png" width="600"></a>

<a href="../../assets/drafts/650aef95-f7a5-4b44-803e-937995d4f4b4.png"><img src="../../assets/drafts/650aef95-f7a5-4b44-803e-937995d4f4b4.png" alt="clip-20270102-205954-602.png" width="600"></a>

</details>


</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../../README.md)　|　[AI 목차](../README.md)　|　[← 이전 · AI 에이전트](../agents/notes.md)　|　[다음 · Codex →](../codex/notes.md)
<!-- /devtrack-footer -->
