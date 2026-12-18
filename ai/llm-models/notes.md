<a name="devtrack-top"></a>

# LLM

<!-- devtrack-header -->
[전체 목차](../../README.md) › [AI 목차](../README.md)　·　메모 **27**개　·　[최신 메모 ↓](#devtrack-latest)

[AI 일반](../notes.md) · **LLM** · [프롬프트·컨텍스트](../prompt-context/notes.md) · [RAG](../rag/notes.md) · [바이브코딩](../vibe-coding/notes.md) · [AX](../AX/notes.md) · [AI 에이전트](../agents/notes.md) · [MCP&Skill](../mcp-skill/notes.md) · [Codex](../codex/notes.md) · [Claude](../claude/notes.md) · [Jev](../jev/notes.md) · [REA](../rea/notes.md)
<!-- /devtrack-header -->

속성: AI

<details>
<summary><strong>맥이나 로컬 LLM에 관심 있는 사람일수록, Hermes Agent는 공부할 만해.</strong></summary>


ChatGPT나 Claude는, 모델 단독이 아니야.

메모리, 도구, 스킬 등의 "하네스"가 포함된 서비스야.

로컬 LLM은 달라.

Llama나 Qwen을 다운로드해도, 거기 있는 건 "두뇌"뿐이야.

거기에 Hermes Agent를 덧붙이는 거지.

LLM이 생각해. Hermes가 움직여. 조사해. 기억해. 도구를 써. 파일을 다뤄. 명령어를 실행해.

"생각하는 두뇌"에 "움직일 수 있는 몸"을 주는 거야.

이게 AI 에이전트야.

그러니까 비교한다면 "Qwen vs Fable"만이 아니야.

"Qwen + Hermes" 대 "Fable + Claude 앱"처럼, 하네스 포함해서 생각해야 해.

채팅이나 요약만 한다면 LM Studio로 충분해.

하지만, 모델을 "일하는 에이전트"로 만들고 싶다면, Hermes Agent는 갖고 싶어질 거야.

모델은 언젠가 교체될 테니까.

남는 건, 스스로 갖는 하네스야.

Hermes Agent는, 무료로 쓸 수 있는 에이전트 하네스로서 꽤 강력하다고 생각해.

---


</details>

---

<!-- devtrack-draft-id: c0f541e0-fe89-4fcc-abca-6923eec8e9cf -->
<details>
<summary><strong>마이크로소프트가 Claude Code, Codex 비용 절감을 위한 오픈소스 플러그인을 만들었어요. </strong></summary>

실제 테스트 결과 비용이 18.4%~30.9% 줄었어요.  
프로젝트 이름은 TokenEconomizer로, 모델을 바꾸지 않아도 되고 Agent 자체를 수정할 필요도 없어요.

주로 세 가지를 해요:

경험 기억: 같은 프로젝트에서 밟았던 함정은 다음번에 반복하지 않기  
도구 간소화: 오랫동안 안 쓰는 도구를 자동으로 제거해서 Token 소비 줄이기  
데드루프 중단: Agent가 반복적으로 오류를 내는 걸 발견하면, 다른 접근 방식을 제안해요

Claude Code, Codex, Copilot CLI, Pi를 지원해요.

마이크로소프트가 277개 SWE-Bench 작업에서 테스트했는데, 5개 모델 구성 모두 평균 비용이 줄었고, 그중 4개는 작업 성공률도 올라갔어요.

개인적으로 데드루프 중단 기능이 제일 유용할 것 같아요. AI가 가끔 하나의 버그 때문에 수십 라운드나 헤매면서 Token을 다 태워버리거든요.

Agent가 Token을 아끼는 걸 더 원하시나요, 아니면 돈 좀 더 써서라도 작업을 한 번에 제대로 끝내는 걸 선호하시나요?

https://github.com/microsoft/TokenEconomizer

</details>

---

<!-- devtrack-draft-id: d17117fc-07dd-465d-b4ad-ce200f7c1f94 -->
<details>
<summary><strong>Effort를 올린다고 토큰값이 비싸지고, AI가 똑똑해지는 게 아닙니다.</strong></summary>

그냥 추론 컴퓨트를 더 줄 뿐입니다. 더 오래 생각한다는, 더 나은 퀄리티일 거라는 보장도 없습니다.

</details>

---

<details>
<summary><strong>생성형 ai에게 지능이란 뭐게?</strong></summary>


1. 팩트를 사용자에게 제시하는 능력
2. 사용자가 속을 정도로 그럴 듯한 답변을  
제시하는 상상력과 추론 능력

둘중 뭐게?  
정답은 바로 2번.

생성형 ai는 이름 그대로 상상력과 추론능력을 바탕으로 결과물을 생성하는 능력을 가진 ai임 그래서 결과물의 팩트판단은 인간의 영역인거래

생성형 ai의 본질은 끊임없이 상상하고 추론하고 공감하는 거지 팩트와는 무관하대

**AI는 비어있는걸 채우는거에 능력이 있음  
이걸 어떻게 잘 채우게 제어하는게 관건**

---


</details>

---

<details>
<summary><strong>파이콘 코리아 2026 “로컬 LLM 으로 AI 에이전트 구현” 자료</strong></summary>


간단하면서도 핵심을 잘 짚어주셔서  
몇 가지 기억에 남는 장표는  
이미지로 붙여 넣었습니다

직접 따라해 보시는 것 추천!

[https://github.com/charsyam/pycon2026-tutorial-ai-agents/blob/main/pycon2026.pdf](https://github.com/charsyam/pycon2026-tutorial-ai-agents/blob/main/pycon2026.pdf)

---


</details>

---

<details>
<summary><strong>이건 오늘날 다운로드할 수 있는 최고의 소형 로컬 모델임에 틀림없어. 놀라워.</strong></summary>


오늘, 우리는 Ternary Bonsai 2 27B를 발표합니다.

Qwen3.8 27B를 기반으로 한 Bonsai 2 27B는 전체 정밀도 버전보다 9배 작으면서도 집계 벤치마크 성능의 98.2%를 유지합니다.

첫 번째 Bonsai 27B 출시 2개월 후, 가장 큰 변화는 품질입니다. 메모리 사용량은 여전히 5.9 GB로 유지되지만, 전체 정밀도와의 격차는 크게 좁혀졌으며, 특히 에이전트 코딩, 멀티모달 추론, 장기 지평 도구 사용에서 강력한 향상을 보입니다.

Ternary Bonsai 2 27B는 오늘 Apache 2.0 라이선스 하에 제공됩니다.

---


</details>

---

<details>
<summary><strong>개인적으로 오픈소스 프론티어 중에서는</strong></summary>

`Qwen3.8 flash next`가 제일 적절하게 함

언어 길이, 추론 깊이, 질문 수준, 추가 행동 등등

답변을 좀 현학적으로 어렵게 하는 거 말고는 괜찮음

딥싴은 별에별거 다하고  
GLM flash는 안시키면 안함

---


</details>

---

<details>
<summary><strong>요즘 제일 핫한 건 Meta Muse인 듯</strong></summary>


근데 ChatGPT·Work·Codex랑 뭐가 다른지 헷갈려서 정리해봄  
ChatGPT = 머리 / Work = 사무직원  
Codex = 개발자 / Muse = 개인비서  
기능은 겹쳐도 주력 역할은 꽤 다름

<a href="../../assets/ai/image-070.png"><img src="../../assets/ai/image-070.png" alt="image.png" width="600"></a>

---


</details>

---

<!-- devtrack-draft-id: e1811b69-d1fd-478f-9d9e-e0d0fcfbbd0c -->
<details>
<summary><strong>카카오가 한국어 검색 AI를 공짜로 풀었습니다</strong></summary>

카카오가 한국어 검색용 임베딩 모델 'Kanana-2-embedding' 2종을 Hugging Face에 오픈소스로 공개했어요. 크기는 30억 개, 13억 개 매개변수 두 가지예요.

임베딩 모델은 문장의 뜻을 숫자 묶음으로 바꿔서 비슷한 문서를 찾게 해 주는 모델이에요. 챗봇이 회사 문서를 뒤져서 답할 때(RAG) 뒤에서 일하는 게 바로 이거예요.

카카오가 직접 평가한 결과로는 비슷한 크기의 Qwen3-Embedding-4B 등보다 한국어 성능이 좋았다고 해요. 필요하면 결과값 크기를 줄여서 가볍게 쓸 수도 있어요.

카나나 오픈 라이선스라 상업적으로도 쓸 수 있습니다. 한국어 RAG 만들면서 "왜 엉뚱한 문서를 가져오지" 하던 분들 이제 교체해 볼 기회가 생겼어요.

<a href="../../assets/drafts/a5db9700-1e8f-415d-9161-8178c89bf7b3.png"><img src="../../assets/drafts/a5db9700-1e8f-415d-9161-8178c89bf7b3.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 138468c5-1e1f-47dc-ac19-ea7da20c314f -->
<details>
<summary><strong>카카오가 ‘Kanana-2-vision-encoder’ 2종을 허깅페이스에 풀었습니다.</strong></summary>

각 2B, 98M짜리 모델인데.. 4B급 모델의 비전 인코더(모델 내 이미지 인식 파라미터)와 비슷하다고 하네요. 특히 한국어를 잘 다룬다고.

개발기를 블로그에 매우 상세히 작성했는데, 설명도 잘 되어 있고 내용 퀄리티가 상당합니다.

개발기는 여기  
https://tech.kakao.com/posts/840

가중치는 여기 (사업화 불가 라이선스)  
https://huggingface.co/collections/kakaocorp/kanana-2-vision-encoder


<details>
<summary>🖼️ 첨부 이미지 2장 보기</summary>

<a href="../../assets/drafts/524742c3-df26-487a-8fb1-5c2250b6a2aa.png"><img src="../../assets/drafts/524742c3-df26-487a-8fb1-5c2250b6a2aa.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/f205ee58-6aa4-4a44-9654-36c4d7338497.png"><img src="../../assets/drafts/f205ee58-6aa4-4a44-9654-36c4d7338497.png" alt="image.png" width="600"></a>

</details>


</details>

---

<!-- devtrack-draft-id: f1c7db45-6fe3-4b34-be0c-66ccef592a08 -->
<details>
<summary><strong>클라우드 AI가 점점 더 비싸지고 있습니다.</strong></summary>

늦기 전에 로컬 LLM을 구축하세요.  

곧 하드웨어를 구할 수 없을 것입니다.  

앞으로 클라우드 AI는 점점 비싸질 거고 로컬용 하드웨어는 갈수록 귀해질 거임.  

미리 로컬 세팅 안 해두면 나중엔 비싼 월세 내면서 대기업 API에만 의존해야 할지도 모름.  

지금 적당한 사양으로 내 장비 맞춰두는 게 주식 저점 매수하는 것보다 훨씬 나은 선택임. 결국 내 손안에 있는 하드웨어가 세상에서 제일 든든하다.  

</details>

---

<!-- devtrack-draft-id: a1c78869-fa87-4303-a4e5-b5fa3a4634a0 -->
<details>
<summary><strong>비문학이나 문학 영역에서 스마트폰 로컬 AI가 막히는 핵심 원인은 ‘컨텍스트(Context, 문맥·입력 길이) 처리 한계’가 맞습니다.</strong></summary>

단순히 글자 수를 못 받아들이는 문제를 넘어, 물리적·논리적 구조에서 다음 4가지 한계가 동시에 발생합니다.  

1. 컨텍스트 윈도우(Context Window)와 RAM 폭발  
    
    수능 국어 비문학 한 지문 + 4~5개 문항 + 선지까지 합치면 보통 **2,500~4,500 토큰**에 달합니다.  
    
    - **KV 캐시(Key-Value Cache) 메모리 점유:** 입력 문맥이 길어질수록 모델이 이전 단어들의 관계를 기억하기 위해 RAM에 쌓아두는 'KV 캐시' 용량이 급격히 늘어납니다.  
    - **스마트폰의 한계:** RAM 8GB~12GB 환경에서 모델 자체 용량(약 2~4GB)에 긴 지문의 KV 캐시까지 얹히면 메모리 부족(OOM)으로 앱이 강제 종료되거나, 이를 막기 위해 앱이 앞부분 지문을 자동으로 잘라버립니다(Truncation).  
2. ‘로스트 인 더 미들(Lost in the Middle)’ 현상  
    
    설령 스마트폰 RAM이 버텨서 지문 전체를 한 번에 입력받더라도, **3B~4B급 소형 모델은 지문 중간에 있는 세부 조건을 놓치는 현상**이 심합니다.  
    
    - 수능 비문학은 첫 문단의 개념 정의와 세 번째 문단의 예외 조건을 엮어서 선지의 정오를 가릅니다.  
    - 소형 모델은 어텐션(Attention) 헤드 수와 깊이가 얕아, 지문 앞뒤의 굵직한 주제는 파악해도 중간 문단의 미세한 단서("단, ~한 경우는 제외한다")를 근거로 연결하는 능력이 떨어집니다.  
3. 한국어 토크나이저(Tokenizer) 비효율  
    
    영미권 중심 소형 모델들은 한국어 1음절을 2~3개의 토큰으로 쪼개 처리하는 경우가 많습니다.  
    
    - 같은 4,000토큰 한도라도 영어 지문보다 **한국어 수능 지문이 토큰을 훨씬 많이 잡아먹어 실질적으로 읽을 수 있는 문장 길이가 더 짧아집니다.**  
4. 문학의 함축적 맥락(Context)과 <보기> 결합  
    
    문학은 지문 길이 자체는 비문학보다 짧더라도, **화자의 정서·태도, 시대적 배경, 그리고 <보기>의 외적 준거를 지문 구절과 대조**해야 합니다.  
    
    - 소형 모델은 시어나 고전 소설의 한자어·옛말 표현을 현대적 의미로 치환하면서 문맥적 반어·역설을 문자 그대로 해석해 오답을 고르는 빈도가 높습니다.  

</details>

---

<!-- devtrack-draft-id: 9a056822-c375-464a-b8dd-4283df30d78a -->
<details>
<summary><strong>사람들이 api가격을 안보니까 전혀 다르게 보는구나 ai가격은 우려와 달리 계속 싸지는 중임..</strong></summary>

놀랍게도 아키텍처가 발전할수록, 환각이 줄어들고 캐시 압축, 양자화 성능이 올라갈 수록, 토큰 읽기와 생성에 드는 단위비용(전력을 포함)이 내려감... 오픈웨이트 모델들이 아래에서 무섭게 치고 올라오는 구조라 가격 올리기도 쉽지 않음. 당장 지금도 그돈이면 딥시크/Qwen 쓴다 하는 사람 많고.  

</details>

---

<!-- devtrack-draft-id: 7c790641-83c9-4447-bfff-da57c9dfe4a9 -->
<details>
<summary><strong>당신이 소유한 모든 기기에서 무료 AI를 실행할 수 있습니다. 각 기기에 다운로드할 것은 다음과 같습니다.</strong></summary>

1. 당신의 휴대폰 → Gemma 4 E2B  
2. 오래된 8GB 노트북 → Gemma 4 E4B  
3. 일반적인 16GB 노트북 → Qwen3.5 9B  
4. 32GB 맥북 → Qwen3.8 27B  
5. 32GB 그래픽 카드가 장착된 게이밍 PC → Nemotron 3.5 Bolt 74B  
6. 회사 서버 → DeepSeek V4.1 Flash  

모두 6개는 Hugging Face에서 무료로 이용 가능하며, Wi-Fi를 끈 상태에서도 작동합니다.  

당신의 기기를 찾아서 오늘 밤 다운로드하세요.  

</details>

---

<!-- devtrack-draft-id: cda76bb0-8063-44e2-b59f-9ec8af716827 -->
<details>
<summary><strong>구독으로 쓴 토큰을 API 요금으로 치면 말도 안 되게 비싸다는 이 글 캐시 히트까지 전부 기본 입력 단가로 계산한 숫자에 가까움</strong></summary>

Claude 공식 가격표 보면 캐시 히트는 이미 보낸 프롬프트 앞부분을 다시 쓸 때 매기는 단가인데 기본 입력보다 훨씬 쌈  
Fable 5.2 기준 100만 토큰당  
1) 기본 입력 8달러  
2) 캐시 히트 0.20달러  
40분의 1..  

