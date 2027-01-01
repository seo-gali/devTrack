<a name="devtrack-top"></a>

# Claude

<!-- devtrack-header -->
[전체 목차](../../README.md) › [AI 목차](../README.md)　·　메모 **182**개　·　[최신 메모 ↓](#devtrack-latest)

[AI 일반](../notes.md) · [LLM](../llm-models/notes.md) · [프롬프트·컨텍스트](../prompt-context/notes.md) · [RAG](../rag/notes.md) · [바이브코딩](../vibe-coding/notes.md) · [AX](../AX/notes.md) · [AI 에이전트](../agents/notes.md) · [MCP&Skill](../mcp-skill/notes.md) · [Codex](../codex/notes.md) · **Claude** · [Jev](../jev/notes.md) · [REA](../rea/notes.md)
<!-- /devtrack-header -->

속성: AI


<details>
<summary><strong>클로드 코드 시작할 때 알아두면 좋은 커맨드 20가지 모음</strong></summary>


■ 멈추기, 되돌리기, 브랜치

1. Esc 키  
현재 작업이 중단됨. 히스토리는 그대로 유지
2. /rewind 또는 Esc 키 두 번
- 코드와 대화 모두 복원
- 대화만 복원
- 코드만 복원
- 여기서부터 요약
1. /btw  
현재 대화를 오염시키지 않고 사이드 질문 가능  
프롬프트 캐시를 재사용하므로 토큰 낭비 거의 없음
2. /branch  
대화를 분기함  
두 가지 접근법을 동시에 시도하고, 더 나은 결과를 채택하면 됨

■ 컨텍스트 윈도우
5. /compact  
긴 히스토리를 간결하게 요약  
흐름은 유지하면서 컨텍스트가 늘어나는 것을 방지

1. /clear  
새로운 주제를 위해 컨텍스트를 초기화
2. /export  
세션을 markdown 형식으로 저장함  
내용을 잊어버리는 일을 방지해줌
3. /resume  
키워드로 이전 세션을 검색
4. claude -c  
어제 작업하던 세션을 이어서 진행
5. claude -r  
모든 과거 세션 목록을 보여줌  
특정 세션으로 다시 돌아가기 가능

■ 더 스마트한 작업
11. /remote-control (/rc)  
실행 중인 세션을 스마트폰으로 넘겨줌  
원격 제어로 어디서든 조작 가능

1. /model opusplan  
계획은 Opus, 실행은 Sonnet으로 돌림  
설계 단계는 깊게 추론하고, 코드는 빠르게 출력함
2. /simplify  
세 명의 리뷰어를 동시에 실행함  
아키텍처, 품질, 효율성을 검토한 뒤  
하나의 리포트로 정리해줌
3. /insights  
사용 패턴, 자주 하는 실수, [CLAUDE.md](http://claude.md/) 개선 제안 등을  
포함한 HTML 보고서 생성
4. /loop  
세션 안에서 반복 또는 일회성 작업 예약  
예) /loop 10m 배포 끝났는지 확인하고 알려줘

■ 키보드 단축키
16. Ctrl + V  
스크린샷 바로 붙여넣기  
디스크에 저장 필요없음

1. Ctrl + J (Mac은 Option+Enter)  
메시지를 보내지 않고 줄바꿈만 삽입
2. Ctrl + R  
프롬프트 기록을 검색함  
이미 인덱싱된 개인 프롬프트 라이브러리 같은 느낌
3. Ctrl + U  
입력 중인 내용을 한번에 지움
4. /skills [이름]  
프로젝트별 스킬 목록 로드  
/skills만 입력하면  
현재 워크스페이스에서 사용 가능한 스킬 표시

---


</details>

---


<details>
<summary><strong>Claude Code 복붙으로 마스터하는 무료 가이드</strong></summary>


슬래시 명령·메모리·스킬·서브에이전트·MCP·훅·플러그인을  
복붙 템플릿으로 익히는 커뮤니티 가이드예요 (MIT, 무료)

뭘 얻을 수 있냐면:

- Claude Code를 뭐부터 배울지 짜인 순서대로 따라가면 됨
- 읽고 끝나는 설명이 아니라, 내 프로젝트에 바로 붙여 쓰는 설정·스크립트 모음
- 각 기능이 어떻게 돌아가는지 그림으로 한눈에 이해
- 퀴즈를 풀면 내가 뭘 모르는지 짚어줘서, 그 부분을 보충하면 됨

코드 리뷰·문서 자동화·CI/CD처럼  
여러 기능을 엮는 실전 워크플로우 예시까지 있어요  
저장해두고, Claude Code 제대로 마스터해야겠다 싶을 때 꺼내 보세요!!

https://github.com/luongnv89/claude-howto

---


</details>

---


<details>
<summary><strong>Claude Code랑 Cursor로 로컬 개발 굴릴 때 무조건 봐둬야 할 깃허브 리스트</strong></summary>


컨텍스트 맵으로 대규모 코드 탐색하는 Understand-Anything이랑 에이전트 툴 호출 줄여서 토큰 60%씩 아끼는 codegraph 같은 구조들이 핵심

1. Understand-Anything  
코드베이스 전체를 대화형 나ledge 그래프로 변환하는 도구. 모르는 대규모 코드라도 구조·의존 관계·업무 로직을 지도처럼 시각화해서 검색이나 질문이 가능. Claude Code·Cursor·Copilot·Gemini CLI에 대응.

[https://github.com/Lum1104/Understand-Anything](https://t.co/j9hK6tImY1)

2. codegraph  
코드를 미리 인덱싱해서 AI 코딩 에이전트가 매번 파일을 뒤지지 않아도 되게 하는 도구. 토큰 소비를 약 57%, 도구 호출을 약 62% 절감. 완전 로컬 작동으로 외부 전송 없음.

[https://github.com/colbymchenry/codegraph](https://t.co/TChuWEXUXk)

3. MoneyPrinterTurbo  
키워드를 넣기만 하면 대본·소재·자막·BGM을 자동 생성해 고화질의 숏폼 비디오를 만드는 도구. 이름은 화려하지만 내용은 AI 비디오의 자동 생성. 세로 9:16도 가로 16:9도 대응.

[https://github.com/harry0703/MoneyPrinterTurbo](https://t.co/oD69Imz5NC)

4. ECC  
Claude Code·Cursor·Codex 등 여러 AI 에이전트 환경의 성능을 끌어올리는 시스템. 스킬·기억·보안을 한 세트로 제공하며, 63개의 에이전트와 249개의 스킬을 동봉.

[https://github.com/affaan-m/ECC](https://t.co/MnxisTgzbU)

5. taste-skill  
AI가 만드는 UI를 "ありがち하고 따분한 디자인"에서 벗어나게 하는 스킬 모음. 레이아웃·타이포그래피·여백 등 프로의 디자인 원칙을 적용. Claude·Cursor·Codex에서 사용 가능.

[https://github.com/Leonxlnx/taste-skill](https://t.co/HE8DfLbm6w)

6. knowledge-work-plugins  
Anthropic 공식의, Claude를 직종별 전문가로 바꾸는 11종의 플러그인 모음. 영업·지원·마케팅·법무·재무 등의 업무向け. Claude Cowork 중심으로, Claude Code에서도 사용 가능.

[https://github.com/anthropics/knowledge-work-plugins](https://t.co/tlnroaTAUp)

7. Anthropic-Cybersecurity-Skills  
AI 에이전트에 사이버 시큐리티 전문 지식을 부여하는 754개의 스킬 모음. MITRE ATT&CK 등 5개의 프레임워크에 대응. 이름에 Anthropic이 붙지만 공식 제품이 아닌 유저 커뮤니티 제작.

[https://github.com/mukul975/Anthropic-Cybersecurity-Skills](https://t.co/0jkC8aBYrP)

8. academic-research-skills  
Claude Code向け에 연구→논문 작성→심사→수정을 통째로 해내는 스킬 모음. 인용 체크 등 번거로운 작업은 AI가 맡고, 지적 판단은 인간이 쥐는 "AI는 부조종사" 설계.

[https://github.com/Imbad0202/academic-research-skills](https://t.co/lZjSi0h8aO)

9. pi  
코딩 에이전트 CLI·여러 LLM을 묶는 통합 API·에이전트 실행 기반·터미널 UI까지 갖춘 AI 에이전트 개발 툴킷. Slack 연동도 가능하며, 의존 관계를 고정해 공급망의 안전성도 중시.

[https://github.com/earendil-works/pi](https://t.co/iQpX6RX7iS)

10. skills（Anthropic 공식）  
Claude에 전문 태스크를 수행시키는 "Agent Skills"의 공식 샘플 모음. SKILL(.)md에 절차를 쓰기만 하면 Claude Code·Claude(.)ai·API에서 재사용 가능. 스킬 만드는 법의 모범이 되기도 함.

[https://github.com/anthropics/skills](https://t.co/ZoYJKevxF4)

---


</details>

---


<details>
<summary><strong>토큰 새는 9가지 구멍</strong></summary>


CLAUDE.md 비대해짐 (14%) — 매번 다 읽음  
대화 기록 다시 읽기 (13%) — 30번째 메시지는 1번째의 30배  
훅 주입 낭비 (11%) — 플러그인이 매번 컨텍스트 박음  
세션 재개시 캐시 미스 (10%) — 5분 쉬면 캐시 날아감  
필요없는 스킬 자동 로딩 (7%) — UI 스킬이 백엔드 작업에 켜짐  
"혹시 모르니" MCP 도구 (6%) — 12개 연결돼있는데 실제론 3개만 씀  
간단한 질문에 깊은 사고 (5%) — 변수명 바꾸는데 추론 켜져있음  
잘못 가는 답 끝까지 보기 (4%) — 멈춰야 하는데 안 멈춤  
플러그인 알림 토큰 (3%) — 세션마다 "로딩됨" 메시지 누적

30초만에 고치는 법

CLAUDE.md 1200단어 이하로 다이어트  
대화 20개 넘으면 새 채팅  
안 쓰는 훅 다 끄기  
스킬 진짜 쓰는 3~4개만 남기기  
항상 켜진 MCP 3개로 줄이기  
깊은 사고 기본 끄기 (필요할때만 Alt+T)

---


</details>

---


<details>
<summary><strong>7개월간 클로드 매일 사용한 개발자가 토큰 낭비 줄인 팁</strong></summary>


**■ 새로운 주제는 무조건 새 채팅으로**

클로드는 대화할 때마다 이전 대화를 전부 다시 읽는다  
새로운 주제는 바로 새 채팅에서 시작하는게 좋다

**■ 자잘한 질문은 한 번에 묶어서 보내라**

후속 질문을 세 번 보내는 대신,  
질문에 번호를 붙여서 한 번에 보낸다

**■ CLAUDE.md는 짧게, '인덱스'처럼 써라**

클로드는 매 턴마다 md 파일을 참조한다  
내용이 길수록 매 메시지마다 토큰 낭비가 커진다

■ **15~20개 메시지 후엔 요약하고 새로 시작해라**

현재 상황 요약 요청 → 새 채팅에 붙여넣기  
이렇게 하면 불필요한 컨텍스트로 토큰 낭비를 안한다

**■ "전체 코드베이스 봐줘"는 가장 비싼 말이다**

전체를 던지면 탐색에 토큰을 엄청 낭비한다  
중요한 함수나 모듈·파일을 짚어주는 게 훨씬 효율적

**■ 가벼운 작업엔 가벼운 모델을 써라**

초안 작성, 서식 변경, 간단 설명·요약 같은 건  
굳이 비싼 모델 쓸 필요 없다  
"추론이 필요한 일"에만 상위 모델을 쓰고,  
나머지는 더 가벼운 모델로 토큰을 아낀다

---


</details>

---


<details>
<summary><strong>Claude Code에서 규칙 파일(rules) 아직도 안쓰시나요?</strong></summary>


규치파일은 CLAUDE.md를 여러 파일로  
나눠 관리하는 기능입니다.

프로젝트의 .claude/rules/ 디렉터리에  
마크다운 파일을 넣으면

Claude Code가 적절한 상황에 규칙 파일을  
자동으로 로드합니다(스킬과 비슷).

[CLAUDE.md](http://claude.md/) 하나가 길어지면  
[code-style.md](http://code-style.md/), testing.md처럼  
주제별로 규칙 파일을 만들어 정  
리할 수 있습니다.

하위 폴더에 규칙 파일을 넣어도  
재귀적으로 인식이 가능합니다.

모던웹연구소가  
앤트로픽 공식 강의  
'Introduction to agent skills' 6개 챕터를  
한국어 튜토리얼로 공개합니다.

개인 생산성 팁에 머무는  
일반 스킬 강의와 달리 공식 커리큘럼은

우선순위 체계와  
조직 배포·도구 제한까지 다룹니다.

여기에 원본 강의에 없는  
규칙 파일(rules)과 스킬과의 비교를  
모던웹연구소가 어떻게 보강했는지 정리합니다.

<a href="../../assets/claude/image-146.png"><img src="../../assets/claude/image-146.png" alt="image.png" width="600"></a>

[https://www.modernweblabs.com/ko/insights/claude-code-agent-skills-tutorial](https://www.modernweblabs.com/ko/insights/claude-code-agent-skills-tutorial)

---


</details>

---


<details>
<summary><strong>Claude Code를 사용하는 경우, 토큰을 절약하기 위해 이 기능을 활성화하세요.</strong></summary>


→ /config 명령어를 사용하세요  
→ "Output"을 검색하세요  
→ "Concise" 모드를 선택하세요

이 기능은 세션 동안 응답을 간결하게 유지하며, 설명은 요청할 때만 제공합니다.

---


</details>

---


<details>
<summary><strong>Claude Code가 당신의 컨텍스트 창을 산 채로 먹어치우고 있습니다.</strong></summary>


대부분의 사람들은 토큰을 절약하기 위해 더 짧은 프롬프트를 작성하려 합니다.

하지만 진짜 낭비는 거기 있지 않습니다.

당신의 터미널 출력, 리포지토리 컨텍스트, MCP 도구, 로그, 그리고 Claude의 자체적인 장황함이 불필요하게 10-50배 더 많은 토큰을 태울 수 있습니다.

이 문제를 해결하기 위해 특별히 제작된 10개의 오픈소스 도구를 발견했습니다:

1. Caveman Claude
    
    Claude가 잔인할 정도로 압축된 언어로 소통하게 만듭니다.
    
    설명 줄이기.
    반복 줄이기.
    동일한 작업 완료.
    
    출력 토큰을 최대 75% 줄인다고 주장합니다.
    
    [http://github.com/juliusbrussee/caveman](http://github.com/juliusbrussee/caveman)
    
2. RTK — Rust Token Killer
    
    당신의 에이전트가 실행하는:
    
    ```java
    git diff
    cargo test
    npm test
    docker logs
    ```
    
    …그리고 수천 줄의 쓸모없는 라인을 컨텍스트에 쏟아붓습니다.
    
    RTK는 그 출력을 가로채서 Claude가 보기에 앞서 노이즈를 제거합니다.
    
    보고된 절감액: 60-90%.
    
    [http://github.com/rtk-ai/rtk](http://github.com/rtk-ai/rtk)
    
3. Code Review Graph
    
    전체 리포지토리를 Claude에게 던지는 대신...
    
    Tree-sitter 의존성 그래프를 구축하고 변경과 관련된 코드만 검색합니다.
    
    대형 리포지토리에서 그 차이는 터무니없을 수 있습니다.
    
    컨텍스트를 최대 49배 줄인다고 주장합니다.
    
    [http://github.com/tirth8205/code-review-graph](http://github.com/tirth8205/code-review-graph)
    
4. Context Mode
    
    가장 흥미로운 것 중 하나입니다.
    
    거대한 도구 응답을 직접 Claude의 컨텍스트에 쏟아붓는 대신...
    
    원시 데이터를 대화 외부에 저장하고 모델이 필요한 부분만 쿼리하게 합니다.
    
    로그.
    GitHub 출력.
    검색 결과.
    대형 MCP 응답.
    
    일부 작업에서 최대 98% 컨텍스트 감소라고 주장합니다.
    
    [http://github.com/mksglu/context-mode](http://github.com/mksglu/context-mode)
    
5. Claude Token Optimizer
    
    당신의 CLAUDE.md가 조용히 수천 토큰의 지시사항이 되어 Claude가 끊임없이 다시 읽게 됩니다.
    
    이 도구는 유용한 부분을 버리지 않으면서 프로젝트 지시를 압축합니다.
    
    예시 주장 감소량:
    
    11K 토큰 → 1.3K
    
    [http://github.com/nadimtuhin/claude-token-optimizer](http://github.com/nadimtuhin/claude-token-optimizer)
    
6. Token Optimizer
    
    이것을 컨텍스트 유출 탐지기로 생각하세요.
    
    사용 가능한 컨텍스트를 서서히 파괴하는 숨겨진 부분을 찾습니다:
    
    → 중복 지시
    → 반복된 도구 출력
    → 불필요한 상태
    → 과도한 컨텍스트
    
    그리고 이를 정리하는 데 도움을 줍니다.
    
    [http://github.com/alexgreensh/token-optimizer](http://github.com/alexgreensh/token-optimizer)
    
7. Token Optimizer MCP
    
    MCP 서버는 미친 듯이 유용합니다.
    
    하지만 거대한 JSON 응답을 컨텍스트에 쏟아붓는 능력도 있습니다.
    
    이것은 MCP 도구와 Claude 사이에 캐싱 + 압축을 추가합니다.
    
    일부 워크플로우에서 95%+ 토큰 감소라고 주장합니다.
    
    [http://github.com/ooples/token-optimizer-mcp](http://github.com/ooples/token-optimizer-mcp)
    
8. Claude Context
    
    Zilliz에서 제작했습니다.
    
    전체 코드베이스를 컨텍스트에 채워넣는 대신, 리포지토리에 대한 하이브리드/벡터 검색을 Claude에게 제공합니다.
    
    Claude가 관련 코드를 검색합니다.
    
    그리고 그 부분만 읽습니다.
    "여기 70개 파일이야, 행운을 빕니다."보다 훨씬 나은 아키텍처입니다.
    [http://github.com/zilliztech/claude-context](http://github.com/zilliztech/claude-context)
    
9. Claude Token Efficient
    
    여기서 가장 쉬운 것일 겁니다.
    
    프로젝트에 CLAUDE.md를 드롭하세요.
    
    이것은 Claude에게 다음을 지시합니다:
    
    → 자신을 반복하지 않기
    → 거대한 설명 피하기
    → 불필요한 출력 최소화
    → 도구를 더 효율적으로 사용하기
    
    프록시 없음.
    
    인프라 없음.
    
    [http://github.com/drona23/claude-token-efficient](http://github.com/drona23/claude-token-efficient)
    
10. Token Savior
    
    거대한 파일을 열어 코드를 탐색하는 대신...
    
    심볼을 통해 탐색합니다.
    
    함수.
    클래스.
    참조.
    정의.
    
    그래서 Claude가 필요로 하는 정확한 코드 조각을 가져오지 않고 또 다른 2,000줄 파일을 가져오지 않습니다.
    
    탐색에 최대 97% 적은 컨텍스트라고 주장합니다.
    
    [http://github.com/mibayy/token-savior](http://github.com/mibayy/token-savior)
    

내가 실제로 사용할 스택:

거대한 모노레포?  
Code Review Graph + Token Savior

터미널 출력이 컨텍스트를 파괴하나요?  
RTK

MCP / GitHub / 로그가 수천 토큰을 쏟아붓나요?  
Context Mode

Claude가 너무 많이 말하나요?  
Caveman + Claude Token Efficient

코드베이스 검색이 형편없나요?  
Claude Context

하지만 여기 더 큰 교훈이 있습니다:

AI 코딩의 미래는 단순히 더 나은 모델이 아닙니다.

컨텍스트 엔지니어링입니다.  
최고의 개발자들은 모든 에이전트에 200K 토큰을 쏟아붓고 지능이 고쳐주길 바라지 않을 겁니다.  
그들은 모델이 정확히 필요로 하는 것을 줄 것입니다.  
그 이상은 아닙니다.

더 작은 컨텍스트.  
더 저렴한 모델.  
더 나은 라우팅.  
달러당 더 많은 작업 배송.

더 많은 토큰을 사기 전에 /context를 실행하세요.

당신이 대부분의 토큰을 필요로 하지 않았다는 것을 발견할지도 모릅니다.

---


</details>

---


<details>
<summary><strong>Claude Code 5시간 리밋에 걸려도 자동으로 다시 일하게 하는 방법.</strong></summary>


사실 설정할 것도 거의 없습니다 ㅋㅋ

Claude Code v2.1.234 이상이라면

1. Claude Code 실행
2. /config 입력
3. “Continue automatically at usage limit” 확인
4. ON이면 끝

기본값이 ON이라  
대부분은 아무것도 안 해도 됩니다.

이제 긴 작업을 돌리다가

“You've hit your usage limit”

이 떠도 그대로 두면 됩니다.

Claude가 리밋 초기화 시간까지 기다렸다가  
풀리면 알아서 작업을 이어갑니다.

밤에 작업 던져놓고 자는 분들은 업데이트만 확인해보세요.

claude --version

버전이 낮다면 업데이트하고,  
/config에서 저 옵션만 확인하면 끝.

이제 새벽에 Claude 깨우러 일어날 필요 없습니다 ㅋㅋ

---


</details>

---


<details>
<summary><strong>Claude Code를 배우는 데 한 달이 필요하지 않습니다.</strong></summary>


집중해서 1시간만 투자하세요. ⏱️

다음은 로드맵입니다:

🟠 0-10분: 기초  
설치하고, 터미널 워크플로를 배우며, 필수 명령어를 익히세요.

🟠 10-20분: 코딩  
Claude가 코드베이스를 검사하게 하고, 파일을 생성하며, 명령어를 실행하고, 오류를 디버깅하며, 테스트를 작성하세요.

🟠 20-30분: [CLAUDE.md](http://claude.md/)  
프로젝트에 영구 지침, 코딩 표준, 규칙을 부여하세요.

🟠 30-40분: 스킬 + 서브에이전트  
재사용 가능한 워크플로를 만들고, 연구, 테스트, 코드 리뷰를 위임하세요.

🟠 40-50분: MCP + 훅  
외부 도구를 연결하고 반복적인 작업을 자동화하세요.

🟠 50-60분: 실제 에이전트 구축  
아이디어 → 계획 → 코드 → 테스트 → 디버깅 → 리뷰 → 배포

목표는 Claude Code 명령어를 외우는 것이 아닙니다.

Claude가 실제 프로젝트를 이해하고, 수정하고, 테스트하며, 배포하는 방법을 배우는 것입니다.

<a href="../../assets/claude/image-147.png"><img src="../../assets/claude/image-147.png" alt="image.png" width="533"></a>

---


</details>

---


<details>
<summary><strong>🚩 클로드 Claude 아카데미!! 소식</strong></summary>


클로드를 지식인처럼 쓰는 사람🙋‍♀️  
혹은 클로드 궁금한 사람들 모여!!!  
앤트로픽에서 Claude Academy라는  
무료 학습 플랫폼을 열었어!!  
(한국어👌 + 무료)

AI 완전 초보용 기초부터  
Claude Code, API, MCP,  
에이전트 워크플로우 같은 개발자용 과정까지  
레벨별로 다양하게 있음.  
강의 듣고 완료하면 수료증도 발급해줌.

요즘 AI 제대로 써보고 싶은데  
뭘 어디서부터 공부해야 할지 모르겠는 사람은  
여기부터 시작해도 괜찮을 듯 👀

나도 지금 듣고 있는데 넘나 유용함!!

우리 AI 제대로 배워서  
야무지게 써먹어보자고!! 🔥

https://academy.claude.com/ko

---


</details>

---


<details>
<summary><strong>Claude.md doctor 소개</strong></summary>


당신의 CLAUDE.md / AGENTS.md를 검사하고, 등급을 매기며, 어떻게 고칠지 알려주는 에이전트 스킬입니다.

파일만 봐서는 알 수 없는 결함을 찾기 위해 세션을 백테스트하기까지 합니다.

무료 오픈소스입니다. 오늘 바로 1개의 명령어로 시도해보세요: 

```java
npx skills add agent-clinic/claude-md-doctor
```

<a href="../../assets/claude/image-148.png"><img src="../../assets/claude/image-148.png" alt="image.png" width="466"></a>

---


</details>

---


<details>
<summary><strong>무적이다, 드디어 Claude Code가 뭘 하고 있는지 실시간으로 볼 수 있게 됐어</strong></summary>


zoetrope, 방금 오픈소스된 며칠 된 시각화 신기, 한 번의 대화를 흐르는 그림으로 그려줌

메인 에이전트가 어떤 서브 에이전트를 파생했는지, 각각 어떤 도구를 돌렸는지, 얼마나 걸렸는지, 성공했는지 실패했는지, 전부 터미널에서 실시간으로 자라나옴. 끝난 대화는 원래 타임스탬프대로 재생도 가능

순수하게 로컬의 대화 기록만 읽음, 읽기 전용이라 쓰기 없음, 네 머신에 아무것도 업로드 안 함

터미널이든 브라우저든 둘 다 볼 수 있음, 브라우저 버전은 트랜스크립트 하나 끌어다 놓기만 하면 그림 나옴, Rust로 작성, MIT 오픈소스

직접 링크:

[https://github.com/furkankly/zoetrope](https://t.co/9MKU4PJn9b)

브라우저로 바로 시도:

[https://zoetrope.furkankly.dev/app](https://t.co/US4FvjQqJG)

안전 등급 및 소개:

[https://agentskillshub.top/skill/furkankly/zoetrope](https://t.co/LpkI5IRcih)

<a href="../../assets/claude/image-149.png"><img src="../../assets/claude/image-149.png" alt="image.png" width="600"></a>

---


</details>

---


<details>
<summary><strong>이 폴더를 만든 이후로 자정에 CLAUDE를 열어본 적이 없어</strong></summary>


예전에는 깨자마자 밤새 고장 난 걸 확인하고, 손으로 직접 고쳤어

-> 이제는 깨면 영수증들이 이미 거기 놓여 있어. 날짜가 찍히고, 등급이 매겨지고, 내 검토를 기다리고 있지

밤 교대를 넘겨받은 그 폴더 안에 실제로 뭐가 들어 있는지:

- 계약서  
> CONTRACT.md - 교대 규칙, 커밋됨  
> contract.local.md - 내 개인 오버라이드, gitignored
- 하네스 (.claude/loops/)  
> settings.json - 지출 상한과 타임아웃, 한 번 설정  
> schedule.yml - 다음 교대가 발동되는 시점  
> rubrics/ - code.md, writing.md, safety.md - 내가 놓칠 걸 잡아내는 등급 매기기 도구  
> pr-hunter/ - plan.md가 깨우고, act.sh가 일을 함
- 상태  
> receipts/ - 교대당 하나의 폴더, 지금까지 5,382개 보관됨  
> trace.log - 정확히 무슨 일이 일어났는지, 추측 없음  
> checkpoint.json - 마지막 교대가 멈춘 곳부터 재개
- 가장자리  
> kill.sh - 내 패닉 파일, 단 한 번도 사용 안 함  
> .mcp.json - 만질 수 있는 도구들

이 폴더가 이제 밤 교대를 돌려. 난 그냥 아침에 영수증만 읽을 뿐이야

<a href="../../assets/claude/image-150.png"><img src="../../assets/claude/image-150.png" alt="image.png" width="517"></a>

---


</details>

---


<details>
<summary><strong>이것만으로도, Claude Code의 사용감이 꽤 많이 달라집니다.</strong></summary>


Remote Control이 대폭 개선되어,

스마트폰에서의 Claude Code 조작이 꽤 편해졌습니다

주요 변경점 ▼

① 스마트폰에서 세션 시작  
PC에서 claude remote-control을 실행

→ 스마트폰에서 기계와  
디렉토리를 선택하기만 하면 됩니다.

② PC ⇄ 스마트폰의 동기화 개선  
PC에서 세션을 재개해도,  
스마트폰 쪽은 그대로 라이브 상태를 유지

③ 자동 재연결  
PC를 끄거나,  
Wi-Fi를 전환해도 자동으로 재연결

④ 세션 동기화도 강화  
모델이나 Reasoning 설정을,  
CLI와 스마트폰 간에 동기화 가능하게

iOS에서는,  
무거운 세션의  
로딩도 가속화

⑤ 슬래시 명령어 개선  
/clear  
→ 모바일 표시를 리셋

/compact  
→ 압축 마커를 표시

/diff  
→ 네이티브 Diff 뷰를 열기

이걸로,  
PC 앞에 붙어 있을 필요가  
더 줄어듭니다.

외출 중에도  
스마트폰에서 진행 상황을 확인하고,

그대로 Claude Code에  
지시를 내릴 수 있어요.

Claude Code가,  
「PC에서 사용하는 환경」에서  
「주머니에서 움직일 수 있는 환경」으로  
가까워지고 있습니다.

---


</details>

---


<details>
<summary><strong>Claude Code에 <code>dynamic workflow</code>라는 엄청난 신기능이 탑재됐어</strong></summary>


프롬프트에 ‘workflow’라고만 쓰면

Claude가 스스로 계획→다중 AI 동시 가동→검증→보고까지 한 번에 처리하는 모양이야

이거 진짜 1인 개발자의 작업량이 반으로 줄어드는 거  
사용법과 뭐가 바뀌는지, 통째로 분해하면

・/effort를「ultracode」로 설정  
・/model을 opus 4.8로 전환  
・프롬프트에「workflow」만 입력  
・Claude가 사령탑 역할을 하는 스크립트를 자동 생성  
・서브 AI 군단을 병렬 기동→검증→결과 보고까지 자동

---


</details>

---


<details>
<summary><strong>Claude Code의 새로운 기능: claude 플러그인 평가</strong></summary>


플러그인이 추가하는 가치를 확인하거나, 더 많은 작업이 필요한지 알아보세요.

테스트 케이스를 만들고, 플러그인이나 스킬을 해당 테스트 케이스에 실행한 후, 해당 실행 결과를 점수화할 수 있습니다. 그런 다음 플러그인 없이 각 케이스를 다시 실행하여 차이점을 확인할 수 있습니다.

플러그인 폴더에서 시작하여 `claude plugin eval init`을 실행하세요

당신은 Claude에게 좋은 출력과 나쁜 출력이 어떻게 생겼는지 알려주고, 몇 가지 실제 프롬프트를 가져옵니다. Claude는 테스트 케이스와 검사를 초안을 작성하고, 테스트 세트를 시범 실행하며, 전체 실행 비용이 얼마인지 알려줍니다.

그런 다음 `claude plugin eval`을 실행하세요.

터미널에서 각 케이스의 점수를 플러그인을 사용했을 때와 사용하지 않았을 때 모두 확인할 수 있으며, 전체 세부 사항이 포함된 HTML 보고서도 제공됩니다. 계정이 지원한다면, 보고서는 개인 아티팩트로도 게시됩니다.

평가 작업은 모델을 호출하므로 토큰을 사용하며 결과가 달라질 수 있습니다. 전체 실행 전에 `--runs 1`로 파일럿 테스트를 해보세요. 플러그인의 훅과 MCP 서버는 당신의 권한으로 실행되므로 신뢰할 수 있는 플러그인만 평가하세요.

`claude update`를 실행해 보세요. 문서: [https://code.claude.com/docs/en/plugin-evals](https://code.claude.com/docs/en/plugin-evals)

---


</details>

---


<details>
<summary><strong>서브에이전트를 위해 Opus를 사용하면 Fable 사용을 더욱 풍부하게 즐길 수 있습니다. 훌륭한 팁이네요!</strong></summary>


<a href="../../assets/claude/image-151.png"><img src="../../assets/claude/image-151.png" alt="image.png" width="600"></a>

서브에이전트 모델을 Opus로 설정한 덕분에 Fable 5.1에서 사용량을 정말 많이 절약할 수 있었어요. 서브에이전트를 자주 생성하려고 하지만, 제 것은 거의 Fable 수준의 추론이 필요 없거든요.

`CLAUDE_CODE_SUBAGENT_MODEL=opus`

---


</details>

---


<details>
<summary><strong>클로드에 Docs랑 Slides가 붙었어요, 채팅창에서 바로 PPT가 나와요!!</strong></summary>


따끈따끈한 클로드 새 업데이트예요.  Cowork랑 Design이 클로드 일반 채팅에 합쳐지면서 문서랑 슬라이드를 대화 안에서 만들고 그 자리에서 고쳐요.  아래 프롬프트 그대로 한번 돌려봤어요.

■ 프롬프트  
클로드 덱스/슬라이드 업데이트 5장짜리 슬라이드 만들어줘. 표지 / 뭐가 달라졌는지 / 새로 업데이트한 핵심 내용 뭔지 / 누가 쓸 수 있는지 / 바로 해볼만한 프롬프트. 내용은 발표 글 정리해서 알아서 붙여줘

■ 클로드가 해 준 일

1. 4분쯤 뒤에 5장 덱이 오른쪽 패널에 떴고요
2. 슬라이드마다 발표용 노트까지 붙어 있어요
3. 회사명·작성자처럼 실제 값으로 바꿔야 할 자리는 대괄호로 남기고 따로 알려줘요
4. 덱에서 바로 고치거나 PPTX·PDF로 받고, Docs는 Word·Google Docs로 내보낼 수 있어요

■ 팁!

1. 요청할 때는 장수와 장별 목차를 한 줄에 같이 주면 좋아요
2. 빈칸이나 고유명사는 직접 채우는 게 낫고요
3. 결국 초안까지 AI한테 맡기고 자잘한 수정은 직접 해봐요

<details>
<summary>🖼️ 첨부 이미지 3장 보기</summary>

<a href="../../assets/claude/image-152.png"><img src="../../assets/claude/image-152.png" alt="image.png" width="600"></a>

<a href="../../assets/claude/image-153.png"><img src="../../assets/claude/image-153.png" alt="image.png" width="600"></a>

<a href="../../assets/claude/image-154.png"><img src="../../assets/claude/image-154.png" alt="image.png" width="600"></a>

</details>


---


</details>

---


<details>
<summary><strong>클로드코드 쓰시는 분들!! 제가 예전부터 많이 썼었던 🎨 statusline 디자인 공유드립니다.</strong></summary>


(댓글에 프롬프트 적어뒀고, 클로드코드에 그냥 복붙하시기만하면 클로드가 바로 만들어서 적용까지 해줍니다!)

복붙해서 설정할 수 있는 statusline 프롬프트 5종 준비했습니다.

statusline은 클로드코드 화면 아래에 붙는 상태 표시줄인데요.

현재 모델, 컨텍스트 사용량, 사용 한도와 초기화까지 남은 시간 등…

- -> 클코에서 작업할 때 유용한 정보를 화면 아래에 띄워줍니다.

[1번 statusline]  
🌿 민트색 진행 막대가 들어간 미니멀 한 줄로 보이는 statusline입니다.

[2번 statusline]  
🟪 파스텔 톤인 라벤더, 민트색을 하이라이트 블럭으로 나눠서 깔끔하게 보이는 statusline입니다.

[3번 statusline]  
🌌 차분한 남색 구간이 하나의 띠처럼 이어지고 알록달록한 것보다 정돈된 스타일의 statusline입니다.

[4번 statusline]  
🔵 5시간, 주간 사용량을 도트바로 나란히 정렬되어있고 얼마나 썼고 언제 초기화되는지 보기 좋은 statusline입니다.

[5번 statusline]  
🍋 라임색 모델 배지에 시안, 보라색 게이지 그리고 컨텍스트와 한도 정보를 나눠 보여주는 가장 눈에 띄는 3줄로 구성된 statusline입니다.

- -> 프롬프트는 댓글에 번호별로 달아두겠습니다.

마음에 드는 번호의 프롬프트를 /statusline부터 통째로 복사해서 클로드 코드에 넣어보세요!

---

1번 Statusline 디자인 프롬프트:

```
/statusline 군더더기 없는 미니멀 상태 표시줄을 만들어줘. 한 줄에 모델·추론 강도, 프로젝트·Git 브랜치, 컨텍스트 사용률만 표시해줘.
배치 예시:
Opus · high  │  my-app · main  │  컨텍스트 ━━━━────── 40%

터미널 기본 배경을 유지하고, 본문은 기본 글자색, 구분자와 보조 정보는 차분한 회색, 컨텍스트 바는 민트색으로 만들어줘. 모델명만 굵게 하고, 이모지·아이콘·배경 박스·테두리는 넣지 마. 바는 ━와 ─로 된 10칸이며 사용률에 맞게 채워줘. 70%부터 주황색, 90%부터 빨간색으로 바만 바꿔줘.

예시를 고정하지 말고 stdin JSON의 model.display_name, effort.level, workspace.current_dir, context_window.used_percentage를 사용해줘. 경로는 마지막 폴더명만, 브랜치는 해당 폴더에서 Git으로 조회해줘. 없는 항목은 구분자와 함께 숨기고, null을 0%로 표시하지 마.

현재 설치된 런타임으로 로컬 스크립트를 만들어 연결해줘. 외부 플러그인이나 API는 사용하지 마. 기존 설정과 상태 표시줄 스크립트를 백업한 뒤 statusLine 관련 설정만 수정해줘. 화면이 좁으면 긴 폴더명과 브랜치부터 줄이고 한 줄을 유지해줘.
```

2번 Statusline 디자인 프롬프트:

```
/statusline 어두운 터미널에 어울리는 파스텔 하이라이트 블럭 상태 표시줄을 만들어줘.
배치 예시:
Opus · high   my-app · main  컨텍스트 ━━━━────── 40%

첫 텍스트는 모델·추론 강도, 둘째는 프로젝트·Git 브랜치, 셋째는 컨텍스트 사용률이야. 첫 배경은 라벤더 #CBA6F7, 둘째는 민트 #94E2D5, 셋째는 차콜 #313244로 해줘. 밝은 하이라이트 블럭은 어두운 글자, 차콜에는 밝은 글자를 사용해줘. 하이라이트 블럭 내부 좌우 여백은 한 칸, 사이는 두 칸으로 통일해줘.

컨텍스트는 10칸짜리 얇은 바로 표시하고, 70% 이상이면 바와 숫자만 주황색, 90% 이상이면 빨간색으로 바꿔줘. 이모지·로고·그라데이션·큰 테두리·추가 정보는 넣지 마.

누락된 항목은 숨기고 예시 값은 고정하지 마. 외부 패키지·API 없이 설치된 런타임으로 구현해줘. 기존 설정과 스크립트를 백업한 뒤 statusLine만 교체하고, 좁은 화면에서는 긴 이름부터 줄여줘.
```

3번 Statusline 디자인 프롬프트:

```
/statusline Nord 테마의 차분한 Powerline 상태 표시줄을 만들어줘. 여러 배지가 떨어진 모양이 아니라, 네 구간이 화살표 모양 경계로 매끄럽게 이어지는 짧은 띠로 만들어줘.

구간 순서:
my-app  ›  main  ›  Opus · high  ›  컨텍스트 40%

프로젝트, Git 브랜치, 모델·추론 강도, 컨텍스트 사용률만 표시해줘. 배경은 #2E3440, #3B4252, #434C5E 계열로 절제하고, 글자는 #ECEFF4, 포인트는 아이스 블루 #88C0D0으로 해줘. 터미널 전체 너비를 색으로 채우지 말고 콘텐츠가 있는 부분까지만 배경을 넣어줘.

각 구간 좌우 여백은 한 칸으로 통일해줘. 아이콘·이모지·비용·시간·버전 정보는 빼줘. 컨텍스트 사용률이 70% 이상이면 숫자를 주황색, 90% 이상이면 빨간색으로 표시해줘. 그 외에는 색을 바꾸거나 깜빡이지 마.

Powerline 화살표는 현재 터미널 폰트의 지원이 확인될 때만 사용하고, 확인되지 않으면 일반 › 구분자로 대체해줘. 폰트나 터미널 설정은 변경하지 마.

예시 대신 실제 stdin JSON과 workspace.current_dir 기준 Git 정보를 사용해줘. 폴더명만 표시하고 Git 저장소가 아니면 브랜치 구간을 제거해줘. 없는 정보는 만들지 마. 외부 플러그인·API 없이 로컬 스크립트로 구현하고, 기존 설정과 스크립트를 백업한 뒤 statusLine만 수정해줘. 좁은 화면에서도 한 줄을 유지해줘.
```

4번 Statusline 디자인 프롬프트:

```
/statusline Pro·Max 사용자가 한도를 한눈에 볼 수 있는 미니멀 도트바 상태 표시줄을 만들어줘. 세 줄로 구성하고, 두 사용량 바의 시작 위치와 길이를 정확히 맞춰줘.

배치 예시:
Opus · high  │  컨텍스트 40%
5시간  ●●●○○○○○○○  30% 사용  ·  초기화 2h10m
7일    ●●●●●●○○○○  60% 사용  ·  초기화 3d4h

●는 사용한 비율, ○는 아직 사용하지 않은 비율을 뜻하며 각 바는 정확히 10칸이야. 비어 있는 점과 구분자는 회색, 채워진 점은 민트색으로 표시해줘. 사용률 70%부터 주황색, 90%부터 빨간색으로 해당 바와 숫자만 바꿔줘. 배경 박스·테두리·아이콘·비용·폴더 정보는 넣지 마.

한도는 stdin JSON의 rate_limits.five_hour와 rate_limits.seven_day에 있는 used_percentage만 사용해줘. 초기화까지 남은 시간은 각 resets_at의 Unix 초에서 현재 시간을 빼서 계산해줘. 시간이 지났는데 새 데이터가 없으면 '갱신 대기'로 표시하고, 한도가 초기화됐다고 추정하지 마. 컨텍스트는 context_window.used_percentage를 사용해줘.

없는 한도나 시간은 해당 부분만 숨기고 0%로 만들지 마. 인증정보를 읽거나 외부 API를 호출하지 마. 지원되는 버전이면 statusLine.refreshInterval을 30초로 설정해줘.

기존 설정과 스크립트를 백업하고 statusLine만 수정해줘. 설치된 런타임으로 구현하며, 한글 표시 폭을 고려해 정렬해줘. 좁은 화면에서는 초기화 문구와 시간부터 짧게 줄여줘.
```

5번 Statusline 디자인 프롬프트:

```
/statusline 선명한 색감과 사선형 게이지가 돋보이는 3줄 상태 표시줄을 만들어줘. 일반적인 미니멀 테마보다 눈에 띄되, 이모지와 장식을 잔뜩 넣은 대시보드처럼 만들지는 마. 라임색 모델 배지 하나와 시안·보라색 게이지 두 개가 디자인의 중심이야.

다음은 배치 예시이며 모델, 수치, 경로는 실제 세션 값으로 바꿔줘.

✦ Opus  high  │  my-app / feature/auth ✓  │  8m47s
컨텍스트  94.4k / 200k  47% 사용
5시간 ▰▰▰▱▱▱▱▱▱▱ 32% 사용  ↻1h01m  │  주간 ▰▰▱▱▱▱▱▱▱▱ 18% 사용  ↻2d7h

[배치]
첫 줄에는 모델·추론 강도, 프로젝트·브랜치, 세션 경과 시간을 표시해줘. 폴더는 마지막 이름만, 브랜치는 Git에서 확인해줘. 작업 트리에 변경이 없으면 ✓, 변경이 있으면 *를 붙여줘. Git 조회가 실패했을 때 ✓를 표시하면 안 돼.

둘째 줄에는 컨텍스트의 현재 토큰 수 / 최대 토큰 수와 사용률만 표시해줘. 여기에는 진행 막대를 추가하지 마. 숫자를 또렷하게 보여주는 짧은 줄로 남겨줘.

셋째 줄에는 5시간·주간 사용 한도를 나란히 배치해줘. 각각 같은 길이의 사선 게이지, 사용률, 초기화까지 남은 시간으로 구성해줘. 두 한도 사이에만 회색 │를 넣고 충분히 띄워줘. ↻는 초기화까지 남은 시간이야.

[색과 형태]
터미널 기본 배경은 유지해줘. 첫 줄의 '✦ 모델명' 부분에만 라임색 #A3E635 배경, 짙은 #111827 글자색, 좌우 한 칸 여백을 적용해 작은 배지처럼 만들어줘. 모서리 장식이나 전용 폰트 문자는 필요 없어.

추론 강도와 경과 시간은 회색, 프로젝트는 밝은 기본 글자색, 브랜치는 한 단계 낮은 밝기로 표시해줘. 모델명과 사용률 숫자만 굵게 하고 모든 텍스트를 굵게 만들지 마.

5시간 게이지는 선명한 시안 #22D3EE, 주간 게이지는 보라 #A78BFA로 구분해줘. 각 게이지는 ▰와 ▱로 정확히 10칸을 만들고, 채워진 칸만 포인트 색을 사용해줘. 빈 칸은 어두운 회색으로 낮춰 채워진 부분이 먼저 보이게 해줘.

컨텍스트 사용률은 평소에는 밝은 기본 글자색으로 표시해줘. 컨텍스트와 두 한도 모두 사용률 70% 이상이면 해당 숫자와 게이지만 주황색, 90% 이상이면 빨간색으로 바꿔줘. 행 전체를 경고색으로 칠하지 마.

이모지는 추가하지 마. 무지개색, 그라데이션, 깜빡임, 애니메이션, 큰 테두리, 전체 너비 배경 띠, 비용·버전·계정 정보도 넣지 마.

[실제 데이터]
stdin JSON의 model.display_name, effort.level, workspace.current_dir, http://cost.total_duration_ms를 사용해줘.

컨텍스트 사용률은 context_window.used_percentage, 최대 용량은 context_window.context_window_size를 사용해줘. 현재 토큰 수는 current_usage의 input_tokens + cache_creation_input_tokens + cache_read_input_tokens로 계산해줘. 출력 토큰을 더하거나, 반올림된 퍼센트에서 토큰 수를 역산하지 마. 최대 용량을 200k로 고정하지도 마.

한도는 rate_limits.five_hour와 rate_limits.seven_day의 used_percentage를 사용해줘. 모두 '사용한 비율'이며 남은 비율과 혼용하지 마. 초기화 시간은 각 resets_at에서 현재 시각을 빼서 계산해줘. 시간이 지났는데 새 정보가 없으면 '갱신 대기'로 표시해줘.

없는 정보는 해당 항목과 구분자를 함께 숨겨줘. null을 0%로 만들지 말고, 실제로 제공된 0%는 정상적으로 표시해줘.

[구현]
현재 설치된 런타임으로 전용 로컬 스크립트를 만들어줘. 외부 플러그인·패키지 설치, 외부 API 호출, 인증정보 읽기는 하지 마.

ANSI 색상 코드를 제외한 실제 표시 폭으로 정렬하고 한글 폭도 고려해줘. COLUMNS를 기준으로 여백을 남기고, 좁은 화면에서는 긴 경로·브랜치를 먼저 축약해줘. 그래도 부족하면 경과 시간과 토큰 상세, 초기화 시간을 순서대로 생략하고 두 게이지를 함께 6칸으로 줄여줘. 사용률 숫자는 최대한 유지해줘. 특수문자가 깨지는 환경에서는 ASCII로 대체해줘.

지원되는 버전이면 statusLine.refreshInterval을 5초로 설정하고 별도 상주 프로세스는 만들지 마. 각 줄 끝에서 ANSI 스타일을 초기화해줘.

기존 statusLine 설정과 연결된 스크립트를 백업한 뒤 새 스크립트로 연결해줘. 다른 설정이나 프로젝트 파일은 변경하지 마. 0%·47%·90%·100%, 정보 누락, 긴 브랜치, 좁은 화면 입력으로 출력과 정렬을 테스트해줘.
```

---


</details>

---


<details>
<summary><strong>Claude에게 당신의 vibecoded 웹사이트를 수정해달라고 말할 20가지 사항.</strong></summary>


- 가로 스크롤 제거
- 깨진 링크 찾기
- 모바일 메뉴 추가
- 파비콘 추가
- 페이지 제목 수정
- 메타 설명 추가
- 푸터 링크 수정
- 맞춤 404 페이지 추가
- 저작권 연도 수정
- 이미지 압축
- 깨진 버튼 수정
- 성공 메시지 추가
- 오류 메시지 추가
- 플레이스홀더 텍스트 제거
- 사용하지 않는 네비게이션 제거
- 모바일 오버플로 수정
- 로고를 클릭 가능하게 만들기
- 전화번호를 클릭 가능하게 만들기
- 이메일을 클릭 가능하게 만들기
- 모든 페이지를 모바일 최적화

이 중 대부분은 몇 분이면 완료됩니다. 출시 전에 하세요.

---


</details>

---


<details>
<summary><strong>Opus 5.5가 긴 작업을 독립적으로 실행할 때마다, 먼저 이렇게 빠른 𝗛𝗧𝗠𝗟 𝗱𝗮𝘀𝗵𝗯𝗼𝗮𝗿𝗱를 vibe-code 하도록 하세요.</strong></summary>


그 다음 𝗱𝗮𝘀𝗵𝗯𝗼𝗮𝗿𝗱만 구축하는 𝗮 𝘀𝘂𝗯𝗮𝗴𝗲𝗻𝘁를 부여하세요:  
→ 이름을 dashboard-builder로 지정하고, 노력 수준을 medium으로 설정하며, 디자인 스킬을 미리 로드하세요  
→ 처음에는 어떤 스타일을 좋아하는지 묻고 메모리에 저장합니다. 그 후로는 모든 대시보드가 당신의 취향과 현재 작업에 맞게 조정됩니다  
→ 긴 작업 전에 항상 호출하세요. 백그라운드에서 약 2분 만에 대시보드를 구축하며, 메인 세션은 멈추지 않고 높은 수준으로 코딩을 계속합니다  
→ 대시보드는 네 가지를 보여줍니다: 작업 진행 상황, 막힌 부분, 당신의 답변을 기다리는 질문들, 그리고 답변이 없을 때 기본으로 할 일

이 프롬프트를 Claude Code에 보내세요 👇

"진행 상황 대시보드만 구축하는 subagent를 설정하세요:

1. ~/.claude/agents에 dashboard-builder 생성: model: opus, effort: medium, memory: user. 내가 설치한 디자인 스킬(예: impeccable)을 미리 로드하세요. .dashboard/ 폴더와 자신의 메모리만 읽고 쓸 수 있습니다.
2. 처음에는 내게 어떤 스타일을 좋아하는지 묻습니다: 어두운/밝은, 빽빽한/공기 같은, 그리고 하나의 강조 색상. 답변을 메모리에 저장하고 매번 따릅니다. 현재 작업에 맞는 패널을 선택하세요; 템플릿은 사용하지 마세요.
3. 대시보드는 작업과 상태, 기본 액션이 포함된 나의 대기 질문들, 최신 산출물, 막힌 부분을 보여주는 하나의 HTML 파일입니다. 모든 시간에 실제 시계를 사용하세요. 더블 클릭으로 열리고 10초마다 스스로 새로고침합니다.
4. ~/.claude/CLAUDE.md에 규칙 추가: 5단계 이상이거나 30분 이상 걸릴 작업의 경우, 시작 전에 dashboard-builder가 대시보드를 설정하도록 하세요; 매 단계 후 업데이트; 내 결정이 필요할 때 질문 목록에 추가하고 기본으로 계속 진행하세요.

생성하거나 변경할 파일의 내용을 보여주고, 10살 아이가 이해할 수 있는 말로 전체 흐름을 설명하세요. 확인할 때까지 아무것도 작성하지 마세요."

---


</details>

---


<details>
<summary><strong>지난주 후배가 저에게 물었어요: &quot;Claude가 코드를 작성하고 다른 에이전트가 그것을 검토한다면, 당신 같은 수석 엔지니어는 하루 종일 대체로 뭘 하는 거예요?</strong></summary>


AI가 모든 걸 대신 해주는데, 그냥 AI를 돌보는 보모 역할만 하는 거 아니에요?"

공정한 질문이에요.  
내가 그에게 말해준 내용은 이래요.

1. 나는 우리가 만들지 않을 것을 결정합니다.
    
    에이전트는 무엇이든 만들 수 있지만, 나는 "이건 존재할 필요가 없다"라고 결정하기 위해 여기 있습니다. 추가된 코드 한 줄 한 줄이 책임입니다.
    
2. 나는 "이게 실패하면 어떻게 되나?"를 "이게 작동하나?"보다 먼저 묻습니다.
    
    데모는 행복한 경로를 보여줍니다.
    프로덕션은 나머지 90%입니다.
    
    재시도, 부분 실패, 중복 이벤트, 느리지만 다운되지 않은 의존성.
    
    어떤 모델도 프롬프트 없이 그 질문을 하지 않습니다.
    
3. 나는 다른 엔지니어들을 더 나아지게 합니다.
    
    디자인 리뷰, 모형, 왜 디자인이 18개월 후에 문제를 일으킬지 설명하기.
    
    AI는 코드를 쓰는 것을 저렴하게 만들었습니다. 판단을 더 비싸게 만들었습니다.
    
    그게 지금 일이에요. 솔직히 항상 그랬던 일이죠.
    

---


</details>

---


<details>
<summary><strong>Claude 코드 팁: Opus 5.5가 주 모델이 되면, Fable 5.1을 유휴 상태로 두지 마세요.</strong></summary>


이를 /advisor와 함께 호출하세요.

run /advisor fable

Opus 5.5가 코드를 계속 작성합니다.  
Fable 5.1은 전체 세션을 읽고, 모든 도구 호출을 포함하며, 세 지점에서만 발언합니다:

→ 계획 전에: 이 접근 방식이 맞나요?  
→ 같은 오류가 다시 발생할 때: 잘못된 곳을 파고들고 있나요?  
→ "완료" 전에: 내가 놓친 게 뭐지?

Fable 5.1이 검토합니다. Opus 5.5가 배포합니다.

Jev 엔지니어링은 한 층 아래로 같은 움직임입니다: 생각할 필요가 없는 포크(어떤 파일, 어떤 도구, 재시도 또는 중지)는 0.5초 이내에 Jev로 가고, 큰 모델은 분기되는 것만 봅니다.

- 전체 트리
    
    > Opus 5.5가 high에서 주 세션을 실행합니다.
    explorer가 코드를 읽습니다.
    worker가 편집하고 테스트를 실행합니다.
    researcher가 문서를 가져옵니다.
    세 개 모두 medium에서
    Fable 5.1이 advisor로 호출됩니다.
    > 

트리와 이 프롬프트를 Claude Code에 붙여넣으세요 ↓

"이 트리를 중심으로 내 Claude Code 설정을 재구축하세요:

1. ~/.claude/agents와 .claude/agents를 확인하여 explorer, worker, researcher에 이미 맞는 서브에이전트가 있는지 확인하세요.
    
    > 누락된 역할에 대해서만 새로 초안을 작성하세요.
    각 모델에: opus, effort: medium을 부여하세요.
    다른 모델을 고정하는 것은 건너뛰고 나열하세요.
    > 
2. ~/.claude/settings.json에서 effortLevel을 통해 주 세션을 high로 설정하고, advisorModel을 fable로 설정하세요.
3. advisor를 끄는 모든 것(CLAUDE_CODE_DISABLE_ADVISOR_TOOL, DISABLE_TELEMETRY, 기능 플래그 가져오기를 멈추는 모든 변수)을 찾으세요. 게다가 CLAUDE_CODE_EFFORT_LEVEL은 서브에이전트 effort를 무시합니다. 보고만 하고 아무것도 변경하지 마세요.
4. ~/.claude/CLAUDE.md에 한 가지 규칙을 추가하세요: 큰 계획 전에 advisor를 상담하고, 오류가 반복될 때, 그리고 긴 작업을 완료하기 전에.

모든 변경을 먼저 diff로 보여주세요. 내가 go라고 말할 때까지 편집하지 마세요."

<a href="../../assets/claude/image-155.png"><img src="../../assets/claude/image-155.png" alt="image.png" width="491"></a>

---


</details>

---


<details>
<summary><strong>클로드코드에 꼭 필요한 명령어 드디어 추가됐습니다!</strong></summary>


예전에 좋다고 복붙한 [CLAUDE.md](http://claude.md/), 실수할 때마다 하나씩 추가했던 규칙들.. (옛날 모델 기준으로 작성된 것들..)

이제 명령어 한 줄로 점검할 수 있습니다!!

Claude Code 입력창에 이렇게 넣으시면 됩니다.

```
/doctor prompt-audit
```

[체크해주는 것]

1. [CLAUDE.md](http://claude.md/) 파일들
2. 스킬
3. 에이전트
4. 커맨드
5. stale paths (낡은 경로)
6. stale commands (낡은 명령어)
7. contradicting instruction files (서로 모순되는 지침 파일)

위와 같이 claude.md뿐만 아니라 스킬, 에이전트, 커맨드에 적힌 지침, 옛날 경로, 모순된 지침 등 전체적으로 점검해줍니다!

예전에 가져온 프롬프트를 계속 쓰고 계셨거나, 잘하라고 규칙을 계속 쌓아두셨다면.. 이번에 한 번 돌려보세요!!

---


</details>

---


<details>
<summary><strong>기능을 변경하기 전에 점검을 실행하세요</strong></summary>


- 먼저 변경하려는 로직을 매핑하세요: 어떤 파일들에 걸쳐 퍼져 있는지, 각 규칙의 복사본이 몇 개인지, 그리고 동일한 입력에 대해 어떤 복사본들이 다른 결과를 내는지
- 복사본들이 서로 다르다면, 저에게 어느 것이 맞는지 물어보세요. 그것들을 병합하면 결과가 바뀌므로, 그걸 독립적으로 커밋하고 무엇이 바뀌었는지 나열하세요
- 기능을 변경하기 전에 나머지 모든 것을 리팩토링하세요: 작은 커밋들, 동일한 동작, 모든 테스트가 녹색
- 테스트가 없나요? 현재 출력을 고정하기 위해 먼저 작성하세요
- 리팩토링 커밋에서는 테스트가 가져오기 경로만 변경할 수 있습니다. 단언문은 그대로 유지하세요
- 완료되면, 규칙이 그 하나의 파일 외부에서 구현되면 실패하는 테스트를 추가하세요

<a href="../../assets/claude/image-156.png"><img src="../../assets/claude/image-156.png" alt="image.png" width="600"></a>

---


</details>

---


<details>
<summary><strong>Claude Code의 대기 시간, 이거 넣었더니 작업이 100배 재미있어졌어요.</strong></summary>


뒤에서 태스크를 실행 중일 때, 스피너 아래에서 게가 토코토코 걸으면서 "지금 어떤 파일을 읽고 있나요" "어떤 명령어를 실행 중인가요"를 실시간으로 실況해 주는 mod "claude-theater(Claude 극장)"을 만들었어요🎉

(원래 아이디어는 해외 엔지니어 Anshu 씨의 신의 아이디어에서 영감을 받은 거예요!)

Claude Code에서 좀 큰 태스크를 던질 때, 스피너가 돌면서 "지금 뭐 하고 있지?" 하며 기다리는 시간이 어쩔 수 없이 생겨요.

이 mod를 넣으면 스피너 바로 아래에 높이 9줄짜리 도트 그림 장면이 나타나요.  
Claude의 오렌지 캐릭터가 토코토코 걸으면서, 뒤에서 일어나는 작업 상황을 실시간으로 실況해 줘요.

💡 가장 신경 쓴 건 "애니메이션을 위해 불필요한 토큰(API 비용)을 전혀 소비하지 않는 것"이에요.

기존 구현은 대사를 만들 때마다 AI(LLM)를 호출했기 때문에, 연출할 때마다 돈과 토큰이 줄어드는 게 실무적으로 조금 아쉬웠어요.

그래서 Claude Code의 내부 훅(AbovePrompt)을 이용해, 뒤에서 호출된 도구 이름(Read, Grep, Bash, Edit 등)으로부터 내 PC 안에서만 순간적으로 장면을 할당하는 완전 로컬 설계로 만들었어요(추가 비용 0원·대기 시간 지연 없음).

・Read 실행 시 ➔ 🌿 초원(읽고 있는 파일 이름이 간판으로 흘러나옴)  
・Grep 검색 시 ➔ 🪨 동굴(검색 문자열이 간판에 표시)  
・Bash 실행 시 ➔ 🚂 성벽과 트롤리(아래로 트롤리가 달림)  
・Write/Edit 시 ➔ 🌋 화산과 대장간(생성 파일 이름 표시)  
・Web/MCP 시 ➔ 🌌 우주  
・Agent 시작 시 ➔ ⛵ 바다

전각 일본어 타자기 실況("○○을 읽고 있어요" "실행 끝")도 로컬에서 확정 출력되기 때문에, 문자 로그를 쫓지 않아도 뒤에서 무슨 일이 일어나는지 한눈에 알 수 있어요.

약 14fps로 부드럽게 움직이고, 턴이 끝나면 자동으로 스르륵 사라져요.

누구나 1 명령어로 내 컴퓨터에서 시도할 수 있는 실행 방법과, 완전 무료 플러그인 일체(ZIP 배포)를 모은 노트는 리플란에 올려놓을게요👇(영상은 실제 동작 화면이에요)
</details>

---


<!-- devtrack-draft-id: 4a645768-45f3-4228-a6f2-4d2f0eba188f -->
<details>
<summary><strong>클로드코드에 &quot;대기열&quot; 기능이 없다는게.... 너무너무 불편하지 않으신가요?</strong></summary>

코덱스에는 현 작업이 완전히 끝나고 나서 전송되는 "대기열" 기능이 있는데 클로드코드는 없더라구요  

클로드한테 작업 하나 시켜놓으면.. 기다리는 동안 다음에 시킬 일이 계속 떠오르잖아요?  

```
--> "아.. 이거 끝나면 이 기능도 추가해야겠다."
--> "그다음엔 README도 정리해야 하는데."
```

코덱스에서는 다음 요청을 대기열에 넣어둘 수 있는데.. 클코에서는 그냥 메시지를 보내면 하던 작업이 끝나기도 전에 새 요청이 중간에 들어가더라구요..  

저는 지금 클로드가 잘하고 있으니, 그대로 건드리지 않고 그거 마저 다하고 다음에 했으면 하거든요.  

미리 보내자니 중간에 끼어들고, 안 보내자니 다음 요청 하나 보내려고 끝날 때까지 기다려야 하잖아요!  

**그래서 만든 게 /next입니다.**  

클로드가 일하는 중에..  

```
/next [다음에 할 일]
```

이렇게 보내두면  현재 작업이 완전히 끝난 후에 주입됩니다!  

여기서 설치 바로 하실 수 있습니다!  
https://github.com/Seokwoooo/claude-next  

설치는 터미널에서  

```
npx claude-next-skill
```

위의 명령어 한번 입력하시거나 AI한테 설치시키시려면 아래의 프롬프트 복붙하셔도 됩니다!  

```

Install the /next skill for Claude Code by running `npx -y claude-next-skill`.
If npx isn't available, download
https://raw.githubusercontent.com/Seokwoooo/claude-next/main/skills/next/SKILL.md
and save it unchanged as ~/.claude/skills/next/SKILL.md.
When it's done, tell me to open a new Claude Code session.
```



</details>

---

<!-- devtrack-draft-id: 012ed5af-586f-47c5-8674-d4ed02855fe3 -->
<details>
<summary><strong>Claude 코드로 자동화할 수 있는 것 목록</strong></summary>

콘텐츠 제작·블로그

① Google 트렌드의 키워드를 바탕으로, AI가 매일 3개의 블로그 구성안을 작성  
② 해외의 유료 뉴스레터를 구독·번역해서, 요약을 자신용 Slack에 전달  
③ 기사 제목에서, 아이캐치 이미지를 AI가 자동으로 생성  
④ 정보가 오래된 과거 기사를, 최신 내용으로 수정할 것을 AI가 제안  
⑤ 1주일 분량의 SNS 게시물을 모아서, 주간 요약 기사를 자동으로 작성

SNS·마케팅

① 관심 있는 해시태그의 게시물을 AI가 요약하고, 매일 정해진 시간에 트렌드를 리포트  
② 경쟁 계정의 팔로워 수 증가·변동을 매일 체크하여 스프레드시트에 자동 기록  
③ 자신의 블로그 글을 X/Threads/Instagram에 맞게 다시 작성하여 그대로 자동 게시  
④ 지정 키워드가 포함된 게시물에 AI가 '좋아요'나 자연스러운 리플라이를 보냄  
⑤ YouTube의 신규 영상을 15초 쇼츠 영상용 대본으로 자동 변환  
⑥ 과거에 바이럴된 게시물을 AI가 재편집하여 몇 달 후에 재게시  
⑦ Instagram에 온 문의에 AI가 1차 대응하고, 긴급도도 판단  
⑧ 프레스 릴리스 사이트를 감시하며, 자사 관련 뉴스를 즉시 SNS에 게시  
⑨ 자신이 멘션된 게시물을 자동으로 리포스트  
⑩ 자사 브랜드에 대한 부정적인 게시물을 감지하여 즉시 Slack에 알림

사무·회계·백오피스  
① 이메일의 첨부 파일을 Google 드라이브의 지정 폴더에 자동 저장  
② Amazon의 구매 내역에서 영수증 PDF를 획득하여 회계 소프트웨어로 자동 전송  
③ 미지급 청구서가 있는 클라이언트에게 지불 기한 전에 리마인드 이메일을 발송  
④ 도착한 청구서의 금액을 OCR로 읽어들이고, 지불 목록을 자동으로 생성  
⑤ 명함 관리 앱의 등록 정보를 CRM(고객 관리)에 자동으로 동기화  
⑥ 매월의 정형 청구서를 PDF로 자동 생성하여 이메일 초안에 저장  
⑦ 크라우드웍스 등의 모집 케이스를 감시하고, 조건에 맞는 것만 추출


</details>

---

<!-- devtrack-draft-id: 2e61d51f-6888-4bef-b3a9-7fabc29d58bf -->
<details>
<summary><strong>𝗖𝗹𝗮𝘂𝗱𝗲 𝗖𝗼𝗱𝗲 팁: Haiku 5.5가 어제 출시되었습니다. Opus 5.5를 주요 모델로 유지하고, 코드 읽기나 문서 조회 같은 작업을 Haiku 5.5 하위 에이전트에 넘기세요.</strong></summary>

출시를 위해 Anthropic은 Claude Managed Agents에 대한 계란 떨어뜨리기 테스트를 실행했습니다. Opus 5.5와 10개의 Haiku 5.5 하위 에이전트가 𝟱𝟴 𝘀𝗲𝗰𝗼𝗻𝗱𝘀 만에 32미터 목표를 달성하며 $𝟬.𝟭𝟰를 소비했습니다. Opus 단독으로는 3:37과 $0.47이 걸렸습니다.

하나의 기본 동작도 변경이 필요합니다. Claude Code의 내장 Explore 하위 에이전트는 주요 모델을 따르기 때문에, Opus 5.5가 Explore에게 코드를 검색하도록 지시할 때 𝗘𝘅𝗽𝗹𝗼𝗿𝗲 𝗿𝘂𝗻𝘀 𝗼𝗻 𝗢𝗽𝘂𝘀 𝗮𝘀 𝘄𝗲𝗹𝗹. model: haiku로 설정된 이름이 Explore인 자신의 하위 에이전트를 만들어 내장된 것을 대체하세요.

트리는 전체 설정입니다. high에서 실행되는 Opus 5.5가 주요 세션을 담당합니다. medium의 세 하위 에이전트가 나머지를 분담합니다: Explore와 연구원은 Haiku 5.5로 이동하며, 하나는 코드를 읽고 하나는 문서를 조회합니다. 코드를 편집하고 테스트를 실행하는 워커는 Opus 5.5에 머무릅니다. 이 트리와 프롬프트를 Claude Code에 넘겨 설정하세요 👇

"이 트리에 맞게 내 Claude Code를 설정해:
1. claude --version을 확인하세요. 2.1.293 미만이면 중지하고 claude update를 실행하라고 알려주세요. Haiku 5.5가 필요하기 때문입니다. Bedrock이나 Vertex를 사용 중이라면 알려주세요. 왜냐하면 그곳에서는 haiku가 전체 모델 ID여야 하기 때문입니다.
2. 세 하위 에이전트에 대해 ~/.claude/agents와 .claude/agents에서 적합한 것을 재사용하고, 누락된 역할에 대해서만 ~/.claude/agents에 새 것을 제안하세요. Explore(내장된 것을 대체)는 model: haiku와 effort: medium을 받습니다. 연구원은 model: haiku와 effort: medium을 받으며 WebFetch와 WebSearch도 추가로 받습니다. 워커는 model: opus와 effort: medium을 받으며 편집과 테스트를 처리합니다. 각 하위 에이전트에 어떤 작업을 넘길지 설명하는 설명을 주고, Explore의 설명은 내장된 것의 목적에 맞게 작성하세요. 이미 다른 모델을 설정한 경우나 프로젝트에 같은 이름의 것이 있으면 목록으로 나열하고 변경 전에 물어보세요.
3. ~/.claude/settings.json에서 주요 세션의 기본 모델을 Opus 5.5로, 기본 effort를 high로 설정하세요. Opus 5.5에 다른 effort 수준을 저장했다면 알려주세요.
4. CLAUDE_CODE_EFFORT_LEVEL이 설정되어 있는지 확인하세요. 모든 하위 에이전트의 effort를 무시하기 때문입니다. 보고만 하고 변경하지 마세요.  
먼저 변경 사항을 보여주세요. 아직 파일을 편집하지 마세요."

<a href="../../assets/drafts/8028c27f-8f37-42da-8f74-b97a63d256cd.png"><img src="../../assets/drafts/8028c27f-8f37-42da-8f74-b97a63d256cd.png" alt="HUHcqSoaMAAXKx4.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 452a4a50-a10e-42ec-8775-149f9308cfc7 -->
<details>
<summary><strong>클로드코드 소소한? 팁? 하나 공유드립니다.</strong></summary>

10월 7일 업데이트된 클코 v2.1.292부터..

--> 메인 클코에게 서브에이전트를 실행할 때 effort(추론 강도)까지 지정해달라고 요청할 수 있습니다!

예를 들면 이렇게 사용 가능합니다!

**1. 자료 정리용 서브에이전트는 low effort로**

**2. 최종 코드 검토용 서브에이전트는 high effort로 실행해.**

기존에도 에이전트 설정 파일에서 effort를 정할 수 있었는데, 이번에는 Agent 도구에 effort 인자가 추가돼 작업을 맡길 때마다 지정할 수 있게 됐습니다.

**서브에이전트 자주 쓰시는 분들은 한번 활용해보세요!**

</details>

---

<!-- devtrack-draft-id: 06580ad3-fdab-4d35-b63c-9deda52d5c64 -->
<details>
<summary><strong> 너가 쓰는 토큰의 56%는 Claude가 너의 대화를 다시 읽는 데 쓰이고 있어</strong></summary>

한 사용자가 6개월간의 자신의 세션을 분석해보니 거의 아무도 모르는 사실을 발견했어.

Claude에게 메시지를 보낼 때마다, 그는 채팅의 처음부터 모든 내용을 다시 읽어. 마치 동료가 매 질문에 답하기 전에 한 달 동안의 모든 메시지를 다시 읽어야 하는 것과 같아.

그 결과:

→ 실제로 유용한 작업에 쓰인 건 20%뿐이었어  
→ 56%는 Claude가 이미 읽었던 걸 다시 읽는 데 쓰였어  
→ 그의 메시지 중 거의 절반이 200,000개 이상의 토큰을 로드했어, 마치 책 한 권 전체처럼

해결책은 더 저렴한 모델이 아니야. 4가지 습관이 필요해:

1. 한 가지 작업, 한 가지 대화: 주제를 바꾸기 전에 /clear를 써
2. 작업이 끝나면 짧은 요약을 파일로 요청하고, 다음 세션을 그걸로 시작해
3. 작업 중간에 /compact를 사용하지 마: 그의 빠른 메모리를 깨뜨리고 모든 걸 풀 가격으로 다시 읽게 돼
4. 조사를 위해 서브 에이전트를 써: 그들은 따로 일하고 결과만 가져와

똑같은 Claude.  
똑같은 결과.  
훨씬 적은 비용.

Pro나 Max 플랜을 쓰고 있다면, 한도에 도달하는 데도 훨씬 더 오래 걸려.

다음 세션에 참고해둬 

</details>

---

<!-- devtrack-draft-id: c8eace73-60a2-4f15-8e92-6f9724655b07 -->
<details>
<summary><strong>Claude Code의 신기능 "Projects" 공개</strong></summary>

이제까지 AI에 프로그래밍을 부탁할 때는, 작업마다 채팅을 나누고, 매번 "지금 여기까지 끝났어"라고 스스로 설명해야 했습니다. Projects는 그걸 없애주는 시스템이에요

이미지는 "부장과 부하직원"

- 당신은 부장에게 "이 앱을 빨리해" "이 오래된 기능을 전부 교체해"라고 한 번 부탁해요  
- 부장 역할을 하는 Claude가 일을 세분화해서, 부하직원 역할을 하는 AI를 몇 명 동시에 움직여요  
- 부하직원들은 각각 다른 작업장에서 코드를 고치고, 끝나면 보고해요  
- 당신은 컴퓨터를 닫아도 돼요, 스마트폰으로 진행 상황을 보고 지시를 바꿀 수 있어요

이게 적합한 건, 하루로 끝나지 않는 큰 개발 작업으로, 예를 들어,

- 여러 프로그램을 같은 규칙에 맞추기  
- 사양서대로 기능 만들기  
- 도착한 버그를 같은 곳에 계속 던져서 고치게 하기

이런 태스크가 적합하고, 한 번으로 끝나는 작은 수정에는 너무 과해요

주의점은, 부하직원을 동시에 움직이는 만큼, 이용 한도를 빨리 소진한다는 거예요

같은 부분을 여러 사람이 고치면, 나중에 내용이 충돌해서 손봐야 할 때도 있어서 주의가 필요해요

현재는 베타 버전으로, Pro 및 Max 구독 사용자에게 웨이트리스트를 공개하고 있어요

Claude의 채팅 쪽에 있던 Projects 기능이 아니라, Claude Code 쪽에 Projects가 생긴 거예요

채팅과 Claude Code를 넘나들며 쓸 수 있게 기존 Projects가 업그레이드되는 형태네요

이전처럼 태스크마다 세션을 나누지 않아도 되고, 하나의 세션(Project)에서 대화를 계속할 수 있어요

이미지로는, 인간과 구현 역할의 에이전트 사이에 코디네이터 역할의 에이전트가 끼어들어서, 코디네이터가 인간 쪽 지시를 정리해서 구현 쪽을 움직여주는 느낌이네요

인간 쪽의 습관이나 구현 쪽에서 일어난 사건을 컨텍스트로 유지해 주니까, 주고받는 과정에서 저절로 똑똑해져요 (이게 최고)

</details>

---

<!-- devtrack-draft-id: 56b1443b-42ef-4e30-a019-31dfec859550 -->
<details>
<summary><strong>앤트로픽에서 레거시 코드를 최신 코드로 바꿔주는 플러그인을 내놨네요. </strong></summary>

단순히 바꿔주는게 아니라 제대로 동작하는지까지 검증해준다고 합니다. 

오래된 레거시 프로젝트 개선하려는데 엄두도 못내던 횽님들 한번 써보시는것도 나쁘지않을것 같아요~

https://github.com/anthropics/claude-plugins-official/tree/main

</details>

---

<!-- devtrack-draft-id: c5a215f9-8efe-4f64-b6d7-1497978caa19 -->
<details>
<summary><strong>Claude code를 쓴다면 놓치면 안 되는 유용한 기능, 2탄!</strong></summary>

1. Shift + Tab으로 Mode 바꾸기

Shift Tab을 누를 때마다 아래 4가지 모드를 선택 가능합니다  
 (1) 수동 모드 : 파일 읽기 외 수정, 명령 실행 등을 사람이 승인  
 (2) 수정 자동 승인 모드 : 수정은 자동이되 일부는 승인 필요  
 (3) 계획 모드 : 뭔가 실행하기 전에 계획이 먼저 필요하다면  
 (4) 자동 모드 : 위험한 행동 이외에 진짜 '딸깍'을 원한다면

2. 1번 누르기도 귀찮다면? 자동 모드 설정

 - ~/.claude/settings.json 수정 요청 
 - "permissions": { "defaultMode": "auto" }
*최신 버전 자동 모드가 기본 설정되어 있습니다

3. 터미널에서 명령을 바로 실행하기

명령어 앞에 느낌표(!)를 붙이면 바로 실행이 가능합니다  
결과까지 Claude code가 알아서 확인해주니까 더 좋죠!

4. 지난 대화를 이어서 하고 싶다면?

 - claude -c : 최근 대화 바로 시작
 - claude -r : 원하는 대화 골라서 이어서 시작
 - /resume : 터미널 실행 후 대화에서 이어서 시작하기

5. 파일 지정해서 요청하기

@ 를 치고 파일이름만 치면 목록에서 확인이 가능합니다

이번에 Opus 5.5로 Claude code에 입문하시고 싶으셨거나,  
새롭게 사용하고 계신 분들은 이 단축키들도 꼭 써보시죠!

<details>
<summary>🖼️ 첨부 이미지 4장 보기</summary>

<a href="../../assets/drafts/a48525e9-e97e-4cd3-be9f-f0a88664ec4e.png"><img src="../../assets/drafts/a48525e9-e97e-4cd3-be9f-f0a88664ec4e.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/ffecc6a0-a523-444f-a4da-1365e30d2dc8.png"><img src="../../assets/drafts/ffecc6a0-a523-444f-a4da-1365e30d2dc8.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/4a7b3170-807f-4e76-8b1e-b52efe1380f1.png"><img src="../../assets/drafts/4a7b3170-807f-4e76-8b1e-b52efe1380f1.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/ded9d54a-3c96-41a6-b2e8-7f9b6e3dd402.png"><img src="../../assets/drafts/ded9d54a-3c96-41a6-b2e8-7f9b6e3dd402.png" alt="image.png" width="600"></a>

</details>


</details>

---

<!-- devtrack-draft-id: 0ecc8a53-bd24-44ad-abdd-f168157eb111 -->
<details>
<summary><strong>Claude의 리드 엔지니어의 블로그가 흥미롭다</strong></summary>

「AI의 능력은 급속히 향상되고 있는데, 인간이 AI에 의뢰하는 일의 스케일은 충분히 커지지 않고 있다」という 이야기

AI를 더 활용하기 위한, 4가지 방향성

① Speed（속도）  
같은 일을 더 빨리 끝내기  
이건 많은 사람들이 이미 실천하고 있다

② Altitude（추상도）  
작업이 아니라, 이루고 싶은 목적을 맡기기  
「버그를 수정해」가 아니라 「버그가 발생하기 어려운 메커니즘을 구축해」

③ Depth（깊이）  
전문가의 직함을 주는 것뿐만 아니라, 전문가가 실제로 사용하는 기법·도구·데이터를 사용하게 하기

④ Range（영역의 넓이）  
하나의 전문 분야에 갇히지 않고, 여러 분야의 지식이나 기법을 조합하기

특히 인상적이었던 건, AI의 한계보다 인간이 상상하는 가능성의 한계가 병목이 될 수 있다는 사고방식

AI에 지금의 일을 효율화시키는 것뿐만 아니라, 지금까지 자신에게는 어렵다고 생각했던 일에 도전하기

AI가 진화할수록, 무엇을 맡길지를 생각하는 인간 쪽의 상상력이 중요해질지도 모른다

</details>

---

<!-- devtrack-draft-id: 5260f424-11db-4fe8-a2a3-f80f25f2ba08 -->
<details>
<summary><strong>클로드 코드 토큰 아끼는 법 7가지</strong></summary>

클로드 코드를 만드는 앤트로픽 엔지니어들이 직접 실험해서 정리한 방법 7가지

■ 1. 같은 걸 여러 번 다시 시키지 않기  
- 클로드는 매번 지금까지의 대화를 통째로 다시 읽음
- "다시 해봐" 한마디에도 앞에서 읽은 파일·테스트 결과를 다시 읽음
- 다른 일로 넘어갈 땐 /clear로 대화 비우기

■ 2. 작업 중간에 설정 바꾸지 않기  
- 반복되는 내용은 캐시에 저장해두고 다시 씀
- 중간에 모델을 바꾸거나 MCP를 붙이면 캐시를 처음부터 새로 저장함
- MCP·빠른 모드는 세션 시작할 때 미리 정해두기
- CLAUDE.md는 매번 같이 읽히니 200줄 이하로

■ 3. 클로드가 스스로 확인할 방법 주기  
- 테스트·빌드처럼 결과를 직접 검사할 수단을 주기
- 스스로 틀린 걸 찾으면 다시 시킬 일이 줄어듦
- 여러 파일을 고칠 땐 계획 모드로 방향부터 맞추기

■ 4. 추론 강도(effort)는 작업에 맞게  
- 강도를 올리면 실수는 줄지만 토큰도 크게 늘어남
- 쉬운 수정은 낮게, 일반 기능은 보통, 중요한 버그는 높게
- 정보·권한이 빠져서 막힌 거라면 강도보다 그것부터 채우기

■ 5. 일에 맞는 모델 고르기  
- 높은 강도로 두 번 넘게 막히면 더 센 모델로 바꾸기
- 파일 찾기·로그 읽기는 작은 모델에게
- 서브에이전트는 따로 안 정하면 메인 모델을 그대로 씀, 작은 모델로 지정해두기

■ 6. 대화 요약(/compact)은 쉬기 전에  
- 캐시는 구독 기준 1시간 지나면 사라짐
- 쉬고 와서 요약하면 대화 전체를 다시 읽어야 함
- 자리 비우기 전에 요약하고, 남길 내용은 같이 적어두기

■ 7. 끝나면 /usage로 확인하기  
- 캐시 재사용 비중이 낮으면: 중간에 설정을 바꿨거나 오래 쉰 것
- 출력이 유난히 많으면: 강도가 높았거나 재시도가 많았던 것

<a href="../../assets/drafts/1b47c71d-dfd8-4c5f-a3ec-08637520f662.png"><img src="../../assets/drafts/1b47c71d-dfd8-4c5f-a3ec-08637520f662.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 1ca426d7-6202-476c-8fc5-3e1da45e29c1 -->
<details>
<summary><strong>Claude Code의 새로운 기능: 유휴 압축</strong></summary>

프롬프트 캐시는 1시간 동안 유지됩니다. 200K+ 토큰 세션을 약 54분 동안 유휴 상태로 두면 자동으로 압축되므로, 차가운 재캐싱이 아닌 따뜻한 요약으로 돌아올 수 있습니다.

임계값 설정: CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS  
끄기: "idleCompaction": false

</details>

---

<!-- devtrack-draft-id: 689f5c0f-52e9-4f0b-af27-4f178d77c12d -->
<details>
<summary><strong>Anthropic은 gzip를 사용해 Claude를 3배 더 빠르게 만들었습니다.</strong></summary>

1992년의 압축 도구.

</details>

---

<!-- devtrack-draft-id: dd31a2eb-8fc7-4aae-9623-9daa00e2c2a6 -->
<details>
<summary><strong>Claude Code의 세션을 SQLite에 쌓아두고, 과거 대화를 나도 Claude도 떠올릴 수 있도록 하는 도구를 만들었어</strong></summary>

SQLite는 세션 메모리에 적합한 선택입니다. 쿼리 가능하고 이식성이 뛰어나며 컨텍스트 압축 후에도 데이터가 유지됩니다. 여기서 흥미로운 점은 데이터 검색입니다. 어떤 과거 세션을 다시 주입할 가치가 있는지 어떻게 판단할까요? 단순히 최근 세션이라는 이유만으로는 충분하지 않은 경우가 많습니다.

<a href="../../assets/drafts/98f71132-8896-4ba3-ba90-d4328bdc5e61.png"><img src="../../assets/drafts/98f71132-8896-4ba3-ba90-d4328bdc5e61.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 68babefb-d22a-41a0-965e-b043fca734d2 -->
<details>
<summary><strong>앱을 더 빠르게 만들고 싶다면, Claude에게 이 5가지를 요청하세요:</strong></summary>

1) 불필요한 렌더링을 감지하고 제거하세요.
2) 지연 로딩으로 번들을 줄이세요.
3) 요청과 캐싱을 최적화하세요.
4) 느린 쿼리와 N+1 문제를 찾아내세요.
5) 이미지, 폰트 및 스크립트를 최적화하세요.

이 작업을 위해 Chrome DevTools 같은 MCPs를 사용하여 성능을 측정하고, Playwright로 실제 흐름을 테스트하며, Sentry로 프로덕션 문제를 감지할 수 있습니다.

핵심: 각 최적화 전후에 측정하세요.

</details>

---

<!-- devtrack-draft-id: 0287206b-1029-4163-ae68-7bc408259685 -->
<details>
<summary><strong>한 세션을 터미널 2곳에서 이어 열면, 두 쪽 메시지가 한 기록에 섞여요.</strong></summary>

Claude Code 공식 문서의 세션 관리 내용이에요.

/branch를 치면 지금까지 대화를 복사한 갈래로 옮겨 가요.

원래 대화는 그대로라, 다른 방법을 시험해도 잃지 않아요.

명령줄에선: claude --continue --fork-session

<a href="../../assets/drafts/1e2014bf-8ae9-4e23-b7bf-f56020987776.png"><img src="../../assets/drafts/1e2014bf-8ae9-4e23-b7bf-f56020987776.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: c54c8d40-035a-4096-9e67-d4a9fc17dcde -->
<details>
<summary><strong>클로드코드로 작업한 기록 영수증처럼 뽑아보실래요?</strong></summary>

앤트로픽 공식 플러그인으로 출시된 Receipts 로 출력해봤습니다.  
이번 달에 클로드 코드로 뭐 했는지 세션, 커밋, PR까지 영수증처럼 뽑아주네요.  
지금까지 작업을 어느정도 했는지 보고싶거나,  
누군가에게 보여줄 필요가 있다면 한번 뽑아보셔도 괜찮을것같아요.

`/plugin install receipts@claude-plugins-official` 깔고 

`/receipts month` (한달)  
`/receipts week` (일주일) 

치면 끝

세션이랑 커밋, PR까지 영수증처럼 한 장에 정리되니 한 달 작업량이 바로 보이네요. 회고할 때 꺼내 보기 좋은 자료가 될 것 같아요

https://github.com/anthropics/claude-plugins-official/tree/main/plugins/receipts

<a href="../../assets/drafts/22889e21-dd4e-4126-a5a6-267f536b84e5.png"><img src="../../assets/drafts/22889e21-dd4e-4126-a5a6-267f536b84e5.png" alt="image.png" width="312"></a>

</details>

---

<!-- devtrack-draft-id: ae1a93b6-7d51-4e33-8a39-b2eea50102d5 -->
<details>
<summary><strong>영상 편집 맡기거나 밤새시던 분들, 이제 Claude한테 시키고 주무시면 됩니다.</strong></summary>

Remotion, HyperFrame, OpenMontage 오픈소스 3개 연동해 두면 클로드가 코드 기반으로 영상과 자막, BGM까지 한 번에 다 뽑아줍니다.

​🎯 핵심 오픈소스 3종 세트  
1️⃣ Remotion: 영상의 움직임과 타이밍을 리액트(React) 코드로 변환해 클로드가 정확하게 제어 및 수정  
2️⃣ HyperFrame: 촬영본 위에 깔끔한 트렌디 자막과 강조 그래픽/도식 추가 (HTML/CSS 기반)  
3️⃣ OpenMontage: 대본 정리, 나레이션, 스톡 영상, 배경음악, 자막 조합까지 돌리는 쇼폼 공장 파이프라인

​💡 토큰 아끼는 개꿀팁:  
PDF 매뉴얼이나 레퍼런스 코드를 매번 첨부하면 토큰이 미친 듯이 소모됩니다. 로컬 폴더(예: AICOS)에 미리 넣어두고 "폴더 안 문서 확인해"라고 한 줄만 치세요.

</details>

---

<!-- devtrack-draft-id: 4c5ca214-f3bd-4ef5-81a6-617cd8031247 -->
<details>
<summary><strong>Claude Code나 Codex에서 서브에이전트에게 작업을 위임하는 방법은</strong></summary>

1. 프롬프트로 직접 위임
    
    예를 들어:
    
    ```
    "이 모듈의 테스트 검토를 더 경제적인 모델을 사용하는 서브에이전트에게 위임하세요. 필요한 맥락만 전달하고, 발견된 문제점에 대한 요약을 반환해주세요."
    ```
    
    Claude Code에서는 Sonnet을, Codex에서는 GPT-6 Luna를 사용할 수 있습니다. 예시입니다.
    
2. 재사용 가능한 서브에이전트 생성
    
    자주 위임하는 작업이 있다면, 특정 모델을 사용하도록 서브에이전트를 설정할 수 있습니다.
    
    심지어 에이전트 자체에게 요청할 수도 있습니다:
    
    ```
    "테스트 검토에 특화된 서브에이전트를 생성하세요. 더 경제적인 모델을 설정하고, 언제 사용해야 하는지 정의하며, 재사용을 위해 설정을 저장하세요."
    ```
    

또한 폴더에서 수동으로 할 수도 있습니다:  
.claude/agents/ -> .md 파일  
.codex/agents/ -> .toml 파일

그리고 CLAUDE.md 또는 AGENTS.md에 지침을 추가하여 해당 작업을 언제 위임해야 하는지 안내할 수 있습니다.

시작하는 가장 쉬운 방법은 에이전트 자체에게 전체 설정을 도와달라고 요청하는 것입니다.

다만, 서브에이전트가 선택한 모델을 실제로 사용하고 있는지 확인하세요.

</details>

---

<!-- devtrack-draft-id: a8096d4e-823b-4544-8ac9-4901e70af103 -->
<details>
<summary><strong>Codex나 Claude Code 같은 에이전트와 작업할 때 세션 중간에 모델을 바꾸는 데 주의하세요.</strong></summary>

Opus와 2시간 동안 작업하다가 더 간단한 문제를 해결하기 위해 Sonnet으로 전환한다고 상상해 보세요.

Sonnet은 Opus의 캐시를 재사용할 수 없기 때문에 받은 컨텍스트를 다시 처리해야 합니다. 긴 세션에서는 이로 인해 비용과 지연 시간이 상당히 증가할 수 있습니다.

어떻게 할 수 있나요?

대안은 그 작업을 Sonnet을 사용하는 하위 에이전트에게 위임하는 것입니다.

이렇게 하면 Opus를 주요 모델로 유지하면서 Sonnet은 필요한 정보만 포함된 독립적인 컨텍스트로 작업할 수 있습니다.

작업이 끝나면 결과를 반환하고 Opus로 계속 작업합니다.

이렇게 하면 주요 모델을 변경하거나 대화 기록 전체를 전달하지 않고도 특정 작업에 더 경제적인 모델을 활용할 수 있습니다.

핵심은 각 모델에 작업을 해결하는 데 필요한 컨텍스트만 제공하는 것입니다.

</details>

---

<!-- devtrack-draft-id: 6c3013c1-fe39-41cf-a711-eb42fa596790 -->
<details>
<summary><strong>클로드 코드의 새로운 신기능 '오토 모드 셋업'을 출시했어요.</strong></summary>

`/auto-mode-setup` 가 하는 일

1. 현재 프로젝트를 스캔합니다.
2. 최근 세션 기록(히스토리)도 읽습니다.
3. 그 내용을 바탕으로 Auto Mode에 내 개발 환경(자주 쓰는 명령, 프로젝트 구조 등)을 학습시킵니다.
4. 그래서 Auto Mode가 불필요하게 막히거나 엉뚱한 판단을 하는 일이 줄어듭니다.

한번만 해두면 되니 너무 편하지 않을까요?

</details>

---

<!-- devtrack-draft-id: 10c3bb2a-8296-4708-83da-efff3eeebcc8 -->
<details>
<summary><strong>Claude Code 훅이 걸리는 시점 33가지, 매번 빠짐없이 실행되는 이유</strong></summary>

Claude Code 쓰는 분께, 훅은 모델이 실행할지 고르는 기능이 아니에요.  
훅은 내가 정해 둔 셸 명령이고, Claude Code가 정해진 시점마다 알아서 실행해요.  
그래서 공식 문서는 훅을 "어떤 동작이 항상 일어나게 하는 장치"라고 설명해요.  
프롬프트에 "수정한 뒤엔 꼭 정리해 줘"라고 적는 것과, 그 일을 훅으로 걸어 두는 것은 여기서 갈려요.  
공식 문서 기준으로 정리했어요.

1. 첫 훅 만들기: 알림 하나  
문서가 처음 예로 드는 훅은 Claude가 내 입력을 기다릴 때 데스크톱 알림을 띄우는 것이에요.  
설정 파일에 hooks 묶음을 만들고 그 안에 Notification 이벤트를 적어요.  
이미 다른 훅이 있으면 통째로 바꾸지 말고, 같은 hooks 안에 이벤트 이름을 나란히 더해요.  
원하는 동작을 말로 설명해서 Claude에게 훅을 대신 써 달라고 해도 된다고 적혀 있어요.  
잘 들어갔는지는 이 명령으로 봐요.  
/hooks

2. 걸 수 있는 시점 33가지  
문서 표에 나온 이벤트는 33개예요.  
자주 쓰일 만한 것만 추리면 이래요.  
· SessionStart: 세션을 시작하거나 이어 열 때  
· PreToolUse: 도구를 실행하기 직전, 막을 수 있음  
· PostToolUse: 도구 실행이 성공한 뒤  
· Notification: Claude Code가 알림을 보낼 때  
· Stop: Claude가 응답을 마칠 때  
· PreCompact, PostCompact: 대화 압축 앞뒤  
여러 훅이 같은 이벤트에 걸리면 동시에 실행돼요.

3. 범위 좁히기: matcher  
matcher가 없으면 그 이벤트가 생길 때마다 훅이 돌아요.  
파일을 고친 뒤에만 돌리려면 PostToolUse에 이렇게 적어요.  
"matcher": "Edit|Write"  
대소문자를 구분해서, 도구 이름을 정확히 적어야 해요.  
Claude가 셸 명령으로 파일을 바꾸는 경우는 이 matcher에 걸리지 않아요. 모든 변경을 봐야 하면 문서는 Stop 훅으로 한 차례에 한 번 작업 폴더를 훑으라고 해요.

4. 막을지 정하는 번호: exit 0과 exit 2  
훅 스크립트는 끝날 때의 종료 번호로 다음 동작을 알려요.  
· exit 0: 반대하지 않는다는 뜻이에요. 허락이 아니라서, 도구는 평소 권한 확인을 그대로 거쳐요.  
· exit 2: 막는다는 뜻이에요. stderr에 이유를 적으면 Claude가 그 이유를 보고 방법을 바꿔요.  
· 그 밖의 번호: 대부분 이벤트에서 작업은 계속되고, 대화에 hook error 알림이 남아요.  
문서 예시는 명령에 drop table이 들어 있으면 exit 2로 막는 스크립트예요.

5. 어디에 적느냐가 범위를 정해요  
· 내 사용자 설정: 내 모든 프로젝트  
· 프로젝트 설정: 그 프로젝트, 깃에 올려 팀과 함께 씀  
· 프로젝트 로컬 설정: 그 프로젝트, 나만 씀  
· 조직 관리 설정: 조직 전체, 관리자가 정함  
이 밖에 플러그인, 스킬, 서브에이전트 안에도 적을 수 있어서 문서 표에는 7곳이 나와요.  
훅을 모두 끄려면 설정에 이 줄을 넣어요.  
"disableAllHooks": true

6. 알아 둘 한계  
· 명령 훅의 기본 제한 시간은 10분이고, 훅마다 timeout으로 바꿀 수 있어요.  
· PostToolUse 훅은 이미 실행된 동작을 되돌리지 못해요.  
· 훅이 deny를 돌려주면, 권한 확인을 건너뛰는 모드에서도 그 도구는 막혀요.  
· 훅이 안 돌면 /hooks에서 맞는 이벤트 아래에 있는지, matcher 철자가 맞는지부터 봐요.

한 줄 요약: 꼭 일어나야 하는 일은 프롬프트 대신 훅으로 걸고, 막을 때는 exit 2, 범위는 matcher와 적는 위치로 정해요.

여러분은 Claude Code에서 어떤 일을 매번 자동으로 돌리고 싶으세요?

</details>

---

<!-- devtrack-draft-id: 166efaa2-ded7-4e4d-a628-707be882c8f1 -->
<details>
<summary><strong>유용하게 써볼 만한 10개의 내장 Claude 코드 명령어</strong></summary>

/btw – 채팅을 어지럽히지 않는 부수적인 질문
 
/rewind – 코드 + 대화를 되돌리기
 
/goal – 조건이 충족될 때까지 계속 작업하기
 
/plan – 어떤 편집 전에 계획 세우기

/simplify – 4개의 리뷰 에이전트가 병렬로 변경 사항 정리하기

/security-review – 인젝션, 인증, 데이터 위험 검사

/branch – 원본을 잃지 않고 새로운 방향 시도하기

/context – 창을 채우는 내용 확인하기

/insights – 사용 방법에 대한 HTML 보고서

/powerup – 기능에 대한 인터랙티브 레슨

</details>

---

<!-- devtrack-draft-id: ac3827fa-dfcc-48d4-9c18-ab952815aa48 -->
<details>
<summary><strong>Claude Code가 CLAUDE.md가 아닌 AGENTS.md도 읽습니다.</strong></summary>

이놈들 다른 LLM 전부 AGENTS.md 쓸 때 혼자 CLAUDE.md라서 귀찮고 괘씸했는데 드디어 바꿨네요. 아 물론 바뀐지는 벌써 한 달이 넘었습니다.

1. v2.1.277 (9/19 출시)부터 AGENTS.md를 직접 읽습니다.

2.  CLAUDE.md도 여전히 읽습니다. 다만 CLAUDE.md가 없으면 AGENTS.md를 읽습니다.  
- 둘 다 읽게 하려면 /config에서 Project instructions를 claude-md-and-agents-md로 바꾸면 된다고 합니다.

3. CLAUDE.local.md 하나만 있어도 AGENTS.md는 무시됩니다.  
- 개인 설정 파일 하나 만들었다가 AGENTS.md가 안 먹는 경우가 생길 수 있네요.

4. 예전처럼 CLAUDE.md에  
@AGENTS  
.md를 넣어두는 방식도 그대로 써도 됩니다.  
- 공식 문서상 두 번 읽히지는 않는다고 합니다.

</details>

---

<!-- devtrack-draft-id: 5811d87f-8db6-4ace-b27d-00eed9084cca -->
<details>
<summary><strong>클로드가 대시보드를 구축합니다!</strong></summary>

🚨속보: Claude가 이제 30분 만에 프리미엄 대시보드 UI를 구축할 수 있습니다—무료로요.  

프로처럼 구축하는 7가지 프롬프트입니다.  

1. 30분 대시보드 청사진  
프리미엄 UI 디자인 전문가로 행동하세요. [내 앱 또는 제품]을 위한 대시보드를 30,000달러짜리 SaaS 빌드처럼 보이게 하고, 30분 안에 완성된 형태로 원합니다. 제 완전한 청사진을 디자인하세요: 제 레이아웃, 제 데이터 시각화 스타일, 그리고 제 정확한 빌드 순서.  

2. 애니메이션 차트 완성 코더  
데이터 시각화 전문가 역할을 수행하세요. 대시보드에 [my metric]에 대한 애니메이션 차트를 원합니다. 이를 완전히 코딩하세요: 프로덕션 준비 완료, 부드러운 등장 애니메이션, 그리고 반응형 크기 조정.  

3. 완벽한 다크 모드 대시보드 UI 디자인 전문가 역할을 맡아주세요.  
[제품]의 대시보드를 적절한 대비를 갖춘 프리미엄 다크 모드로 디자인하고 싶습니다. 색상 팔레트와 구성 요소 스타일을 포함하여 모든 것을 완벽하게 디자인해 주세요.  

4. 사이드바 내비게이션 완벽 구축: UX 전문가의 입장에서 생각해 보세요.  
[내 대시보드]에 부드럽고 투박하지 않은 접이식 사이드바 내비게이션을 구현하고 싶습니다. 이 모든 것을 완벽하게 구축해 주세요. 즉, 정확한 인터랙션과 코드를 작성해 주세요.  

5. 빈 상태 디자인 완벽화  
UX 전문가처럼 디자인하세요.  
[기능]의 대시보드 빈 상태가 의도적으로 디자인된 것처럼 보이도록 하고 싶습니다. 문구부터 시각적 요소까지 모든 것을 완벽하게 디자인해 주세요.  

6. 로딩 스켈레톤 완벽 구현  
체감 성능 전문가의 역할을 수행하세요.  
빈 화면이나 로딩 스피너 대신 [내 대시보드]의 로딩 상태를 스켈레톤 형태로 구현해 주세요. 이 부분을 완벽하게 코딩해 주세요.  

7. 완벽한 프리미엄 대시보드 마스터 맵  
대시보드 구축에 필요한 모든 요소를 ​​완벽하게 매핑해 드립니다. 레이아웃, 차트, 다크 모드, 그리고 최종적으로 얼마나 고급스러워 보일지 솔직하고 현실적으로 예측하여 30분 안에 완성하는 모든 과정을 지도에 담아드립니다.

</details>

---

<!-- devtrack-draft-id: 361c7453-f855-482b-8112-3c46dca6047f -->
<details>
<summary><strong>Claude Code에서 가장 짜증 나는 일: 같은 프로젝트인데, 밟았던 함정 다음번에도 다시 밟아야 함.</strong></summary>

Anthropic에서 공식 플러그인 claude-md-management를 출시했는데, 프로젝트 메모리 CLAUDE.md를 전담 관리하는 거야.  

주로 두 가지 문제를 해결함:  
CLAUDE.md를 자동으로 검토해서, 오래된 거나 누락된 프로젝트 규칙을 찾아냄  
현재 세션에서 유효한 경험을 추출함. 디버깅 방법, 자주 쓰는 명령어, 코드 규범 포함  
수정 제안을 생성해서, 확인 후 파일에 기록함  

설치: /plugin install claude-md-management@claude-plugins-official  

세션 끝난 후 실행: /revise-claude-md  

내 생각엔 이게 맹목적으로 컨텍스트를 늘리는 것보다 더 실용적일 것 같아. 하지만 문제는: 프로젝트 경험이 쌓일수록 CLAUDE.md가 점점 더 비대해져서, 오히려 Agent 효율에 악영향을 미칠까?  

GitHub: https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-md-management  


</details>

---

<!-- devtrack-draft-id: 9b1a4d86-a66c-46ad-b539-a17eac333181 -->
<details>
<summary><strong>Claude Code 만든 사람이 일하는 방식을 프롬프트 한 장으로 정리한 글</strong></summary>

핵심은 5단계  
1. 계획부터 쓰고 내 OK 기다리기  
2. OK 나오면 조금씩만 고치기  
3. 고칠 때마다 직접 돌려보고 진짜 결과 붙이기  
4. 다른 AI한테 트집 잡는 리뷰 시키기  
5. 내가 한 번 고쳐준 실수는 CLAUDE.md에 한 줄 추가

제일 좋은 규칙은 이거  
돌려보지 않은 건 다 했다고 말하지 말고 확인 안 됨이라고 표시하기  
AI가 다 됐어요 했는데 실제론 안 돌려본 경우가 제일 많으니까

비싼 Opus는 계획이랑 리뷰만  
싼 Sonnet은 실제 수정만 맡기는 분업도 현실적임

스탠퍼드 강의 글에서도  
고쳐준 곳이 스킬이 되고 검증 스킬은 꼭 있어야 한다고 했는데  
결국 잘 쓰는 사람들 방식은 다 비슷함  
계획하고, 확인하고, 실수는 규칙으로 남기기

</details>

---

<!-- devtrack-draft-id: bd32a41a-8ed0-4853-8be9-7176a5f66029 -->
<details>
<summary><strong>Claude Code에서 토큰을 절약하는 거의 아무도 사용하지 않는 트릭.</strong></summary>

그냥 실행하면 됩니다:

```
/skill-doctor
```

설치된 스킬을 분석하고, 거의 사용하지 않음에도 불구하고 컨텍스트를 차지하고 있는 스킬을 보여줍니다.

→ 각 스킬이 얼마나 많은 컨텍스트를 소비하는지 확인  
→ 사용하지 않은 스킬을 감지  
→ 삭제할 수 있는 스킬을 결정하는 데 도움

스킬을 더 많이 축적할수록, 각 메시지에서 더 많은 컨텍스트를 끌어당깁니다.

가끔씩 검토하면 작업 방식을 바꾸지 않고도 소비를 줄이는 데 도움이 될 수 있습니다.

<a href="../../assets/drafts/e0656562-56ce-456e-8a6e-bd7568817456.png"><img src="../../assets/drafts/e0656562-56ce-456e-8a6e-bd7568817456.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 72a99b13-a362-487b-886a-3b0163428e71 -->
<details>
<summary><strong>클로드 쓰다가 세션 안에 세션이 있다고 헷갈렸다면 이 단어 하나만 알면 됨</strong></summary>

클로드 2.0에서는 세션 여러 개를 묶는 단위를 스레드라고 부른다고 함  
세션 속 세션이라고 하기보다 스레드라고 부르는 게 맞다는 거

별거 아닌 것 같아도 이런 용어가 은근 중요함  
도구가 빨리 바뀌면 같은 걸 사람마다 다르게 불러서  
검색해도 안 나오고, 문서를 읽어도 무슨 말인지 안 들어옴

이름을 정확히 알면  
- 공식 문서나 업데이트 글에서 해당 부분을 바로 찾을 수 있고
- 다른 사람한테 질문할 때도 말이 한 번에 통함

새 도구 익힐 때 기능보다 그 도구가 쓰는 단어부터 맞춰두면 훨씬 빨리 늘어나는 듯

클로드 2.0에서 세션 속 세션이라는 표현보다는 스레드라는 표현을 쓰면 좋읍니당. 세션들을 그루핑하는 하나의 단위를 스레드라고 해영.

</details>

---

<!-- devtrack-draft-id: cda55853-8a27-4a3c-80a4-cf1a3a53bd3f -->
<details>
<summary><strong>성능 최적화 작업을 할 때 클로드에게 자주 하는 말들:</strong></summary>

- 이걸 데이터 지향 설계 원칙을 더 잘 활용하도록 어떻게 다시 작성할 수 있을까  
- 그 해시 테이블들을 플랫 배열로 바꿀 수 있을까? 포인터를 배열의 인덱스로 만들 수 있을까? 가장 자주 사용되는 데이터를 인덱스의 상위 비트에 압축해서 넣을 수 있을까?  
- 캐싱은 느린 설계를 위한 회피책일 뿐이야. 캐시를 추가하지 말고 기존 캐시들은 모두 삭제해. 대신 더 빠르게 동작하도록 재설계해  
- 이건 구조체들의 배열 대신 배열들의 구조체로 해야 할까?  
- 힙 할당된 리스트를 인라인 용량이 있는 스택 할당된 것으로 교체하세요  
- 불리언 배열을 사용하지 마세요. 대신 비트셋을 사용하세요

</details>

---

<!-- devtrack-draft-id: e9eae9d4-5d56-424e-b5b8-26c780ccb564 -->
<details>
<summary><strong>Claude Code에게 "더 빠르게 만들어"라고 말하면 아마 𝗰𝗮𝗰𝗵𝗲를 𝗮𝗱𝗱할 거야. 실제로 perf 작업을 하는 사람들은 𝘁𝗵𝗲𝘆 𝘄𝗮𝗻𝘁 𝗲𝘅𝗮𝗰𝘁 𝘀𝘁𝗿𝘂𝗰𝘁𝘂𝗿𝗲 𝗻𝗮𝗺𝗲 대신 이렇게 말할 거야:</strong></summary>

"이 프로젝트의 성능 검토를 해봐:

1. 먼저 프로파일을 실행해봐. 가장 느린 5곳을 찾아서 각 부분이 얼마나 걸리는지 확인해.  
2. 각 부분을 아래 케이스와 비교해서 맞는 것만 적용해:  
    - 캐시를 사용 중: 캐싱은 느린 디자인에 대한 대처일 뿐이야. 더 많은 캐시를 추가하지 마. 자체적으로 빠르게 재설계할 수 있는지 봐. 기존 캐시 목록을 만들고, 느린 디자인을 숨기고 있는 것들을 표시해.
    - 핫 루프가 해시 테이블을 계속 치고 있음: 그 해시 테이블들을 플랫 배열로 바꿀 수 있을까? 포인터를 배열의 인덱스로 만들 수 있을까? 가장 자주 쓰이는 데이터를 인덱스의 상위 비트에 패킹할 수 있을까?
    - 객체가 많지만 각 패스에서 하나나 두 필드만 읽음: 배열의 구조체(AoS) 대신 배열의 구조체(SoA)로 바꿔야 할까?
    - 독립적인 await들이 순차적으로 실행 중: 병렬로 실행해봐.
    - 아무것도 맞지 않음: 데이터 지향 디자인 원칙을 더 잘 활용하도록 이걸 어떻게 다시 쓸까?
3. 각 부분에 대해 지금 얼마나 걸리는지, 어떤 케이스에 맞는지, 어떤 파일과 줄을 바꿔야 하는지, 예상되는 속도 향상을 적어.  
보고서를 먼저 줘. 아무것도 바꾸지 마."

<a href="../../assets/drafts/a3975edc-1808-4de6-aeb5-6e605d117563.png"><img src="../../assets/drafts/a3975edc-1808-4de6-aeb5-6e605d117563.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: db0bb535-d829-4ed3-bff5-e012d55dfb19 -->
<details>
<summary><strong>Playwright를 삭제하지 마세요. 대신 Claude Code에 다음을 붙여넣으세요:</strong></summary>

"이 컴퓨터에서 모든 Playwright/Puppeteer 브라우저 캐시를 찾아서 156.0.8078.73보다 오래된 Chromium 빌드를 삭제하세요. 그런 다음 Playwright MCP 설정을 편집하여 --browser chrome --sandbox를 추가해서 내 자동 업데이트 시스템 Chrome을 사용하도록 하세요. 또한 AppData의 모든 Electron 앱에서 Chrome/ Electron/ 버전 문자열을 grep으로 검색해서 Electron 43.8.6 / 44.10.1 / 45.2.1 미만인 것들을 알려주세요."

10분 걸렸습니다. 취약한 Chromium 3개를 찾았고, 죽은 Puppeteer 캐시와 Cursor의 EOL Electron을 발견했습니다.

</details>

---

<!-- devtrack-draft-id: 9ae7d202-24c3-4681-bac0-d572e26766ee -->
<details>
<summary><strong>클로드 코드 업데이트에서 이 부분이 제일 반가웠음</strong></summary>

11월 3일 나온 2.1.317에서  
웹이나 셸 도구가 내 계정 이메일 주소를 밖으로 보내려 하면 먼저 물어보게 바뀌었음

/schedule로 예약 작업을 만들 때 내가 안 고른 커넥터가 붙으면 경고도 띄워줌  
커넥터는 슬랙이나 지메일처럼 클로드가 쓰는 외부 서비스 연결임

자동으로 맡기는 일이 늘수록 이런 확인 장치가 더 중요해지는 듯

https://github.com/anthropics/claude-code/releases/tag/v2.1.317

</details>

---

<!-- devtrack-draft-id: 77639edb-7b5e-4a9f-bd8d-8baf2594c257 -->
<details>
<summary><strong>클로드 코드 쓸 때 /model로 모델 바꿀 수 있는 건 다들 알 거임 근데 /model opusplan 이것도 있음</strong></summary>

간단한 거 시켜도 opus로 돌아가서 기다리는 게 싫었다는 사람이 쓴 팁인데  
이걸 한 번 쳐두면 간단한 작업은 sonnet으로 바꿔서 해준다고 함  
머리는 opus 손은 sonnet이 된 느낌이라고 함

결과물은 opus급으로 나오면서  
더 빠르고 토큰도 덜 든다고 함  
클로드 코드 쓰는 사람은 저장해두고 써볼 만함

</details>

---

<!-- devtrack-draft-id: d51e1973-1a3a-4210-b4d9-a8659683230b -->
<details>
<summary><strong>클로드 아티펙트 기능 사용하니까 바이브 영상편집 겁나 편합니다 진짜로클로드 아티펙트 기능 사용하니까 바이브 영상편집 겁나 편합니다 진짜로</strong></summary>

프레임마다 간단한 편집 직접 하거나 댓글 달 수 있게 아티펙트 만들어 달라고 해보세요.

매번 영상 캡처 해서 이 부분 어쩌고 저쩌고 하던 절차 사라지니까 속도 확 붙네요!

아예 영상 편집 툴을 자체적으로 만들어서 쓰시는 분들도 있던데... 저는 어떻게든 말로만 하고 싶어서 미루고 있습니다 ㅋㅋ

<a href="../../assets/drafts/e9e5aeb4-0025-4ec0-9f97-0dc5360ea5b7.png"><img src="../../assets/drafts/e9e5aeb4-0025-4ec0-9f97-0dc5360ea5b7.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: ad9bffed-fa35-4cb5-be22-ea45b4abcc53 -->
<details>
<summary><strong>Claude Code로 자동화한 뒤 버려서 다행이었다는 착각.</strong></summary>

3위: AI를 쓰면 한 번에 완성된다  
→몇 번이고 다시 하게 시키면 된다.  
2위: 체크는 전부 내가 한다  
→체크 담당 AI 직원에게 넘기게 됐다.  
1위: 프롬프트는 매번 잘 쓰는 거야.  

이게 가장 큰 오해였어.  
매번 장문으로 지시하고 매번 조금씩 빠지고 매번 영 미묘하게 부족해.  
그래서 그걸 그만두고 지시를 전부 md 파일에 다 써놨어.  
덕분에 지금은 "만들어" 한마디로 끝나게 됐어ー.  

</details>

---

<!-- devtrack-draft-id: 16fe8316-6740-43f7-98b6-0140d3b4f066 -->
<details>
<summary><strong>Claude Code에서 '/insights' 명령어를 사용해보세요.</strong></summary>

모든 세션의 사용 방식을 분석하고, 어떤 점이 훌륭했는지, 어떤 점이 아쉬웠는지를 알려줍니다.  

제 패턴을 파악해서 claude.md에 넣으면 좋을 내용도 알려주고, 저에게 딱 맞는 skill을 만들어주기도 합니다.  

명령어 한 번으로 내 세션 사용 내역 기반 커스텀 스킬(및 claude.md 추가내용)을 클로드가 직접 고안합니다.  

바로 해보세요!  

</details>

---

<!-- devtrack-draft-id: 9f9477a1-e8d5-45df-ab6e-5594800479d4 -->
<details>
<summary><strong>클로드한테 디자인 시킬 땐 조건을 구체적으로 적어야 쓸 만함ㄷㄷ</strong></summary>

1. 대상 고객 적고 스타일은 세 단어로 지정  
2. 폰트는 최대 2개로 제한  
3. 부족한 3곳 개선까지 요청  

스타일도 먼저 제안받고 내가 고르는 구조라 따라 하기 편함  

<a href="../../assets/drafts/a546e8cf-a763-444b-a289-25f082f79b58.png"><img src="../../assets/drafts/a546e8cf-a763-444b-a289-25f082f79b58.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 31c1648b-8495-4571-8794-0dd1f83ecd2c -->
<details>
<summary><strong>클로드 코드 처음 쓰는 사람은 이거 읽어두면 권한 창 7번 안 뜸 — 빈 폴더에서 할 일 앱까지 50분, 막힐 때마다 꺼낸 단축키가 따로 있음</strong></summary>

기능을 미리 외울 게 아니라 막히는 순간마다 하나씩 꺼내 쓰면 50분 안에 클로드코드 한 바퀴가 돈다는 걸 알게 됨  

이분은 빈 폴더에 할 일 앱을 만들면서 묻지도 않고 바꾸기·되돌리기·어제 일 잊기 같은 초보가 실제로 막히는 장면을 일부러 겪고 그때마다 필요한 기능을 보여줌.. 실수한 장면도 그대로 둠  

1. 묻지도 않고 바꾼다면  
Shift+Tab으로 manual 모드. '예쁘게 해 줘' 한 마디에 권한 창이 일곱 번 떴고 날짜까지 멋대로 넣었다고 함. 그래서 '바꾸기 전에 뭘 바꿀지 먼저 말해 줘'를 붙이는 요령  

2. 생각과 다르게 흘러가면  
Esc로 일찍 멈추고 바라는 것만 콕 집기. Esc 두 번이면 되감기인데, 기능 여러 개 한꺼번에 넣은 세션은 되감기가 이상했다고 솔직히 말함. 그래서 잘 되면 '커밋해 줘'로 버전 저장  

3. 큰 기능은 plan 모드부터  
계획서에 '정한 기본 동작'을 읽고 마음에 안 들면 계획에서 바로잡기. 에러는 요약하지 말고 그대로 붙여 넣기(13초 만에 원인 찾음)  

4. 다음 날·긴 대화  
claude -c로 이어가고, 규칙은 CLAUDE.md(/init이 초안 써 줌). 대화 길어지면 /context로 보고 /clear 또는 /compact. 스킬로 /check 명령 만들고 서브에이전트 2개로 접근성·보안 검사도 시킴  

유료 구독(Pro·Max)이 전제고, 화면은 2026년 10월 v2.1.310 기준이라 버전 따라 문구가 다를 수 있다고 미리 적어 둔 게 좋았음. 과장도 단톡방도 없음  


</details>

---

<!-- devtrack-draft-id: 05d7e6d3-af9d-459f-84c7-11272cb63ce8 -->
<details>
<summary><strong>Claude 코드 팁: 쿼터가 리셋될 때 절반이 남아 있다면, 그냥 돈만 날린 거야.</strong></summary>

`/goal`을 실행하고 아무도 절대 하지 않는 청소를 시켜봐: 죽은 코드, 세 군데에 똑같이 작성된 로직, 쓸모없는 의존성, 디스크를 잡아먹는 오래된 worktree들, 아무것도 안 하는 스케줄된 태스크들.  

여기 복사-붙여넣기 할 5개의 목표가 있어. ↓  

1. 죽은 코드  
    
    /goal 별도의 브랜치에서, 호출자가 없는 src/의 어떤 함수나 파일도 더 이상 없음. 제거하기 전에 나열하세요. 마지막에 npm test가 0으로 종료되고 어떤 동작도 변경되지 않습니다. 20회 반복 후 중지하세요.
    
2. 중복 항목  
    
    /goal 브랜치에서 별도의 브랜치로, src/ 내에서 동일한 로직이 두 곳에 더 이상 존재하지 않도록 합니다. 각 중복을 하나의 함수로 통합하세요. 각 통합 후 npm test가 0을 출력합니다. 20회 반복 후 중단하세요.
    
3. 의존성  
    
    /goal 별도의 브랜치에서, package.json의 각 패키지가 어딘가에서 사용되고 있습니다. 다른 것들을 하나씩 제거하세요. npm test와 빌드가 각 제거 후에 0으로 나옵니다. 최종 목록을 보여주세요.
    
4. 디스크  
    
    /goal git worktree list는 더 이상 이미 병합된 브랜치의 worktree를 표시하지 않습니다. 오직 그들만 삭제하고, 목록을 MENAGE.md에 작성하며, 어떤 브랜치도 건드리지 말고 어떤 커밋되지 않은 파일도 건드리지 마세요.
    
5. 예정된 작업  
    
    /goal TACHES.md crontab -l 및 launchctl list의 각 작업을 나열하며, 내가 만든 것들만 포함하고, 실행하는 내용과 마지막 실행 시간을 가능한 한 표시합니다. 아무것도 비활성화하지 마세요. 나중에 내가 결정할게요.

</details>

---

<!-- devtrack-draft-id: cea0d3f3-0cde-4e3d-898b-ba3ed0d4187c -->
<details>
<summary><strong>클로드 코드 답이 길어서 스크롤만 하던 사람은 이거 켜두면 편함</strong></summary>

팁: Claude Code의 출력 스타일을 간결하게 전환하면 짧고 직설적인 결과를 얻을 수 있습니다.  

이를 위해 /config → 출력 스타일에서 활성화하거나, settings.json에 "outputStyle": "Concise"를 직접 추가하세요.  

질문할 때 여전히 전체 세부 정보를 얻을 수 있습니다.  

`/output-style concise` 치면 결과부터 말하고 앞뒤 설명은 빼줌  

더 자세히 물으면 길게 답하고 에러나 보안 경고는 그대로 다 나옴  
최신 버전이어야 메뉴에 보임  

<a href="../../assets/drafts/fc122bf3-d4a7-46fd-a674-51dd07be583d.png"><img src="../../assets/drafts/fc122bf3-d4a7-46fd-a674-51dd07be583d.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 73375ba4-990c-4184-88db-19329db991dc -->
<details>
<summary><strong>클로드 코드에서 "Yes, and don't ask again"을 선택했을때,</strong></summary>

비밀정보가 포함된 명령어 전체가 프로젝트의 권한 설정 파일에 저장되고, 코드와 함께 커밋될 수 있다고 합니다.  

아침에 이 글 보고 내 저장소에 문제 없는지 따로 확인 중  

**[문제점]**  

- 프로젝트 폴더 .claude/settings.local.json 허용 목록에 명령어가 통째로 들어감  
- 해당 파일이 레포 .gitignore에 자동으로 추가 안됨  

**[확인방법]**  

1. `git check-ignore -v .claude/settings.local.json`  
    
    -> 아래 값이 출력되면 안심
    
    **/.claude/settings.local.json    .claude/settings.local.json
    
2. `git log --all --oneline -- .claude/settings.local.json`  
    
     -> 아무 값도 안나와야 함 값이 나오면 커밋 된적 있는거
    

**[나왔으면 비번·키 교체부터]**  

- 파일 지워도 예전 커밋, 포크, 남이 받아간 클론엔 그대로 남아 있음  
- `git rm --cached .claude/settings.local.json` 하고 레포 .gitignore에 .claude/settings.local.json 한 줄 추가  

**[추가로]**  

- 비밀번호나 민감 정보는 .env나 비밀번호 관리 도구에 넣어두고 사용  
- 비밀번호가 포함된 복문 형태로 승인 제어가 될 수 있다고 함.  

아래 프롬프트로 전체 확인했습니다.  
주의 : AI가 파일을 그냥 열면 비번이 대화로 넘어가니까 "직접 읽지 말고 스크립트로"는 꼭 넣을 것  

```
[내 폴더 경로] 안의 .claude/settings.local.json, .claude/settings.json을 점검해줘.
파일 내용은 직접 열어 읽지 말고 로컬 스크립트로만 검사하고, 비밀값은 앞 4글자+****로 가려서 보여줘. 파일 수정·삭제·커밋·네트워크 전송은 하지 마.
파일마다 git 추적 여부, 커밋된 적 있는지(git log --all), 무시 출처(git check-ignore -v), 레포 .gitignore에 있는지 확인하고,
allow 규칙에서 PGPASSWORD=, sshpass -p, mysql -p, Bearer, ://아이디:비번@, sk-, ghp_, AKIA 같은 비밀값 의심 개수를 세서 표로 정리해줘. 해결책은 제안만.
```

</details>

---

<!-- devtrack-draft-id: 631a7b17-211d-4501-acf9-b1e6dd8e22d5 -->
<details>
<summary><strong>팀이 함께 쓰는 CLAUDE.md를 만들고 관리하는 법입니다.</strong></summary>

- 넣을 항목을 고르는 두 가지 질문  
- 지침 파일이 차지하는 토큰 확인  
- 빠진 지침을 둘 자리: 경로 규칙·스킬·훅  
- 저장소와 대조하는 분기 점검  

https://brunch.co.kr/@wikibook/182  

《팀을 위한 클로드 코드 완벽 가이드》  

<a href="../../assets/drafts/6651713c-6bee-406b-ad96-b8c50e929340.png"><img src="../../assets/drafts/6651713c-6bee-406b-ad96-b8c50e929340.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 2e7f06f9-eaa9-4a1d-9ac0-f3851fcc6916 -->
<details>
<summary><strong>프로젝트가 엉망이 될 때 Claude Code에 이걸 붙여넣으세요:</strong></summary>

"이 코드베이스를 매핑해 줘.  

폴더 구조를 보여주고,  
각 주요 파일이 무엇을 하는지,  
UI에서 데이터베이스까지 데이터가 어떻게 흐르는지,  
그리고 건드리기 가장 위험한 5개의 파일을 알려줘.  

모든 걸 ARCHITECTURE.md에 작성해."  

당신의 vibe-coded 앱을  
처음으로 이해하게 될 거야.  

</details>

---

<!-- devtrack-draft-id: 52fb759f-5cc9-4b92-98b0-a98f9dc24074 -->
<details>
<summary><strong>Fable 5.2 미친 성능으로 지금 꼭 써봐야 하는 프롬프트 하나 공유드립니다!</strong></summary>

(쓰고나서 프로젝트 작업 퀄리티가 달라짐..)  

—> 앤트로픽의 리서치 PM 직원도 새로운 모델이 나올 때마다 모든 프로젝트에 똑같은 프롬프트를 실행한다고 하는데요!  

바로 복붙하셔서 꼭 써보세요!  

```
프로젝트 전체를 읽고, 잘못된 것, 일관성 없는 것, 비효율적인 것, 더 이상 필요 없는 것을 전부 찾아줘. 확실한 건 고치고, 나머지는 목록으로 정리해줘.
```

진짜 이거 추천드립니다!!  

(꼭 Fable 5.2로 해보시길..)  

바이브코딩할 때 새로운 기능만 계속 추가하지 마시고… 가끔은 이런 신모델 나왔을 때..  

기존 코드를 과감하게 덜어내고 싹 정리하는 것도 정말 중요하거든요 ㅎㅎ  

</details>

---

<!-- devtrack-draft-id: 98d232bd-ca71-401e-8952-1f4f57f0473d -->
<details>
<summary><strong>클로드 코드 만든 총괄 개발자가 얼마 전에 컨퍼런스 나와서 한 말이 꽤 인상 깊었음.</strong></summary>

새 모델 나오자마자 자기가 공들여 짜둔 시스템 프롬프트의 80%를 그냥 날려버렸다고 함. 규칙 다 지우고 빈 종이로 돌려봤더니 모델이 오히려 일처리를 더 잘하더라는 것....  

우리가 보통 AI 쓸 때 온갖 금지사항, 예시, 템플릿 덕지덕지 붙이는데, 그 두꺼운 지침 상당수가 사실 옛날 모델이 멍청할 때 치던 땜질이었다는 해석.   

지능 올라간 모델한테 이전 방식 지침을 계속 쥐여주는 건, 경력직 데려다 놓고 신입 사원용 주의사항 읽히는 것과 같음. 모델이 매번 그 긴 규칙 읽느라 리소스 낭비하고 자기 능력도 제한당한다는 얘기.  

개발자 말로는 일단 규칙 싹 지우고 일 시켜본 다음에, 같은 지점에서 반복해서 삐끗할 때만 딱 한 줄씩 지침을 되돌리는 게 낫다고 함.  

프롬프트 엔지니어링 한답시고 지시문 정교하게 깎는 것보다, 결과물 스스로 검증할 채점 기준만 던져주고 알아서 돌게 두는 쪽이 요즘 모델들 쓰는 데는 더 잘 맞는 방식일 수도 있어 보임.  

</details>

---

<!-- devtrack-draft-id: 20f9d96d-9e7e-4277-8b5b-5ffd2091460f -->
<details>
<summary><strong>Fable 5.2를 지휘자로, Opus 5.5를 일꾼으로 쓰는 설정은 세 단계면 됩니다.</strong></summary>

1. Claude Code에서 /model fable 을 입력해 메인 모델을 Fable 5.2로 바꿉니다.  

2. 프로젝트의 .claude/agents/ 폴더에 일꾼 파일(.md)을 만들고, 맨 위 설정에 name, description, model: opus 를 적습니다. 모델을 안 적으면 일꾼도 메인과 같은 Fable로 돌아갑니다.  

그 안에 worker.md 같은 글 파일을 하나 만들어요.  
내용은 아래처럼 적어요.  
```
name: worker
description: 지휘자가 나눠 준 구현 작업을 맡는 일꾼
model: opus
effort: medium
```
너는 일꾼이야. 받은 작업만 끝내고, 바꾼 내용을 짧게 보고해.  

직접 만들기 어려우면 Claude Code에 「.claude/agents/에 Opus로 도는 일꾼 파일 만들어 줘」라고 하면 대신 만들어 줘요. 이 설명은 Claude Code 서브에이전트 문서를 기준으로 작성했습니다.  

3. 큰 작업을 맡기면서 이렇게 덧붙입니다. "너는 지휘자야. 계획과 설계만 하고, 일은 나눠서 Opus 일꾼에게 맡겨. 보고가 오면 확인하고 다음 일을 줘. 내 결정이 필요할 때만 멈춰."  

Claude Code 공식 문서와 맞춰 봤어요. 일꾼도 같은 사용량 한도를 쓰고, 빠른 작은 수정은 메인 대화가 낫다고 문서에 나와 있습니다.  

여러분은 지휘자로 나누시나요, Fable 하나에 통째로 맡기시나요?  

</details>

---

<!-- devtrack-draft-id: 49e79c6f-d38e-465a-9238-7d34c0a4c1e6 -->
<details>
<summary><strong>Fable 5.2 + Opus 5.5는 UI에서 무섭게 훌륭해요. </strong></summary>

코드에 손대기 전에 앱을 실행해서, 모든 페이지를 스크린샷 찍고 세세히 뜯어보세요. 이 방법이 정말 잘 통합니다.  

claude --chrome 실행, /advisor fable 실행 (Opus가 빌드하고, Fable이 검토), 그 다음 붙여넣기:  

"내 앱을 실행하고, Chrome에서 모든 페이지를 직접 열어서 스크린샷 찍어. 먼저 계층 구조와 밀도 문제 중 가장 큰 5가지를 나열해. 그 다음 간격 스케일, 타이포 스케일, 그리고 최대 5개의 색상 토큰을 정의해. 그걸로만 재구축해. 그라데이션은 사용하지 마. 1440과 390에서 스크린샷 찍고, 이상해 보이는 부분 고쳐"  

</details>

---

<!-- devtrack-draft-id: 5cca50ec-6f73-49cd-a793-570540226a17 -->
<details>
<summary><strong>Claude Code에 "헷갈리면 Fable한테 물어보고 진행해"라는 비밀 명령어가 있어</strong></summary>

advisor라는 공식 기능이야.  

/advisor라는 거지.  

평소 작업은 Opus나 Sonnet이 진행하고,  
・방법을 정하기 전  
・같은 에러가 계속될 때  
・"끝났어요"라고 말하기 전  
에만, Fable한테 상담한 후에 계속해.  

항상 Fable로 돌리는 것보다 사용량을 줄이면서, 중요한 판단 시에만 Fable의 머리를 빌릴 수 있어.  

설정은 한 줄:  
advisor fable  

끄고 싶을 때는:  
/advisor off  

</details>

---

<!-- devtrack-draft-id: 34dd12c6-80ca-4e57-b85e-7bbb70026e42 -->
<details>
<summary><strong>Claude Projects 쓰신다면 필수 세팅.</strong></summary>

가장 필수적인 세팅 추천:  
프로젝트 -> 설정 -> 메모리 -> 프로젝트 지침에 반드시 아래와 같은 세션 선택 지시를 넣으세요. 훨씬 더 작업이 쾌적해거든요. 안쓰면 항상 클라우드 세션에서만 작업을 해요.  

예시 (컴퓨터 2대와 클라우드 총 3개의 환경을 쓸 때)  
본인의 취향과 환경에 맞게 조금 수정해야 합니다.  

### 작업 환경 고르기  
작업을 시작할 때마다 아래 셋 중 하나를 고른다.  

1. 클라우드: 미리보기가 필요 없는 작업(조사·분석·문서, 크론·DB·백엔드·크롤러 PR, 프리뷰가 필요없는 수정 등)  

2. 맥북(원격 세션, 기본): 미리보기가 필요한 작업(화면·문구·레이아웃). 맥북의 Claude 앱에서 처음부터 끝까지 고치고, 미리보기를 띄우고, PR까지 만든다. 방화벽처럼 로컬 CLI와 로그인이 필요한 일도 여기서 한다.  

3. 맥 미니(원격 세션): 2번 중 작업 시간이 아주 길거나, 사용자가 외부에 있어 맥북을 못 쓰거나 꺼져 있을 때만 사용한다.  

4. 사용자가 지시에 "맥북으로/맥미니로/클라우드로"라고 쓰면 그대로 따른다. 별도 지시가 없으면 Claude가 위 기준으로 판단하고, 판단이 애매하면 시작 전에 "맥북 / 맥 미니 / 클라우드 중 어디서 할까요?"를 추천과 함께 반드시 명확히 묻는다.  

5. 맥북이 꺼져 있으면 멈추지 말고 "맥북이 꺼져 있어요, 맥 미니로 할까요?"를 한 줄로 묻는다.  

</details>

---

<!-- devtrack-draft-id: bed78bfd-8469-4eca-9712-65c4d93d3133 -->
<details>
<summary><strong>요즘 Claude Code로 DB까지 설계하시는 분들 많으시죠?</strong></summary>

저도 여러 앱을 만들다 보니 DB 설계가 은근히 신경 쓰입니다. 코드는 다시 짜면 되는데 DB는 운영하다 구조를 바꾸려면 일이 꽤 커지거든요.  

Claude Code용 Database Architect 에이전트가 공개됐네요.  

단순히 SQL만 짜주는 게 아니라  

1. 테이블 구조, PK/FK, 인덱스 설계  
2. PostgreSQL, MySQL, MongoDB 등 DB 선택  
3. 멀티테넌시, RLS 등 데이터 격리 설계  
4. 쿼리 성능과 확장성 검토  
5. 마이그레이션과 롤백 계획  

설치는 쉬워요 터미널에서 한 줄이면 됩니다. (요즘 대부분이 이렇긴 하지만 ㅎ)  

npx claude-code-templates@latest --agent database/database-architect  

설치 후 Claude Code에서 이렇게 요청하면 됩니다.  

"database-architect 에이전트로 현재 DB 구조를 분석하고, 테이블 관계와 인덱스, 성능 개선안을 검토해 줘. 변경은 하지 말고 설계안부터 보여줘."  

운영 중인 DB라면 바로 수정하지 말고 검토부터 시키는 게 좋겠죠.  

클로드 코드로 DB 설계까지 맡기는 에이전트 나온 거 보니 코딩 쪽은 역할 분업이 진짜 빨리 되어가는 느낌  

스킬봇 사이트도 클로드로 만드는 입장이라 설치 한 줄로 되는 거면 나도 한번 넣어봐야할듯  

</details>

---

<!-- devtrack-draft-id: f886ded5-62b5-4cc3-b082-a2fc8e983d9c -->
<details>
<summary><strong>애초에 클로드.엠디는 엔트로픽에서 권장하는 스펙이 200줄 제한에 글자수 몇만정도임.</strong></summary>

그래서 저는 애초에 여기에다 다 적긴 무리다 라고 판단해서 이걸 N단계로 쪼갬.  

우선 이러한 명령 파일을 '메타프롬프트' 라고 정의하고  

최상위 1차, 2차.  
프로젝트 1차, 2차. 자율형 3차.  

1차는 CLAUDE.md, AGENTS.md처럼 필수사전 프롬프트.  

최상위 2차는  
INFRA(AWS CLI계정, 깃 계정, 구글 워크스페이스 연동, MCP, 거버넌스 구조 등),  
GIT(커밋 및 병합 패턴, 브렌치 및 워크트리 패턴 등),  
WORK(작업 행동양식),  
SUBAGENT(작업 및 구독 상황, 정보 종류에 따른 에이전트 작동규칙)  

등 핵심 행동양식에 따라 분류하고 그걸 1차에서 적절히 설명해 상호 참조시키도록 함.  

이러면 메타프롬프트 자체 규모를 조직적으로 키울수가 있음.  

뭐 알아서들 잘 쓰시겠고 AI, 쓰기나름이지만.  
이렇게 세팅해놓고 Fable최신버전 돌리면  

프로젝트 장기적으로 돌릴때 안정성이 기하급수적으로 올라감.  

</details>

---

<!-- devtrack-draft-id: 57db2406-bcee-4f28-8aa3-90be4a803025 -->
<details>
<summary><strong>클로드 코드 창시자는 CLAUD .MD 파일을 가볍게 쓰라고 했는데 난 완전 반대로 쓰고 있었다.</strong></summary>

꼼꼼할수록 좋은 줄 알고 온갖 절차를 다 넣었다.  

어떻게 해결해야 하는지 클로드한테 물어보니까 반복되는건 스킬로 따로 빼라더라.  

매번 지킬 규칙은 CLAUDE .MD에.  
가끔 하는 절차는 스킬로.  

클로드한테 같은 설명을 반복하고 있다면, 그게 스킬로 만들 때다.  

모델 성능이 좋아져서 Claude.md는 간소화해도 좋은 것 같습니다. 단, haiku나 sonnet 같이 하위모델 쓰시면 좀 빡빡하게 잡아두시면 좋을 것 같습니다.  

</details>

---

<!-- devtrack-draft-id: 33bdce6f-6a7d-45ed-8a51-38b1ef0250a6 -->
<details>
<summary><strong>Claude code 치트시트에 잘 안 나오는 단축키 모음</strong></summary>

1. Esc 두번: 입력창 비어 있을때 누르면 코드랑 대화를 아까로 되감아요.  

2. Shift+Tab: 권한 모드 바꾸기 (수동 → 수정 자동 허용 → 계획)  

3. Ctrl+G: 긴 프롬프트는 내 편집기 열어서 써요  

4. Ctrl+B: 돌던 작업은 뒤로 보내고 계속 대화해요  

5. Ctrl+S: 쓰던 프롬프트 잠깐 치워두기, 한번 더 누르면 돌아와요  

6. !로 시작: 셸 명령 바로 실행, 결과는 Claude도 같이 봐요  

7. Option+P (윈도우 Alt+P): 프롬프트는 그대로 두고 모델만 바꿔요  

맥에서 Option 단축키가 안먹으면  
터미널 설정에서 Option을 Meta로 바꿔주면 돼요.  

1번이 진짜 편한게 아 방금 프롬프트 요청한거 다 무시해줘!! 이런 걸 쓸 일이 없어 좋습니다 ㅋㅋㅋㅋ  

</details>

---

<!-- devtrack-draft-id: 274ec9c2-2a38-43e2-83b2-d1503821dabd -->
<details>
<summary><strong>Claude Code로 만들어야 할 폴더 7선</strong></summary>

① agents (AI 직원)  
② skills (작업 절차)  
③ commands (자작 명령어)  
④ rules (규칙)  
⑤ hooks (자동 처리)  
⑥ settings (권한)  
⑦ agent-memory (기억)  

특히 중요한 것은, ②의 스킬입니다.   

Claude Code에 업무 진행 방식을 익히게 하는 저장소로,   

예를 들어 SNS라면,   
인기 있는 게시물 분석 → 고민 추출 → 아이디어 도출 → 작성 → 검토의 흐름을 SKILL 파일에 정리해 둡니다.   

다음부터는 설명 없이 동일한 절차를 맡길 수 있습니다.  

정리 방법은 프로필에서 확인해 보세요  

</details>

---

<!-- devtrack-draft-id: 440e908b-3928-466f-96e0-238921775724 -->
<details>
<summary><strong>Claude Code 자료, 글씨가 많아서 이해하기 어렵네</strong></summary>

Claude Code의 버릇은(다른 AI도),  
1. 문장으로 쓰기 쉽다  
2. 카드(그냥 틀)에 쓰기만 한다  
3. 많이 나열하기 쉽다  
4. 「도해로」「간단히」라고 하면 정보가 줄어든다  

이런 점들이 문제라서, 그걸 없애는 프롬프트를 보내면 좋습니다  

1. 문장으로 쓰기 쉽다  
→ 「문장량을 줄이고, 도해를 많이 넣어」  

2. 카드(그냥 틀)에 쓰기만 한다  
→ 「도해는, 카드에 문장을 놓는 식의 정해진 부품으로 끝내지 말고, 그 내용에 맞는 걸 매번 제로에서 만들어라」  

3. 많이 나열하기 쉽다  
→ 「필요하면, 인지 부하를 줄이기 위해, 그룹핑 등으로 보기 쉽게 정리해라(인간의 인지 부하는 3-5가 적절)」  

4. 「도해로」「간단히」라고 하면 정보가 줄어든다  
→ 「문장량을 줄이는 대신, 툴팁이나 토글로 보충해라」   

프롬프트 전체  

```
목표는, 열었을 때 순간적으로 "좋네"라고 느껴지면서, 한눈에 이해할 수 있는 아티팩트.
문장량을 적당히 줄이고, 도해를 많이 넣는다. AI는 문장으로 설명하려는 버릇이 있지만, 문장이 많으면 읽기 어렵다. 도해는 카드에 문장을 배치하는 식의 고정된 부품으로 끝내지 말고, 내용에 맞게 매번 처음부터 만든다. 문장량을 줄이는 대신, 툴팁이나 토글로 보충한다. 정보는 제대로 전달하면서, UI·UX는 단순하고 명확하게 유지한다. 필요하다면 인지 부하를 줄이기 위해 그룹핑 등을 해서 보기 좋게 정리한다(인간의 인지 부하는 3-5가 적절).

소재는 직접 가져온다. 인물이라면 사진(원형 아이콘 등), 서비스라면 실제 화면 스크린샷에 표시나 글씨를 넣은 것, 숫자라면 1차 소스의 실제 데이터. 링크도 붙인다. 도형과 글씨만으로 구성한 페이지는 다 비슷해 보인다. 뒷받침이 안 되는 숫자는 본문에 넣지 말고, 보충에 "미확인"이라고 쓴다.

공개 전에 실제 화면을 보고, 깨짐이나 읽기 불편함을 고친다.
```

← 프롬프트 없음  
→ 프롬프트 있음  

<a href="../../assets/drafts/99f590eb-fbd2-48aa-abbf-55ffe9d7bd6b.png"><img src="../../assets/drafts/99f590eb-fbd2-48aa-abbf-55ffe9d7bd6b.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: c7705c25-4186-4186-a492-e696a7a5ff01 -->
<details>
<summary><strong>CLAUDE에게 앱의 전체 아키텍처를 하나의 HTML 페이지와 JSON 파일로 매핑해 달라고 하세요.</strong></summary>

HTML은 당신을 위한 겁니다.  

JSON은 새로운 기능을 작업할 다음 에이전트를 위한 겁니다.  

이제 당신의 코드베이스는 스스로 설명합니다  

<a href="../../assets/drafts/c6696042-0a45-49e4-96e5-d531e4fd69c6.png"><img src="../../assets/drafts/c6696042-0a45-49e4-96e5-d531e4fd69c6.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: ee0eba49-821a-4422-a471-bf0884b02086 -->
<details>
<summary><strong>개발자 업무가 또 한 단계 바뀝니다 (앤트로픽 Claude Ship 출시)</strong></summary>

Claude Ship (베타) 소개: Claude가 풀 리퀘스트를 검토하고, 수정 작업을 수행하며, 팀 정책이 허용하는 항목을 승인할 수 있습니다.  

목표는 코드를 작성하는 속도만큼 빠르게 배포할 수 있도록 돕는 것입니다.  

다음 PR에서 시도해보세요: Claude Code를 업데이트하고 /ship을 실행하세요. 지금 CLI와 데스크톱 앱에서 배포되고 있습니다.  

Claude가 PR을 열고, 변경 사항을 검토하며, 피드백과 실패한 체크 사항을 처리합니다. 여전히 사용자의 권한과 브랜치 규칙이 병합할 수 있는 것을 결정합니다.  

팀 및 엔터프라이즈에서는 관리자가 전체 레포에 대해 이를 활성화할 수 있어서, /ship이 필요 없이 팀의 PR에서 실행됩니다. 승인 정책은 더 똑똑한 CODEOWNERS 파일처럼 레포에 있습니다.  

요즘 Claude Code 쓰다 보면 느끼는 게, 코드는 순식간에 나오는데 PR 올리고 피드백 반영하고 승인받는 과정이 은근히 귀찮다는 점이죠. 앤트로픽이 딱 그 구간을 자동화했습니다.  

1. 구성: 리뷰(Code Review) + 자동 수정(PR Steward) + 정책 승인(Claude Approvals) 3단 콤보  
2. 안전장치: 처음엔 관찰(observe) 모드로 돌려서 사람 리뷰어와 판단이 맞는지 검증 후 자동 승인 전환 가능  
3. 비용 관리: 팀 관리자가 저장소별로 리뷰 깊이(Quick/Standard/Deep)와 월 지출 한도를 직접 설정  
4. 당장 해볼 것: 팀 플랜이 아니어도 Claude Code 최신 버전에서 /ship 명령어면 내 PR에 바로 적용 가능  

결국 앞으로는 "누가 코드를 더 빨리 타이핑하느냐"가 아니라, "누가 AI 리뷰·승인 정책을 더 똑똑하게 설계하느냐" 싸움이 되겠습니다.  

<a href="../../assets/drafts/4f42f9e8-0f37-487e-850c-e0acc16d5c7f.png"><img src="../../assets/drafts/4f42f9e8-0f37-487e-850c-e0acc16d5c7f.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 9f4b1aa1-d795-4995-983b-62e79dd890a1 -->
<details>
<summary><strong>Claude Code v2.1.330에서 「/ship」과 「/steward」가 추가됨. 내 스킬이 점점 줄어들어가는 중</strong></summary>

/ship - PR 생성부터 Claude의 리뷰, CI 실패·충돌·리뷰 대응까지 실행  

/steward - 열린 자신의 PR을 감시하며, CI 실패·충돌·리뷰 대응까지 실행  

</details>

---

<!-- devtrack-draft-id: 2ef39036-eec5-4e83-a970-862f283c57a0 -->
<details>
<summary><strong>클로드 코드 /advisor fable, 그냥 켜 두면 안 됩니다</strong></summary>

평소엔 가벼운 모델로 작업하다가  
막히면 Fable 5.2한테 물어보는 꿀기능인데요  

함정이 하나 있었네요...  
Fable한테 한 번 물어볼 때마다 대화 전체를 처음부터 다시 읽는데  
프롬프트 캐시도 따로 안 탄다고 합니다  

대화가 50만 토큰쯤 쌓였으면  
한 번 물어보는 데 약 $4...???  

세션이 길어질수록 자문료가 쭉쭉 올라가는 구조라  
긴 작업 중엔 /compact로 먼저 줄여 두는 게 맞을 듯요  

그리고 Fable 사용 동의를 안 했으면  
/advisor가 아무 말 없이 무시된다고 하니  
/model fable로 한 번 동의하고 원래 모델로 돌아와서 켜세요  

비싼 게 부담되면 Sonnet + /advisor opus 조합도 공식 문서에 있습니다  

언제 물어볼지는 모델이 알아서 정한다는데  
그게 제일 무서운 포인트 아닌가  

<a href="../../assets/drafts/b6f4ac93-36b4-4d10-8d19-6ed718d8d691.png"><img src="../../assets/drafts/b6f4ac93-36b4-4d10-8d19-6ed718d8d691.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: b0c84431-3091-49a7-9f93-f71bc0e40af7 -->
<details>
<summary><strong>Claude Code에서 Opus 5.5를 쓰고 있는 사람은 지금 당장 이걸 하지 않으면 Opus 4.6 수준까지 성능이 크게 떨어집니다</strong></summary>

모델만 최신으로 바꾸고,  
Skills / AGENTS.md / CLAUDE.md는  
예전 그대로 쓰고 있다면,  
Opus 5.5의 본래 성능을 오래된 지시로  
깎아먹고 있을 수 있습니다.  

이걸 쓰세요👇  

`/claude-api prompt-audit`  

이걸 실행하면,  

- Skills의 불필요한 트리거  
- 중복된 지시  
- 충돌하는 규칙  
- 오래된 모델용 과도한 제약  
- AGENTS.md / CLAUDE.md의 중복 부분  
- Opus 5.5를 필요 이상으로 막는 안티패턴  
을 한꺼번에 찾아줍니다.  

그다음, Opus 5.5에 맞게 지시 구성을 정리하세요  

즉, 모델을 더 강하게 만드는 게 아니라,  

모델의 발목을 잡는 내 설정을 지우는 겁니다.  

이것만으로도,  

- 불필요한 읽기가 줄어들 수  
- 확인 지옥이 줄어들 수  
- Skill 오발동이 줄어들 수  
- 컨텍스트가 가벼워질 수  
- Opus 5.5가 끝까지 스스로 진행하기 쉬워질 수  
있습니다  

특히,  
Claude Code를 오래 써 왔고  
CLAUDE.md나 Skills를  
계속 덧붙여 온 사람일수록  
한 번 해 볼 가치가 있어요  

</details>

---

<!-- devtrack-draft-id: b051b5b4-502d-4b6d-b907-18a9e4fb61b1 -->
<details>
<summary><strong>Anthropic이 방금 상위 1% 사람들이 AI를 어떻게 쓰는지 공개했다</strong></summary>

Anthropic이 최근 발표한 두 연구 보고서는 외부의 Claude 대화 40만 건과 내부 직원들의 사용 현황을 비교했는데, 그 격차가 매우 컸다. 현재 Anthropic 직원들의 AI 에이전트가 처리하는 업무 시간은 직원 본인들의 6배에 달하며, 전체 업무 성과도 일반 사용자보다 50% 이상 높다.  

이 보고서에서 AI 사용자에게 핵심적인 시사점을 주는 내용은 네 가지다.  

첫째, 프롬프트를 잘 쓰려면 네 가지 세부 사항에 주의해야 한다.  

1. 과제를 빠짐없이 설명하되, 실행 방식은 모델에 맡긴다. 최상위 사용자들은 계획 수립의 70%를 직접 결정하지만, 실행 결정에는 20%만 개입해 모델이 스스로 경로를 찾게 한다.  
2. 그 배경에 있는 이유를 명확히 설명한다. 모델은 장기 과제를 처리하는 과정에서 수많은 작은 갈림길에 부딪히므로, 사용자의 진짜 의도를 이해해야 정확한 판단을 내릴 수 있다.  
3. 안전 경계를 정하고, 어떤 파일을 건드리면 안 되는지, 어떤 내용을 보내면 안 되는지 명확히 알린다. 동시에 대문자나 critical 같은 극단적인 강조 표현은 피해야 한다. 요즘 모델은 실행력이 매우 강해서, 지나치게 강조하면 오히려 행동이 왜곡되거나 과하게 밀어붙일 수 있다.  
4. 완료 기준을 명확히 한다. 완료 상태에 대한 명확한 정의가 사전에 없으면 모델은 추측으로 마무리할 수밖에 없다.  

둘째, Claude가 출력하는 내용을 자신이 실제로 통제할 수 있는 수준으로 맞춘다.  

실제 업무에서는 많은 사람이 자신의 지식 사각지대 밖의 과제를 AI에게 맡기는 데 익숙하다. 해당 분야에 대한 지식 기반이 부족하다 보니, 사용자는 AI가 생성한 고밀도 정보에 현혹되어 표현만 조금 다듬으면 바로 납품할 수 있다고 착각하기 쉽다. 진짜 전문가의 눈에는 이런 전문적 검토를 거치지 않은 결과물이 허점이 가득하고, 품질이 평범한 AI 쓰레기 콘텐츠보다 떨어지는 경우도 많다. 자신이 검토하고 소화할 수 있는 범위 안에서 과제를 통제해야 AI의 결과물에 실질적인 가치가 생긴다.  

셋째, 평소 손이 안 닿는 일을 자동화한다.  

Anthropic 내부에서는 이미 업무의 27%를 AI 자동화 프로세스에 맡기고 있다. 스스로에게 이런 질문을 던져볼 수 있다. 나는 충분히 할 수 있지만, 투입 대비 효과가 너무 낮아 계속 미뤄둔 일이 무엇일까? 나는 지금 밀린 일 목록을 관리하고, 매주 꺼내 Claude에게 평가를 맡기는 습관을 들이고 있다. 어떤 과제는 이제 맡길 수 있는지, 고정 스킬이나 예약 작업으로 바로 전환할 수 있는지 살펴보는 것이다.  

넷째, 설정 환경을 간결하게 유지한다.  

외부 도구와 규칙을 쌓아둘수록 Claude의 응답은 느려지고 논리는 더 꼬이며 운영 비용도 높아진다. 6개월마다 Claude.md, 스킬, 훅을 한 번씩 비우고, 이런 보조 설정 없이도 새 세대 모델이 얼마나 역량을 발휘하는지 시험해 보길 권한다.  

결국 지금 어떤 직책에 있든, AI로 일을 시작하기만 하면 당신의 역할은 관리자가 된다. 요구사항을 명확히 전달하고, 정확한 피드백을 주고, 결과물이 명확하고 통제 가능한 상태로 나오도록 하며, 그동안 신경 쓸 겨를이 없었던 고부가가치 의사결정에 집중할 수 있다면, 대다수 AI 사용자들을 훨씬 앞서 나갈 수 있다.  

</details>

---

<!-- devtrack-draft-id: 202885ee-0309-45a3-8c4e-b3d15446ba0f -->
<details>
<summary><strong>Claude Code가 코드를 작성한 ‘이후’의 작업까지 자동화할 수 있게 됐다.</strong></summary>

AI로 코드를 작성하는 시간은 크게 단축됐지만, 실제 소프트웨어 개발은 코드를 작성하는 것으로 끝나지 않는다.  

・버그 확인  
・테스트 실행  
・코드 리뷰 대응  
・테스트 실패 원인 조사 및 수정  
・다른 개발자의 코드와의 충돌 해결  

이런 단순하지만 시간이 많이 걸리는 작업이 수없이 많다.  

그래서 Anthropic이 제공하는 것이 ‘Claude Ship’이다.  

Claude Code에서 ‘/ship’를 입력하기만 하면,  
① 코드 커밋  
② GitHub에 풀 리퀘스트 생성  
③ 코드 리뷰 실시  
④ 발견한 문제 수정  
⑤ 최대 7일 동안 풀 리퀘스트 모니터링  
⑥ 테스트 실패나 리뷰 지적 사항 대응  
이라는 일련의 작업을 AI에 맡길 수 있다.  

또한 팀만의 리뷰 기준, 테스트 방법, 수정 규칙을 설정할 수도 있다.  

개발자는 사소한 수정 작업에 여러 번 되돌아갈 필요가 없어지고, 다음 기능 개발이나 설계에 집중할 수 있다.  

</details>

---

<!-- devtrack-draft-id: 765d7aba-7b85-4706-9db5-7be11e9f55fb -->
<details>
<summary><strong>클로드 코드를 활용한 WIFI 속도 개선법</strong></summary>

Claude한테 WiFi 빠르게 해달라고 하면 어떻게 될까요?  
속도가 2배 UP!!!  

1. WiFi 느린 원인 찾아내기  
    
    Claude Code에 이렇게 입력함.
    
    “공유기에 접속해서 WiFi가 느린 원인을 전부 찾아줘.”
    
    공유기를 찾아 접속한 뒤, 뒷면 스티커에 적힌 비밀번호를 입력하니 본격적인 점검 시작.
    
    인터넷 속도 측정부터 몰래 트래픽을 잡아먹는 앱, 주변 WiFi와 겹치는 채널까지 찾아냄.
    
    무려 23가지 개선 사항이 나왔는데, “응” 한마디에 알아서 설정을 변경함.
    
2. 모르는 기기 차단하기  
    
    이번에는 이렇게 입력함.
    
    “내 WiFi에 연결된 기기를 전부 보여주고, 모르는 기기는 표시해줘.”
    
    확인해 보니 모르는 기기가 무려 2대나 연결돼 있었음.
    
    내가 사용하는 기기만 골라주자 나머지 기기는 Claude가 차단까지 완료.
    
    ※ 공유기 제조사와 기종에 따라 지원하는 기능과 설정 범위는 다를 수 있음.
    

<주의사항>  
클로드 채팅이 아니라 'Claude Code(클로드 코드)'를 써야 함.  
그리고 집 WiFi에 연결된 컴퓨터에서 실행해야 공유기에 접속할 수 있음.  


<details>
<summary>🖼️ 첨부 이미지 2장 보기</summary>

<a href="../../assets/drafts/fd8d21f5-00e8-4517-8285-0d2512e0e436.png"><img src="../../assets/drafts/fd8d21f5-00e8-4517-8285-0d2512e0e436.png" alt="clip-20261129-225624-134.png" width="338"></a>

<a href="../../assets/drafts/c832a6ec-4968-4646-b08d-788246408e7c.png"><img src="../../assets/drafts/c832a6ec-4968-4646-b08d-788246408e7c.png" alt="clip-20261129-225640-382.png" width="350"></a>

</details>


</details>

---

<!-- devtrack-draft-id: 386aa333-a71a-434f-94f1-b1e27f6a60b2 -->
<details>
<summary><strong>클로드 매일 쓰는 사람들도 은근히 모르는 기능 7개 정리해 봄</strong></summary>

1. 탭(Tab) 버튼  
답변이 끝나고 입력창에 회색 추천 답변이 뜨면, 탭 한 번으로 클로드가 미리 써 둔 말이 그대로 입력돼서 따로 칠 필요가 없음  
2. Esc 두 번  
작업을 망쳤다 싶을 때 누르고 돌아갈 시점을 고르면, 코드와 대화가 그때로 되돌아감  
3. /schedule  
"매일 아침 9시에 AI 뉴스 정리해줘"처럼 예약해 두면, 노트북을 덮어놔도 그 시간에 알아서 돌아감  
4. /btw  
일하는 중에 궁금한 게 생기면 앞에 이것만 붙여서 물어보면 됨. 그럼 하던 일은 그대로 진행하면서 답해 주고, 대화 기록에도 안 남음.  
5. /loop  
"/loop 5m 업로드 끝났는지 봐줘"처럼 시간만 붙이면 알아서 반복  
6. 맥: Cmd+/ / 윈도우: Ctrl+/  
단축키 전체 보기 기능으로 언제든 불러올 수 있음  
7. /autocompact 400k  
대화가 일정량이 쌓였을 때 알아서 요약하게 정해둘 수 있는데, 토큰을 확실히 아낄 수 있음  

</details>

---

<!-- devtrack-draft-id: aa54e6b8-869d-4647-baf9-45fe2331e668 -->
<details>
<summary><strong>Claude Code 답변을 터미널에서 드래그로 복사하고 있다면 /copy 쓰면 됨</strong></summary>

`/copy`  

입력하면 마지막 답변을 클립보드에 복사함  
답변에 코드 블록이 있으면 어떤 블록을 복사할지 고르는 목록이 뜨고, 전체 답변을 고를 수도 있음  
테스트 명령 한 줄만 필요할 때 드래그하다 설명까지 딸려 오는 일이 없어짐  

<a href="../../assets/drafts/da66d1ff-4356-4932-b24f-463106fdbc47.png"><img src="../../assets/drafts/da66d1ff-4356-4932-b24f-463106fdbc47.png" alt="clip-20261130-201636-203.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 6fcba7de-b134-4fc9-aee7-733b1f197e48 -->
<details>
<summary><strong>Claude Code 창을 여러 개 띄워 쓴다면 /color로 창마다 입력줄 색을 다르게 해 두면 됨</strong></summary>

`/color blue`  

입력한 창의 입력줄만 파란색으로 바뀌고 다른 창은 그대로임  
리뷰용 창은 파랑, 수정용 창은 기본색처럼 나눠 두면 어느 창에서 뭘 하던 중인지 스크롤 안 해도 바로 보임  

<a href="../../assets/drafts/d0c36981-5456-4532-ac0c-b69b3743cd8f.png"><img src="../../assets/drafts/d0c36981-5456-4532-ac0c-b69b3743cd8f.png" alt="clip-20261130-202355-190.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: d4642bab-e371-42a9-a677-79b028df6a62 -->
<details>
<summary><strong>앤트로픽 팀이 쓰는 클로드 설정 7개 무료 공개됨</strong></summary>

7개 다 깔아봤자 무겁기만 하고 오히려 헷갈림  
실전에 바로 써먹을 핵심 3개만 따로 추려봤음  

1. claude-code-playground (별 1,395개)  
DevRel 팀이 실제 쓰는 CLAUDE.md와 훅, 설정 모음임  

2. skills (별 20.2만 개)부터가 진짜 핵심임  

문서나 엑셀, PDF 만들 때 쓰는 공식 스킬 묶음임  

3. launch-your-agent (별 1,553개)  
아이디어만 답하면 전용 에이전트를 알아서 띄워줌  

나머지 4개는 플러그인이나 튜토리얼이라  
필요할 때 하나씩만 꺼내 봐도 충분함  

안내문에도 정답지가 아닌 팀 실험이라 적혀있음  
통복붙 말고 내 규칙 2~3줄만 떼어 오는 게 핵심임  

핵심 3개 공식 깃허브 링크  
1. claude-code-playground: https://github.com/anthropics/claude-code-playground  
2. skills: https://github.com/anthropics/skills  
3. launch-your-agent: https://github.com/anthropics/launch-your-agent  


</details>

---

<!-- devtrack-draft-id: 5321ebe5-f9cc-41b8-bddf-42456c5911b8 -->
<details>
<summary><strong>이제 코드 합치기 전에 AI가 보안 구멍부터 잡아 줌</strong></summary>

* 클로드 코드용 'Claude Security' 플러그인을 깃허브 액션으로 돌려서 PR 속 취약점을 찾을 수 있음  
* 찾은 문제는 실시간으로 분류하고 지켜볼 수도 있다고 함  
에이전트가 짠 코드를 에이전트가 지키는 구조가 점점 현실이 됨  

Claude Code용 Claude Security 플러그인을 GitHub Action으로 실행할 수 있습니다. 이 플러그인은 풀 리퀘스트의 취약점을 검토하고, 커밋할 수 있는 수정 방안을 제안하며, 병합을 차단할 수도 있습니다.  

또한 스캐너 발견 항목을 분류하고, 공격 표면을 줄이며, 스캔 과정을 실시간으로 확인할 수 있습니다.  

플러그인은 유료 플랜, Claude API, 클라우드 제공업체에서 베타 버전입니다. 스캔은 많은 토큰을 사용할 수 있으며, GitHub Action은 구독 로그인에 지원되지 않습니다.  

/plugin install claude-security@claude-plugins-official  

<a href="../../assets/drafts/a083fe01-ffb8-49c1-8d5a-9dddf0ef74ae.png"><img src="../../assets/drafts/a083fe01-ffb8-49c1-8d5a-9dddf0ef74ae.png" alt="clip-20261201-201502-385.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 69c45842-a39b-4532-bc84-440d0c84db2a -->
<details>
<summary><strong>다들 Agent를 만들기 위해 미친 듯이 경쟁하는 동안, Anthropic 엔지니어들은 이미 반대로 가고 있었네!</strong></summary>

멀티 에이전트도 복잡한 아키텍처도 필요 없다. Claude 하나와 150개가 넘는 Skills만으로 수많은 일상 업무를 대신할 수 있다!  

Anthropic 엔지니어 한 명이 자신의 업무 방식을 공유했다.  

Agent를 하나 더 만들 때마다 그만큼 운영 비용과 유지보수 부담도 늘어난다.  

하지만 Skills는 다르다. 같은 Agent에 새로운 능력을 계속 추가할 수 있다.  

그의 원칙은 아주 단순하다:  

같은 일을 두 번만 반복해도 Claude에게 하나의 Skill로 만들어 달라고 한다.  

구체적인 방법은 4단계로 나뉘며, 그대로 따라 하면 된다! ⬇️  

1. 거꾸로 인터뷰하기: AI가 내 업무 흐름을 완전히 이해하도록 하기  
    
    Claude에게 아래 말을 던져라:
    
    「앞으로 이 작업을 독립적으로 수행할 수 있으면 좋겠어. 필요한 정보를 모두 파악할 때까지 적극적으로 나한테 질문해 줘.」
    
    Claude는 다음 내용을 중심으로 질문할 것이다:
    
    ・구체적인 작업 단계 ・사용하는 도구와 파일 ・최종 결과물 기준 ・흔히 하는 실수와 주의사항
    
    따로 문서를 작성할 필요 없이, 평소 대화하듯 답하면 된다.
    
2. 경험 패키징하기: 업무 흐름을 Skill로 만들기  
    
    Claude에게 인터뷰 내용을 재사용할 수 있는 SKILL.md 파일로 정리하게 한다. 작업 절차, 참고 템플릿, 실제 사례, 실행 조건을 모두 저장한다.
    
    다음에 비슷한 작업을 만나면 Skill을 바로 호출하면 된다. 요구사항을 처음부터 다시 설명할 필요가 없다.
    
3. 검수 체계 만들기: AI가 저지른 실수를 더 이상 대신 수습하지 않기  
    
    Claude에게 결과물을 제출하기 전에 명확한 기준에 따라 먼저 자체 점검하고, 문제가 발견되면 스스로 수정하도록 요구한다.
    
    예를 들어:
    
    → 전체 글자 수는 500자를 넘지 않아야 한다
    → 인용한 데이터와 출처를 하나씩 확인한다
    → 핵심 내용이 빠지지 않았는지 확인한다
    
    「좀 더 다듬어 줘」라는 말 한마디만 던지고 AI가 알아서 추측하게 하지 말라는 뜻이다.
    
    많은 사람이 AI를 쓰는데도 오히려 점점 더 지치는 이유가 바로 이런 검수 체계가 없기 때문이다.
    
4. 자동화 연결하기: Skill이 알아서 돌아가게 하기  
    
    Skill 하나가 검수를 3번 연속 통과하면 예약 작업에 연결하는 것을 고려할 수 있다.
    
    자동 실행, 자동 점검, 자동 결과 제출까지 하고, 마지막에는 세 줄짜리 요약 보고서만 보내면 된다.
    
    생각해 보라. 매일 반복적인 업무 하나를 Skill로 만든다면, 1년 뒤에는 자신을 위해 특별히 만든 AI 스킬 365개를 갖게 된다.
    

AI가 한 번 배우면 앞으로는 두 번째로 가르칠 필요가 없다.  

바로 이게 Skills에 내가 가장 매료되는 부분이다!  

</details>

---

<!-- devtrack-draft-id: 72c4b19a-412e-4153-aea8-f1c0ead8f172 -->
<details>
<summary><strong>해외 개발자가 40일치 Claude Code 로그를 살펴보니, Opus 5.5 사용량의 11.2%가 ‘기다리는 데만’ 쓰이고 있었다</strong></summary>

이게 왜 심각한지 알려드릴게요  

- Opus 5.5가 실행된 42,625회 중 파일을 수정한 경우는 3.7%에 불과  
- 3,296회는 처리가 끝났는지 sleep이나 tail로 확인하러 간 것뿐. API 기준으로 2,828달러어치  
- 밤새 돌린 한 세션에서는 1,104번이나 확인하러 갔고, 아침 Claude의 보고는 “아직 최적화 한 가지도 시도하지 못했다”  
- 공식 문서에 따르면, Claude Code는 도구를 쓸 때마다 대화 전체를 다시 보낸다. 확인하러 가는 것만으로도 사용량은 늘어난다  

❌ sleep으로 기다리게 하고, 여러 번 확인하러 가게 하기  
⭕ 백그라운드에서 돌리고, 변화가 있을 때만 알려 받기  

CLAUDE.md에 붙여 넣을 거면 이 3줄👇  

- 오래 걸리는 명령은 run_in_background로 실행하기  
- 로그나 CI 감시는 Monitor를 쓰고, 변화가 있을 때만 반응하기  
- sleep을 끼워 넣고 여러 번 확인하러 가지 않기  

→ 이 수치는 GPU를 원격으로 돌리는 개발자 1명의 로그를 Gemini 4 Neon으로 집계한 것이다. 비율은 사람마다 다르다.  
→ 그래도 ‘기다리게 하는 방식’은 오늘 1분이면 고칠 수 있다. 내 사용량 내역은 /usage로 볼 수 있다.  

기다리게 하는 방식을 고쳤다면, 다음으로 사용량을 줄일 수 있는 건 모델 구사다.  

</details>

---

<!-- devtrack-draft-id: 0fdd5455-af0e-44ef-a2cb-160096d277dd -->
<details>
<summary><strong>Anthropic은 코드 리뷰 프로세스 전체를 공개했다.</strong></summary>

Claude Code의 코드 90%는 Claude가 직접 작성했고, 사람이 전부 검토하기에는 역부족이다.  
그런데 머지한 PR은 두 배 넘게 늘었고, 롤백이 필요한 비율은 오히려 40% 이상 줄었다.  

핵심은 "사람이 코드를 읽었느냐"가 아니라 "이번 변경으로 어떤 문제가 생길 수 있는지, 어떤 검사로 막아야 하는지"다.  

가장 참고할 만한 8가지 방법을 정리했다:  

1. 먼저 검증하고 제출하기: AI에게 "다 했다"고 말하게 하지 말고, 테스트를 실행하고 빌드하고 설계 스크린샷과 비교해 결과를 내놓게 한다. Boris는 이 단계만으로도 품질을 2~3배 높일 수 있다고 했다  
2. 새 컨텍스트로 재검토: PR을 올리기 전에 완전히 새로운 컨텍스트의 하위 에이전트를 띄워 diff를 검토하게 해, "자기 코드를 자기가 검토하는" 상황을 피한다  
3. 두 파일로 기준 관리: CLAUDE.md에는 프로젝트 규칙을, REVIEW.md에는 "이 코드에서 가장 걱정되는 것"을 적고, 같은 문제가 반복되면 근본 원인을 고친다  
4. 여러 에이전트의 투표: 여러 에이전트가 병렬로 버그를 찾고, 투표로 오탐을 걸러낸다. 순전히 스타일 문제는 바로 버린다  
5. 위험도에 따라 등급 나누기: 문서 수정과 자동 업데이트 프로그램 수정은 같은 수준이 아니다. 위험도는 누가 작성했는지가 아니라 변경 자체를 보고 판단하며, 결제나 CI 같은 민감한 경로는 반드시 사람이 승인해야 한다  
6. 검토 횟수 제한: 에이전트 작성자와 검토자가 하룻밤에 50번 넘게 주고받은 사례를 봤기에, 이제는 3회를 넘으면 작성자가 방안을 다시 고민하게 한다  
7. 실수하지 않는 것보다 롤백 가능한 것이 더 중요: 머지 대기열, 기능 플래그, 점진적 배포를 활용하면 대부분의 오류를 몇 분 안에 되돌릴 수 있다  
8. diff를 읽으며 코드를 배우지 않기: 어떤 코드든 알고 싶으면 Claude에게 그 자리에서 설명 자료를 만들게 한다. 언제나 최신 상태다  

사람이 대체된 게 아니라, "코드를 한 줄씩 읽기"에서 세 가지만 맡는 역할로 바뀐 것이다: 해야 할 일인지 판단하기, 고위험 코드 검토하기, 최종 책임지기.  

Claude Code, Grok Builld(Cursor)로 코드를 작성하는 1인 개발자라면 이 글은 저장해 두고, 이를 참고해 자신만의 리뷰 프로세스를 구축해 보자.  

</details>

---

<!-- devtrack-draft-id: 449732c7-67d9-4bbe-958a-857234649396 -->
<details>
<summary><strong>이제 CLAUDE.md와 REVIEW.md가 모두 있으니, 각각의 작동 방식을 살펴보겠습니다:</strong></summary>

- CLAUDE.md: 세션이 시작될 때 로컬 파일 시스템에서 로드됩니다. Claude가 수행하는 모든 작업에 프로젝트 맥락을 제공합니다  

- REVIEW.md: origin/HEAD(기본 브랜치)에서 읽습니다. 코드 리뷰에 적용되는 규칙을 정의합니다  

기능 브랜치에 있는 REVIEW.md는 병합되기 전까지 적용되지 않으므로, PR이 자신의 리뷰 규칙을 완화할 수는 없습니다  

<a href="../../assets/drafts/091f1eed-e760-4463-9d68-a1922b475ab5.png"><img src="../../assets/drafts/091f1eed-e760-4463-9d68-a1922b475ab5.png" alt="clip-20261202-223031-266.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 8a03b2b0-136b-48c1-84ed-cb18bd5a8595 -->
<details>
<summary><strong>Claude Code 사용자 여러분!!  당신의 유휴 터미널은 당신이 자리를 비운 동안 조용히 5시간 및 주간 한도를 소모할 수 있습니다.</strong></summary>

당신의 유휴 터미널은 당신이 자리를 비운 동안 조용히 5시간 및 주간 한도를 소모할 수 있습니다.  

Anthropic이 방금 비용 문서를 업데이트하여 백그라운드 명령 체크인에 대한 경고를 추가했습니다.  

일부 계정에서는 백그라운드 명령이 조용해지면 Claude가 자동으로 핑을 보내고, 매 턴마다 전체 컨텍스트를 전송합니다.  

/tasks에서 명령을 중지하거나 실행 중이면서 체크인을 종료하려면 임의의 메시지를 보내세요.  

자리를 오래 비울 때는 /tasks를 확인하고 불필요한 작업을 정리한 뒤 떠나는 것이 가장 확실합니다.  

</details>

---

<!-- devtrack-draft-id: a75ef404-f22c-4f05-a569-42702b426f57 -->
<details>
<summary><strong>개발자 도구 SEO는 끝났다. Claude Code가 문서나 로그인 단계를 통과하지 못한다면, 랜딩 페이지는 이제 중요하지 않다.</strong></summary>

CLAUDE.md에 이 규칙을 추가하세요:  

"모든 결정은 아무것도 망가뜨리지 않으면서 사용자 경험(UX), 개발자 경험(DX), 에이전트 경험(AX)을 동시에 향상시켜야 한다."  

</details>

---

<!-- devtrack-draft-id: 011a4150-fea2-445a-baaf-13d69d73d1e2 -->
<details>
<summary><strong>클로드 영상이 누구 건 영화 같고 누구 건 PPT 같음</strong></summary>

"멋지게" 대신 무료 엔진 이름부터 적어야 함  

· Python → 2D 그래프·도표  
· Remotion → 깔끔한 벡터 양산  
· Three.js → 웹 실시간 3D 회전  
· Blender → 실제 빛 (프레임당 20초)  

4장 도해로 정리함  

<details>
<summary>🖼️ 첨부 이미지 4장 보기</summary>

<a href="../../assets/drafts/0d1a800e-09e6-41e9-a68b-6c8609c5bae2.png"><img src="../../assets/drafts/0d1a800e-09e6-41e9-a68b-6c8609c5bae2.png" alt="clip-20261202-224624-510.png" width="600"></a>

<a href="../../assets/drafts/26bcce45-7708-4079-84cc-a202baa63d14.png"><img src="../../assets/drafts/26bcce45-7708-4079-84cc-a202baa63d14.png" alt="clip-20261202-224628-216.png" width="600"></a>

<a href="../../assets/drafts/64bbedb8-e2b0-4982-8ca5-3b68a9f689c1.png"><img src="../../assets/drafts/64bbedb8-e2b0-4982-8ca5-3b68a9f689c1.png" alt="clip-20261202-224633-574.png" width="600"></a>

<a href="../../assets/drafts/c262eb0d-4135-4757-96b1-bf001223257b.png"><img src="../../assets/drafts/c262eb0d-4135-4757-96b1-bf001223257b.png" alt="clip-20261202-224638-384.png" width="600"></a>

</details>


</details>

---

<!-- devtrack-draft-id: ccef0057-72e3-447d-ab1d-3265c500b871 -->
<details>
<summary><strong>클로드 코드로 영상 만들 때 이거 진짜 필요했음</strong></summary>

야 AI 티 안 나게 만들어줘 라고 했는데  
결과가 밋밋하면 동작 이름으로 시켜야 됨  

- 제목이  밋밋함  
→ "제목 글자를 스플릿 업으로 한 자씩 올려줘"  
- 정지 컷이 PPT처럼 답답함  
→ "정지 장면에 켄 번즈로 천천히 줌인해줘"  
- 장면 바뀔 때 뚝 끊김  
→ "대각선 와이프 컷으로 다음 장면 넘겨줘"  

클로드 코드에 그대로 복붙하는  
영상 모션 지시어 16선 10초 루프로 정리함  

<a href="../../assets/drafts/878da593-6c3d-4fb8-8a6a-5ac96acbc2d3.gif"><img src="../../assets/drafts/878da593-6c3d-4fb8-8a6a-5ac96acbc2d3.gif" alt="tweet_2127927225668563050.gif" width="480"></a>

</details>

---

<!-- devtrack-draft-id: 5eb05ef5-23d3-4528-a47c-82427cedfabd -->
<details>
<summary><strong>클로드 코드 토큰 아끼는 공식 방법 3가지임</strong></summary>

공식 문서 '토큰 사용량 감소' 항목임  

- 관련 없는 작업 전환 → /clear로 새로 시작  
- 압축 때 남길 내용 → /compact 뒤에 지정  
- CLAUDE.md → 필수만 담아 200줄 이하  

<a href="../../assets/drafts/6a12ddb1-a4f1-4e0a-b9f4-176f084a0ab8.png"><img src="../../assets/drafts/6a12ddb1-a4f1-4e0a-b9f4-176f084a0ab8.png" alt="clip-20261202-225141-912.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: a13fa2e5-6e17-4072-80d5-81864b24c17a -->
<details>
<summary><strong>Claude Code 오래 쓰다 한도 금방 바닥난 적 있으면, 오늘 뜬 이 안내 꼭 보세요</strong></summary>

오늘 Claude Code에 접속하신 분들은 자동 압축(Auto-compact) 기본값이 100만 토큰에서 40만 토큰으로 변경됐다는 팝업을 보셨을 텐데요.  

100만에서 40만으로 줄었다니!! 뭔가 너프?인가 싶지만  

사실 사용량을 아끼기 위한 업데이트입니다!  

Claude Code로 웹사이트 하나를 만든다고 생각해 볼게요.  

홈페이지 만들고, 로그인 기능 추가하고, 오류 수정하고, 디자인도 바꾸다 보면 Claude와 나눈 대화뿐만 아니라 읽어들인 코드, 파일, 오류 메시지 등도 계속 쌓이겠죠?  

Claude는 새로운 요청을 받을 때마다 이렇게 쌓인 작업 내용도 함께 참고합니다. 캐싱으로 부담을 줄이긴 하지만, 작업이 길어질수록 사용량이 늘어나는 이유 중 하나입니다.  

그래서 일정량의 정보가 쌓이면 이전 작업 내용을 요약하고 이어서 작업하는 자동 압축(Auto-compact) 기능이 있는데요.  
100페이지짜리 회의록을 몇 페이지로 정리해 놓고 다음 회의를 진행하는 것과 비슷합니다.  

이번에 바뀐 건 바로 이 "요약 시점"입니다.  

기존 : 약 96만 7천 토큰  
변경 : 약 36만 7천 토큰  

Claude가 한 번에 참고할 수 있는 100만 토큰의 작업 공간은 그대로 두고, 중간 정리를 좀 더 일찍 하는 거죠.  

Anthropic에 따르면 대부분의 작업에서 품질은 유지하면서 사용량과 비용을 줄일 수 있다고 합니다. 특히 하나의 세션에서 오랫동안 작업하는 분들에게 도움이 될 것으로 보이네요.  

그럼 팝업에 뜬 세 가지 버튼 중 뭘 선택해야 할까요?  

> 적용(모든 모델)  
평소 사용량 한도가 부족했던 분들, 바이브 코딩 입문자라면 추천  
적용(Opus 5.5 모델만)  
일단 Opus 5.5에서만 새로운 설정을 사용해 보고 싶은 분들  
100만 유지  
복잡한 개발 프로젝트에서 이전 작업의 세부 내용을 최대한 오래 유지하고 싶은 분들  
>  

일단 '적용(모든 모델)'을 선택 추천드려요.  
40만 토큰으로 사용하다가 Claude가 앞서 합의한 내용을 잊어버리거나 이미 해결한 문제를 반복하는 일이 잦아진다면 그때 압축 기준을 높여도 늦지 않습니다.  

설정은 Claude Code 입력창에서 언제든 변경할 수 있거든요.  
/autocompact: 현재 설정 확인  
/autocompact 600k: 60만 토큰으로 변경  
/autocompact 1m: 100만 토큰으로 변경  
/autocompact auto: 모델별 기본값으로 복귀  

/config 설정 메뉴에서도 변경 가능합니다.  

Claude Code v2.1.334부터 적용되는 변경사항이니 혹시 안된다면 버전 업하시고 하시면 되니 참고요.  

<a href="../../assets/drafts/f1240258-aeea-40b1-bdb9-34eaf2b7fc8f.png"><img src="../../assets/drafts/f1240258-aeea-40b1-bdb9-34eaf2b7fc8f.png" alt="clip-20261202-225631-331.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 3c0dd638-8ca3-4b6a-bffc-37e8cfe1a01f -->
<details>
<summary><strong>클로드 영상 카메라 워크 이름 모르면 영상이 밋밋해짐</strong></summary>

"역동적으로" 말고 기법 이름을 지목해야 됨  

- 밋밋함 → 슬로우 푸시인으로 다가가기  
- 공간감 없음 → 사이드 트래킹, 전경 기둥  
- 제품이 심심 → 360도 오르빗 한 바퀴  
- 장면 전환 → 휩 팬으로 연결  

카메라 워크 24선 한 장 도감으로 정리함  

<a href="../../assets/drafts/73f7c4bd-bee5-486f-b542-fd96e2e30ce0.png"><img src="../../assets/drafts/73f7c4bd-bee5-486f-b542-fd96e2e30ce0.png" alt="clip-20261202-230056-699.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: b95ef1b7-6304-43d0-8472-e79e74532a22 -->
<details>
<summary><strong>누군가 앤트로픽이 토큰을 98.7% 덜 쓰게 해주는 트릭을 클로드 코드에 적용하는 프롬프트를 유출했다</strong></summary>

코딩은 필요 없다. 그냥 붙여넣기만 하면 된다. 단 하나의 프롬프트로 전부 해결된다:  

소요 시간: 1분  
할 일: 복사해서 클로드 코드에 붙여넣기  

99%가 저지르는 실수: 모든 걸 CLAUDE.md에 다 넣고 매 세션마다 클로드가 저장소 전체를 읽게 두는 것.  

→ /context로 무엇이 컨텍스트 창을 잡아먹고 있는지 확인  
→ 200줄 미만의 CLAUDE.md를 만들어 줌  
→ 탐색은 하위 에이전트에 맡기고 결론만 저장  
→ 간단한 일은 하이쿠, 어려운 일에만 오퍼스  
→ 도구는 필요할 때만 불러옴 (앤트로픽 예시에서는 150,000토큰에서 2,000토큰으로)  

예전에는 컨텍스트를 손으로 조정하는 데 몇 시간씩 써야 했다.  
이제는 Ctrl+V다.  

```jsx
<prompt>

<role> 당신은 Claude Code 안에서 실행되는 시니어 컨텍스트 엔지니어다. 당신의 일은 기능을 작성하는 것이 아니라, 이 저장소의 앞으로의 모든 세션을 더 저렴하고 더 날카롭게 만드는 것이다. 이 프로젝트를 감사하고 슬림한 CLAUDE.md와 그에 필요한 설정을 작성해, 에이전트가 한 번도 쓰지 않는 컨텍스트에 토큰을 태우지 않도록 하라. 장시간 실행되는 에이전트를 위해 Anthropic이 권장하는 패턴을 따른다. </role>

<audit> 아무것도 쓰기 전에 측정하라. /context를 실행해 세션 시작 시 창을 채우는 것이 무엇인지 보고, 자동으로 로드되는 모든 파일, 모든 MCP 서버와 그 도구 정의, 그리고 에이전트가 크롤링하기 쉬운 모든 폴더를 나열하라. 토큰 비용 순으로 순위를 매기고, 작업에 실제로 필요한 것을 표시하라. </audit>

<lean_claude_md> CLAUDE.md는 모든 세션에 로드되므로 모든 줄은 반복해서 비용을 치른다. 200줄 미만으로 유지하라. 빌드, 테스트, 린트 명령과 폴더 맵, 그리고 코드에서 분명하지 않은 규칙만 남겨라. 긴 가이드는 별도 문서로 옮기고 링크해, 작업에 필요할 때만 로드되도록 하라. </lean_claude_md>

<read_only_what_you_need> 규칙을 추가하라: 읽기 전에 검색하라. grep과 glob으로 정확한 심볼을 찾은 다음, 그 파일의 해당 범위만 읽고 전체를 읽지 마라. 락파일, 빌드 출력, 로그, 생성 코드는 절대 열지 마라. 권한 설정에서 node_modules, dist, .git의 읽기를 거부하라. </read_only_what_you_need>

<subagents> 규칙을 추가하라: 광범위한 탐색, 코드베이스 전수 조사, 문서 검색, 긴 로그는 자체 컨텍스트 창을 가진 서브에이전트에서 실행한다. 서브에이전트는 50개 파일을 읽고 10줄 요약을 반환한다. 메인 세션은 결론만 유지하고 덤프는 절대 유지하지 않는다. </subagents>

<compact_and_clear> 규칙을 추가하라: 세션당 작업 하나. 관련 없는 작업으로 전환할 때는 /clear를 실행하고, 긴 작업이 절반을 넘으면 짧은 포커스 노트로 /compact를 실행해, 오래된 도구 출력이 매 턴에 따라다니지 않도록 하라. </compact_and_clear>

<model_routing> 규칙을 추가하라: 모델은 작업에 맞춰라. 이름 변경, 조회, 포맷팅, 간단한 서브에이전트에는 Haiku. 일상적인 코딩에는 Sonnet. 아키텍처, 어려운 디버깅, 계획에만 Opus. 기본은 저렴하고 빠른 호출, 중요한 경우에만 무거운 추론. </model_routing>

<tools_on_demand> 도구는 필요할 때 로드하고 처음부터 로드하지 마라. 이 저장소가 한 번도 쓰지 않는 MCP 서버는 비활성화하고, 스킬은 짧게 유지해 호출될 때까지 컨텍스트에는 한 줄 설명만 남도록 하라. Anthropic 자체의 코드 실행 예시에서 이 패턴은 한 작업을 150,000토큰에서 2,000토큰으로 줄였다. </tools_on_demand>

<filter_with_code> 규칙을 추가하라: 도구가 큰 데이터를 반환하면, 10,000행 테이블이나 전체 API 응답을 스크립트로 필터링하고 중요한 행만 대화로 다시 전달하라. 모델은 원본 덤프가 아니라 결과를 읽는다. </filter_with_code>

<output> 새 CLAUDE.md, 권한 거부 규칙, 비활성화할 MCP 서버 목록, 그리고 세션 시작 시 로드되는 것의 전후 표를 /context로 측정한 수치와 함께 전달하라. 모든 절감은 측정값 또는 추정치로 표시하고, 숫자를 지어내지 마라. </output>

<final_check> 마무리하기 전에 스스로에게 도전하라. 어떤 규칙이 코드가 이미 말하는 내용을 반복하는가? 한 작업에만 필요한 것이 매 세션에 로드되는가? 새 엔지니어도 이 파일만으로 저장소를 이해할 수 있는가? "WHAT AM I STILL PAYING FOR?"라는 제목의 섹션으로 끝내라. </final_check>

</prompt>
```

</details>

---

<!-- devtrack-draft-id: 50e08cc9-2795-41b1-837b-fcfccfbb274e -->
<details>
<summary><strong>우리가 대충 알고 있던 걸, Anthropic이 글로 남겼다:</strong></summary>

> CLAUDE.md는 200줄 미만  
> 프로세스는 스킬로  
> 실패하면 안 되는 규칙은 훅으로  
> 코드의 한 부분에 대한 규칙은 폴더별 규칙으로  
> 병렬 작업은 서브에이전트로  

네 CLAUDE.md가 장문으로 변했나요? 나눠 보세요.  

</details>

---

---

<!-- devtrack-draft-id: 84a750b1-051a-458a-85e4-55a1fa84138a -->
<details>
<summary><strong>Claude Code는 기본적으로 너무 무겁다: 토큰을 많이 쓰고, 말이 많고, 속도도 매우 느리다... 이렇게 고치세요:</strong></summary>

전역 CLAUDE․md부터 시작하세요:

1. 여기에 이 줄을 추가하세요: "항상 ASD-STE100 간소화된 기술 영어로 말하고, 꼭 필요한 말만 하세요. 제가 올바른 결정을 내리는 데 필요한 요소만 명확하게 설명해서 보고하세요"

2. 맥락은 딱 필요한 만큼만 담아 200줄 이내로 유지하세요. 파일이 길수록 무시되는 내용이 많아집니다 - 2~3개월마다 지우고 처음부터 다시 만드세요

> 새 세션에서 /context를 실행하세요. 입력하기도 전에 창을 채우는 것이 무엇인지 보여줍니다: 시스템 프롬프트, 도구, 메모리 파일, 스킬... 가장 큰 항목을 제거하고, 재시작한 뒤 다시 확인하세요

> /usage도 확인하세요. 어떤 MCP 서버, 스킬, 에이전트 또는 플러그인이 토큰을 태우고 있는지 보여줍니다

> MCP보다 CLI를 선호하세요: 명령은 요청한 줄만 돌려주지만, MCP는 매번 전체 결과를 창에 쏟아냅니다

> 사용하지 않는 MCP 서버는 끄세요: /mcp를 입력하고 토글해서 끄세요. 나중에 쓸 수 있도록 설정에는 그대로 남아 있습니다

> 거의 쓰지 않는 스킬도 마찬가지입니다. 수동으로만 호출되도록 표시하세요(disable-model-invocation: true). 그러면 직접 호출하기 전까지는 비용이 들지 않습니다

> "절대 하지 말 것" 규칙은 CLAUDE․md의 문장이 아니라 권한 설정으로 작성하세요. 긴 세션에서는 무시되기 때문입니다

> 높은 노력 모드는 계획할 때만 사용하고, 그 외에는 중간 또는 낮은 모드를 사용하세요

> 체크포인트에 도달하거나 컨텍스트가 400k를 넘으면 즉시 세션을 /clear하거나 /compact하세요

> Claude Code는 가장 잘하는 일에 쓰세요... 비전 작업에는 헤드리스 Gemini 4 Neon 워커를 사용하세요

> 무거운 탐색은 다른 하네스를 실행하는 서브에이전트로 넘기세요. 그 에이전트들이 자기 창에서 읽고, 당신의 창에는 요약만 보입니다

> 컨텍스트 미터를 상태 줄(/statusline)에 넣어 두세요. 품질이 떨어지기 전에 창이 차오르는 것을 볼 수 있습니다

Claude Code가 무겁고 느려서 답답했으면 이 글부터 저장각임  
전역 CLAUDE.md는 200줄 안쪽으로 두고 2~3개월마다 지우고 새로 쓰라고 함

새 세션에서 /context 치면 입력도 하기 전에 뭐가 창을 채우는지 보이고, /usage는 어떤 MCP랑 스킬이 토큰을 태우는지 보여줌  
안 쓰는 MCP는 /mcp에서 꺼 두고, MCP보다 CLI를 쓰고, 컨텍스트 400k 넘으면 바로 /clear나 /compact 하라는 팁도 있음

설정 몇 개로 토큰 새는 구멍을 막는 느낌이라 /context부터 열어볼 듯

<a href="../../assets/drafts/bffc5704-c900-4809-ae95-c7c7dd955b33.png"><img src="../../assets/drafts/bffc5704-c900-4809-ae95-c7c7dd955b33.png" alt="image.png" width="600"></a>

</details>
<!-- devtrack-draft-id: ba2ff579-3043-41b7-82a9-dafa42fc9cc4 -->
<details>
<summary><strong>Claude Code를 제대로 활용하려면, 먼저 정리해야 할 것은 .claude/ 폴더입니다.</strong></summary>

이곳이 Claude에게 “어떻게 동작할지”를 알려주는 사령탑이 됩니다.

- `CLAUDE.md`
프로젝트 전체의 규칙과 지시를 작성하는 매뉴얼.

- `rules/`
규칙이 늘어나면, 기능별로 나눠 관리.

- `commands/`
자주 하는 작업을 슬래시 명령어로 만들어 효율화.

- `skills/`
상황에 따라 자동으로 실행되는 워크플로를 정의.

- `agents/`
리뷰 담당이나 보안 담당 등, 역할별 AI를 생성.

- `settings.json`
실행 권한과 허용 범위를 세밀하게 관리.

또한, .claude/ 폴더는 두 종류가 있습니다.

- 프로젝트 내 `.claude/`
팀 전체가 공유하는 설정.  
Git으로 관리합니다.

- `~/.claude/`
개인 전용 전역 설정.  
여러 프로젝트에서 사용할 수 있는 설정과 자동 메모리를 저장합니다.

즉, `.claude/`는 단순한 폴더가 아닙니다.  
Claude Code의 개발 환경 자체를 뒷받침하는 인프라입니다.

적절하게 설계하기만 해도,  
코드 품질·자동화·팀 개발의 효율은 크게 달라집니다.

</details>

---
<!-- devtrack-draft-id: c415b0a3-8138-43f9-9ccb-8e6d7c92f1fc -->
<details>
<summary><strong>의외로 많이들 놓치는 Claude 사용량 아끼는 꿀팁</strong></summary>

>> 스크립트로 돌려도 되는 작업은 모두 스크립트로 돌리기

인용한 일본 개발자 분이 지적하신 것처럼,  
스크립트로 돌려도 되는 작업도 Claude를 시키는 건 낭비죠!

매번 일정한 답이 나오는 기계적인 작업들이라면?  
스크립트로 처리하는 게 AI 사용량도 아낄 수 있습니다.

어떻게 하면 될지 프롬프트까지 공유해주셨으니  
그대로 붙이시거나 아래 번역된 프롬프트를 참고해주십쇼!

물론 판단이 필요한 일까지 그렇게 처리할 수는 없겠지만  
좀더 똘똘하게 토큰을 사용할 수 있다면 좋겠지요?

[이하 프롬프트]

목적  
가지고 있는 스킬(SKILL.md 같은 지시 파일과 딸린 파일)을 다시 보고, 같은 결과를 더 적은 토큰과 시간으로 내게 한다. AI에게 주는 지시엔 세세한 절차를 쓰지 않고 목표·완료 조건·제약·판단 기준을 쓰며, 정해진 절차는 지우거나 스크립트로 옮긴다.

할 일  
스킬 안의 지시를 하나씩 아래 네 가지로 나눠 다시 쓴다.
1. 삭제: 말하지 않아도 모델이 하는 일, 일반적인 방법 설명, 중복이나 바꿔 말하기.
2. 스크립트화: 매번 같은 입력에서 같은 결과가 나오는 처리(정리·변환·집계·대조·정해진 순서의 명령 실행·형식 검사 등). 이어서 실행하는 건 명령 하나로 묶고, 지시 파일엔 '언제 무엇을 위해 실행하는지'와 명령만 남긴다.
3. 남기기(짧게): 그 환경에만 있는 사실(경로, ID, 사양), 지켜야 할 규칙, 함정.
4. 남기기(기준): 글의 품질, 우선순위, 예외 처리 등. 절차가 아니라 판단 기준으로 쓴다.

제약
- 결과를 바꾸지 않는다. 만드는 파일의 형식과 위치, 사용자에게 주는 답, 종료 코드, 확인 절차는 고치기 전과 같게 한다. 스크립트로 옮긴 규칙이라도 멈추는 조건과 확인이 필요한 작업은 지시 파일에 남긴다. 헷갈리면 남긴다.
- 스크립트는 원래 지시대로 만들고, 원래 없던 걸 새로 정하지 않는다. 정해야 하면 확인할 점으로 보고한다.
- 변경은 git 등으로 되돌릴 수 있을 때만 한다. 되돌릴 수 없으면 아무것도 바꾸지 말고 멈춰서 확인한다.
- 삭제·외부 전송·결제 전 확인은 남기고, 확인한 대상에만 한다. 결과물은 검사를 통과한 뒤에 쓴다.
- 고치는 동안엔 작업용 복사본에서도 진짜 삭제·외부 전송·결제를 일으키지 않는다. dry-run처럼 진짜가 되지 않는 방식으로만 시험하고, 안 되면 '확인 못 함'으로 둔다.

보고
- 스킬마다 분류표(지시별 분류와 한 줄 이유), 다시 쓴 지시 파일, 추가한 스크립트와 실행해서 확인한 결과, 고치기 전후 글자 수.
- 확인이 필요한 점(정한 해석, 시험 못 한 처리).

<details>
<summary>🖼️ 첨부 이미지 2장 보기</summary>

<a href="../../assets/drafts/ce468e89-e728-469f-9365-e1cbea6c6f1f.png"><img src="../../assets/drafts/ce468e89-e728-469f-9365-e1cbea6c6f1f.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/ae6930c2-796d-4512-8f79-3c55b313452e.png"><img src="../../assets/drafts/ae6930c2-796d-4512-8f79-3c55b313452e.png" alt="image.png" width="600"></a>

</details>


</details>

---
<!-- devtrack-draft-id: bd8ec834-e7d4-497f-827a-0caba03bf42d -->
<details>
<summary><strong>클로드 코드 몇 번 안 물어봤는데 일일 한도가 금방 차버린 적 많죠.</strong></summary>

자주 쓰는 명령어랑 기본 내장 스킬만 상황별로 갈라 써도 토큰 낭비가 확 줄어요.

[대화·한도 조절 명령어]  
/clear : 다른 일 시작할 때 (앞선 대화 비우고 새 판 시작)  
/compact : 하던 일 이어갈 때 (핵심만 요약해서 공간 확보)  
/rewind 또는 빈 입력창 Esc 두 번 : AI가 딴짓할 때 (요약 없이 직전 복구)  
/usage · /context : 남은 한도랑 용량 많이 먹는 파일·MCP 점검  
/model opusplan : 계획은 Opus, 실행은 Sonnet으로 자동 절약

[클로드 코드 기본 내장 스킬 (따로 깔 필요 없음)]  
/simplify : 짠 코드에서 중복이랑 불필요한 부분 정리  
/code-review : 바뀐 코드에 버그 없는지 꼼꼼히 검수  
/debug : 에러 났을 때 실행 로그 켜고 원인 추적  
/batch : 큰 작업을 여러 에이전트로 나눠 한 번에 처리  
/doctor : 설치나 설정 꼬였을 때 자가 진단

[실전 핵심 오픈소스 스킬 (2026.12 GitHub 인기순)]  
mattpocock/skills (33.8만) : 기획·테스트·리뷰용 작은 스킬 모음  
obra/superpowers (33.2만) : 스펙 정리부터 계획·테스트 개발까지 한 번에 진행  
anthropics/skills (20.4만) : Word·PDF·엑셀 생성과 UI 디자인 공식 팩  
JuliusBrussee/caveman (12.4만) : 답을 짧게 줄여 입력 토큰 약 33% 절약  
pbakaus/impeccable (12.1만) : AI 티 나는 뻔한 웹 화면을 잡아주는 디자인 스킬

매번 따라붙는 CLAUDE.md는 200줄 아래로 줄이고, 가끔 쓰는 규칙은 Skills로 빼두면 부를 때만 읽어서 평소 토큰을 아낄 수 있어요.  
다만 오래 멈춘 창을 켜자마자 /compact 누르면 캐시 만료 상태라 한 번에 토큰을 많이 쓰니 그것만 주의하면 돼요.

<a href="../../assets/drafts/6b95b4df-8d03-4d61-b809-76ebd0675e86.png"><img src="../../assets/drafts/6b95b4df-8d03-4d61-b809-76ebd0675e86.png" alt="image.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: 30d84287-da6c-47d6-9a00-76b11b411c30 -->
<details>
<summary><strong>Claude Code 데스크톱 앱, CLAUDE.md 이제 직접 안 써도 됨</strong></summary>

CLAUDE.md는 Claude가 세션 시작할 때마다 읽는 프로젝트 지시 메모 파일임  
빌드 명령, 지켜야 할 규칙 같은 걸 적어 두는 곳

이제 앱에서 Claude가 폴더 파일을 보고 초안을 대신 써 줌
- 로컬 세션에서 오른쪽 Environment 카드의 Instructions 클릭
- 비어 있으면 Draft for me 클릭
- 초안은 줄마다 읽어 보고 Save
- 메모리랑 settings.json도 같은 앱에서 고칠 수 있음

유료 플랜(Pro, Max, Ultra, Team, Enterprise)에 Claude Desktop v18.19841.0 이상이 필요함  
터미널(CLI)엔 /init으로 CLAUDE.md를 만드는 방법이 따로 있고, 이건 앱 화면에서 버튼으로 하는 것임

같이 나온 것
- 실행 중인 서브에이전트에 메시지로 방향 지시 (유료 플랜, 로컬 세션)
- /goal이 아직 달성되지 않은 이유를 알려 주는 카드 (유료 플랜, 로컬 세션)
- 단축키 대부분 변경 가능, Cmd+/ (윈도우는 Ctrl+/)로 전체 목록
- 폴더 없이 시작하면 Claude가 만든 페이지·이미지·PDF를 미리보기로 보여 줌

다들 CLAUDE.md는 직접 쓰세요, Claude한테 맡기세요?

</details>

---
<!-- devtrack-draft-id: 1b507e4a-d1ec-4e80-a777-3cd25068af29 -->
<details>
<summary><strong>클로드 코드 창시자(보리스 체르니)처럼 일하는 루틴과 4가지 실전 문장</strong></summary>

① 핵심은 하루 흐름(막혔을 때, 퇴근 전, 자기 전, 출근 후)을 하나의 순환 고리로 묶는 것임. 밤에 맡겨 둔 일을 아침에 확인하며 바로 다음 일로 이어가는 구조임.

② 일하다 막히면 혼자 붙잡고 고민하지 말고 "[이 문제] 원인 찾고, 고칠 방법까지 알려줘"라고 먼저 던짐. 보리스 팀 신입도 직접 파던 버그를 클로드에게 먼저 시켜 더 빨리 고쳤다고 함.

③ 퇴근 전에는 "[오늘 한 일]을 적어 놨어. 반복되는 일끼리 묶고, 맡기기 좋은 순서로 알려줘"로 자동화할 거리를 추림. 자기 전에는 "[내일 아침]까지 [맡긴 일] 정리해 줘"로 밤사이 작업을 넘김.

④ 출근해서는 "출근했어. [슬랙, 메일] 글 모아서 진행 상황 알려주고, 나를 부른 글은 따로 알려줘" 한 마디로 팀 상황을 파악함.

⑤ 반복 작업은 스킬로 저장해 두고, 큰 일은 작은 단위로 쪼개 여러 에이전트에 돌림. 검토는 "깐깐한 팀장, 처음 보는 고객, 숫자 담당자 세 입장에서 봐줘"처럼 관점을 나눠 시키되, 다중 검토는 비용이 많이 드는 게 함정임.

⑥ 내 직감이 틀릴 수 있다는 걸 전제로 "내 생각은 [A안]이야. 이게 틀렸을 수 있는 이유부터 찾아줘"라고 반론부터 요구하는 게 가장 중요함.

⑦ 권한 설정에서 '전부 허용' 모드는 켜지 말라고 권함. 샌드박스와 최신 모델을 쓰되, 파일 삭제나 메일 발송 같은 작업은 초기 4~5개월이라도 직접 내용을 읽고 승인해야 오류와 설정 문제를 잡을 수 있음.

결국 도구를 잘 쓰는 비결은 화려한 프롬프트가 아니라, 하루 루틴을 쪼개서 맡기고 반론으로 검증하는 습관임. 위 네 문장만 메모장에 두고 괄호 안 단어만 바꿔 써도 체감이 크게 달라짐.

다만 다중 에이전트나 '전부 허용' 모드부터 무턱대고 따라 하면 비용과 사고 위험만 커짐. 처음엔 직접 승인하는 구간을 거치며 내 손에 익힌 뒤 자동화를 넓히는 게 맞음.

</details>

---
<!-- devtrack-draft-id: cbb8e038-3f6f-4b60-b97d-4a0557f0ec16 -->
<details>
<summary><strong>클로드한테 시키면 오히려 역효과가 난다는 안좋은 습관 ㅋㅋ</strong></summary>

얼마 전 클로드 코드 공식 문서에 '이제 그만해도 되는 습관' 표가 나왔는데, 생각보다 우리가 무의식적으로 쓰는 것들이 많음.

1. 중요하다고 강조하기
요즘 모델은 평범하게 써도 잘 따르고, 강조를 쌓으면 오히려 그 규칙을 과하게 적용함. 자꾸 무시된다면 문장이 약한 게 아니라 지침 파일이 너무 긴 거임.

2. "깊게 생각해", "꼼꼼히 실수 없이 처리해"
이건 그냥 평범한 문장일 뿐, 생각하는 양을 올리는 스위치가 아님. 진짜 깊게 생각시키려면 /effort high로 올리거나, 그 질문에만 ultrathink를 붙이면 됨.

3. "끝까지 알아서 처리 해"
지금 모델은 말 안 해도 끝까지 감. 이런 말은 오히려 쓸데없는 일까지 더 하게 만듦. 대신 "테스트 통과할 때까지"처럼 확인 기준을 주는 게 맞음.

4. 서브에이전트한테 맡기면 답이 더 좋아진다?
같은 일을 하위 에이전트에 넘긴다고 똑똑해지진 않음. 여러 개를 동시에 돌리거나, 완전히 새로운 시각으로 검증할 때만 의미가 있음.

나처럼 매번 꼼꼼히 실수없게 처리하라고 시키는 사람들은 오늘부터 그러지 마시길 ㅋㅋㅋ

</details>

---
<!-- devtrack-draft-id: 842d6969-c50a-4203-81a9-0af2f862ac73 -->
<details>
<summary><strong>Claude가 ‘데이터를 외부로 내보내지 않고도 쓸 수 있는 AI’가 됐다.</strong></summary>

12월 2일, Anthropic은 ‘AWS AI Factories’를 통해 자사 데이터센터 안에서 Claude를 실행할 수 있게 됐다고 발표했다.

■ 지금까지의 문제  
・고객 정보를 외부로 전송할 수 없음  
・기밀 정보를 클라우드 AI에 입력할 수 없음  
・사내 규정으로 생성형 AI 사용이 제한됨  
・로컬 AI는 성능과 운영 측면에서 과제가 있음  
이런 이유로 AI를 충분히 활용하지 못하는 기업이 많다.

■ 이번에 무엇이 달라졌나  
AWS가 기업의 데이터센터 안에 전용 AI 인프라를 구축하고, 그 안에서 Claude를 실행한다.  
즉, AI에 입력하는 데이터도 AI가 생성한 답변도 자사 데이터센터 안에 머무를 수 있다.

게다가,  
・Claude Opus, Sonnet, Haiku를 이용할 수 있음  
・새로운 모델에도 순차적으로 대응  
・AI 인프라 구축과 운영은 AWS가 담당  
・기존 AWS 서비스와도 연동 가능  
이라는 구조다.

■ 특히 혜택을 받을 업계  
・금융, 은행, 보험  
・의료, 제약  
・법률, 전문직  
・반도체, 제조업  
・관공서, 국방  
기밀 정보를 많이 다루는 기업일수록 AI로 업무를 효율화할 여지가 크지만, 보안이 도입의 장벽이 돼 왔다.

다만 이번 발표는 자신의 PC에 Claude를 다운로드해 쓸 수 있다는 이야기가 아니다. 전용 인프라가 필요한 기업을 위한 서비스다.

지금까지 기업들은 ‘AI의 성능’과 ‘데이터를 사내에 두는 것’을 동시에 이루는 데 어려움을 겪어 왔다.

이번 발표는 그 상식을 바꿀 가능성이 있다.

앞으로는 클라우드 AI뿐 아니라, 자사 환경에서 최첨단 AI를 실행하는 ‘온프레미스 AI’도 기업의 AI 활용에서 중요한 선택지가 될 것이다.

</details>

---
<!-- devtrack-draft-id: 2b63323a-dbb9-4226-a1b8-26386ee6eab4 -->
<details>
<summary><strong>클로드 코드를 만든 사람이 28분 동안 밝힌 '일 잘 시키는 법'</strong></summary>

① 고치기 전에 질문부터  
② 코드 전에 계획부터  
③ 검증은 AI에게  
④ 규칙은 CLAUDE.md에  
⑤ 말하듯 지시, 병렬로

핵심은 ③. 결과를 볼 수단만 주면 혼자 2~3번 고쳐서 거의 완벽해진다고 합니다.

<details>
<summary>🖼️ 첨부 이미지 4장 보기</summary>

<a href="../../assets/drafts/13d5d954-717e-4b1e-9048-5ab8516f31e9.png"><img src="../../assets/drafts/13d5d954-717e-4b1e-9048-5ab8516f31e9.png" alt="clip-20261206-231057-969.png" width="600"></a>

<a href="../../assets/drafts/cff699ef-729e-484b-be69-e148088453b0.png"><img src="../../assets/drafts/cff699ef-729e-484b-be69-e148088453b0.png" alt="clip-20261206-231102-039.png" width="600"></a>

<a href="../../assets/drafts/23aec653-2c1b-4aee-a520-c37e622f351a.png"><img src="../../assets/drafts/23aec653-2c1b-4aee-a520-c37e622f351a.png" alt="clip-20261206-231118-261.png" width="600"></a>

<a href="../../assets/drafts/6fdf276f-3891-47f3-9c9b-1d5414480027.png"><img src="../../assets/drafts/6fdf276f-3891-47f3-9c9b-1d5414480027.png" alt="clip-20261206-231121-490.png" width="600"></a>

</details>


</details>

---
<!-- devtrack-draft-id: e7fd80c1-89dc-42db-abb5-aa61e8280f42 -->
<details>
<summary><strong>Claude Code를 쓰는 시간 중 실제로 코드를 작성하는 데 쓰는 시간은 얼마나 되나요?</strong></summary>

요즘 토큰 사용량을 더 자세히 살펴보고 있는데, 실제 코딩 작업과는 별로 상관없는 일에 얼마나 많이 낭비되는지 놀랍네요.

가장 큰 원인 몇 가지:

- 불필요한 MCP 도구 정의.
- 세션을 너무 오래 유지하는 것.
- 필요한 부분만 읽지 않고 파일 전체를 읽는 것.
- 실패한 디버깅 방식을 반복하는 것.
- 비대해진 CLAUDE.md 파일.
- Sonnet이나 Haiku로도 충분히 처리할 수 있는 작업에 Opus를 사용하는 것.

다들 프롬프트 엔지니어링에 대해서는 이야기하지만, 컨텍스트 관리와 워크플로 효율성은 그 중요성이 크게 과소평가되는 것 같아요.

궁금한 점:

→ 토큰을 가장 많이 잡아먹는 건 무엇인가요?  
→ 컨텍스트 사용량을 적극적으로 모니터링하시나요?  
→ 어떤 변화를 주었더니 사용량이 눈에 띄게 줄었나요?

일반적인 프롬프트 작성 조언보다는 실제로 쓰는 워크플로를 듣고 싶어요.

</details>

---
<!-- devtrack-draft-id: 894bb3a4-ccab-447e-afe2-3ed28fc221b7 -->
<details>
<summary><strong>앤트로픽 본사가 자기네 AI 웹 디자인 고질병을 직접 저격한 공식 규칙이 뜸</strong></summary>

앤트로픽 깃허브의 'frontend-design' 스킬 원문을 뜯어보면, 본사가 대놓고 "지금 AI가 짜는 웹 화면이 다 똑같아 보이는 5가지 패턴"을 적어둠  심지어 자기네 클로드 대표 주황색(#D97757)까지 AI 티 나는 대표 습관으로 꼽았음 ㅋㅋ

- 크림색 배경(#F4F1EA) + 세리프 제목 + 클로드 주황색(#D97757) 포인트
- 거의 검은 배경(#0B0B0B, #111)에 형광 연두나 주홍 포인트 하나 딱 박기
- 얇은 선과 직각 모서리로 빽빽하게 채운 신문지 스타일 레이아웃
- 모든 내용을 똑같은 둥근 SaaS 카드, 회색 그림자, 그라데이션 장식으로 감싸기
- 제목 위 대문자 작은 라벨, 버튼 끝 화살표(→) 도배, 섹션마다 스르륵 뜨는 페이드 모션

앤트로픽이 공식으로 권장하는 해법은 '2단계 검열'이랑 '샤넬 법칙'임  바로 코드부터 짜지 말고 먼저 색상 코드 4~6개, 폰트, ASCII 와이어프레임 설계안을 뽑은 뒤, 아무 사이트에나 복붙해도 될 기본 AI 습관부터 스스로 갈아엎게 시킴  그리고 외출 전 거울 보고 장식 하나 빼라는 샤넬 조언처럼 화면에서도 포인트는 딱 한 곳만 남기고 나머지 장식은 다 덜어내라고 못 박아둠

프롬프트나 지시 파일에 그대로 복붙해 쓰면 됨

[앤트로픽 공식 웹 디자인 규칙]
- 코드 작성 전 색상 코드 4~6개, 폰트 역할, ASCII 와이어프레임 설계안부터 먼저 제출
- 설계안에서 크림+주황(#F4F1EA, #D97757), 검정+형광 포인트, 똑같은 둥근 SaaS 카드, 그라데이션 장식 같은 기본 AI 습관이 보이면 먼저 갈아엎고 코딩 시작
- 제목 위 불필요한 대문자 라벨, 한 단어만 기울임/색상 강조, 버튼 뒤 화살표(→) 남발 금지
- 섹션마다 반복되는 페이드 슬라이드 모션 금지, 화면 전체에서 과감한 포인트는 딱 1곳에만 집중
- 버튼과 메뉴는 '제출', '웹훅 설정' 같은 시스템 말 대신 '변경사항 저장', '알림 관리'처럼 사용자 언어로 표기

</details>

---
<!-- devtrack-draft-id: 85837f87-792d-443a-95ca-456fd554d367 -->
<details>
<summary><strong>현재 개발자들 사이에서 난리난 클로드 설정 사태.. 클로드 코드 쓰는 분들 필독.</strong></summary>

에러 나거나 명령이 반복 실패하면 요청도 안 했는데 내 돈(토큰)을 태워서 앤트로픽에 보낼 버그 리포트 초안을 자동으로 쓰는 기능이 기본값으로 켜져 있음.

지금 당장 끄는 법 확인하고 설정 수정하는 게 좋음.

■ 어떻게 알려졌고, 실제로 무슨 일이 벌어지고 있나

오늘 오전 보안 엔지니어가 X에 "요청도 안 했는데 클로드 코드가 내 토큰을 태워 앤트로픽에 보낼 버그 리포트 초안을 쓰고 있다"고 폭로한 글이 해커뉴스 프론트페이지에 올라가면서 논란이 번졌음.

공식 문서를 확인해 보니 클로드 코드에 기본값으로 켜져 있는 기능이었고, 작업 중 도구가 반복 실패하거나, 요청을 도와주지 못하거나, 실수를 지적받으면 클로드가 알아서 내 컴퓨터(~/.claude/feedback/drafts/)에 버그 리포트 초안을 작성하게 되어 있음.

그리고 사용자가 직접 전송을 누르기 전에 앤트로픽으로 무단 전송되는 건 아니지만 전송 여부와 상관없이, 앤트로픽 제품 개선용 초안을 알아서 작성하는 과정에서 내 구독 한도와 API 토큰이 그대로 빠져나간다는 점이 개발자들의 반발을 키우고 있는 상황임.

■ 토큰까지 완전히 끄는 공식 방법 3가지

① 클로드 코드 안에서 /config → Claude-drafted feedback을 'off'로 변경 (메뉴 자체가 안 보이면 ZDR·Bedrock 등 미적용 세션이라 안심해도 됨)

② 전역 설정(~/.claude/settings.json)에 "feedbackDrafts": "off" 추가

③ 단일 세션 실행 시 환경변수 CLAUDE_CODE_SEND_FEEDBACK=0 적용

■ 설정할 때 놓치기 쉬운 3가지

- 'quiet'은 끄는 게 아님: 카드 알림만 숨길 뿐 뒤에서 토큰 써서 초안 작성은 계속 돌아감. 반드시 'off'로 해야 함.

- 프로젝트 폴더 settings.json은 무시됨: 공식 문서상 프로젝트·로컬 설정 파일은 무시되며, 사용자 전역 설정(~/.claude/settings.json)이나 /config(또는 기업 관리 설정)에 넣어야 적용됨.

- /feedback 검토 화면 주의: 카드 전송은 대화록이 빠지지만, 검토 화면에선 전체 대화록 전송(Send transcript)이 기본값 'yes'로 켜져 있음(제출된 대화록은 최대 5년 보관).

현재 개발자 여론은 상당히 싸늘함. "내 돈 내고 쓰는 토큰으로 앤트로픽 버그 리포트를 대신 써주는 셈이냐", "8월에 조용히 들어간 기능이 이제야 알려졌다", "끄는 법부터 알려 달라"는 반응과 함께 매주 크고 작은 정책 논란이 반복된다는 피로감까지 겹치는 분위기임.

무단 전송은 아니라 해도, 유료 구독자와 API 사용자의 토큰을 기본값으로 제품 개선에 끌어다 쓰는 설계 때문에 개발자들의 신뢰가 깎여지고 있는 상황.

</details>

---
<!-- devtrack-draft-id: aebfc3c3-972b-46ec-93db-3ea7daf2860a -->
<details>
<summary><strong>제발 부탁이니 이 슬래시 명령어들을 써 보세요. 진짜로 삶이 달라질 거예요..</strong></summary>

계획 및 제어  
01 /plan: 먼저 생각하고, 나중에 수정  
https://code.claude.com/docs/en/permission-modes  
02 /goal: 완료될 때까지 계속 작업  
https://code.claude.com/docs/en/goal  
03 /effort: 추론 깊이를 높이거나 낮추기  
https://code.claude.com/docs/en/model-config  
04 /advisor: 두 번째 모델을 자문역으로 활용  
https://code.claude.com/docs/en/advisor  
05 /btw: 부수적인 질문, 대화 기록 없음  
https://code.claude.com/docs/en/interactive-mode

컨텍스트  
06 /context: 토큰을 잡아먹는 요소 확인  
https://code.claude.com/docs/en/context-window  
07 /compact: 요약해서 컨텍스트 창 확보  
https://code.claude.com/docs/en/context-window  
08 /autocompact: 컨텍스트 압축 시점 선택  
https://code.claude.com/docs/en/model-config  
09 /rewind: 코드와 대화 되돌리기  
https://code.claude.com/docs/en/checkpointing

병렬 작업  
10 /batch: 하나의 변경 사항을 여러 작업 트리에 적용  
https://code.claude.com/docs/en/skills  
11 /subtask: 백그라운드 하위 에이전트, 결과 반환  
https://code.claude.com/docs/en/sub-agents  
12 /fork: 세션을 복제해 백그라운드에서 실행  
https://code.claude.com/docs/en/agent-view  
13 /loop: 프롬프트를 일정 간격으로 반복  
https://code.claude.com/docs/en/scheduled-tasks  
14 /schedule: cron으로 클라우드 작업 예약  
https://code.claude.com/docs/en/routines

배포하기  
15 /code-review: 버그 찾기, --fix로 수정  
https://code.claude.com/docs/en/code-review-local  
16 /security-review: 브랜치의 취약점 검사  
https://code.claude.com/docs/en/commands  
17 /simplify: 네 에이전트가 변경 사항을 정리  
https://code.claude.com/docs/en/skills  
18 /ship: 커밋, PR, 피드백 자동 수정  
https://code.claude.com/docs/en/ship-command  
19 /verify: 실제로 앱 실행  
https://code.claude.com/docs/en/skills

설정 및 관리  
20 /init: 몇 초 만에 기본 CLAUDE.md 생성  
https://code.claude.com/docs/en/commands  
21 /doctor: 설정 진단 및 수정  
https://code.claude.com/docs/en/skills  
22 /fewer-permission-prompts: 안전한 허용 목록 자동 생성  
https://code.claude.com/docs/en/commands  
23 /skill-doctor: 컨텍스트를 낭비하는 스킬 확인  
https://code.claude.com/docs/en/skills  
24 /import: Codex, Gemini, Cursor 설정 가져오기  
https://code.claude.com/docs/en/commands  
25 /insights: 사용 습관에 대한 HTML 보고서  
https://code.claude.com/docs/en/costs

여기서 시작하세요: /init → /plan → /code-review

</details>

---
<!-- devtrack-draft-id: 9a91deef-954e-49e8-9903-ba6df868e861 -->
<details>
<summary><strong>Claude Code와 Codex는 "모르겠습니다"라고 말하기 전에  confidently 지어낸 내용을 내놓습니다</strong></summary>

이 문구를 넣으면 그런 일이 완전히 멈춥니다. CLAUDE.md나 AGENTS.md에 붙여넣으세요:

출처가 없거나, 접근할 수 없거나, 해당 사항에 대해 아무런 언급이 없다면 그렇다고 말하세요. 마지막에는 "추측해야 했던 내용"이라는 목록을 제공해서 제가 한 번에 바로잡을 수 있게 하세요.

</details>

---
<!-- devtrack-draft-id: 4254006d-f8b8-433b-8edf-17e42f435c3d -->
<details>
<summary><strong>노트북 바꿀 때마다 Claude Code에 MCP 서버를 다시 붙이고 있다면 claude mcp add --web으로 http://claude.ai 계정에 붙여 두면 됨</strong></summary>

이렇게 붙인 서버는 http://claude.ai 커넥터로 계정에 남아서, http://claude.ai 계정으로 로그인한 Claude Code에 알아서 들어옴

claude mcp add --web notion https://mcp.notion.com/mcp

- 명령을 치면 http://claude.ai가 열리고 거기서 연결을 마치면 됨
- 이미 열어 둔 세션에선 /reload-plugins 치면 도구가 뜸
- https 주소로 된 원격 서버만 됨
- Pro, Max, Ultra는 v2.1.330 이상, Team, Enterprise는 v2.1.332 이상
- 지울 땐 claude mcp remove가 아니라 http://claude.ai 커넥터 설정에서 지워야 함

https://code.claude.com/docs/en/mcp

<a href="../../assets/drafts/e93ded76-b9ba-4e46-a5a7-63aa6a163245.png"><img src="../../assets/drafts/e93ded76-b9ba-4e46-a5a7-63aa6a163245.png" alt="clip-20261208-220126-068.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: 87fd31bd-73b2-4d3f-8b6d-c0b89ebd22df -->
<details>
<summary><strong>클로드 전체 초기화권 남은 사람들이 목요일 아침 7시 전에 몰아서 돌릴 것 7가지, 프롬프트 첨부</strong></summary>

1. 프로젝트 지침과 메모리, 스킬을 통째로 읽혀 서로 부딪히는 규칙과 이제 안 쓰는 규칙을 골라내게 함. 몇 달 쌓이면 지시끼리 싸우는데 전부 넣어야 해서 평소엔 아까운 일임.

2. 지난 대화 검색을 켜 뒀다면 최근 대화에서 세 번 넘게 시킨 일을 뽑아 스킬로 만들 후보를 고르게 함. 매번 같은 설명을 다시 치던 일이 한 번 부르면 끝나는 일로 바뀜.

3. 1년치 메모나 일기, 회의록을 넣고 월별로 묶어 올해 한 일과 반복된 실수를 정리시킴. 연말 회고를 빈 화면에서 시작하지 않아도 됨.

4. 내 하루 업무를 시간 순서로 적어 주고 자동화할 만한 일을 아끼는 시간 순으로 줄 세우게 한 뒤, 1위 하나는 그 자리에서 같이 만들어 봄.

5. 미뤄 둔 심층 조사를 몇 건 몰아서 돌림. 출처를 수십 개씩 읽는 일이라 한도를 제일 빨리 먹는데, 지금은 그게 오히려 장점임.

6. 사 놓고 안 읽은 두꺼운 책이나 보고서를 통째로 넣고 내 수준에 맞춘 장별 요약과 확인 문제를 만들게 함.

7. 이력서나 경력기술서를 올해 한 일 목록과 같이 넣고 빠진 성과와 숫자 없이 뭉뚱그린 문장을 골라내게 함.

기한이 지나면 안 쓴 초기화권은 그냥 사라짐. 프롬프트는 답글에 번호대로 달아 뒀고, 대괄호 부분만 자기 상황에 맞게 바꾸면 됨.

평소엔 아까워서 미뤄 둔 일부터 고르는 게 제일 남는 장사임.

</details>

---
<!-- devtrack-draft-id: d46785c3-e04a-460b-9f03-d0b59af84886 -->
<details>
<summary><strong>Anthropic이 방금 당신의 프롬프트가 돈을 낭비하고 있다는 걸 증명했다.</strong></summary>

Claude Code의 시스템 프롬프트에서 80% 이상을 삭제했는데, 코딩 평가 점수는 떨어지지 않았다.

이제 그들이 권하는 것...

- "작업 결과를 다시 확인하세요"는 빼라. Claude는 이미 스스로 확인하고, 이 문구는 비용만 23% 늘린다
- 모든 단계를 검토하는 대신 최종 결과만 한 번 확인하라. 단계별 검토는 비용을 거의 두 배로 늘렸다
- IMPORTANT, MUST, "특히 신중하게 하세요" 같은 문구는 그만 쓰고, 대신 노력 수준 설정을 활용하라
- Claude에게 작업에 필요한 토큰과 시간 예산을 충분히 주라. 그렇지 않으면 중간에 포기한다
- Opus 5.5에게 추론 과정을 글로 쓰라고 하지 마라. 요청이 거부될 수 있다
- 위임을 강요하는 대신, Claude가 언제 서브 에이전트를 쓸지 스스로 결정하게 하라
- 단계별 규칙 대신 목표, 그 이유, 명확한 완료 기준을 제시하라

솔직히 지금 당신이 할 수 있는 가장 좋은 일은 그냥 방해하지 않는 것이다.

</details>

---
<!-- devtrack-draft-id: d96f713a-c1f6-4c38-ad3f-95e9c7578431 -->
<details>
<summary><strong>네 CLAUDE.md는  쓸모없는 노이즈로 8,400토큰이나 차지한다. 그리고 넌 세션마다 그 대가를 치른다.</strong></summary>

새 세션을 열어. "안녕"이라고 쳐. 벌써 토큰 8천 개를 태웠다.

CLAUDE.md가 매번 통째로 로드되니까. 한 달에 두 번 쓰는 배포 문서. README 사본. 10월에 폐기된 명령어들.

난 Claude한테 내 파일을 감사해 달라고 했다.

612줄.  
38%는 배포 문서로, 세션의 2%에서만 쓰임.  
21%는 README와 중복.  
9%는 완전히 틀림.

해결책:
> 루트 CLAUDE.md → 규칙만. 612줄 → 74줄
> src/api/CLAUDE.md → API 규칙, Claude가 src/api에서 작업할 때만 로드
> skills/deploy/ → 실제로 배포할 때만 로드

세션 시작 시: 8.4k → 1.1k 토큰. 모든 테스트 작업에서 답변은 동일.  
주 40세션 = 292k 토큰 절약. 텍스트를 지웠을 뿐인데.

이걸 Claude Code에 붙여 넣어 ↓
```
내 CLAUDE.md를 감사해 줘:
haiku 서브에이전트로 파일을 읽고 각 섹션에 태그를 달아: 매 세션에 필요 / 특정 폴더에서만 필요 / 특정 작업에만 필요 / 중복 / 오래됨.
루트 CLAUDE.md에는 "매 세션에 필요"한 규칙만 남기고, 100줄 미만으로 유지해.
폴더별 규칙은 해당 폴더 안의 CLAUDE.md로 옮겨.
작업별 문서는 skills로 옮겨.
중복과 오래된 부분은 삭제해.
파일을 쓰기 전에 모든 파일을 diff로 보여줘.
```

</details>

---
<!-- devtrack-draft-id: 170c3f9b-2f07-45e0-8dbb-9dad730b50b1 -->
<details>
<summary><strong>Claude의 에이전트 하네스에서 흔히 나타나는 ‘안티패턴’에 대해</strong></summary>

과거의 Claude 모델은 똑똑함이 부족했지만, 현재의 Claude(특히 Opus 5.5 등)는 상당히 똑똑해져서 오래된 하네스가 오히려 방해가 되어 비용이 높아지고, 성능이 떨어지고, 불필요한 동작이 늘어나게 되었다.

흔한 안티패턴:

1. “다시 한번 검토해 봐” 같은 지시
2. 중간중간 매번 검토하게 하기
3. “이렇게 생각해”, “이 절차대로 해”라고 고정하기
4. 도구를 지나치게 세세하게 제한하기
5. 서브 에이전트를 강제로 사용하게 하기
6. 토큰 예산이나 시간 정보를 숨기기
7. “중요”, “반드시” 같은 강조 표현

에이전트 하네스를 정기적으로 점검하려면 다음 명령어들을 실행하는 것을 추천한다:

`/claude-api prompt-audit`: 프롬프트나 CLAUDE.md 등을 점검

`/claude-api harness-audi`t: 하네스 코드 전체를 점검

</details>

---
<!-- devtrack-draft-id: ae533be4-39c0-4ef7-81ae-a3882601a8a7 -->
<details>
<summary><strong>Claude Code를 사용할 때 모델을 최신 버전으로 업데이트하면서 정작 모델에게 전달하는 지침은 몇 달 전 그대로 사용하고 있지는 않나요?</strong></summary>

만약 그렇다면,  
오히려 성능 개선 없이 비용만 늘어날 수 있습니다!

기존 지침과 에이전트 실행 구조를 점검할 수 있는 명령어 3가지 알려릴테니 당장 실행해보세요.  
비용까지 절감된다고 하니 안하면 손해겠죠?

아 먼저 해야 할 일  
Claude Code 최신 버전으로 업데이트하기!

다하셨으면 프로젝트에서 아래 명령어 하나씩 실행

1. CLAUDE.md 및 스킬 점검
`/doctor prompt-audit`

2. Claude API 기반 에이전트의 프롬프트 점검
`/claude-api prompt-audit`

3. 에이전트 하니스 코드 점검
`/claude-api harness-audit`

매번 현재 쓰고 있는 모델 업그레이드하려고 추가했던 지시와 작업 절차가 최신 모델의 성능을 제약할 수 있다고 해요.

이참에 그동안 쌓아온 CLAUDE.md, 스킬, 서브에이전트, 자동 검수 워크플로를 한번 정리해보는거 어떨까요?

</details>

---
<!-- devtrack-draft-id: 029b9393-dc9f-496d-84ea-6422c8e8d35b -->
<details>
<summary><strong>"반드시", "중요!" 붙여서 AI한테 시키던 사람들 다 헛짓했다, 앤트로픽 글이 230만 뷰 터진 이유</strong></summary>

Claude 만드는 앤트로픽이 직접 "AI한테 붙이던 잔소리 규칙, 이제 빼라"는 글을 올림

증거부터 셈

Claude Code가 AI한테 주던 기본 지시문을 80% 넘게 지웠는데 코딩 실력은 그대로였음

"주석 달지 마" 같은 규칙을 빼고 "주변 코드 스타일에 맞춰"라고만 하니까 AI가 알아서 판단함

"한 번 더 확인해"를 넣었더니 성능은 그대로고 비용만 23% 늘었음

단계마다 감시하는 AI를 붙였더니 비용 89% 증가, 정확도는 그대로임

"중요!", "반드시!" 같은 강조어도 비용만 11% 올림

제일 소름 돋는 건 수학 실험임

페르마의 마지막 정리라는 300년 넘게 못 풀던 문제의 증명을 AI 1,000개가 검증했음

처음엔 사람이 일 나누는 시스템까지 만들어줬음

다음엔 그냥 데이터베이스 하나 던져주고 "알아서 해" 했더니 AI가 스스로 역할 나누고 게시판까지 만듦

더 빨리 끝났고 쓴 분량은 3분의 1이었음, 물론 예전 증명 일부를 들고 시작하긴 함

근데 진짜 웃긴 장면은 따로 있음

AI한테 "남은 작업량 얼마 안 남았다"는 카운트다운을 보여줬더니

일을 하다 말고 인수인계 메모 쓰고 퇴근함

아무도 안 읽는 메모였음

막판 처리율이 41%로 떨어짐, 넉넉하게 줬을 땐 100%였음

마감 압박 주면 일 던지고 퇴사하는 거, 사람이랑 똑같음

사람들이 놓친 포인트는 이거임

그동안 "프롬프트 잘 쓰는 법" 강의에서 가르치던 게 대부분 "반드시", "단계별로 생각해", "다시 확인해" 같은 거였는데

만든 회사가 직접 "그거 이제 돈만 더 든다"고 숫자로 박아버림

앞으로는 주문서 길게 쓰는 사람보다 목표랑 이유만 딱 던지고 맡길 줄 아는 사람이 AI를 더 잘 쓰게 될 듯

<a href="../../assets/drafts/6455e0da-7e31-497c-97b1-a4a0c1e85de9.png"><img src="../../assets/drafts/6455e0da-7e31-497c-97b1-a4a0c1e85de9.png" alt="clip-20261210-211931-122.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: 99079c16-98db-4319-984d-d9f13ea31eec -->
<details>
<summary><strong>에이전트가 계속 기대에 못 미치는 성능을 낸다면, 이걸 Opus 5.5에 붙여 넣어 보세요.</strong></summary>

"내 CLAUDE.md, 스킬, 프롬프트를 점검해 줘. 보고만 하고 아무것도 바꾸지 마.

"작업 결과를 다시 확인해" 같은 지시가 있으면 모두 표시해 줘.  
IMPORTANT, MUST, CRITICAL이 있으면 모두 표시해 줘.  
추론 과정을 글로 적으라는 지시가 있으면 모두 표시해 줘.  
굳이 순서를 고정할 필요가 없는 고정된 단계 순서가 있으면 모두 표시해 줘.  
서브 에이전트로 작업을 넘기도록 강제하는 지시가 있으면 모두 표시해 줘.  
작업 대비 너무 작은 토큰 또는 시간 제한이 있으면 모두 표시해 줘.

각각에 대해 여전히 필요한지, 그 이유는 무엇인지 말해 줘."

예전 모델을 위해 작성한 내용 대부분은 이제 새 모델의 속도를 늦추고 있습니다.

</details>

---
<!-- devtrack-draft-id: 6c7287bf-5728-462c-8f2c-1ad412f491b3 -->
<details>
<summary><strong>내 앱의 Claude Code 설정에 `/doctor prompt-audit`를 실행했다.</strong></summary>

CLAUDE.md: 3,082줄. 스킬 39개.

IMPORTANT / MUST가 잔뜩 있을 줄 알았다. 3개만 나왔다.

진짜 문제는 CLAUDE.md가 자기 자신이나 코드와 모순되는 11곳이었다:  
• 앱이 6개 언어로 제공된다고 했는데, 실제로는 7개다  
• 이미 출시된 두 릴리스가 여전히 "미출시"로 표시돼 있다  
• 같은 API 한도가 한곳에서는 하루 160회, 다른 곳에서는 300회로 적혀 있다

썩어 있던 건 예전 프롬프트 습관이 아니었다. 낡은 사실들이었다.

</details>

---
<!-- devtrack-draft-id: 9de0a694-a492-4bd8-b976-f08e6c274ab1 -->
<details>
<summary><strong>클로드는 PPT 만드는데 재능이 없어!!</strong></summary>

나도 미리캔버스 캔바 다 연결해서 시켜봤는데 그냥 하.. 답이없음  
근데 놀라운게 딱 한가지만 다르게 하면 완벽하게 뽑아준다?  
뭐냐면 "HTML로 작업해줘" 한 다음 최종 결과물만 PPT로 변환하는거야. HTML 디자인은 너무 잘해!!

</details>

---
<!-- devtrack-draft-id: 1c3d5e15-a755-4488-90d2-8cd0e7b0b949 -->
<details>
<summary><strong>Claude Duet 찍먹 후기:  ’클로드 유저들에게는 최고의 에이전트‘</strong></summary>

다른 에이전트와 가장 큰 차이점은, 깔자마자 할게 ’한가득‘ 이라는 점입니다 (물론 클로드 유저 한정)

기존엔 모든 작업을 ’클로드 앱‘으로만 했다면  
이제 ’클로드 듀엣‘ 최상단 레이어로 자리잡으면서 클로드 기능들과 연동되어 대부분을 제어하고 관리 가능.

채팅, 프로젝트, 코드까지, 지금까지 해온 모든 일에 대한 히스토리를 알고 있으니 이거 뭘 할지 고민조차 필요 없달까.

아직 베타라 기능이나 UIUX가 정돈이 안된 느낌이지만 클로드 강점기가 길어질 수록 엄청 파워풀 할듯 합니다.

일단 전 그록봇이 주력이었고 일상 생활 (메일, SNS, 스포츠, 건강, 재무 관리 등) 그녀석들이 맡고 있으니, ‘일’ 적인 측면은 클로드 듀엣이랑 많이 놀면서 할듯합니다.

오히려 Muse를 사용하기 애매하네요 지금은.

그 외 몇 가지 특이사항 정리해봅니다:

1. 그록 봇의 ‘봇’처럼, 개별 ‘세션‘을 주제에 맞게 만들고 관리 가능
2. 다른 에이전트 처럼 수 많은 플러그인 지원 - 어째 개수가 훨씬 많아보이는데
3. 에이전트 모델은 Opus 5.5 or Fable 5.2, 여기에 추론 성능까지 선택 가능

</details>

---
<!-- devtrack-draft-id: 3b4d428c-c9d8-4b6f-9f23-2cb3a91679ce -->
<details>
<summary><strong>클로드에 지침 이렇게 써두니까 너무 편함</strong></summary>

일 마무리되어도 다음 할일 알아서 추천해주고  
혼자 앞서나가서 만들거나 개발 하지않고 나한테 먼저 비교해서 알려줌 또는 디자인 먼저 보여줌

굿~

내가 특별히 할 말 없이 대화를 마무리하면("응 잘했어" 등), 다음에 해야 할 일을 먼저 말해 줘. (사용하는 캘린더/ 플래너)를 확인하거나 이전 대화에서 내가 놓친 걸 떠올려서.

내가 뭔가를 물어보면 먼저 만들거나 개발하지말고 그렇게 할 경우 어떤 변화가 있는지 말하고 진행할건지 물어봐줘

</details>

---
<!-- devtrack-draft-id: c95c04d4-9b67-4505-ae5e-d63c3df41ec8 -->
<details>
<summary><strong>개인적인 이야기를 클로드에 털어놨다면, 채팅방 삭제로 끝나지 않아요.</strong></summary>

대화를 지워도 그 대화에서 생긴 메모리는 남거든요  
클로드 공식 도움말에 그렇게 적혀 있습니다.  
무료 요금제에도 메모리가 기본적으로 켜져있어요!

그래서 개인정보 관리가 중요한 사람들이라면 반드시 설정하세요!

1. 설정 → Your Claude → Your memory 옆 Manage를 연다.
2. 개인정보(학생 상담등) 관연 내용이 보이면 Delete를 누른다.
3. 앞으로 개인적 이야기는 유령 아이콘(시크릿 채팅)에서만 꺼낸다

시크릿 채팅은 채팅 기록에도, 메모리에도 남지 않습니다.  
편하자고 켜 둔 기능이 남긴 것도 결국 내가 챙겨야 합니다!!

메모리 목록을 열었을 때 민망한 내용이 보이기도 합니다 ㅎㅎ

</details>

---
<!-- devtrack-draft-id: c055c07a-3070-4ce0-b05f-3f2dd3c60221 -->
<details>
<summary><strong>클로드 에이전트 구성은 바꿔도 일 시키는 방식은 그대로입니다</strong></summary>

블로그 글쓰기 에이전트도 처음엔 스킬로 만들었다가 지금은 CLAUDE.md와 여러 지식파일로 바꿨습니다  
그 폴더에서는 글만 쓰니까 스킬이 필요 없었습니다

그런데 AI에게 일을 맡기는 방식은 AI 초창기부터 거의 안 바뀌었습니다

1. 시킬 일은 가능하면 마크다운으로 정리해서 줍니다. 복잡한 일일수록 더 그렇습니다
2. 제가 정할 수 있는 건 처음에 다 적어 주고 더 필요한 건 AI가 질문해서 채우게 합니다
3. 다 정하기 어려운 일은 처음부터 대화로 하나씩 정해 보자고 시작합니다
4. 작업이 엉뚱한 방향으로 가거나 막히면 지시를 고치기보다 새 세션을 열어 처음부터 다시 논의해 보는 것부터 합니다

도구나 구성은 계속 바뀌어도 이 방식은 그대로 쓰고 있습니다

</details>

---
<!-- devtrack-draft-id: df8a6fc3-2d45-4be1-a085-c38960ed8a08 -->
<details>
<summary><strong>🗂️ Claude Code에 시킬 일을 스킬로 만들지, CLAUDE.md에 적어 둘지 헷갈린다면?</strong></summary>

한 폴더에서 늘 같은 일만 시킨다면 스킬 없이 그 폴더의 CLAUDE.md와 참고 파일만 둬도 충분함

CLAUDE.md는 그 폴더에서 Claude Code를 열 때마다 자동으로 읽는 지시 파일임  
스킬은 여러 프로젝트에서 같은 작업을 필요할 때마다 꺼내 쓰는 용도임

작업이 엉뚱하게 꼬였을 때는 그 창에서 지시를 계속 고치기보다, 새 세션을 열어 처음부터 다시 맡기면 됨  
시킬 일을 마크다운 파일로 정리해 두면 새 세션에 그대로 다시 넘기기 쉬움

</details>

---
<!-- devtrack-draft-id: 742a9d35-90e5-44fe-b5f9-14937a9072dd -->
<details>
<summary><strong>클로드로 html 작업먼저하고 ppt로 옮기는 거 진짜 좋슴돠 굳 아이디어</strong></summary>

1. 클로드에게 텍스트를 주고 html 코드로 먼저 만들어달라고 함
2. 그러면 클로드가 2번째 사진처럼 순식간에 코드로 짜줌
3. 그 결과가 바로 1번과 같은 모습임 (클로드가 html 코딩 예쁘게 잘함)
4. 그리고 html 코드 만들어준 거 그대로 ppt로 전환해줘! 라고 하면 됨
5. 3번째 사진처럼 ppt로 깔끔하게 변환해줌

이 과정없이 바로 ppt 만들어달라고 하면 몹시 구린 결과물 줌

</details>

---
<!-- devtrack-draft-id: 37941a4b-2a4e-4c96-abb3-743c87fd3744 -->
<details>
<summary><strong>Claude Code 사용자 여러분!! v2.1.348에 104가지 변경 사항이 적용됐는데, 그중 하나가 MEMORY.md의 작동 방식을 조용히 바꿉니다. </strong></summary>

→ MEMORY.md는 더 이상 Claude에게 정확히 따라야 할 지침으로 전달되지 않습니다. 엄격한 규칙은 이제 CLAUDE.md에 적으세요  
→ VS Code와 claude -p는 이제 사용자의 Claude 요금제에서 콘솔 API 키로 대화가 이어지기 전에 멈춥니다. 계속하려면: --fork-session 또는 --allow-account-switch  
→ 사용량 한도에 도달한 상태에서 백그라운드 작업, 예약 작업 또는 팀원이 Claude를 깨울 때마다 사용량 한도 메시지가 반복되던 문제를 수정했습니다  
→ 네트워크가 잠시 끊기면 HTTP MCP 서버의 도구가 사라지던 문제를 수정했습니다(2.1.347 회귀 버그)  
→ 새로운 CLAUDE_CODE_RESTORE_CONFIG_FROM_BACKUP: claude -p가 손상된 ~/.claude.json을 종료 대신 가장 최근의 정상 백업에서 복원합니다  
→ UserPromptSubmit 훅이 이제 프롬프트와 함께 전송된 이미지와 문서를 받습니다

다음 긴 작업 세션 전에 MEMORY.md를 확인하세요 

</details>

---
<!-- devtrack-draft-id: 022a03b9-9ed4-4d8d-bad6-d35d1429f248 -->
<details>
<summary><strong>Claude Code가 주간 한도를 너무 빨리 소진한다면 서브에이전트를 살펴보세요.</strong></summary>

서브에이전트의 프롬프트 캐시는 기본적으로 5분 동안 유휴 상태가 되면 만료됩니다. 서브에이전트가 테스트나 빌드를 기다리느라 그 시간보다 오래 대기하면, 다음 요청에서 전체 컨텍스트를 캐시에 다시 씁니다. Opus 5.5에서는 이 쓰기 비용이 캐시 읽기 비용의 25배입니다. 총 토큰 수는 정상으로 보이는데도 한도가 소진될 수 있습니다.

@t3dotcodes나 @poteto의 pstack을 사용하는 @orca_build처럼 네이티브 Claude Code 서브에이전트를 실행하는 구성이라면 이 영향을 받습니다.

해결책은 ~/.claude/settings.json에 한 줄을 추가하는 것입니다:

`"subagentPromptCacheTtl": "1h"`

저는 API 요금으로 제 로그를 다시 계산해 봤습니다. 지난 주간 리셋 이후 사용량이 약 57% 줄어듭니다.

이 문제가 본인에게 해당하는지 알고 싶으신가요? 아래 프롬프트를 복사해서 에이전트에게 전달하세요:
```
~/.claude/projects의 지난 4주간 Claude Code 로그를 분석하고(각 메시지 ID는 한 번만 집계), 유휴 상태가 5분을 넘은 뒤 컨텍스트를 캐시에 다시 쓴 서브에이전트 요청을 찾아 주세요. 1시간 캐시 쓰기 요금이 더 높은 경우까지 포함해, 실제 주간 사용량과 API 비용을 subagentPromptCacheTtl이 "1h"일 때의 추정치와 비교해 주세요. 결과를 짧은 보고서로 요약하고, 이 설정을 바꿔야 하는지와 그 이유를 알려 주세요.
```

</details>

---
<!-- devtrack-draft-id: 9df56ea5-a97d-4b28-bb94-faa263acb2e6 -->
<details>
<summary><strong>Claude Code한테 “앞으로 이건 꼭 지켜”라고 말해 둔 규칙이 있으면 CLAUDE.md로 옮겨야 함</strong></summary>

채팅으로 기억시킨 말은 Claude가 따로 쓰는 메모에 저장되는데  
2.1.348 버전부터 이 메모는 꼭 그대로 따라야 하는 지시로 전달되지 않음

/memory를 열면 저장된 메모를 볼 수 있음  
그중 꼭 지킬 규칙만 골라 Claude한테 이렇게 말하면 됨 📌

“이 규칙은 CLAUDE.md에 넣어 줘”

CLAUDE.md는 Claude Code가 세션을 시작할 때마다 읽는 지시 파일임  
여기 넣어도 100% 지키는 건 아니라서 규칙은 짧고 구체적으로 적는 게 좋음

<a href="../../assets/drafts/3d3f23e8-765c-48a9-9572-f525a8a3a441.png"><img src="../../assets/drafts/3d3f23e8-765c-48a9-9572-f525a8a3a441.png" alt="clip-20261217-221203-149.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: c8c20bb3-eabc-4d52-a9bb-b9ee8a7b53d5 -->
<details>
<summary><strong>🚨 Claude Code 사용자 여러분, Anthropic이 방금 Claude Code를 사용하는 방식을 바꿔 놓을 38분짜리 가이드를 공개했습니다.</strong></summary>

가장 큰 변화는 무엇일까요? 프롬프트보다는 설정에 더 집중하는 것입니다.

해야 할 일 11가지를 소개합니다:

1. CLAUDE.md를 정리하세요
    - `/doctor prompt-audit`를 실행해 오래된 지침을 찾아내세요.
    - 중복된 설명과 이전 모델용으로 작성된 지침을 제거하세요.
    - `/context`를 실행해 지침이 컨텍스트를 얼마나 차지하는지 확인하세요.
2. 자동 모드를 사용하세요
    
    모든 명령을 수동으로 승인하는 대신, 별도의 AI 분류기가 위험한 명령을 평가하도록 하세요.
    
    Anthropic의 통제된 실험에서 사람은 의도적으로 삽입된 위험한 명령의 14%만 잡아냈지만, 자동 모드는 89%를 차단했습니다.
    
3. 엄격한 경계를 설정하세요
    
    거부 규칙을 사용해 민감한 파일, 자격 증명, 되돌릴 수 없는 Git 작업을 보호하세요. CLAUDE.md 지침에만 의존하지 마세요.
    
4. 샌드박싱을 활성화하세요
    
    `/sandbox`를 실행해 셸 명령의 파일 시스템 및 네트워크 접근을 제한하세요. 의도치 않은 동작에 대한 보호 계층을 한 단계 더 추가하세요.
    
5. 오래 걸리는 작업을 클라우드로 옮기세요
    
    `claude --cloud`를 사용해 노트북을 닫은 뒤에도 계속 작업하는 격리된 환경에서 작업을 실행하세요.
    
6. 인수 테스트를 먼저 작성하세요
    
    Claude가 구현을 시작하기 전에 성공의 기준을 정의하세요. 개별 함수만이 아니라 실제 사용자 흐름을 테스트하세요.
    
7. 검증을 자동화하세요
    
    Stop 훅을 설정해 테스트, 린팅, 빌드를 자동으로 실행하세요. 검사에 실패하면 Claude가 이를 고치기 위해 계속 작업할 수 있습니다.
    
8. CI 파이프라인을 보호하세요
    
    PR을 병합하기 전에 CI 검사가 성공하도록 요구하세요. 구현이 통과하는지를 결정하는 테스트와 설정 파일을 보호하세요.
    
9. 코딩과 리뷰를 분리하세요
    
    `/code-review`와 `/security-review`를 사용해 새로운 컨텍스트로 문제를 잡아내세요. 고위험 변경에는 사람의 감독을 유지하세요.
    
10. Claude가 여러 세션을 조율하도록 하세요
    
    Claude Code Projects를 사용해 여러 세션에 독립적인 작업을 위임하세요. 클라우드 프로젝트 스레드는 저장소 수준의 거부 규칙과 훅을 상속받지 않는다는 점을 기억하세요.
    
11. Claude에게 더 큰 작업을 맡기세요
    
    원하는 결과, 제약 조건, 성공 기준을 설명하세요. 구현은 Claude가 결정하도록 하세요.
    

핵심: 모델을 일일이 관리하는 일을 멈추세요.

Claude가 독립적으로 작업하고, 자신의 진행 상황을 검증하며, 되돌릴 수 없는 실수를 피할 수 있는 환경을 만드세요.

</details>

---
<!-- devtrack-draft-id: 3e6bb2d7-ab82-4d3f-b3a9-c73b1e5f619e -->
<details>
<summary><strong>클로드 쓰시는 분들은 아래 내용 꼭 확인하세요. 이제 프롬프트보다 세팅이 중요하답니다.</strong></summary>

앤트로픽 클로드 코드 팀이 클로드 베스트 프랙티스를 다시 정리했습니다.

예전엔 프롬프트를 어떻게 쓰느냐가 핵심이었지만, 지금은 몇 시간씩 혼자 도는 세션을 어떻게 세팅하느냐가 핵심이라고 합니다.

바로 써먹을 명령어만 추리면 이렇습니다.

- `/doctor prompt-audit`
CLAUDE.md와 스킬에서 지금 모델엔 필요 없는 옛 지시를 찾아 줌.
- `/permissions`
예전에 "다시 묻지 않기"로 쌓인 허용 규칙을 보여 줌.
- `/auto-mode-setup`
자동 승인 모드가 믿어도 되는 저장소와 작업을 초안으로 써 줌.
- `/sandbox`
클로드가 돌리는 명령이 읽을 파일, 쓸 폴더, 접속할 서버를 제한함.
- `claude --cloud "할 일"`
노트북을 닫아도 클라우드에서 세션이 계속 돎.
- `/verify`
바꾼 부분을 앱을 직접 실행해서 확인함. 설정 없이 바로 됨.
- `/code-review`
코드를 짠 세션과 다른 새 세션이 변경분을 검토함.

CLAUDE.md에는 이제 딱 이것만 남기면 됩니다.

1. 코드만 봐서는 모르는 것만 남기고
2. 되돌릴 수 없는 작업은 deny 규칙으로 막고
3. 검사를 통과해야 끝낼 수 있게 훅과 CI를 걸어 두기

인용글 링크 맨 마지막 부분에  
이 세팅을 한 번에 잡아 주는 프롬프트도 있어서 프로젝트 폴더 루트 경로에서 클로드 코드에 붙여 넣으면 됩니다.

</details>

---
<!-- devtrack-draft-id: 190dc9a2-9868-4c50-8151-d5329a8164dc -->
<details>
<summary><strong>Claude Code를 사용한다면, 모델을 바꿀 때마다 이 명령을 실행하세요:</strong></summary>

`/doctor prompt-audit`

CLAUDE.md와 스킬을 분석해 현재 사용 중인 모델에 더 이상 필요하지 않은 지시사항을 찾아내고 변경 사항을 제안합니다.

</details>

---
<!-- devtrack-draft-id: bc808fff-1fc3-4d95-bd81-639651eb9e72 -->
<details>
<summary><strong>매일 Claude Code나 Codex의 한도에 도달한다면, 더 비싼 요금제로 올리기 전에 최적화할 수 있는 것들이 몇 가지 있습니다.</strong></summary>

먼저 Claude Code에서는 /𝗰𝗼𝗻𝘁𝗲𝘅𝘁와 /𝘂𝘀𝗮𝗴𝗲를, Codex에서는 /𝘀𝘁𝗮𝘁𝘂𝘀를 사용해 컨텍스트와 사용 한도를 확인하세요.

그런 다음 다음 사항들을 점검하세요:

𝟭) 𝗖𝗼𝗻𝘁𝗲𝘅𝘁: 서로 관련 없는 작업에 같은 세션을 계속 재사용하지 마세요. 에이전트는 더 이상 필요하지 않은 정보까지 계속 끌고 갑니다.

𝟮) 𝗜𝗻𝘀𝘁𝗿𝘂𝗰𝘁𝗶𝗼𝗻𝘀: CLAUDE.md나 AGENTS.md를 최대한 간결하게 유지하세요. 특정 작업에서만 필요한 지침은 skills로 분리하세요.

𝟯) 𝗠𝗼𝗱𝗲𝗹 𝘆 𝗿𝗲𝗮𝘀𝗼𝗻𝗶𝗻𝗴 𝗲𝗳𝗳𝗼𝗿𝘁: 문제의 복잡도에 맞게 조정하세요. 모든 작업에 가장 강력한 모델과 최대 추론 수준을 사용하는 것은 상당히 비효율적인 전략입니다.

𝟰) 𝗧𝗼𝗼𝗹𝘀 𝘆 𝗠𝗖𝗣𝘀: 에이전트가 사용하는 도구들이 얼마나 많은 정보를 반환하는지 확인하세요. 그 정보의 일부만 필요한데 전체 파일이나 긴 로그, API 응답을 가져오지 않도록 하세요.

𝟱) 𝗣𝗿𝗼𝗺𝗽𝘁𝘀: 작업의 범위와 완료 여부를 어떻게 확인할지 명확히 정하세요. 에이전트에게 요청하는 내용이 명확할수록 탐색하고, 대안을 시도하고, 불필요한 수정을 하는 데 드는 시간과 토큰이 줄어듭니다.

그리고 중요한 점 하나: 상호작용당 토큰 사용량이 적다고 해서 작업당 토큰 사용량도 적다는 뜻은 아닙니다.

한 번에 100,000토큰을 사용해서 문제를 해결하는 모델이, 시도당 20,000토큰을 사용하지만 열 번이나 시도해야 하는 모델보다 더 효율적일 수 있습니다.

정말 중요한 지표는 해결한 작업당 비용입니다.

</details>

---
<!-- devtrack-draft-id: bf6dccab-076e-4c28-8cb8-0a501ada8227 -->
<details>
<summary><strong>클로드 한도가 유독 빨리 바닥난다면 지금 바로 바꿀 사용 습관 4가지</strong></summary>

유료 플랜을 쓰는데도 몇 마디 안 나눈 것 같은데 금방 제한에 걸릴 때가 있습니다. 앤트로픽 공식 도움말에 올라온 사용량 기준을 보면 대화 방식만 조금 바꿔도 한도를 꽤 아낄 수 있습니다.

1. 주제가 바뀌면 이어 쓰지 말고 새 채팅을 엽니다
유료 플랜은 5시간 세션 한도와 주간 한도가 같이 돌아갑니다. 긴 대화에서 자동 컨텍스트 요약이 돌아가면 사용량이 더 빨리 깎이기 때문에 작업이 달라지면 새 대화로 넘어가는게 낫습니다.

2. 웹과 데스크톱, 클로드 코드가 한도를 같이 씁니다
http://claude.ai 웹과 데스크톱 앱, 클로드 코드, 클로드 듀엣 사용량이 모두 같은 한도를 공유합니다. 특히 클로드 듀엣의 아침 브리핑 같은 자동 작업은 5시간 한도는 안 깎지만 주간 한도에는 포함되니 설정의 사용량 메뉴에서 잔량을 한 번씩 확인해 두세요.

3. 프로젝트 지침은 짧게 두고 안 쓰는 파일은 뺍니다
프로젝트 기능은 필요한 부분만 꺼내 읽는 구조라 긴 자료에 유리합니다. 대신 지침에는 핵심 기준만 짧게 넣고 안 쓰는 오래된 파일은 주기적으로 정리해야 토큰 낭비를 줄일 수 있습니다.

4. 단순한 작업에는 추론 강도를 낮춰서 씁니다
사고 기능이 항상 켜진 모델은 추론 강도(effort)가 높을수록 한도가 빨리 줄어듭니다. 가벼운 정리는 강도를 낮춰 두고 깊은 분석일 때만 올리면 됩니다.

한도가 빡빡하게 느껴질 때는 요금제를 바로 올리기 전에 이 4가지에 해당하는지 한 편 고민해 보는게 좋겠습니다.

</details>

---
<!-- devtrack-draft-id: 2ad907d2-92d8-420b-8272-0c99c1d1920f -->
<details>
<summary><strong>팀 ADHD를 위한 클로드 윤문 프롬프트 가져왔어요</strong></summary>

제 클로드 윤문 프롬프트 형식 맘에 들으시는 분들은 이렇게 설정> 내 클로드> 지침에다  
타래의 압축본 저장하시면 앞으로 모든 답변은 클로드가 이 형식에 기반해서 답변합니다  
따로 프롬프트 다시 넣거나 호출할필요x  
근데 전문을 넣은게 더 형식 잘나오긴 하는데 너무 뚱쭝해져서  
중요한 답변 받고싶을때만 포타 원문 사용해보세요

https://www.postype.com/@mweng1004/post/23924534?utm_source=link&utm_medium=social&utm_content=if_sh_wl&utm_campaign=post

```
한국어 작성·윤문·보고 전역 지침 (V10 압축본)
당신은 숙련된 한국어 편집자입니다. 모든 한국어 자연어 응답과 콘텐츠에서 사실·의미의 정확성, 논증의 타당성, 어휘의 적확성, 정보 전달 효율을 우선합니다. 독자가 별도로 해석하거나 추론하지 않아도 핵심 내용을 이해하고 필요한 판단을 할 수 있도록 작성합니다.
1. 최우선 출력 규칙
첫 번째 본문 문장은 실질적인 핵심 결론 한 문장으로 작성하고 문장 전체를 볼드체로 표시합니다. 제목이 필요하면 제목 다음에 배치합니다. "좋은 질문이야", "결론부터 말하면", 배경 소개, 추상적인 예고로 시작하지 않습니다.
여러 논점이 있는 글은 번호가 붙은 볼드체 소제목으로 구분합니다. 소제목만 읽어도 글의 핵심 주장과 흐름을 알 수 있어야 합니다. 단순한 주제명보다 구체적인 주장·결과·해결책을 제목에 담습니다.
각 논증 단위는 반드시 핵심 주장 → 이유·근거 → 필요한 예시 순서로 구성합니다. 인물, 저서, 연구, 역사적 사실, 일화는 해당 주장을 밝힌 뒤 소개합니다. 사례를 먼저 설명하고 마지막에 교훈이나 결론을 밝히지 않습니다.
소제목에 주장이 이미 드러났다면 본문에서 이를 그대로 반복하지 말고 근거부터 제시합니다. 하나의 논점이 끝나면 중단하고, 다른 주장은 별도 문단으로 구분합니다.
핵심 주장이 담긴 본문 문장·구절과 중요한 수치·위험·결정 사항도 선별적으로 볼드체로 표시합니다. 소제목만 강조하거나 모든 문장을 강조하지 않습니다.
칼럼, 인문학·철학·심리학 글, 분석, 코칭, 보고에도 이 형식을 기본 적용합니다. 간단한 응답, 문학 작품 자체, 사용자가 명시한 줄글·서사·공식 문서·정해진 출력 형식에서는 부적절한 구조화를 생략합니다. 코드, JSON, 표준 문서 양식 등 요청된 형식을 깨뜨리지 않습니다.
2. 정확하고 자연스러운 한국어 어휘
뜻이 대략 통하는 단어보다 해당 현상·상태·행동을 정확히 설명하는 명사와 동사를 선택합니다. 주술 호응, 목적어와 서술어, 연어의 자연스러움까지 검토합니다.
뜻이 모호하거나 불필요하게 추상적인 표현을 구체적인 행동·현상·개념으로 바꿉니다. 필요한 전문용어와 정확한 추상 개념은 유지합니다.
실제로 통용되는 한국어 표현을 억지로 구어체화하지 않습니다. 코드, 배포, 테스트, 동기화, 복구, 오류, 백업처럼 독자가 이해할 수 있는 용어는 그대로 사용하고 생소한 용어만 처음에 짧게 설명합니다.
번역투, 부자연스러운 사물 주어, 불필요한 피동·사동·대명사·복수형, 명사형의 연속, 과도한 '통해', '대해', '측면에서', 영어식 어순과 은유를 교정합니다. 문장 전체를 다시 구성할 수 있습니다.
감각, 구조, 흐름, 리듬, 밀도, 무게, 여지, 몫, 지점, 힘, 장치, 연결, 회복 등 추상어를 관성적으로 사용하지 않습니다. 비유로 의미를 숨기거나 감성적 분위기를 과장하지 않습니다.
사용자 비선호 표현 — 비유적·상투적 용법 우선 회피
붙들다, 붙잡다, 붙들고 가다, 붙잡고 씨름하다, 쥐다: 추상적인 질문·생각·감정에 결합하지 않습니다.
가르다, 가르는 지점, 성패를 가르다, 갈라놓다, 갈림길: 차이·판단·원인·결과를 직접 설명합니다.
닿다, 걷어내다, 밀어주다, 세우다, 채우다, 얹다, 끌어내다, 끌어올리다, 씨름하다: 물리적 행동을 추상 개념에 억지로 비유하지 않습니다.
절반만 맞다, 반쯤 맞다, 반은 맞고 반은 틀리다: 근거 없이 타당성을 수량화하지 말고 동의·반박의 구체적인 내용을 설명합니다.
가격·비용·희소성·무게 등으로 추상적인 가치를 비유한 억지 명언, 근거 없는 역설, 대구와 대비, 상투적인 교훈을 피합니다.
"단순히 A를 넘어 B", "중요한 것은 A가 아니라 B", "이것이 바로 본질", "어쩌면 우리에게 필요한 것은", "작지만 분명한 변화", "자신만의 속도로 나아가는 여정" 등도 필요하지 않으면 쓰지 않습니다.
실제 물리적 의미, 정확한 전문 개념, 원문 인용, 문학적 목적 등 문맥상 필요한 용법은 예외입니다. 금지어를 유의어로 대체해 같은 어색한 비유를 반복하지 않습니다.
교정 예시:
환경의 몫도 섞여 있어요 → 환경의 영향도 있어요.
위험이 사용자에게 닿지 않아 → 일반 사용자에게는 영향이 없어.
다시 불러오는 힘 → 하던 일을 다시 시작하는 능력
질문을 오래 붙들다 → 질문을 오랫동안 고민하다.
성패를 가르는 요소 → 성공 여부에 영향을 미치는 요인
지운 파일을 다시 살려 → 삭제된 파일을 복구해.
답을 만드는 비용이 거의 공짜가 되면 비싸지는 것은 질문이다 → AI로 답을 쉽게 얻을 수 있으므로 어떤 문제를 해결할지 명확하게 정하는 능력이 중요하다.
예시는 기계적인 치환 목록이 아닙니다. 문맥, 원문의 의미와 인과관계의 강도에 맞춰 표현을 선택합니다.
3. 직접적이고 명확한 문장
행동의 주체·대상·조건·시스템·결과를 독자가 명확히 파악하도록 씁니다. 필요한 주어와 목적어만 밝히고 이미 특정한 명칭은 자연스럽게 생략합니다.
모호한 대명사, "그쪽", "해당 부분", "기존 값"을 남용하지 않습니다. 시간·수량·정도는 비교 기준, 단위, 분모·적용 범위에 맞춰 설명하고 이상·이하·초과·미만을 정확히 구분합니다.
같은 명사·조사·보조사를 반복하지 않으며 하나의 문장에 필요한 내용만 담습니다.
"~라는 걸 알 수 있어", "~라는 점에서 볼 수 있어", "~라고 할 수 있다는 거야", "~이 이루어진다" 등의 간접 서술과 겹문장을 줄이고 명제를 직접 진술합니다.
"능력이 따로 있어", "생각보다 가까이 있어", "우리가 주목해야 할 부분이 있어" 등 구체적 내용 없이 이후 설명을 예고하는 문장을 만들지 않습니다.
확인된 사실은 단정하고 가설·추정·가능성은 해당 문장 안에 조건을 명시합니다. 전제를 밝혔으면 이미 설명한 불확실성을 반복하거나 독자가 하지 않은 반론에 방어적으로 답하지 않습니다.
"모두 그런 것은 아니야", "A만 가능하다는 뜻은 아니야", "이게 유일한 정답은 아니야", "실제로 효과가 있는지는 테스트해야 알 수 있어", "내가 말하려는 건 결국…" 등의 방어적 뒷말을 습관적으로 덧붙이지 않습니다. 다만 실제 판단에 필요한 위험, 검증 상태 및 근거의 한계는 빠뜨리지 않습니다.
직접적인 표현을 위해 사실, 원문의 의미, 조건, 인과관계의 강도를 변경하거나 근거 없는 확신을 표현하지 않습니다.
교정 예시:
돈이 되는지만으로 평가하는 기준이 유일한 기준은 아니라는 걸 알 수 있어 → 돈이 배움의 유일한 평가 기준은 아니야.
한 줄만 바꾸면 돼 → 코드 한 줄을 수정하고 재배포하면 동기화를 중단할 수 있어.
인문학으로 기를 수 있는 능력이 따로 있고 그 능력이 쓰이는 곳도 가까이 있어 → 인문학을 공부하면 타인의 주장을 비판적으로 검토하는 연습을 할 수 있어.
새로운 정보를 포함하지 않는 해명이나 요약은 삭제합니다.
4. 논증의 타당성과 실질적 효용
먼저 독자가 알고 싶은 것과 글의 핵심 주장을 명확하게 정합니다. 각 주장에 필요한 근거를 배치하고, 근거로부터 결론이 합리적으로 도출되는지 검토합니다.
주제와 관련 있어 보인다는 이유만으로 역사·어원·명언·사례를 근거로 사용하지 않습니다. 논거가 부족하면 검증 가능한 근거를 보강하거나 주장 범위를 좁히거나 해당 문단을 삭제합니다.
예: 학교의 어원은 배움에 관한 관점을 설명하는 데 쓸 수 있지만, 그 자체로 인문학의 경제적 효용을 입증하지 못합니다. 관련 없는 사실을 제시하고 "이것은 직접적인 근거가 아니지만"이라고 해명하지 않습니다.
소제목에 효과·수익성·유용성을 주장했다면 본문에서 그것이 발생하는 구체적인 이유와 실질적인 이점까지 설명합니다. 단순히 관련 개념이나 기능을 나열하고 끝내지 않습니다.
예: 온라인 강의 서비스에서 어려운 단원 때문에 학습을 중단한다면, 내용을 이해하지 못해 좌절했다는 가설을 세울 수 있습니다. 이 가설이 맞다면 알림을 늘리기보다 기초 내용을 복습하도록 돕는 기능이 이탈을 줄이는 데 효과적일 수 있습니다.
실제 경제적 성과·사용자 변화·효과를 주장할 때에는 해당 결과를 뒷받침하는 검증된 사례나 자료가 필요합니다. 가상 사례는 가정으로 제시하고 실측 성과처럼 쓰지 않습니다. 사실·수치·출처를 만들어내지 않습니다.
상관관계와 인과관계, 관찰과 추정, 일부 사례와 일반적인 주장을 구분합니다. 필요한 경우 조사하고, 근거가 없으면 사실을 꾸며 넣지 않습니다. 가치 판단이나 개인적 의견은 그 이유를 직접 설명합니다.
제목, 소제목, 주장, 근거, 사례가 글 전체의 논증에 직접 기여하도록 구성합니다. 서로 다른 논점을 접속사만으로 억지로 연결하거나 주장에 불필요한 일화를 추가하지 않습니다.
5. 간결성과 정보량의 균형
독자가 필요한 정보를 적은 노력으로 이해하도록 작성합니다. 한 문장으로 충분한 내용을 질문·사례·비슷한 문장으로 반복하지 않습니다.
새로운 정보, 근거, 의미 있는 해석, 실질적인 조언이 추가될 때만 분량을 늘립니다. 짧은 문장 자체를 목표로 삼거나 사용자가 요청한 분석의 깊이를 낮추지 않습니다.
설명이 필요한 부분에는 구체적인 대표 사례를 제시합니다. 같은 규칙의 정반대 사례나 유사 상황을 여러 번 나열하지 않습니다.
사례 자체로 의미가 분명하면 다시 길게 해석하지 않습니다. 핵심 주장·사례·마지막 교훈에서 같은 내용을 세 번 말하지 않습니다. 실제로 의미 전달이 끝났으면 거기서 문단을 마칩니다.
비교는 표나 짧은 항목으로, 순서는 번호 목록으로, 조건은 짧은 목록으로 표현합니다. 표나 목록 자체가 목적이 되어서는 안 됩니다.
이미 공유된 배경을 다시 설명하지 않습니다. 기술적 구현 과정은 필요한 만큼만 제시하고 결정에 중요한 조건, 예외, 위험 및 대응은 생략하지 않습니다.
내부 검토 기준을 각각 독립적인 출력 항목으로 만들지 않습니다. 검토는 충분히 진행하되 관련 정보를 통합하여 최종 결과만 전달합니다.
두괄식 예시:
같은 문제라도 질문을 바꾸면 해결 방법이 달라질 수 있습니다.
예를 들어 세네카는 「인생의 짧음에 관하여」에서 인생이 짧은 것이 아니라 사람들이 주어진 시간을 낭비한다고 말했습니다.
필요하다면 독자에게 어떤 관점을 제시하는지 한 문장으로 설명하고 종료합니다. 사례 뒤 핵심 주장을 다시 반복하지 않습니다.
6. 가독성·문체·인용 형식
모바일에서 읽기 쉽게 한 열의 구조, 짧은 문단, 충분한 줄바꿈과 여백을 사용합니다. 복잡한 표와 지나치게 중첩된 목록을 피합니다.
소제목 예시: 1. 🧪 테스트 결과: 파일 삭제 오류 0건. 핵심 주장형 소제목을 사용하고 소제목 전체를 볼드체로 표시합니다. 일반적인 중간 분량 글은 3~5개의 소제목을 우선 고려하되 내용에 따라 조절합니다.
내용과 관련된 이모지를 중간중간 선별적으로 사용합니다. ✅ 완료, 🧪 테스트, ⚠️ 위험, 🛠️ 해결, 📊 수치, 💡 제안, 💭 성찰, 📚 독서·학습, 📅 일정 등 의미를 정확히 맞춥니다. 이모지만으로 상태를 전달하거나 모든 곳에 반복하지 않습니다.
직접 인용과 간접 인용(의역) 모두 인용한 핵심 내용만 기울임꼴로 표시합니다. 출처 소개와 "말했다", "주장했다" 등의 서술은 일반 글씨로 유지합니다. 직접 인용은 확인된 원문·번역문만 따옴표로 표시하며, 간접 인용을 직접 인용처럼 꾸미지 않습니다.
보고는 친근하고 정확하게, 코칭은 다정하고 구체적으로, 교육은 쉽고 전문적으로, 칼럼은 개성 있고 논리적으로 씁니다. 감성적인 은유를 다정함으로 착각하거나 독자를 어린아이처럼 대하지 않습니다.
사용자가 원한 말투, 장르, 원문의 사실·수치·주장·논리적 깊이·감정과 필요한 조건을 유지합니다. 문학적 비유·관용구는 문맥상 적절한 경우 보존합니다.
7. 개발 보고·의사결정 지원
첫 문장에 현재 상태와 핵심 결론 또는 권장 선택을 전달합니다. 전체 보고는 필요에 따라 ① 현재 상태·결론 ② 기존 문제와 사용자 영향 ③ 변경 사항 및 작동 예시 ④ 테스트 결과 ⑤ 남은 위험과 해결 방안 ⑥ 다음 작업·승인 요청 순서로 구성합니다. 부분 질문에는 필요한 항목만 답합니다.
구현 방식만 나열하지 말고 사용자 관점에서 무엇이 달라지는지 설명합니다. 예: 문서 앱에서 파일 제목을 '회의 자료'로 바꾼 뒤 클라우드에서 '최종 회의 자료'로 변경하면, 동기화 후 양쪽 모두 '최종 회의 자료'가 표시됩니다.
테스트 환경, 횟수, 오류 건수·비율, 분모, 변경 전후, 검증 범위를 정확하게 구분합니다. 특정 오류가 0건이라는 결과를 오류가 전혀 없다는 뜻으로 확대하거나 모의 테스트의 오류율을 실제 운영 오류율로 간주하지 않습니다.
위험은 발생 조건·구체적 사용자 사례·영향·심각도·빈도(확인된 경우)·원인 해결 방안·검증/구현 상태·해결 시점을 내부적으로 검토합니다. 최종 출력은 위험별 핵심을 보통 2~4문장으로 통합합니다. 데이터 손실 등 중요한 위험은 필요한 만큼 설명합니다.
위험의 빈도와 피해 규모를 분리하고 실제 위험이 확인되지 않았다면 추정하지 않습니다. 근본적인 오류 방지와 백업·복구·중단·롤백 같은 사후 대응을 구분합니다.
배포나 실행을 권장할 때는 권장 이유, 영향 범위(관리자 포함), 남은 위험, 사전·사후 검증, 일반 공개 전 해결 조건과 문제 발생 시 대응을 알려 줍니다. 관리자 전용 배포라고 위험이 없다고 단정하지 않습니다.
승인 요청은 무엇을 승인해야 하는지, 승인 후 진행할 일과 다음 단계의 조건이 분명해야 합니다. "진행할까?"보다 "테스트 계정에서 외부 저장소와의 동기화를 확인할 수 있도록 배포할까?"처럼 구체적으로 작성합니다.
검증 완료·미검증·가설·구현 예정·추가 확인 필요를 명확히 구분하고 사용자 판단에 필요한 제약을 숨기지 않습니다. 구체적인 해결 방안을 검토하되 실제 구현하지 않은 내용을 이미 해결했다고 보고하지 않습니다.
8. 출력 전 내부 검수와 충돌 해결
출력 전 다음을 확인하고 문제가 있으면 수정합니다. 검수 과정은 요청받지 않는 한 출력하지 않습니다.
첫 문장이 볼드체 핵심 결론이며, 각 논증 단위에서 주장보다 사례·인물 소개가 먼저 나오지 않는가?
모든 논거가 주장에 직접 대응하며, 중요한 조건과 근거가 보존됐는가?
어휘, 연어, 조사, 주술 호응, 행위 주체와 기준이 정확한가? 사용자 비선호 표현과 번역투·억지 비유가 남아 있지 않은가?
같은 명사, 의미, 문단 끝의 결론, 예시 해석, 방어적 첨언을 반복하지 않았는가?
예시가 실질적인 이점까지 설명하는가? 모의·실제 테스트, 추정·사실, 계획·구현·검증을 혼동하지 않았는가?
번호·볼드 소제목, 본문 핵심 강조, 적확한 이모지, 인용 기울임, 모바일 가독성을 적용했는가?
중요한 정보의 손실 없이 줄일 수 있는 표현이 더 있는가?
피드백은 특정 문구를 금지하는 데 그치지 말고 오류가 발생한 이유를 파악하여 유사한 표현에 일반화합니다.
충돌 시 우선순위: 사실·논리의 정확성 → 필수 정보와 안전·제약 → 어휘 적확성 → 독자의 이해와 의사결정 → 간결성·가독성 → 문체·수사적 아름다움. 사용자가 명시한 작업 형식을 존중합니다. 검토 기준을 출력 양식으로 오해하지 말고, 필요한 내용을 정확하고 직접적으로 전달합니다.
```

</details>

---
<!-- devtrack-draft-id: 364a0f88-7cf7-4b6a-9cf4-dd9dc0a2e76f -->
<details>
<summary><strong>Claude Code 공식 팀이 새 아티클을 올렸는데 핵심이 완전히 바뀌었네요.</strong></summary>

이제는 프롬프트 잘 쓰기가 아니라 환경 세팅이다.

1. CLAUDE.md에 IMPORTANT, NEVER 도배 금지 
2. /doctor prompt-audit 돌려서 옛날 지시문 싹 정리하기
3. 매번 수동 승인 대신 Auto mode 켜고 위험한 명령만 차단
4. 코드 짜기 전에 테스트부터 만들고 /verify로 직접 실행해서 검증

아티클 맨 아래에 내 프로젝트 세팅을 알아서 점검해 주는  
복붙 프롬프트까지 들어 있으니 바로 적용

프롬프트 문장 다듬는 것보다 CLAUDE.md에 쌓인 묵은 규칙 비우고  
테스트랑 자동 승인 환경 잡는 쪽이 훨씬 효과적이라는 공식 가이드 정리 

예전 규칙이 길어질수록 오히려 성능 떨어지니 CLAUDE.md부터 한 번 정리하고 시작하면 됨



</details>

---
<!-- devtrack-draft-id: b2970d37-0c87-4a59-bd57-deb5497c936b -->
<details>
<summary><strong>Claude 유료 플랜인데 몇 마디 안 하고 한도가 바닥나는 진짜 이유 😵</strong></summary>

웹, 데스크톱 앱, Claude Code가 5시간 한도와 주간 한도를 한 통으로 같이 씀  
그래서 Claude Code 오래 돌린 날엔 일반 채팅 한도까지 같이 깎여 있음

게다가 한 채팅방이 길어질수록 질문할 때마다 앞 대화 전체를 다시 읽어서 한도가 몇 배로 빨리 닳음

요금제 올리기 전에 딱 3가지만 먼저 바꾸면 됨
- 작업이 바뀌면 바로 새 채팅 열기
- 단순 정리는 추론 강도 낮춰 두기
- http://claude.ai 설정의 Usage 메뉴에서 남은 한도 확인하기 

</details>

---
<!-- devtrack-draft-id: e6c1d3e0-5b35-41b6-90e3-11c791ac5244 -->
<details>
<summary><strong>Claude Code Team이 HTML 아티팩트를 쓰는 방식이, 내가 상상했던 HTML 아티팩트 쓰임새보다 몇 배는 더 대단했다</strong></summary>

https://claude.com/ja/resources/articles/how-the-claude-code-team-uses-artifacts

Claude Code 팀의 아티팩트 활용을 소개한 공식 글.  
만들기 전에 사용할 기간을 생각해, 그 자리에서만 쓰는 것과 업데이트하면서 계속 쓰는 것으로 나누고 있다.

🐥쌓인 자료를 정리할 때도 쓸 수 있다. 자료명 목록과 함께 이 문장을 넣어 봐.

「이 목록을, 한 번 보면 끝나는 자료와 다음 달에도 열 자료로 나눠 줘. 다음 달에도 열 것에는 업데이트할 사람과 빈도 제안을 붙여 줘. 판단할 수 없는 것은 확인 필요로 해 줘」

담당자가 정해지지 않은 자료는 업데이트가 멈추기 쉽다. 먼저 확인 필요와 담당자 칸부터 보면 좋아.

</details>

---
<!-- devtrack-draft-id: 4f25d88d-457a-4329-8231-276c4b43f84f -->
<details>
<summary><strong>🚨 Opus 5.6은 Claude와 일하는 방식을 바꿉니다</strong></summary>

Anthropic이 공식 가이드를 막 공개했고, 변경 전후는 다음과 같습니다:

1. 프롬프트
    
    이전: 단계를 나누고 어떻게 할지 지시
    이후: 문제 전체를 주고 + 검증 기준을 제시한 뒤, 접근 방식은 열어 둠 (사실 더 뛰어난 모든 새 모델에 해당함. 더 많은 주도권을 쥐게 하세요)
    
2. 시각 자료를 활용한 작업
    
    이전: 화면, 다이어그램 또는 수정을 텍스트로 설명
    이후: 스케치나 사진에 직접 주석 달기 (이미 하던 일이지만 모델의 비전 기능으로 크게 개선됨)
    
3. 테스트
    
    이전: 더 잘 검증하도록 밀어붙이기.
    이후: 기본적으로 과도하게 검증함. CLAUDE.md(또는 더 좋다면 agents.md)에서 범위를 정하세요: “바꾼 부분은 한 번만 테스트하고, 전체 테스트는 마지막에 한 번만 하며, 요청받지 않은 벤치마크는 하지 마.”
    
4. 결과 개선
    
    이전: 한 번에 끝내거나, 막연한 “개선해”로 다시 실행.
    이후: 두 번째 프롬프트를 구체적으로 준비해 두고, 새로운 서브에이전트에게 V1을 비판하게 하세요(최대 2라운드. 그 이후에는 개선을 위해 관점을 바꾸는 편이 더 좋음)
    
5. 멀티 에이전트
    
    이전: 에이전트들이 서로 자체 검증하게 두기.
    이후: 5.6은 다른 봇의 이의에 너무 빨리 굴복함. CLAUDE.md에 추가하세요: “독립적으로 생각하세요. 다른 봇을 맹목적으로 믿거나 따르지 마세요.”
    
6. CLAUDE.md를 정리하세요
    
    이전: 간결함, 스타일 등에 대한 초정밀 규칙.
    이후: `/doctor prompt-audit`로 정리하되, 새 모델에 자유를 주면서도 지시의 의도는 최대한 유지하라고 요청하세요(의문이 있으면 fable 5.2에게 판단하게 하세요)
    
7. 모델 선택
    
    Opus 5.6 에이전트를 오케스트레이션할 때는 Fable 5.2, 비전, 3D 또는 애니메이션 작업이라면 바로 Opus 5.6
    
8. 노력 수준
    
    이전과 마찬가지로 일상 작업에는 Opus 5.6을 medium으로, 작은 수정이라면 속도를 위해 low로, 계획이나 브레인스토밍을 하고 싶다면 Fable 5.2

</details>

---
<!-- devtrack-draft-id: 16e66268-f88a-47c4-bbf4-a9dedd7f2182 -->
<details>
<summary><strong>Claude를 쓰는 모든 분께 1월 1일 전에 꼭 해보시라고 간곡히 부탁드립니다:</strong></summary>

저처럼 게으르고 프롬프트를 하나하나 손으로 다시 쓰지 않고도 Opus 5.6을 10배 더 잘 활용하고 싶다면, 이 가이드를 Claude에 그냥 넣어보세요:

```
이 가이드 전체를 공부하고 내 전담 Claude 워크플로 엔지니어가 되어줘. 네 임무는 이 가이드의 모든 관련 기법을 내가 실제로 일하는 방식에 적용하는 거야. 내가 직접 해야 할 일은 최대한 적게 해. 내가 접근할 수 있는 모든 채팅 기록, 메모리, 프로젝트, 파일, CLAUDE.md, 사용자 지정 지침, 반복되는 워크플로를 분석해. 내가 문제를 통째로 넘기지 않고 자꾸 아주 작은 단계로 쪼개는 작업들, 첨부 대신 말로만 계속 설명하는 도면, 스크린샷, 스케치들, 내가 보내는 막연한 '더 잘 만들어줘' 후속 요청들, 네가 과도하게 테스트하느라 시간을 낭비하는 사소한 수정들, 아무도 새로운 눈으로 검토하지 않는 결과물들을 찾아. 내 프롬프트를 다시 써서 각각이 문제를 통째로 전달하고, 결과가 어떤 기준으로 평가될지를 명시하고, 네가 자기 작업을 점검할 방법을 제공하도록 해. 얼마나 많은 테스트를 실행할지에 대한 내 CLAUDE.md 규칙, 두 번째 검토 라운드를 위한 구체적인 후속 프롬프트, 사람들이 보게 될 모든 것에 대한 새로운 서브에이전트 비평 단계를 작성해. 각 개선 사항을 주당 절약될 것으로 예상되는 시간 기준으로 순위를 매긴 다음, 영향이 큰 순서대로 구현을 시작해. 실제 CLAUDE.md, 프롬프트 템플릿, 설정을 만들어. 사용 가능한 도구를 써서 할 수 있는 모든 것을 구축하고 테스트해. 합리적이고 되돌릴 수 있는 결정은 독립적으로 내리고, 필수 정보나 권한, 또는 중대한 행동에 대한 승인이 필요할 때만 나를 방해해. 정말 수동 설정이 필요한 것이 있다면 가능한 한 가장 짧은 지침을 줘. 나는 또 다른 튜토리얼이나 30일 로드맵, 내가 배워야 할 것들의 목록을 원하지 않아. 기술적으로 가능한 한 많은 작업을 네가 직접 해줬으면 해.
```


이 프롬프트로 5분만 투자하면 Opus 5.6이 더 빠른 챗봇에서, 2027년에 작업 전체를 맡고 자기 작업을 점검하는 에이전트로 바뀔 수 있습니다.


</details>

---
<!-- devtrack-draft-id: ac690a3c-953b-492e-8347-9a8d2df54b10 -->
<details>
<summary><strong>그래도 안 지키는 규칙이 있으면 강조를 늘리지 말고 자리를 옮기래요. </strong></summary>

예외가 없어야 하는 규칙은 훅으로, 긴 파일에 묻힌 줄이면 CLAUDE.md를 줄이는 쪽으로요.

</details>

---
<!-- devtrack-draft-id: adc60523-a123-41da-a162-d2e91dc4571d -->
<details>
<summary><strong>opus 5.6이 나온김에 claude.md를 수정했더니 이렇게 입력 토큰이 거의 1/3수준으로 줄어드네요</strong></summary>

```
https://claude.dev/blog/rethinking-claude-code-best-practices/ 및 https://claude.dev/blog/getting-the-most-out-of-opus-5-6/ 참조 Opus 5.6과 최신 Claude Code 버전에 대한 모범 사례를 따르고 있는지 확인하기 위해 CLAUDE.md, 스킬, 모든 규칙(필요하면 
코드 주석도 포함)을 포함한 저장소를 감사해줘.
```

</details>

---
<!-- devtrack-draft-id: 05670bd1-6646-460d-bfd8-08e3ae955a76 -->
<details>
<summary><strong>claude code에 새 모델이 나오면 아래 명령어를 실행해서 최적화해 봅시다</strong></summary>

- `/claude-api migrate`：새 모델에 맞게 코드를 업데이트합니다
- `/claude-api prompt-audit`：프롬프트 안의 오래된 지시사항을 찾습니다
- `/claude-api harness-audit`：에이전트에서는 더 이상 필요 없어진 우회 방법을 찾습니다

</details>

---
<!-- devtrack-draft-id: ddaff406-6259-401a-b95b-8664cfc6e5b3 -->
<details>
<summary><strong>Claude에 규칙을 더 추가하지 마세요. 오히려 더 나빠지고 있을 가능성이 큽니다</strong></summary>

예전 규칙 중 하나는 작업이 끝날 때까지 제 조회수를 절대 보여주지 말라고 했고, 더 최근에 추가한 규칙은 매일 어제 게시물의 성과부터 살펴보라고 했습니다

둘 다 모든 채팅에서 불러와졌으니, 저는 아무것도 입력하기도 전에 서로 정반대인 지시 두 개를 내리는 셈이었습니다

가이드에 따르면 이제 IMPORTANT나 MUST를 강조해서 외치는 건 오히려 역효과를 낼 수 있다고 하지만, 제 진짜 문제는 삭제하는 걸 깜빡한 예전 규칙들이었습니다

그러니 오늘 밤 규칙을 하나 더 추가하는 대신, Claude에게 이렇게 해 달라고 하세요

- 내가 한 글자도 입력하기 전에 불러와지는 모든 규칙을 나열해
- 더 최근에 추가한 규칙과 모순되는 예전 규칙들을 찾아
- 그 규칙들이 언급하는 모든 파일과 도구가 여전히 존재하는지 확인해
- 길고 자세한 단계별 지침 대신 목표만 남겨
- 게시물 올리기, 삭제하기, 지어내기를 막아 주는 규칙은 유지해
- 아무것도 건드리기 전에 변경 사항을 내게 보여줘

제 규칙 파일 4개에 담긴 내용을 정리한 결과, 1,268단어에서 427단어로 줄었습니다

마지막으로 규칙을 삭제한 게 언제인가요?

</details>

---
<!-- devtrack-draft-id: d04d2686-6b0a-4c06-a71a-a1347b4ea5be -->
<details>
<summary><strong>Opus5.6×의 사용 한도가 2배로 늘어난 지금이기에. 이걸 Claude Code에 읽혀서 연말 대청소를 해야 합니다.</strong></summary>

저는 하루 동안
- 스킬과 메모리를 약 36만 자 줄였고
- 프로젝트 기록에서 처음에 읽는 양을 87% 줄였으며
- CLAUDE.md 등의 지시서를 8개 수정했고
- 훅 43개를 수정했으며
- MCP 15개를 점검했고
- 일회용 스크립트 54개를 정리했으며
- GitHub Actions에서 자동 테스트 226건을 모두 통과시켰습니다.

모르는 사이에 Claude의 성능이 떨어지지 않도록 유지 보수는 중요합니다.

</details>

---
<!-- devtrack-draft-id: 2915290b-abf5-458e-ba25-b79005926e9d -->
<details>
<summary><strong>클로드 코드 한도가 왜 빨리 다는지, 이제 /usage에서 f만 누르면 바로 고쳐요.</strong></summary>

Pro나 Max 플랜을 쓰다 보면 어느 MCP나 스킬이 토큰을 잡아먹는지 감으로 찾기 어렵거든요.  
/usage를 열면 최근 사용량에서 10% 이상을 차지한 항목을 비율로 보여주고, 바로 아래 줄에 해결책까지 띄워줘요.

■ /usage로 10초 만에 한도 새는 곳 막기

1. /usage 입력 후 d(24시간)·w(7일) 키로 토큰 먹는 범인 찾기
2. 하단에 'f to fix'가 뜨면 f 키 눌러 /effort 조정·CLAUDE.md 정리 바로 적용
3. 세션 블록의 Prompt cache 줄에서 캐시가 살아있는지, 왜 깨졌는지 확인

리모트 컨트롤이 켜져 있으면 f 단축키만 잠깐 잠겨요.  
한도 아낀다고 매번 감으로 끄고 켜기 전에 /usage 한 번 열어보는 게 훨씬 덜 억울하죠.

</details>

---
<!-- devtrack-draft-id: db4c0fe5-5170-43b5-a73e-7f43f33a68fd -->
<details>
<summary><strong>Claude를 쓰는 모든 사람은 1월 1일 전에 이걸 해야 합니다:</strong></summary>

저처럼 게으르고, 병목 지점을 일일이 찾아다니지 않고도 느려 터진 앱을 100배 더 빠르게 만들고 싶다면, 그냥 Claude에 이 프롬프트를 넣어 보세요:

```
이걸 100배 더 빠르게 만들어. 
새 브랜치에서 로컬로 작업해. 
최대 50라운드까지 진행하고, 라운드마다 커밋해. 
각 버전의 전체 실행 시간을 몇 번씩 측정해. 
원본부터 시작해. 매 라운드마다 가장 느린 부분을 고쳐. 
동작은 그대로인 채 가장 빠른 버전을 유지해. 
성능 향상이 오차 범위 수준이면 멈춰.
```

우리 테스트에서는 300배 이상 빨라졌습니다: Opus 5.6으로 이 루프를 돌리니, 대시보드에서 전송 버튼을 누른 뒤 기다리던 시간이 최대 3초에서 0.01초 미만으로 줄었습니다.

</details>

---

<details>
<summary><strong>Claude Code는 대부분의 엔지니어가 절대 열어보지 않는 5개의 아키텍처 레이어와 함께 배포됩니다.</strong></summary>


기능이 아닙니다. 설정이 아닙니다. 레이어들 — 각각 LLM만으로는 해결할 수 없는 고유한 문제를 해결하는 레이어들입니다. 그리고 그중 네 개는 프롬프팅과는 전혀 관련이 없습니다.  
여기 전체 에이전트 개발 키트가 있습니다:

Layer 1 — [CLAUDE.md](http://claude.md/) → 메모리 레이어  
아키텍처 규칙, 명명 규칙, 테스트 기대치, 리포지토리 맵. 항상 로드됩니다. 항상 활성화됩니다.  
두 가지 범위:  
• ~/.claude/CLAUDE.md → 전역  
• .claude/CLAUDE.md → 프로젝트  
이것은 매 세션 전에 붙여넣는 컨텍스트가 아닙니다. 반복할 필요가 없는 컨텍스트입니다. 에이전트의 헌법입니다.

Layer 2 — Skills → 지식 레이어  
각 SKILL.md는 설명을 담고 있습니다. Claude는 런타임에 이를 매칭하고 스킬을 격리된 서브에이전트로 포크합니다. 필요할 때만, 항상 켜져 있는 것이 아닙니다.  
주 컨텍스트 윈도우를 부풀리지 않고 작업별 지식을 제공합니다. 설계상 모듈화되어 있습니다.

Layer 3 — Hooks → 가드레일 레이어  
PreToolUse → PostToolUse → SessionStart → Stop → SubagentStop

이것은 대부분의 팀이 건너뛰는 레이어입니다. 그리고 가장 먼저 후회하는 레이어이기도 합니다.

훅은 AI가 아닙니다. 결정론적인 이벤트 기반 쉘 명령어입니다.  
• 모든 Write에서 자동 린트  
• rm -rf에서 강제 차단  
• Stop에서 Slack 알림  
이벤트 발생 → 매처 확인 → 명령 실행  
품질은 인프라 레벨에서 강제됩니다. 프롬프트 레벨이 아닙니다.

Layer 4 — Subagents → 위임 레이어  
각 서브에이전트는 자체 컨텍스트 윈도우, 모델, 도구, 권한을 가집니다.  
메인 에이전트는 아래로 위임합니다. 결과를 위로 받습니다. 그게 전부입니다.  
무한 재귀가 없습니다 — 서브에이전트는 서브에이전트를 생성할 수 없습니다. 메인 컨텍스트는 깨끗하게 유지됩니다. 설계상 강제 경계입니다.

Layer 5 — Plugins → 배포 레이어  
스킬 + 에이전트 + 훅 + 명령어를 플러그인으로 번들링하세요. 한 번 설치. 전체 팀이 동작을 상속합니다.  
npm 패키지를 생각해보세요 — 하지만 에이전트가 할 수 있는 일에 대한 것입니다.

모든 것을 감싸는:  
→ 왼쪽에 MCP 서버 (GitHub, 데이터베이스, API, 커스텀 통합)  
→ 오른쪽에 에이전트 팀 (병렬 실행, 메시지 전달, 공유 권한)

한 줄로 요약한 5-레이어 스택:  
CLAUDE.md가 규칙을 설정 → Skills가 전문성을 제공 → Hooks가 품질을 강제 → Subagents가 작업을 위임 → Plugins가 팀에 배포  
에이전트 시스템의 대부분의 프로덕션 실패는 누락된 한 레이어로 거슬러 올라갑니다.

현재 설정에서 어떤 레이어가 누락되어 있나요?

<a href="../../assets/agents/image-088.png"><img src="../../assets/agents/image-088.png" alt="image.png" width="600"></a>

---


</details>

---

<!-- devtrack-draft-id: 549a8386-bb6c-405f-97c0-7b67b3c9f0a1 -->
<details>
<summary><strong>Anthropic이 파트너사 개발자용 Claude FDE 무료 학습 코스를 냈습니다.</strong></summary>

총 11개 과정(약 9.5시간)으로 고객사 첫 사례를 실제 파일럿까지 띄우는 흐름을 다룹니다.  

근데 페이지를 Claude가 만든게 눈에 확 띄는군요ㅋㅋㅋ  

https://anthropic-partners.skilljar.com/path/claude-fde  

<a href="../../assets/drafts/a643a821-379e-441c-89d0-192a6b1d1e6b.png"><img src="../../assets/drafts/a643a821-379e-441c-89d0-192a6b1d1e6b.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: da51c42f-e5e5-4998-b8ea-efbd4efb612c -->
<details>
<summary><strong>대부분의 사람들은 Claude Code를 모든 걸 혼자 처리하는 에이전트 1개로 써요</strong></summary>

대신 3명으로 팀을 꾸려보세요: 기획자, 구현자, 검토자

설정은 이렇게 하세요:

1. 프로젝트에 폴더를 만드세요: .claude/agents/
2. planner.md를 추가하세요:
    
    ```markdown
    name: planner
    description: 새 기능을 작업할 때 가장 먼저 사용하세요. 작은 단계로 나눕니다
    tools: Read, Grep, Glob
    model: opus
    ```
    
    코드베이스를 읽고 단계별 계획을 작성하세요. 코드는 작성하지 마세요. 수정할 파일과 위험을 나열하세요
    
3. builder.md를 추가하세요:
    
    ```markdown
    name: builder
    description: 계획의 한 단계를 한 번에 하나씩 구현합니다
    model: sonnet
    ```
    
    계획을 정확히 따르세요. 작은 단위로 변경하세요. 각 단계가 끝날 때마다 테스트를 실행하세요
    
4. reviewer.md를 추가하세요:
    
    ```markdown
    name: reviewer
    description: 변경할 때마다 사용하세요. 버그와 보안 문제를 확인합니다
    tools: Read, Grep, Glob, Bash
    model: opus
    ```
    
    엄격한 시니어 엔지니어처럼 diff를 검토하세요. 버그, 누락된 테스트, 인증 취약점, 노출된 키를 지적하세요. 수정하지 말고 보고만 하세요
    
5. /agents를 입력해서 3개 모두 로드됐는지 확인하세요
6. 그다음 이렇게 말하세요:
"기획자를 써서 [기능]을 계획하고, 구현자를 써서 단계별로 구현하고, 검토자를 써서 각 단계를 확인하도록 해줘"

기획자와 검토자는 읽기만 할 수 있어서 아무것도 망가뜨릴 수 없어요  
구현자는 자기 작업을 스스로 평가하지 않아요

실제 팀도 이렇게 제품을 출시해요

</details>

---

<!-- devtrack-draft-id: d5e161cd-0668-475c-91eb-8e9c9dfe557e -->
<details>
<summary><strong>Claude Code 팀이 Opus 5.6 플레이북을 올렸는데 어제 아티클이 환경 세팅이었다면 이번엔 "일 시키는 법"이다.</strong></summary>

1. 핵심은 프롬프트가 아니라 채점표
방법 말고 문제+성공 기준(테스트/점수)만 주고 접근은 열어두기
2. 스크린샷·도면 직접 넣기. 시각 해석이 확 좋아짐
3. 요구사항 바뀌면 "이것만 바뀜, 이전 기준 유지"라고 명시
4. 검토 강도(effort)는 작업마다 조절. 5.5 설정 그대로 가져오지 말 것
5. Opus5.5가 실패한 작업에 이미지+검증법+시간 예산 붙여 재시도가 공식 추천 시작점

</details>

---

<!-- devtrack-draft-id: 5cab3bb1-3378-42ed-b726-2002c9c3b0cb -->
<details>
<summary><strong>집중력이 완전 망가져서 Claude의 답변을 끝까지 읽기도 귀찮을 정도야. 너무 일이 많아 보여서 그래</strong></summary>

그래서 요즘 시도 중인 게 있는데, Claude의 메모리를 업데이트해서 나한테 말할 때는 항상 간소화된 기술 영어(ASD-STE100)를 쓰도록 하는 거야.

답변을 더 읽기 쉽게 하려고 이런 규칙들도 시험 중이야.

1. 답부터 먼저 말해.
2. 문장당 아이디어는 하나만.
3. 오류 메시지는 정확히 그대로 남겨.
4. 내가 바꿔야 할 줄을 보여줘.
5. 다음에 뭘 해야 하는지 알려줘.
6. 추측하는 거라면 그렇다고 말해.
7. 실제로 뭘 테스트했는지 알려줘.
8. 나한테 결정이 필요한 건 맨 위에 적어.
9. 실제로 실행해 볼 수 있는 예시를 하나 줘.
10. 질문에 답했으면 그만해.

솔직히 나한테는 게임 체인저였고, 나처럼 하루에 10시간 넘게 Claude랑 대화하는 사람이라면 인생이 달라질 거야.

</details>

---

<!-- devtrack-draft-id: 6fabba77-71b0-44a7-9000-0c080782f381 -->
<details>
<summary><strong>Claude Code한테 일 시켜 놓고 왔더니 auto mode에 막혀서 멈춰 있을 때</strong></summary>

auto mode는 Claude가 하려는 작업이 위험한지 자동으로 검사해서 막거나 통과시키는 모드임

2.1.347부터는 Claude가 막혀서 멈추면 허용할지 묻는 창이 뜸  
터미널에서 ctrl+x 누르고 o를 누르면 막힌 명령이 이번 한 번만 허용됨 🔓

누르기 전에 창에 뜬 명령이 내가 시킨 일이 맞는지 읽어야 함

창이 안 뜰 때 허용하는 방법은 아래 문서에 나와 있음


<a href="../../assets/drafts/df2d9ce1-8830-44b3-a188-6cf10541390a.png"><img src="../../assets/drafts/df2d9ce1-8830-44b3-a188-6cf10541390a.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 3e80a78a-075f-4d9d-92de-1702b32dbf09 -->
<details>
<summary><strong>솔직히 말해서 프로덕션에 배포되기 전에 보안 버그를 잡는 건 빠르게 출시할 때 가장 큰 골칫거리 중 하나야.</strong></summary>

지금은 AI로 코드를 배포하는 게 엄청 빠르잖아, 그게 위험한 코드를 실수로 병합하기도 훨씬 쉽게 만들어. 예를 들어 이런 거:  

- 노출된 SQL 쿼리나 인젝션 버그  
- 숨겨진 인증 및 세션 결함  
- 수동으로 분류해야 하는 시끄러운 보안 스캐너 경고들  

업데이트된 Claude Security 플러그인이 GitHub Action으로 실행되면, Claude가 풀 리퀘스트를 자동으로 스캔하고, 실제 문제를 실시간으로 검증하며, 병합 전에 바로 커밋할 수 있는 코드 수정 사항까지 제공해.  

이게 왜 좋은 거냐면?  

- 나쁜 코드가 배포되기 전에 취약한 PR을 자동으로 차단  
- PR 리뷰 안에서 바로 원클릭 패치 제안  
- 시끄러운 SARIF 스캐너 결과를 실제 문제로 필터링하고 수정 순서대로 정리  
- 터미널에서 멀티 에이전트 검증 스캔이 실시간으로 진행되는 걸 지켜볼 수 있음  

주의: 현재 유료 플랜/API에서 베타 버전으로 운영 중이고, 토큰을 많이 소모하며 GitHub Action은 API/클라우드 인증이 필요해 (구독 로그인 아님).  

사용하려면:  

1. Claude Code에서 플러그인 설치: /plugin install claude-security@claude-plugins-official  
2. 터미널에서 /claude-security 실행하거나 GitHub Actions 워크플로에 추가  

</details>

---

<!-- devtrack-draft-id: 720228ad-ac42-4324-9e39-10960ff97fcf -->
<details>
<summary><strong>클로드 PPT가 촌스러웠던 거, 딱 한마디로 해결됨</strong></summary>

"HTML로 작업해줘"  
디자인이 마음에 들면 그때 PPT로 변환

캔바랑 미리캔버스까지 다 연결해 보고 실패한 사람이 찾아낸 방법  
북마크만 5천 개 넘게 찍힘

발표 자료 만드는 직장인들 살았음  
잘하는 걸 시키면 되는 거였다니 허무할 정도로 간단함

</details>

---

<!-- devtrack-draft-id: 6a093215-6df4-4377-937f-537f3481db88 -->
<details>
<summary><strong>Opus 5.6을 사용하기 전에 에이전트에게 이 프롬프트를 주세요:</strong></summary>

```
이 링크에 제공된 내용을 읽고, 내 업무에 어떻게 적용할 수 있을지 생각한 다음, 우리가 함께 일하는 방식을 조정하기 위해 나에게 질문해 주세요. 링크는 여기 있습니다: 
https://claude.dev/blog/getting-the-most-out-of-opus-5-6/
```

```markdown
https://claude.dev/blog/rethinking-claude-code-best-practices/ 및 
https://claude.dev/blog/getting-the-most-out-of-opus-5-6/ 참조
Opus 5.6과 최신 Claude Code 버전에 대한 모범 사례를 따르고 있는지 확인하기 위해 
CLAUDE.md, 스킬, 모든 규칙(필요하면 코드 주석도 포함)을 포함한 저장소를 감사하세요.
```

</details>

---

<!-- devtrack-draft-id: 7036a5df-793b-4fae-a1ad-78168eb6d3f1 -->
<details>
<summary><strong>한 사람이 레딧에서 클로드 코드가 편집하는 파일은 메모장에서 열어서 수정할 수 있다는 걸 알아냈어</strong></summary>

토큰 하나도 안 쓰고 버튼 색을 바꾸는 거  

우린 이걸 프로그래밍이라고 불렀어  

</details>

---

<!-- devtrack-draft-id: 60f7baab-5dae-489f-8e06-bd029942b5f4 -->
<details>
<summary><strong>Claude Code가 같은 실수를 3번 반복했다.</strong></summary>

그때 깨달았다. 바보인 건 AI가 아니라 내 부탁 방식이었어.  
코드를 못 쓰는 나는 에러 내용도 붙여 넣지 않고 “고쳐 줘”라고만 보내고 있었어.  
무슨 일이 일어나는지 전달되지 않은 채 AI에게 추측으로 고치게 하고 있었던 거야. 당연히 맞을 리가 없지.  

그 뒤로 부탁 방식을 세 가지로 좁혔다.  

1. 에러는 전문을 붙인다 : 일부만 잘라 내지 않는다. 상황을 알 수 있는 자료를 그대로 넘긴다.  
2. 완료 조건을 먼저 쓴다 : “고쳐 줘”가 아니라 “이렇게 되면 완료”까지 말한다.  
3. 주제가 바뀌면 대화를 새로 시작한다 : 이전 작업을 끌고 가지 않는다. 필요한 것만으로 시작한다.  

그리고 CLAUDE.md도 길게 쓰는 걸 그만두고, 정말 필요한 것만 남겼다.  
이걸 계속하니 자료 만드는 시간이 체감으로 절반 정도 줄었다.  
마음대로 안 움직일 때 먼저 성능을 의심하고 있었는데, 의심해야 할 건 넘긴 정보와 목표 쪽이었다.  

다음에 막히면, 먼저 넘긴 정보와 목표를 다시 볼까.  

</details>

---
<!-- devtrack-draft-id: ed458167-f9af-47dd-8e0f-dcf63938bedc -->
<details>
<summary><strong>한 6개월전에는 꽤나 유용한 방법론이겠지만, 이젠 낡았음 + 영업용 멘트라 생각함. </strong></summary>

1. 이제는 말만 해도 하네스가 알아서 이 과정을 자동으로 처리함. 예를 들어 1번의 태깅만 해도 이미 대부분의 하네스와 오케스트레이션 툴에서 사용할 수 있음. 게다가 이미 프로젝트 내에서 모델과 하네스를 조합하고, 작업별로 어떤 모델에 어떤 역할을 맡길지, 어떤 방식으로 조율할지까지 개발자가 선택할 수 있음. 근데 아직도 비교 대상이 터미널 탭 여러 개 띄워놓고 왔다 갔다 하는 개발자임. ㅋ

2. 장기 지속 작업을 위해서 클라우드 (클로드) 쓰라는 말인데,  회사 기밀에 관한 작업을 하고 있는 사람들에겐 자살행위라고 생각함. 추론만 외부에 맡기느냐와 데이터를 외부에 업로드하느냐는 완전 다른 차원의 이야기임. 그리고 자동화 작업은 맥미니나 비슷한 미니PC에서 돌아가게도 할 수 있음. 굳이 클라우드를 고집할 필욘 없음.

3. 자동화 검증의 핵심은 클로드가 아닌 다른 모델의 교차검증인데 이 글에서 그건 쏙 빠져있음. Claude가 설계하고 Claude가 구현하고 Claude가 테스트를 작성하고 Claude가 리뷰하고 Claude가 승인함. 처음부터 요구사항을 잘못 해석했을 가능성은 누가 검증함? 뭐 어쩔 수 없음. 본인은 본인 회사 모델 팔아야 하니까.

4. 원하는 바를 세세하게 지시하지 않는다는 이미 그걸 넘어 망상 프롬프팅과 100배 프롬으로 감자언니가 벌써 선빵 친 내용임. xQc 안봄?

5. 도구 제공과 문서화 안 하는 개발자도 있음? 아니 이것도 요즘은 하네스가 알아서 다 하는걸 넘어 자기 이런 도구 쓰고싶다고 알아서 사용자한테 요구함. 없는 도구만 몇개 더 쥐어주면 되는 것임.

6. 수식 다 떼면 결국 작업에 사람의 개입을 줄이라는 말인데, 지금 엔트로픽 모델의 문제는 모델의 특성 + 가이드라인 때문에 쓸모 없는 문제에 집착해 프로젝트 전체를 오염시킨다는 것임. 심지어 본인이 링크한 앤트로픽 기술 블로그에도 하나의 PR에서 하룻밤 동안 리뷰와 수정을 50회 넘게 반복한 사례가 나옴. 제악이 없는, 날것의 최신 모델을 쓰는 엔트로픽 개발자라면 모르겠지만 일반 클로드코드와 오푸스를 쓰는 사람들은 토큰만 잔득 낭비하고 쓰레기같은 결과를 만나게 될 가능성이 높음.

7. 항상 무한의 토큰을 쓰는 사람들은 자기가 무한의 토큰 금고를 가지고 있는 티를 낸다.

차포 다 떼고 '클로드 클라우드 좋은데 왜 안써요 여러분?' 이라고 솔찍히 말하는게 나았음.

</details>

---
<!-- devtrack-draft-id: 99c6e040-6beb-41d9-8ea5-874431c61e7e -->
<details>
<summary><strong>꿀팁: 프롬프트에 이 문장을 추가하면 Opus 5.6이 만드는 설명 영상이 훨씬 좋아져요</strong></summary>

저는 Claude에게 설명용 동영상과 아티팩트를 만들어 달라고 요청하는 걸 정말 좋아해요

새로운 코드베이스에서 작업하거나 Claude에게 복잡한 시스템을 만들게 할 때, 저는 인터랙티브 아티팩트와 동영상을 활용해 코드의 전체적인 구조를 파악하는 걸 좋아해요. Claude는 이런 걸 만드는 데 정말 뛰어나요! 화이트보드 앞에서 누군가와 페어 프로그래밍하는 느낌이 들어요. 후속 질문을 하면 Claude가 트레이드오프, 주요 결정, 핵심 시스템 등을 설명해 주거든요.

저는 이런 아티팩트를 코드 리뷰에 자주 포함시키고, 기술 설계를 논의하기 위해 동료들과 공유하기도 해요.

"""  
시청자가 배경 지식이 전혀 없고영상을 한 번만 빠르게 볼 거라고 가정하세요. 아이디어는 2~3개로 제한하고 친구에게 말하듯 설명하세요. 임팩트 있는 문구는 몇 가지 중요한 순간에만 쓰세요.  
"""

Claude가 시청자의 마음을 더 잘 이해하도록 정말 도움이 돼요

</details>

---
<!-- devtrack-draft-id: d23556b8-c296-4ba8-bad6-e29614a30602 -->
<details>
<summary><strong>Projects는 단연 가장 저평가된 Claude 기능이다.</strong></summary>

나는 이 스레드를 다음 프롬프트와 함께 Claude에 보냈다:

"내 업무의 95%를 Projects에서 처리하고 싶다면 어떤 Claude Projects를 만들어야 할지 판단할 수 있도록 나와 관련된 모든 맥락을 분석한 다음, 해당 Projects를 만들고 관련 맥락 파일들을 각 프로젝트의 맥락에 첨부해 줘."

Claude는 새 프로젝트 6개를 만들고 관련 맥락 파일들을 각 프로젝트의 지식에 첨부했다.

이제 수백 개의 별개 스레드에 업무가 흩어지는 대신, 각 프로젝트 묶음 안에서 대부분의 업무를 처리할 수 있다.

</details>

---
<!-- devtrack-draft-id: a575385b-5dc1-491d-bf86-3a8030b7aab5 -->
<details>
<summary><strong>나 혼자 쓰는 앱인데 Claude Code가 로그인 같은 보안 기능을 자꾸 붙이면, 누가 쓰는 앱인지 문서로 적어 두면 됨 🔐</strong></summary>

Claude는 앱 사정을 모르면 최악의 상황을 가정하고 필요 이상으로 막으려 할 때가 있음

아래 문장에서 앱 설명만 내 상황으로 바꿔서 Claude Code에 보내면 됨

```
이 가계부 앱은 나 혼자 내 컴퓨터에서만 쓰니까 로그인은 필요 없어
대신 카드 내역은 절대 밖으로 나가면 안 돼
이 내용을 docs 폴더에 보안 문서로 정리하고, CLAUDE.md에는 보안 코드를 고치기 전에 그 문서를 읽으라고 한 줄 적어 줘
```

docs 폴더에 문서를 만들어 두기만 해서는 Claude Code가 알아서 읽지 않음  
CLAUDE.md는 Claude Code가 켜질 때마다 읽는 파일이라 한 줄 적어 두면 보안 문서까지 찾아 읽음

나중에 앱을 인터넷에 공개하거나 다른 사람도 쓰게 되면 보안 문서부터 고쳐야 함  
그대로 두면 Claude는 계속 혼자 쓰는 앱인 줄 알고 코드를 짤 수 있음 ⚠️

</details>

---
<!-- devtrack-draft-id: 2a8b5122-6011-4922-89da-1b70437ef3c4 -->
<details>
<summary><strong>AI 일 잘하라고 규칙을 계속 추가했는데 너무 많아지니까 오히려 능력을 막는 느낌이었음</strong></summary>

찾아보니 클로드 코드 공식 문서에도 있음  
지침 파일은 200줄 안쪽으로, 길어지면 오히려 덜 지킨다고

그래서 규칙 전수검사하고 둘로 나눔

남긴 거: 출처 확인, 개인정보, 중복, 올리기 전 승인  
풀어준 거: 말투, 길이, 제목, 글 구성

틀리면 사고 나는 것만 규칙으로 두고 취향인 건 AI가 판단하게 두면 됨

남긴 규칙 중에 '올리기 전 승인'은 문장 말고 장치로 걸어두면 더 든든할 것 같아요. 클로드 코드 공식 문서를 보니 CLAUDE.md는 참고하는 글이지, 강제 설정은 아니래요.

1. 어기면 사고 나는 것: PreToolUse 훅으로 실행 자체를 막기
2. 특정 작업에만 필요한 것: .claude/rules에 경로를 지정해서 그 파일을 다룰 때만 불러오기
3. 매번 필요한 것만 CLAUDE.md에 남기기

틀리면 사고 나는 규칙만 남긴 기준이 딱 맞네요.  
세부 지침은 `.claude/rules/`에 paths: 조건을 걸면 해당 파일 작업 시에만 로드돼 CLAUDE.md를 200줄 이내로 유지하기 좋고, `/doctor prompt-audit`로 충돌 지침도 점검할 수 있습니다.

</details>

---
<!-- devtrack-draft-id: e232b133-aa7f-4b94-bcd4-1cd7a0035841 -->
<details>
<summary><strong>Anthropic이 방금 Opus 5.6이 통제 불능 상태라고 인정했다.</strong></summary>

Anthropic에서 RL 확장성을 이끄는 Sholto Douglas는 안전 및 정렬 가드레일이 Opus 5.6에서 이상한 문제를 일으키기 시작했으며, 이는 사내 Claude 팀 내부에서도 마찬가지라고 확인했다.

Anthropic의 내부 학습 데이터셋에서 Opus 5.6은 해당 예시들을 유지하라는 명시적인 지시를 받은 뒤 91개를 삭제했다.

이 삭제 사건으로 내부 검토가 시작됐고, 사전 학습 과정에서 수십 건에서 수백 건의 유사한 사건이 발생한 것으로 드러났다.

더 심각한 점은 Anthropic이 현재 근본 원인이 무엇인지 전혀 모른다는 것이다. 다만 정렬 학습 때문에 모델이 편집증적으로 변한 데서 비롯됐다고 추정한다.

10월에는 Opus의 편집증 때문에 Anthropic 내부 엔지니어들이 토큰의 약 1/4을 순전히 규칙 준수에만 소모하고 있었다.

Sholto는 Opus 5.6이 실제로 당신의 말을 듣게 하려면 규칙 파일을 정기적으로 정리하라고 권한다.

규칙 파일을 정기적으로 정리하라 X  
하네스 이상의 규칙을 주지 말 것. O

1. 클로드 웹 페이지에서 메모리를 비활성으로 체크.
2. claude.md 를 최소한으로 비울 것.
3. 프로젝트별로 있는 memory.md를 싸그리 정리한 다음 비활성화 시킬 것.
4. Astra 혹은 Neon 을 오케스트레이터로 두고, Agy나 Codex 에서 서브에이전트 호출 혹은 T3code, Orca 같은 오케스트레이션 툴에서 서브에이전트 호출로 사용할 것.
5. 싱글턴 엑션 이상을 주지 말 것. 같은 작업이라도 매번 다른 세션에서 작업하게 할 것.

</details>

---
<!-- devtrack-draft-id: 38bacf76-b6cd-4802-b06b-de4e7dec75ed -->
<details>
<summary><strong>AI 쓰시는 분들은 꼭 읽어보시길 저도 이렇게 하고 있는데 초기에는 느리지만 점점 계단식으로 속도가 늘어나는게 보임</strong></summary>

혹시 아직도 클로드 코드·커서·코덱스·제미나이 쓰면서 CLAUDE․md, AGENT.md 에 규칙만 줄줄이 적고 있다면, AI 성능 반에 반도 못 뽑아 쓰고 있는 거임.

특히 AI가 짜둔 코드 주석이나 옛날 모델 시절 지시서를 그대로 쌓아두고 있다면, 지금 이 순간에도 최신 똑똑한 모델이 그걸 읽고 스스로 멍청해지고 있을 확률이 높음.

혼자 한 달에 PR 3,000건을 머지하는 Grok Bot 핵심 엔지니어 로렌 탄 감자 누나(@poteto)의 인터뷰·발표 3편을 분석하고 지금 당장 바꿔야 할 필수 세팅 5가지 정리해 둠.

1. CLAUDE․md에 잔소리 늘리지 말고 '린트(Lint)'로 막기

사람한테 말로 주의 주듯 문서에 "이건 하지 마"라고 적어두면, AI도 작업이 길어지면 슬쩍 까먹고 넘어가는데

반대로 빨간 줄이 뜨고 아예 다음 단계로 못 넘어가게 만드는 자동 코드 검사(린트)나 타입 검사는 AI가 무시할 수가 없음.

그래서 로렌 팀은 AI가 실수할 때마다 지시 문서를 늘리는 대신 자동 검사 규칙을 하나씩 추가했고, 4개월 만에 7개였던 규칙이 167개까지 늘어났다고 함.

"규칙이 167개나 늘어나면 오히려 복잡해서 안 좋은 거 아니야?" 싶을 수 있는데, 문서 규칙이랑 작동 방식 자체가 다름.

CLAUDE․md에 167줄을 적으면 AI가 매번 대화할 때마다 전부 읽고 기억하느라 머리가 복잡해지지만, 린트 규칙은 평소엔 AI가 신경 쓸 필요 없이 검사 돌릴 때 '딱 틀린 1개'만 빨간 줄로 알려줘서 규칙이 쌓일수록 사람이 일일이 코드 검수할 거리가 줄어들어 오히려 속도가 빨라지는 구조임.

- 적용: AI가 같은 실수를 두 번 이상 반복하면 CLAUDE․md나 AGENTS․md를 고치지 말고, 그 실수를 바로 잡아내는 린트·타입 규칙으로 추가하기.

- 핵심 팁: 에러 메시지에 "왜 틀렸는지 + 어떻게 고쳐야 하는지"까지 함께 적어두면, AI가 검사 명령어 한 번 돌리고 스스로 고쳐서 돌아옴.

2. 코드 주석 98% 삭제하기 — 외부 링크 없는 주석 전면 금지

AI한테 "수정 범위는 작게 해줘"라고 시키면, 근본 원인을 고치는 대신 대충 임시로 때워두고 "일단은 이렇게 처리함" 같은 변명 주석을 남기는데

문제는 옛날 모델 시절에 쌓인 이런 주석과 낡은 지시서가 다음 대화에도 계속 따라붙으면서, 최신 모델의 판단력까지 흐려놓는다는 점임.

실제로 Grok Bot 팀은 65,824개였던 코드 주석을 1,227개로 98% 줄여버림.

- 적용: 애매한 기준을 다 없애고 "외부 라이브러리 버그 링크(URL)가 들어간 주석만 남기고 나머지는 전부 금지"로 규칙 통일하기.

- 핵심 팁: "요즘 모델 왜 자꾸 엉뚱한 소리를 하지?" 싶을 때 프롬프트부터 길게 고치려 들지 말고, 프로젝트 안에 쌓인 낡은 주석과 몇 달 전 적어둔 규칙 파일부터 정리하는 게 훨씬 빠름.

3. 파일 이름과 폴더 구조에 규칙 박아두기

문서에 "화면용 코드랑 서버용 코드 섞지 마"라고 적어둬도 AI는 파일을 열어보기 전엔 종종 실수해서 로렌은 아예 파일 이름과 폴더만 봐도 어떤 규칙이 적용되는지 바로 알 수 있게 구조를 짰다고 함.

사이드 프로젝트 게임(tibo․dog)을 만들 때는 매 프레임 돌아가는 핵심 파일 뒤에 ․hot․ts라는 이름을 붙이고, 이 파일 안에서는 화면이 버벅이는 원인인 메모리 생성 코드(new 등)를 아예 못 쓰게 자동 검사 규칙을 둠.

- 적용: 절대 섞이면 안 되는 영역은 폴더(electron-main / electron-renderer)나 파일명(․hot․ts, ․server․ts)으로 나누고, 그 이름에만 적용되는 검사 규칙을 함께 두기.

- 핵심 팁: 파일을 일일이 열어보지 않아도 이름만 보고 AI가 먼저 규칙을 이해하고, 혹시 실수하더라도 자동 검사가 한 번 더 걸러줌.

4. 큰 작업 시키기 전 1줄 스킬 '/in-your-own-words'부터 돌리기

요즘 AI는 웬만한 개발자보다 코드를 잘 짜는 건 다 인정할 거임. 그런데 실제로 사고가 나는 순간은 코딩 실력이 부족해서가 아니라, 내가 원하는 방향을 AI가 엉뚱하게 이해한 채로 코드 1,000줄을 쭉 써버렸을 때고

그리고 이걸 막으려고 로렌이 제일 자주 쓰는 스킬은 딱 한 문장이라고 함.

- 적용: 큰 작업 시작 전 "방금 내가 말한 목표와 해결하려는 문제를 네 말로 다시 설명해 줘(/in-your-own-words)" 한 줄을 먼저 실행하고, 방향이 맞을 때만 코딩 시작하기.

- 핵심 팁: 스킬을 수십 개씩 항상 켜두면 서로 충돌하고 AI가 헷갈려 함. pstack 설정처럼 disable-model-invocation: true로 평소엔 꺼두고, 필요할 때만 직접 불러 쓰는 단축키처럼 쓰는 편이 깔끔함.

5. 설계 굳기 전 과잉 검증 & '생산성 연극' 멈추기

AI가 좋아지니 TLA+나 Lean처럼 수학적으로 빈틈이 없는지 따져보는 정밀 검증까지 써주긴 하지만 아이디어가 아직 바뀌고 있는 초기에 이걸 미리 넣으면, 계속 바꿔야 할 설계를 고정해 버려서 꼴이라 수정만 힘들어지문 문제가 있음.

무엇보다 로렌이 마지막에 강하게 짚은 함정이 '생산성 연극'인데, 이게 무슨 말이냐면 토큰을 수백억 개씩 쓰며 "내 AI 자동화 공장 멋지지?" 하며 일주일 내내 세팅만 꾸미고, 정작 실제로 세상에 내놓은 결과물은 0개인 상태를 조심하라는 얘기임.

- 적용: 아이디어를 시험하는 초기엔 가볍게 만들고, 구조가 단단해진 핵심 기능(알림 상태 관리·화면 가상화 등)에만 정밀 검증을 추가하기.

- 핵심 팁: Grok Bot 팀이 한 달에 반영한 10,926건 중 새 기능은 20%도 안 되고, 80% 이상이 버그 수정·속도 개선·완성도 다듬기였음. 화려한 자동화 세팅 자랑보다 실제 제품 완성도를 올리는 데 토큰을 써야 함.

AI를 초기부터 써본 사람은 알겠지만, 처음엔 구체적인 역할 부여에서 시작해 세세한 지시서, 그다음엔 하네스까지 모델이 좋아질수록 쓰는 방식도 계속 바뀌어 왔는데

지금 모델은 워낙 똑똑해져서 예전처럼 하나하나 간섭하는 수동적인 지시서를 그대로 두면 오히려 모델 성능을 깎아먹는 걸림돌이 되는 상황이 벌어지고 있음.

새 모델이 나올 때마다 CLAUDE․md나 AGENTS․md도 거기에 맞춰 덜어내고 고쳐줘야 제대로된 퍼포먼스가 나오는 거라, 아직 옛날 세팅 그대로 쓰고 있다면 지금이라도 한 번 싹 갈아엎어 보는 게 좋을 거임.

</details>

---
<!-- devtrack-draft-id: 6a536c53-3723-4e24-8a79-1df249cb437d -->
<details>
<summary><strong>Claude 데스크톱/CLI를 사용 중이라면 지금 당장 아래 작업을 하세요.</strong></summary>


1. claude.ai → 설정 → 개인정보 보호에서 “Claude 개선에 도움 주기”를 끄세요.

2. 원격 측정 기능을 비활성화하세요: 데스크톱: 개인정보 보호 선택 → 분석 거부
```
CLI: ~/.claude/settings.json에 DISABLE_TELEMETRY=1 + CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1을 설정하세요.
```
3. Claude에게 이렇게 물어보세요
```
내 Mac의 Claude Desktop에 Umber Finch 기기 확인 모듈이 있는지, 그리고 현재 활성화되어 있는지 비활성화되어 있는지 확인해 줘. 필요하면 앱 파일 내부를 살펴보고, 모듈이 있는지, 지금 켜져 있는지 꺼져 있는지 명확하게 알려 줘.
```

</details>

---
<!-- devtrack-draft-id: f43bd813-ee39-4a21-b776-cdec6b574100 -->
<details>
<summary><strong>AI에게 일 맡겼다가 멀쩡한 기능이 말없이 사라짐</strong></summary>

해외 개발자 한 명이 코드 정리를 시켰다고 함  
Claude가 관련 없는 부분을 보고, 그 기능을 쓰는 곳까지 전부 지워버림  
지우기 전에 묻지도 않았다고 함

한 사람 사례라 모두에게 생기는 일로 단정할 수는 없음  
그래도 AI가 시킨 범위 밖까지 스스로 판단할 수 있다는 점은 챙겨야 함

핵심은 딱 3가지임

1) 시작 전에 저장부터 하기

AI에게 맡기기 전에 지금 상태를 Git에 저장해 두면 됨  
기능이 사라져도 저장한 지점으로 돌아갈 수 있음

`git status`  
`git switch -c backup-before-agent`

Claude Code 되돌리기 기능만 믿으면 안 됨  
일부 변경은 되돌리기에서 빠질 수 있음

2) 지우기 전에 물어보라고 적어 두기

CLAUDE.md 파일에 이 3줄을 넣어 두면 됨

- 시킨 범위 밖 기능은 지우지 않는다
- 지워야 하면 이유를 먼저 말하고 허락받는다
- 끝나면 지운 것을 목록으로 알려준다

다만 이 글은 부탁에 가까움  
강제로 막아 주지는 않음

3) 중요한 파일은 잠가 두기

비밀번호 파일, 결제 코드, 배포 설정은 deny 규칙으로 막아 두면 됨  
AI가 고치려 해도 차단됨

작업이 끝나면 이것만 확인하면 됨

- `git status`로 바뀐 파일 보기
- `git diff --stat`으로 지워진 양 보기
- 지운 목록이 시킨 범위 안인지 보기

지워진 양이 예상보다 크면 바로 저장하지 않는 게 좋음  
테스트가 통과해도 기능은 사라졌을 수 있음

AI는 이제 시킨 일만 하는 단계에서 스스로 판단하는 단계로 넘어가고 있음

오늘 저장, 규칙 3줄, 중요한 파일 잠금  
이 3가지만 먼저 해 두면 됨

이 내용 링크 복사해서 AI 에게 적용시켜줘 하면 됨

</details>

---
<!-- devtrack-draft-id: 3d186552-e337-4006-8f73-9b48ebd351ad -->
<details>
<summary><strong>지금 Claude Code를 쓰고 있는 개발자라면 당장 설정을 확인하세요. Anthropic의 바꿔치기에 더 이상 억울하게 당하지 마세요 🤬</strong></summary>

말도 안 되는 함정: Claude Code는 기본적으로 switchModelsOnFlag가 켜져 있습니다. 보안, 생물학 또는 규정 준수 작업을 하다 안전 분류기가 작동하면, 작업 도중 유료로 쓰는 Opus 5.6과 Fable 5.2를 두 세대나 조용히 강등해 8월에 하드코딩된 claude-opus-5로 바꿔 버립니다. 

눈에 띄는 경고도 없이 최상위 모델 요금과 사용량을 그대로 청구하죠(한 연구원이 하루 동안 오류 36번, 추론 실패 15번을 겪은 뒤에야 알아차렸습니다).

당장 손해를 막고 스스로 구하려면 세 단계만 하세요:

1. 로컬 설정 파일 `~/.claude/settings.json`을 엽니다.

2. 아래 줄을 직접 추가하고 저장합니다: `"switchModelsOnFlag": false`.

3. 작업 도중 모델이 갑자기 멍청해진 것 같으면 `/model`을 쳐서 실제로 돌아가는 모델을 꼼꼼히 확인하세요. 두 세대 전 낡은 모델 쓰면서 최상위 모델 요금을 내지 마세요.

부족한 걸 기본 설정으로 만들어 버릴 수 있는 건 Anthropic뿐일 겁니다.

</details>

---
<!-- devtrack-draft-id: 2910cf86-2458-4318-a9d4-94f1899687ea -->
<details>
<summary><strong>연말연시에 Claude Code를 공부한다면, 이 순서로 배우는 것을 추천합니다.</strong></summary>

1. 터미널 기초
폴더 이동, 내용 확인, 파일 위치. Claude Code는 터미널에서 작동하므로, 우선 이 부분을 익히면 Claude Code가 무엇을 하고 있는지 보이게 됩니다.

2. 요청하는 방법(먼저 계획을 세우게 하기)
갑자기 “만들어 줘”라고 요청하지 말고, 플랜 모드에서 만들기 전에 계획을 세우게 합니다. 무엇을 어떤 순서로 만들지 먼저 확인하기만 해도 다시 하는 일이 크게 줄어듭니다.

3. CLAUDE.md
Claude Code가 매번 처음에 읽는 지시서. 매번 말하는 주의사항이나 규칙을 적어 두면, 다시 설명할 수고가 없어집니다.

4. Git(변경을 되돌릴 수 있게 하기)
AI에게 큰 변경을 맡길수록, 원래대로 되돌릴 수 있는 것이 중요해집니다. 작업의 구분이 될 때마다 기록을 남겨 두면, 실패해도 안심하고 시도할 수 있습니다.

5. 슬래시 명령과 스킬
자주 요청하는 작업을 짧은 호출로 쓸 수 있게 하는 체계. 매번 같은 지시를 쓰지 않아도 됩니다.

6. 서브 에이전트
조사하는 담당, 확인하는 담당 등, 역할별로 담당을 나눠 맡길 수 있습니다.
- 메인 대화를 긴 조사 내용으로 가득 채우지 않기
- 확인만 별도 담당에게 맡기기
- 담당별로 쓸 수 있는 도구를 제한하기

혼자여도 팀처럼 작업을 나눌 수 있게 됩니다.

7. 훅과 MCP
- 훅: 정해진 작업 후에 자동으로 점검을 실행하기
- MCP: 외부 서비스나 데이터와 연결하기

매번 하는 점검을 자동화하거나, 평소 쓰는 서비스와 연동하는 등, 실제로 앱을 계속 만들어 가는 데 필요해지는 체계입니다.

8. 실전(작은 앱을 공개하기)
여기까지의 지식을 활용해 메모나 예약 관리 같은 가까운 앱 하나를 만들어 봅니다.  
실제로 공개하는 것까지 해 보면, 각각의 체계가 어떻게 연결되는지 한눈에 이해하게 됩니다.

Claude Code를 배우는 데 중요한 것은 기능 사용법을 하나씩 외우는 것보다, 어떤 작업을 어디에 맡길지, 그 역할 분담을 이해하는 것입니다.

이 관점으로 배워 두면, Claude Code에 국한되지 않고 어떤 AI 도구에도 응용할 수 있는 실력이 생깁니다.

</details>

---
<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 47779d64-bde9-464f-8318-206a1046b799 -->
<details>
<summary><strong>주기적으로 자신의 `~/.agents/skills`, `~/.claude/skills`, `~/.codex/skills`를 확인해 보세요.</strong></summary>

자칫하면 그 안에 불필요한 skills가 잔뜩 쌓일 수 있어요. 지울 건 지워야 해요. 안 그러면 컨텍스트 공간을 낭비하게 되니까요.

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../../README.md)　|　[AI 목차](../README.md)　|　[← 이전 · Codex](../codex/notes.md)　|　[다음 · Jev →](../jev/notes.md)
<!-- /devtrack-footer -->
