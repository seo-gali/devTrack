<a name="devtrack-top"></a>

# 프론트엔드

<!-- devtrack-header -->
[전체 목차](../README.md) › [프론트엔드 · 디자인 목차](../README.md#frontend-design)　·　메모 **8**개　·　[최신 메모 ↓](#devtrack-latest)

**프론트엔드** · [디자인](../design/notes.md)
<!-- /devtrack-header -->

속성: FrontEnd


<details>
<summary><strong>AI가 원하는 웹사이트를 바로 <strong>Next.js</strong> 코드로 클론해줌</strong></summary>


입력은 이것만 하면 됨:  
「/clone-website [https://대상웹사이트.com](https://xn--vk1b82x1b666avray45c.com/)」

그러면 AI가 페이지를 자동으로 분석해서

사이트 전체를 깔끔하고 유지보수하기 쉬운

거의 실서비스에 바로 붙일 수 있는 수준의 Next.js 프로젝트로 바꿔줌.

단순히 화면 구조만 옮기는 게 아니라

스타일, 인터랙션, 애니메이션, 반응형 레이아웃까지

같이 복원해주는 흐름임.

`ai-website-cloner-template`이 왜 강하냐면:

- 원클릭에 가까운 클로닝 경험
    
    자동으로 화면을 캡처해서 분석하고, 스타일 정보를 추출하고, 이미지 / 폰트 / SVG / 영상 같은 리소스를 가져온 뒤, 여러 Agent가 구역별로 병렬 생성하고 마지막에 전체 프로젝트로 조립함.
    
- 출력 퀄리티가 높음
    
    Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui 기반이라 코드 구조가 깔끔하고 이후 수정이나 유지보수도 편한 편.
    
- 호환성도 넓음
    
    가장 잘 맞는 조합은 Claude Code + Opus`지만,` Cursor, Copilot, Aider, Gemini CLI, Windsurf 같은 주요 AI 코딩 툴도 지원함.
    
- 활용처가 현실적임
    
    구형 사이트 리빌드, 소스코드 분실 후 긴급 복원, 잘 만든 제품 디자인 분석, 마음에 드는 사이트를 빠르게 내 프로젝트 스타일로 바꾸는 데 잘 맞음.
    
- 진입 장벽도 낮음
    
    템플릿으로 저장소 생성 → npm install → AI Agent 실행 → 명령 입력 → 결과 확인
    
    이 흐름이면 됨.
    

프론트 작업을 자주 하거나,

페이지를 빠르게 복제해서 구조를 뜯어보고 싶거나,

괜찮은 디자인을 바로 내 프로젝트에 녹이고 싶은 사람이라면

이건 한 번 써볼 만함.

🔗Github: [https://github.com/JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template)

---


</details>

---


<!-- devtrack-draft-id: 98f998cf-ed8c-4a1a-a276-f2c2ea11c249 -->
<details>
<summary><strong>비밀번호 관리자가 OTP 입력을 가로채는 것을 막는 방법</strong></summary>

```
<𝚒𝚗𝚙𝚞𝚝   
𝚊𝚞𝚝𝚘𝚌𝚘𝚖𝚙𝚕𝚎𝚝𝚎="𝚘𝚗𝚎-𝚝𝚒𝚖𝚎-𝚌𝚘𝚍𝚎"   
𝚍𝚊𝚝𝚊-𝟷𝚙-𝚒𝚐𝚗𝚘𝚛𝚎   
𝚍𝚊𝚝𝚊-𝚕𝚙𝚒𝚐𝚗𝚘𝚛𝚎="𝚝𝚛𝚞𝚎"   
/>
```

<a href="../assets/drafts/70494433-8e1b-423c-810f-6276ba00ed08.gif"><img src="../assets/drafts/70494433-8e1b-423c-810f-6276ba00ed08.gif" alt="SaveTwitter.Net_b8MbCprkvXJjUgvj_(720p).gif" width="400"></a>

</details>

---

<!-- devtrack-draft-id: 65f3a704-8e64-4953-b664-16a5088972cc -->
<details>
<summary><strong>HTML 팁: iframe이 콘텐츠에 맞게 크기를 키우도록 하세요.</strong></summary>

iframe이 있는 페이지에서:  

```
𝚒𝚏𝚛𝚊𝚖𝚎 {
𝚏𝚛𝚊𝚖𝚎-𝚜𝚒𝚣𝚒𝚗𝚐: 𝚌𝚘𝚗𝚝𝚎𝚗𝚝-𝚑𝚎𝚒𝚐𝚑𝚝;
}
```

임베디드 페이지의 <𝚑𝚎𝚊𝚍>에서:  

```
<𝚖𝚎𝚝𝚊 𝚗𝚊𝚖𝚎="𝚛𝚎𝚜𝚙𝚘𝚗𝚜𝚒𝚟𝚎-𝚎𝚖𝚋𝚎𝚍𝚍𝚎𝚍-𝚜𝚒𝚣𝚒𝚗𝚐" 𝚌𝚘𝚗𝚝𝚎𝚗𝚝="𝚊𝚕𝚕𝚘𝚠-𝚘𝚛𝚒𝚐𝚒𝚗𝚜=*">
```

<a href="../assets/drafts/0c150c67-6bf6-4368-8d81-a4ddcdbcd870.png"><img src="../assets/drafts/0c150c67-6bf6-4368-8d81-a4ddcdbcd870.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 3a59d22c-2318-4145-89b9-71ed49b2d60d -->
<details>
<summary><strong>프론트엔드 엔지니어링은 끝났다</strong></summary>

내 생각에 코딩 에이전트가 등장하면서 프론트엔드만 구현하는 일은 “렌더링”되어 사라졌다

내가 보기에 엔지니어의 메타가 수렴하고 있는 네 가지 유형은 다음과 같다:

디자인 엔지니어 - 절반은 디자이너, 절반은 엔지니어다. 중요한 건 “취향”이 있다는 것이다. 구현하기 전에 인터랙션 경험이 어떤 모습일지 머릿속에 그려볼 수 있다

프로덕트 엔지니어 - 절반은 PM, 절반은 엔지니어다. 사용자 인터뷰를 하고, 적절한 성공 지표를 조회해 새로운 기능을 검증하는 방법을 안다. “프로덕트 센스”가 있다.

시스템 엔지니어 - 단순히 풀스택 개발자인 데 그치지 않고, 시스템 전체(백엔드, 프론트엔드, 인프라)를 안다. 어느 부분이든 뛰어들어 어디서 문제가 생길지 파악할 수 있다

보안 엔지니어 - 새로운 사이버 보안 공격이 잇따르면서 중요성이 더욱 커지고 있다. AI는 실수를 한다 -> 시스템의 보안상 예외 상황을 놓친다. 시스템을 침투하는 방법도, 더 중요하게는 자신의 시스템을 방어하는 방법도 안다

</details>

---

<details>
<summary><strong>웹사이트 출시 전 Claude를 위한 20개 작업</strong></summary>


- 개인정보 보호정책
- 이용약관
- 프론트엔드 시크릿 제거
- HTTPS 강제 적용
- 쿠키 동의 배너
- 메타 제목/설명
- 소셜 미리보기 이미지
- 파비콘
- 사이트맵 및 robots.txt
- 이미지 대체 텍스트
- 이미지 압축
- 페이지 로드 속도 확인
- 색상 대비 수정
- 모바일 반응형
- 맞춤 404 페이지
- 깨진 링크 수정
- 폼 유효성 검사
- 스팸 보호
- 분석 도구 설정
- 단일 명확한 CTA

빠르게 출시하되 사소한 세부 사항이 출시 후 주요 문제로 번지지 않도록 방지하세요.

---


</details>

---

<!-- devtrack-draft-id: fc45a9c6-83ff-45af-8f34-2653e2fdf369 -->
<details>
<summary><strong>디자인 엔지니어링 팁</strong></summary>

- 모달이 스크롤을 잠그면 스크롤바가 사라지고 페이지 전체가 옆으로 튀어 버림  
- `html에 scrollbar-gutter: stable`을 추가하면 공간이 계속 확보되어 아무것도 움직이지 않음  

<a href="../assets/drafts/8ff955cd-dd9b-4ff6-8eb8-e210c6c72cb1.gif"><img src="../assets/drafts/8ff955cd-dd9b-4ff6-8eb8-e210c6c72cb1.gif" alt="SaveTwitter.Net_eY_ccpVknBGlnsdX_(374p).gif" width="400"></a>

</details>

---

<!-- devtrack-draft-id: 29658257-dfbc-4ff0-bcee-5d480252e0b6 -->
<details>
<summary><strong>브라우저 주소창에 엔터 한 번 치면 화면 뜨기 전까지 브라우저 안에서 8단계가 휙 지나감</strong></summary>

너무 빠르고 눈에는 보이지 않아서 아무도 못 보는 그 단계들을  
눈으로 볼 수 있도록 만들어봄 👀  

비전공자·기획자·디자이너도 공부 하러 츄라이 해보시죠  

https://browser.dreamshiplab.com  

</details>

---

<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: dca5835d-abca-46b5-9113-47f936e79907 -->
<details>
<summary><strong>SEO는 아주 간단해요. 사용자에게 도움이 되는 콘텐츠만 올리면 돼요. 하지만 진짜 SEO는 이렇습니다:</strong></summary>

- 404 오류 페이지 수정  
- 웹사이트 색인 문제 해결  
- 브레드크럼 내비게이션 추가  
- 깨진 링크 수정  
- 웹사이트 크롤링 깊이 점검  
- 고아 페이지 수정  
- 핵심 웹 바이탈(Core Web Vitals) 최적화  
- 정규 URL 지정 태그(Canonical) 점검  
- 스키마 구조화 데이터 유형 검증  
- 리디렉션 체인 제거  
- 웹사이트의 핵심 엔티티(Entity) 정리  
- 모바일 사용자 경험 개선  
- 설명적인 앵커 텍스트 작성  
- JavaScript 렌더링 상태 확인  
- 키워드 잠식 문제 해결  
- 웹사이트 내부 PageRank 가중치 흐름 분석  
- 웹사이트의 출처 맥락(Source Context) 명확히 하기  
- 콘텐츠 투입 정도와 독창성 점검  
- 엔티티—속성—값(EAV) 간 관계 정리  
- Google과 Bing의 키워드를 각각 연구  
- 새 페이지를 만들기 전에 검색 결과(SERP)의 중복 정도 분석  
- 핵심 주제와 주변 주제를 포함한 주제 지도(Topical Map) 구축  
- 관련 콘텐츠 사이에 의미적 연관성 구축  
- 쿼리 디스어브스 어 페이지(Query Deserves a Page, 검색어가 독립 페이지를 만들 가치가 있는지) 원칙을 적용해 불필요한 URL 생성 방지  
- 검색량은 높지만 검색 결과의 경쟁력이 약한 키워드 발굴  
- siteFocusScore와 siteRadius 지표를 참고해 웹사이트의 주제 집중도 점검  
- 웹사이트 구조 깊숙이 묻혀 있는 고가치 페이지 찾아내기  
- Microsoft Clarity를 사용해 트래픽이 많은 랜딩 페이지의 사용자 경험 장애 요소 진단  
- Google Search Console을 통해 같은 키워드에 대응하는 순위 페이지의 변화 분석  
- 주제 관련성, 과거 백링크, 스팸 신호 등의 차원에서 만료된 도메인 평가  
- 경쟁사가 복제하기 어려운 독창적인 계산기, 데이터셋, 실용 도구 제작  
- 제목과 검색 스니펫을 수정하기 전에 비슷한 순위 위치에서 모바일과 데스크톱의 클릭률(CTR) 비교  
- NavBoost와 클릭 행동 관련 문서를 연구하되, 검색 순위를 조작할 수 있다고 당연하게 여기지 말 것  
- 완전 일치 도메인(EMD), 기생 SEO, 프라이빗 블로그 네트워크(PBN)를 평가하되 스팸 방지 정책과 잠재적 위험을 중시할 것  
- siteQualityStddev를 연구 단서로 삼아 웹사이트 내 서로 다른 섹션 간 콘텐츠 품질 차이 점검  
- AI가 생성한 답변에서 인용한 정보 출처를 분석해 자사 콘텐츠의 정보 공백을 메울 것  
- Google 알고리즘에만 전적으로 의존하지 말고 Bing과 DuckDuckGo를 통해 자연 트래픽 채널을 확대할 것  
- 돈을 벌지 못하는 순위에 자만하지 말고, 각 자연 검색 랜딩 페이지가 가져오는 매출, 영업 리드, 전환을 측정할 것  

그런데 말이에요, SEO는 아주 간단해요. 사용자에게 도움이 되는 콘텐츠만 올리면 돼요.  

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../README.md)　|　[프론트엔드 · 디자인 목차](../README.md#frontend-design)　|　[다음 · 디자인 →](../design/notes.md)
<!-- /devtrack-footer -->