코딩 에이전트는 요청마다 같은 파일이랑 앞 대화를 다시 보내서 토큰 대부분이 캐시 히트로 잡힘  
160억 토큰을 이 단가로 다시 계산하면  
1) 전부 기본 입력이면 12만 8천 달러  
2) 전부 캐시 히트면 3,200달러  
Opus 5.5는 기본 입력이 6만 4천 달러인데 캐시 히트는 똑같이 3,200달러  

캐시 비율은 본인만 알겠지만 10만 달러는 거의 다 기본 입력 단가로 쳐야 나오는 숫자임  
구독 끊고 API로 갈지 따지는 사람은 캐시 히트 단가로 다시 계산해보면 됨  

<a href="../../assets/drafts/305a778a-d022-4031-8df5-1f0e15dc8f04.png"><img src="../../assets/drafts/305a778a-d022-4031-8df5-1f0e15dc8f04.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: ca915c3c-88f4-43a2-8d47-fc556d440188 -->
<details>
<summary><strong>반드시 알아야 할 LLM 파인튜닝 기법 15가지!</strong></summary>

❶ LoRA  
❷ QLoRA  
❸ 프리픽스 튜닝  
❹ 어댑터 튜닝  
❺ 인스트럭션 튜닝  
❻ P-튜닝  
❼ BitFit  
❽ 소프트 프롬프트  
❾ RLHF  
❿ RLAIF  
⓫ DPO  
⓬ GRPO  
⓭ RLVR  
⓮ 멀티태스크 튜닝  
⓯ 연합 튜닝

