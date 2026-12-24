<a name="devtrack-top"></a>

# 프론트엔드

<!-- devtrack-header -->
[전체 목차](../README.md) › [프론트엔드 · 디자인 목차](../README.md#frontend-design)　·　메모 **6**개　·　[최신 메모 ↓](#devtrack-latest)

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

<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: fc45a9c6-83ff-45af-8f34-2653e2fdf369 -->
<details>
<summary><strong>디자인 엔지니어링 팁</strong></summary>

- 모달이 스크롤을 잠그면 스크롤바가 사라지고 페이지 전체가 옆으로 튀어 버림  
- `html에 scrollbar-gutter: stable`을 추가하면 공간이 계속 확보되어 아무것도 움직이지 않음  

<a href="../assets/drafts/8ff955cd-dd9b-4ff6-8eb8-e210c6c72cb1.gif"><img src="../assets/drafts/8ff955cd-dd9b-4ff6-8eb8-e210c6c72cb1.gif" alt="SaveTwitter.Net_eY_ccpVknBGlnsdX_(374p).gif" width="400"></a>

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../README.md)　|　[프론트엔드 · 디자인 목차](../README.md#frontend-design)　|　[다음 · 디자인 →](../design/notes.md)
<!-- /devtrack-footer -->