<a href="../../assets/drafts/0613395f-e478-4b35-a43e-88da059c5117.gif"><img src="../../assets/drafts/0613395f-e478-4b35-a43e-88da059c5117.gif" alt="tweet_2128737500634263570.gif" width="480"></a>

</details>

---

<!-- devtrack-draft-id: 926794f7-7214-4a63-9f9d-0b84cc041cb7 -->
<details>
<summary><strong>누구나 쉽게 AI 이해하는 기초 강의, 로컬 LLM과 양자화 편</strong></summary>

요즘 AI 좀 쓴다는 분들 글 보면 "로컬 LLM 돌린다", "4비트 8비트", "LoRA랑 토큰 차단 썼다"는 말이 계속 나옵니다.

단어가 어려워 보여서 그렇지, 내 컴퓨터 방에 출근시킨 AI 직원을 상상하면 10초 만에 이해됩니다.

1. AI 직원으로 이해하는 기본 개념

① 로컬 LLM = 내 컴퓨터에 입주한 직원 (전기세만 듦)  
ChatGPT처럼 인터넷 너머 서버에 물어보는 대신, 내 맥북이나 PC 안에 AI 두뇌를 통째로 내려받아 돌리는 방식입니다. 밖으로 자료가 안 나가고 무료지만, 내 컴퓨터 사양이 좋아야 합니다.

② 35B와 MoE = 두뇌 크기와 당직 팀  
B는 10억(Billion)이라 35B는 350억 개짜리 부품으로 만든 두뇌라는 뜻입니다. MoE(전문가 혼합)는 이 350억 개를 한꺼번에 다 돌리지 않고, 질문에 맞는 소수 정예 당직 팀(예: 30억 개)만 깨워서 일 시키는 똑똑한 구조입니다.

③ 4비트와 8비트 (양자화) = 압축률  
원래 AI는 아주 세밀한 소수점으로 계산합니다. 컴퓨터 메모리를 아끼려고 이 숫자를 가볍게 반올림해 압축한 게 4비트, 덜 깎아내서 정밀도를 높인 게 8비트입니다.

④ oMLX와 temperature 0 = 사무실과 창의력 다이얼  
oMLX는 내 맥에서 이 AI 직원을 켜고 끄는 관리 프로그램입니다. temperature 0은 변덕을 0으로 잠그는 설정으로, 같은 질문을 백 번 해도 똑같은 답이 나오게 해서 공정한 시험을 치를 때 씁니다.

2. 글에 나온 고수들의 AI 교정 용어

[행동과 말투를 고치는 도구]

① 에이전트 (Hermes) : 말만 하는 상담원이 아니라 내 폴더와 파일을 직접 읽고 쓰고 폴더를 정리하는 손발 달린 비서  
② AGENTS.md : 직원에게 건네주는 근무 수칙 메모장 ("중국어 쓰지 마" 같은 지시문)  
③ LoRA (로라) : 두뇌를 통째로 다시 가르치는 대신, 옆에 작은 교정용 쪽지만 붙여 말투나 버릇을 고치는 기술  
④ 출력층(LM head)과 임베딩 : AI가 글자를 받아들이는 입구가 임베딩, 최종 글자를 내뱉는 출구가 출력층

[한자 섞임을 0으로 만든 기술]

① 토큰(Token)과 바이트 조각 : AI가 글을 읽고 쓰는 최소 단어 조각 (꼼수로 한자를 이어 붙이는 낱알이 바이트 조각)  
② suppress_tokens : AI가 글자를 고르기 직전에 금기어(한자, 일본어) 선택 확률을 아예 0%로 막아 버리는 입막음 기능  
③ tok/s (초당 토큰) : AI가 1초에 단어 조각을 몇 개나 타자 치는지 재는 속도 (122 tok/s면 1초에 122조각)  
④ 벤치마크 : 남들이 만든 공통 시험지 점수 (이번 글에선 공통 시험 점수보다 내 실제 업무 시험이 더 중요하다는 게 핵심)

3. 이 글을 읽을 때 이것만 기억하면 됩니다

초보자가 로컬 LLM 관련 글을 볼 때 숫자에 압도될 필요가 없습니다.

① 1단계 (크기와 압축) : 35B는 덩치, 4비트와 8비트는 다이어트 정도라고 보기  
② 2단계 (지시와 교정) : 말(지시문)로 안 들으면 LoRA나 토큰 차단(금기어 설정)으로 물리적으로 막는다  
③ 3단계 (결국 실전) : 남들이 좋다는 벤치마크 점수보다 내가 매일 시키는 일에서 실수를 덜 하는 쪽이 최고다

결국 어려운 영어 약자들도 다 "어떻게 하면 AI 직원이 실수 덜 하고 한국어로 찰떡같이 일하게 만들까"에서 나온 도구들입니다.  
이 틀만 잡아 두시면 다음부터 개발자들 실측 후기가 훨씬 편하게 읽히실 겁니다.

</details>

---

<details>
<summary><strong>𝗖𝗹𝗮𝘂𝗱𝗲 𝗢𝗽𝘂𝘀 𝟱.𝟱, 𝗚𝗣𝗧-𝟲 𝗦𝗼𝗹, 그리고 𝗚𝗣𝗧-𝟲 𝗟𝘂𝗻𝗮가 모두 출시됐어. 믿기지 않을 정도로 유능해. 전에 잘 안 풀렸던 프로젝트 작업들을 맡겨봐, 바로 차이를 느낄 거야.</strong></summary>


다섯 가지 시도해볼 만한 걸 골라봤어:

→ 코드베이스에서 AI 슬롭 감사를 실행해봐  
→ 페이지 디자인을 재설계해봐  
→ 페이지를 느리게 만드는 게 뭔지 찾아봐  
→ AGENTS.md와 Skills의 오래된 규칙을 검토해봐  
→ 과거 코드 리뷰를 검토해봐

---


</details>

---

<!-- devtrack-draft-id: df319b55-48f6-47b3-990e-6489c24a9b62 -->
<details>
<summary><strong>10페이지짜리 파워포인트 슬라이드를 AI로 만들면 토큰이 얼마나 들까요?</strong></summary>

직접 확인해 봤는데 대략 100만 토큰입니다.  
수정 대화를 10번 정도 주고받으면 총 300만 토큰. 

Claude API 비용(Opus)으로 환산하면, 10번 수정해서 10페이지짜리 파워포인트를 완성하는 데 1,500~2,000엔 정도 듭니다.  
회사 경비나 야근수당과 마찬가지로, “토큰을 아끼자!” 같은 대화는 내년의 주요 화제 중 하나가 될 겁니다.

토큰이 바닥난 뒤에는 역시 PC 조작 실력이 중요해지므로, 단축키 마스터 여러분께는 아직 살아남을 희망이 있습니다.

파워포인트를 AI로 직접 만지게 하면 수정할 때마다 토큰 요금이 어마어마하게 나오는 이유는 간단해. pptx 안의 내용이 뒤죽박죽인 XML 덩어리이기 때문이야.

레이아웃이나 도형을 정밀하게 지정하려 할수록 그만큼 토큰이 늘어나고, 수정 요청을 주고받을 때마다 매번 다시 읽기 때문에 그게 쌓여.

토큰 관리 관점에서 보면 처음부터 HTML로 만들게 하는 게 포맷을 재활용하기도 좋고, 내용은 그냥 텍스트+CSS라서 같은 내용이라도 압도적으로 싸고 빨라. Claude라면 최근에 나온 Artifacts로 AI와 함께 미리보기를 보면서 자료를 만들 수도 있고, 그쪽도 추천해.

AI 덕분에 사람이 쓰는 시간은 줄었지만 토큰 요금 비용은 고스란히 돌아오니까, 어떻게 싸게 효율적으로 작업을 끝낼지가 중요해.

</details>

---

<details>
<summary><strong>AI 엔지니어로서 Top-k와 Top-p의 차이를 아시나요?</strong></summary>


90%가 "둘 다 후보 잘라내는 거 아닌가요"에서 멈춥니다.  
마트 진열대로 비유하면 끝납니다 👇

A. Top-k  
→ 무조건 상위 5개만 올리는 진열대  
→ 1등이 압도적이든 다 고만고만하든 항상 5칸입니다  
→ LLM 디코딩에서 확률 상위 k개만 남깁니다. 남기는 개수가 고정입니다

B. Top-p  
→ 매출 누적 90%까지만 채우는 진열대  
→ 1등이 압도적이면 2칸, 다 비슷하면 30칸이 됩니다  
→ LLM 디코딩에서 누적 확률이 p에 닿을 때까지만 남깁니다. 개수가 매번 달라집니다

A는 개수,  
B는 비중.

Top-k는 몇 개를 남길지 미리 정하고, Top-p는 분포를 보고 몇 개를 남길지 그때그때 정합니다.

<a href="../../assets/data-engineering/image-121.png"><img src="../../assets/data-engineering/image-121.png" alt="image.png" width="600"></a>
</details>

---

<!-- devtrack-draft-id: efa46ae0-194d-49ab-b1d8-ed8b5a772ca0 -->
<details>
<summary><strong>AI 사용 한도에 걸려 멈추는 분들을 위한, 사용량을 줄이고 측정하는 GitHub 도구 9선.</strong></summary>

Claude Code·Codex용. 스타 28만 개 이상(12/6 기준).

■줄이기

01 / JuliusBrussee/caveman(12.5만 스타)  
AI의 답변을 짧게 만들어, 읽어 들이는 출력도 줄인다. 작성자의 측정에 따르면, Claude Code의 작업 전반에서 비용이 42.9% 줄었다(32개 작업).  
https://github.com/JuliusBrussee/caveman

02 / rtk-ai/rtk(8.9만 스타)  
테스트 결과·변경 사항·로그를 AI가 읽기 전에 압축한다. README에 따르면 명령 출력이 최대 90% 줄어든다. git status라면 40줄이 3줄 요약으로 바뀐다.  
https://github.com/rtk-ai/rtk

03 / oraios/serena(3.2만 스타)  
코드를 문자 검색이 아니라 함수나 클래스 단위로 찾아 수정할 수 있게 한다. 파일을 넘나드는 이름 변경처럼 여러 단계가 필요한 작업도 한 번에 끝낼 수 있다.  
https://github.com/oraios/serena

04 / drona23/claude-token-efficient(6,242스타)  
CLAUDE.md 파일을 하나 두고, 서두나 요청하지 않은 제안을 줄이도록 한다. 작성자가 질문 5개만으로 간단히 측정한 결과 출력이 63% 줄었다. 이 파일 자체도 매번 읽히므로, 출력이 많은 작업에 적합하다.  
https://github.com/drona23/claude-token-efficient

■측정하기

05 / getagentseal/codeburn(1.2만 스타)  
npx codeburn 한 줄로, Claude Code·Codex·Cursor의 로컬 기록에서 도구별·모델별·작업별 사용 금액을 산출한다. 가입 불필요.  
https://github.com/getagentseal/codeburn

06 / junhoyeo/tokscale(5,953스타)  
여러 AI 코딩 도구의 토큰 사용량과 비용을 터미널과 대시보드에서 한눈에 추적할 수 있다.  
https://github.com/junhoyeo/tokscale

07 / Javis603/token-monitor(4,131스타)  
56개 이상의 AI 코딩 도구 사용량과 한도를 한 화면에. 여러 PC에서 동기화할 수 있고, 메뉴 막대나 화면 가장자리에도 표시할 수 있다.  
https://github.com/Javis603/token-monitor

08 / matt1398/claude-devtools(4,060스타)  
Claude Code의 기록에서 연 파일·도구 호출·한 번의 왕복마다 토큰 내역을 보여 준다. 무엇이 한도를 잡아먹고 있는지 파악하는 용도.  
https://github.com/matt1398/claude-devtools

09 / phuryn/claude-usage(2,342스타)  
Claude Code와 Codex의 로컬 기록에서 토큰 수·세션·예상 API 요금을 표시한다. Python 표준 기능만으로 동작한다.  
https://github.com/phuryn/claude-usage

먼저 설치한다면 05로 ‘어디서 쓰고 있는지’를 확인한 뒤, 02와 01로 줄이는 순서를 권한다. 먼저 측정해 두지 않으면, 사용량을 줄이는 도구가 효과가 있었는지 알 수 없다.

</details>
<!-- devtrack-draft-id: 28f1e9b7-7309-493e-bbc4-6c8e0858db96 -->
<details>
<summary><strong>Local LLM을 잘 써보면 좋다. 라는건 퍼포먼스 적인 측면이 아니라 개인의 성장에 관련된 포인트가 더 강합니다.</strong></summary>

친절한 하네스와 수준급의 지능이 아닌 어디 좀 뇌를 놓고 다니는 어린이들을 가둬놓고 몰아놓고 설계하고 그 설계의 틈틈을 메꾸는 역할로 쓰다보면 자연스럽게 연결되는 포인트가... 

1) 자동화 2) 무인화 입니다. (클로드/GPT 같은 메시롤이 아닌 기계적인 포지션에 기반한 역할 한정)

똘똘한 AI들은 척하면 척하지만, local LLM들은 정말 디테일하게 설계를 하고 이음새를 촘촘히 메워줘야 사람구실 하는 애들이 대부분이거든요.

저도 cloud LLM만 썼을 때는 "해줘"만 했었고, 결국 "럭키심심이" 정도로만 썼는데, Local LLM으로 틈틈의 이음새를 메꿔주려고 디비 파다보니....

결론적으로 설계-구조화-자동화-무인화가 좀 자연스럽게 내재가 되고, 이게 결국 회사에서의 AI 활용에 있어서 좀 체계적으로 된다고 할까.

전 프로그래머도, 이걸로 컨텐츠 크리에이션도 하지 않고 그냥 매매 백테스트나 스탑로스 자동화 등으로 활용하고 있지만 (아직 테스트 기간이 3개월 남음) 이 모든 과정의 설계를 하다보니 업무에서의 AI 활용이 매우 잘 되었답니다.

이런 면도 있고  
Local LLM을 사용하면 AI 구동 환경을 빌드해볼 수 있는 기회이기도 함

RAM, SSD, GPU를 어떻게 활용해야 속도가 올라가는지  
엔진에서 모델 불러올 때 내 환경에 맞는 최적값이 무엇인지 찾아가는 과정  
이렇게 직접 빌드하는 재미가 있다고 봄

만약 Local LLM을 구축하려고 한다면, 24시간 구동시켜서 Frontier Model 대비 이득볼 수 있는 작업이 있어야함  
'와 내 컴퓨터에서 Opus 4.8급의 모델이 돌아간다!' -> 이런 접근하면 안 됨. Local LLM은 절대 당신의 기대치를 충족시키지 못함. 여전히 AI를 구독해서 써야함

</details>

---
<!-- devtrack-draft-id: 076d88da-7c5b-46bf-bc9e-1288a965f306 -->
<details>
<summary><strong>이제 단 3.5GB RAM으로 Qwen4-35B-A3B를 실행할 수 있다. 대부분의 휴대폰보다도 적은 메모리다.</strong></summary>

LookAtMyQuant라는 이름의 새로운 압축 Qwen4 모델 모음이다.

전체 모델은 69GB가 필요하며 추론 문제 263개에서 87%의 점수를 기록한다.

3.5GB 버전은 85%를 기록한다. 메모리 사용량은 1/20로 줄었는데 점수는 단 2점만 낮다.

어떻게 해냈을까:

- 혼합 정밀도 압축에 추가 증류를 결합
- 가장 자주 사용하는 전문가는 RAM에 유지
- 나머지는 필요할 때 저장 장치에서 스트리밍

현재 Apple Silicon Mac과 NVIDIA GPU에서 실행된다.

불과 며칠 전만 해도 Qwen4에는 24GB GPU가 필요했다. 이제는 휴대폰 메모리에도 들어간다.

</details>

---
<!-- devtrack-draft-id: ffae6c4f-c989-4c47-96ee-36295fd62f72 -->
<details>
<summary><strong>인터넷 없이도 작동하는 AI가 주목받는 이유</strong></summary>

전 세계가 더 똑똑한 AI를 개발하겠다며 수조 원을 들여 데이터센터를 짓고 있는데, 저희는 반대로 노트북 한 대에서 돌아가는 AI를 만들고 있습니다.

왜 굳이 성능이 떨어지는 개인 컴퓨터에서 AI를 실행하려고 할까요? 회사에서 AI의 도움이 가장 절실한 자료일수록 외부에 올리기 어렵기 때문입니다. 

연구원이 수년간 쌓아온 실험 데이터, 아직 공개되지 않은 신제품 기획서. AI에 맡기면 몇 시간씩 걸리는 작업 시간을 크게 줄일 수 있지만, 보안 때문에 여전히 직접 처리해야 하는 경우가 많습니다.

이런 문제를 푸는 방식 중 하나가 온디바이스 AI 입니다.

보통 우리가 쓰는 ChatGPT나 Gemini는 질문을 입력하면 멀리 떨어진 데이터센터에서 연산을 처리하고 답변을 보내줍니다. 

반면 구글의 Gemma, 메타의 Llama, 알리바바의 Qwen처럼 학습이 끝난 모델의 가중치(Weights)를 공개하는 곳도 있습니다. 흔히 오픈웨이트(Open-weight) 모델이라고 부릅니다. 

쉽게 말해 AI 모델 자체를 파일 형태로 내 컴퓨터에 내려받을 수 있다는 뜻입니다. 

실행 환경만 갖추면 비행기 안에서도, 인터넷이 연결되지 않은 연구소에서도 AI와 대화하고 문서를 분석할 수 있습니다. 

이렇게 내 컴퓨터에서 직접 돌리는 언어 모델을 로컬 LLM(Local LLM)이라고 합니다.

민감한 자료를 외부 서버로 보내지 않고 처리할 수 있고, 인터넷이 없어도 작동합니다. 내 컴퓨터에서 직접 돌리기 때문에 쓸 때마다 외부 서비스에 이용료를 낼 필요도 없습니다.

대신 한계도 분명합니다. 수백, 수천 개의 GPU가 돌아가는 데이터센터 연산을 개인 컴퓨터가 감당해야 하니 하드웨어 제약이 큽니다. 

돌릴 수 있는 모델 크기도 제한적이고, 복잡한 추론에서는 최신 클라우드 AI가 여전히 유리합니다.

저희는 여기서 질문을 조금 바꿔 봤습니다. 우리가 매일 하는 업무에 세계에서 가장 똑똑한 AI가 정말 필요할까요? 

작년 한글 공문서를 올해 기준으로 고치고, 엑셀 매출 데이터를 정리하고, 회의 내용을 회사 보고서 양식에 맞춰 쓰는 일. 이런 업무에서는 어려운 수학 문제를 얼마나 잘 푸는지보다, 우리 회사 문서를 얼마나 정확하고 안전하게 다루는지가 훨씬 중요합니다.

앞으로 AI 모델이 계속 발전하면 더 작은 모델로 처리할 수 있는 업무가 점점 늘어납니다. 우리가 쓰는 노트북의 AI 연산 성능도 함께 좋아질 것입니다.

그래서 복잡한 개발 지식 없이도 누구나 본인 컴퓨터에 AI를 설치하고, 매일 쓰는 한글, 워드, 엑셀, 파워포인트 문서에서 바로 AI와 함께 작업할 수 있는 제품을 만들고 있습니다. 

그동안 보안 때문에 AI의 발전을 지켜만 봐야 했던 분들도 이제는 안심하고 업무에 활용하실 수 있도록 만들어 가겠습니다.



</details>

---
<!-- devtrack-draft-id: fd4eeadf-622c-4554-b025-2f5771e7ad2b -->
<details>
<summary><strong>LiteLLM은 보안 이슈가 계속 나오네요. </strong></summary>

바이브 코딩 도구들도 좋아하는 LiteLLM 이것도 패치!!!

https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv

</details>

---
<!-- devtrack-draft-id: 17dcf87d-c4d9-4a2b-bfa5-f16efc2111e7 -->
<details>
<summary><strong>LiteLLM 리뷰: 100개 이상 LLM 제공업체 API를 위한 단일 게이트웨이</strong></summary>

LiteLLM은 애플리케이션이 단일한 OpenAI 호환 인터페이스로 100개 이상의 LLM 제공업체 API를 호출할 수 있게 해주는 오픈소스 게이트웨이로, Python SDK로 이용하거나 라우팅·폴백·비용 추적·속도 제한을 갖춘 셀프호스팅 프록시 서버로 이용할 수 있다.

오늘은 OpenAI와, 내일은 Anthropic이나 로컬 Ollama 모델과 이야기해야 하는 앱이라면 보통 그때마다 통합 코드를 다시 작성해야 합니다.  
LiteLLM은 그 사이에 위치해 각 제공업체의 API를 동일한 OpenAI 스타일 형식으로 번역해주므로, 코드는 한 가지 형식만 익히면 되고, 프록시 버전에는 누가 얼마를 쓰고 있는지 보여주는 대시보드까지 추가됩니다.

LiteLLM의 기능 세트는 요청 라우팅, 비용 통제, 신뢰성을 아우르며, 이는 LiteLLM 자체 **문서**에 따르면 제공업체와 사용자가 늘어날수록 더 어려워지는 LLM 기반 애플리케이션 운영의 영역들입니다.

- **통합된 API 표면** — OpenAI 형식으로 요청을 보내면 LiteLLM이 대상 모델의 제공업체가 요구하는 네이티브 형식으로 변환하고, 응답을 다시 정규화해 반환
- **라우팅과 로드 밸런싱** — 단일 장애 지점이나 속도 제한 상한을 피하기 위해 동일 모델의 여러 배포(예: 여러 Azure OpenAI 리전)에 트래픽을 분산
- **폴백 및 재시도 로직** — 실패한 요청을 최종 사용자에게 오류로 보여주는 대신 다른 제공업체나 모델 배포로 자동 재시도
- **비용 추적 및 예산** — API 키, 사용자, 팀 단위로 지출을 기록하고, 초과 시 추가 요청을 차단하는 엄격한 예산 한도를 설정
- **속도 제한** — 키 또는 사용자별로 분당 요청 수/토큰 수를 제한하며, Redis를 통해 여러 프록시 인스턴스에 걸쳐 일관되게 적용
- **가드레일과 로깅** — 콘텐츠 조정 및 관측 가능성 통합을 위한 훅, 그리고 감사용 구조화된 요청/응답 로깅
- **관리 대시보드** — 설정 파일을 직접 편집하지 않고도 가상 키를 관리하고, 지출을 확인하고, 모델을 구성할 수 있는 웹 UI(프록시의 `/ui`에서 제공)
- **로컬 런타임과도 함께 작동** — OpenAI나 Anthropic을 호출하는 것과 동일한 라우팅 계층이 로컬 **Ollama**나 **vLLM** 엔드포인트도 똑같이 가리킬 수 있어, 하나의 게이트웨이로 클라우드 모델과 로컬 모델을 섞어 쓸 수 있음

**사용 예시: LiteLLM을 쓰는 두 가지 방법**

- **Python 스크립트 하나에서 여러 제공업체 호출하기**
    
    SDK를 설치(`pip install litellm`)한 뒤, `openai`, `anthropic` 또는 특정 제공업체 클라이언트에 대한 직접 호출을 `litellm.completion(model="gpt-4o", messages=[...])` 또는 `litellm.completion(model="claude-opus-4", messages=[...])`로 대체합니다. 
    두 호출 모두 동일한 정규화된 응답 형태를 반환하므로, 제공업체를 바꾸는 것은 모델 이름 한 줄만 바꾸면 되는 일이지 전체 재작성이 아닙니다.
    
- **팀을 위한 셀프호스팅 게이트웨이 운영하기**
    
    LiteLLM Proxy Server(Docker 또는 Helm)를 배포하고, 이해하기 쉬운 모델 이름을 실제 제공업체 배포에 매핑하는 `model_list`가 담긴 `config.yaml`을 정의한 뒤, 개발자별 또는 앱별로 가상 API 키를 발급합니다. 
    이제 각 앱은 자체 OpenAI/Anthropic 키를 보관하는 대신 하나의 내부 엔드포인트를 호출하며, 지출은 관리 UI에서 중앙 집중적으로 추적됩니다.
    
- **하나의 엔드포인트 뒤에서 클라우드와 로컬 모델 섞기**
    
    `config.yaml`의 동일한 `model_list`에 클라우드 모델(예: `openai/gpt-4o`)과 Ollama 또는 vLLM으로 서빙되는 로컬 모델을 함께 추가합니다. 
    일상적이거나 개인정보에 민감한 트래픽은 로컬 모델로 라우팅하고, 필요할 때만 클라우드 모델로 확대하며, 호출하는 애플리케이션이 게이트웨이와 통신하는 방식은 바꿀 필요가 없습니다.

</details>

---
<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 7ee15de4-8db6-45da-bfa3-f6aca093bf97 -->
<details>
<summary><strong>로컬 AI가 답이라는 말에 공감하면서도, 막상 노트북 앞에서 무엇부터 깔아야 할지 모르는 분들이 많으실 것 같다. </strong></summary>

처음부터 거창한 사양을 맞출 필요는 없다고 본다.  
당장 써 보려면 딱 세 단계로 시작하면 된다.

1. Ollama나 LM Studio 같은 로컬 실행 도구를 먼저 설치한다.
2. 개인적으로는 unsloth도 추천한다. 
3. 외부에 올리기 부담스러운 회의록이나 내부 기획서 초안 하나만 골라 요약부터 돌려 본다.
4. 옵시디언을 한다면 옵시디언 문서작업을 로컬로 하면 좋다. 
5. 웹서치가 필요 없다면 개인적으로 문서작업 로컬로도 어느정도 커버 가능하다.

<a href="../../assets/drafts/33d38adb-8066-4bc4-90fc-c29bab6a08ae.png"><img src="../../assets/drafts/33d38adb-8066-4bc4-90fc-c29bab6a08ae.png" alt="clip-20261218-234225-825.png" width="600"></a>

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../../README.md)　|　[AI 목차](../README.md)　|　[← 이전 · AI 일반](../notes.md)　|　[다음 · 프롬프트·컨텍스트 →](../prompt-context/notes.md)
<!-- /devtrack-footer -->
