<a name="devtrack-top"></a>

# Infrastructure

<!-- devtrack-header -->
[전체 목차](../README.md) › [인프라 · 운영 · 도구 목차](../README.md#operations)　·　메모 **8**개　·　[최신 메모 ↓](#devtrack-latest)

**인프라 일반** · [클라우드](cloud/notes.md) · [Kubernetes](kubernetes/notes.md) · [Docker](docker/notes.md) · [리눅스](linux/notes.md) · [데브옵스](../devops/notes.md) · [CI/CD](../devops/ci-cd/notes.md) · [데이터 엔지니어링](../data-engineering/notes.md) · [오픈소스](../open-source/notes.md)
<!-- /devtrack-header -->

---

<!-- devtrack-draft-id: 9ee32fd5-bfc5-40e0-9a9d-76987fc7a3c8 -->
<details>
<summary><strong>인프라 엔지니어를 하다 보면 위화감을 느끼는 순간이 있다.</strong></summary>

리눅스도 네트워크도 컨테이너도 Git도 SQL도 프론트엔드도 다 하는 사람에게는 주변 기술일지도 모르지만, 그 애플리케이션이 당연히 돌아가는 건, 누가 기반을 지탱해주고 있다고 생각하는 거야?  

가끔 개발자와 얘기하다 보면, 인프라를 깔보는 것처럼 보여서 얄미운 마음이 든다.  

개발자는, 인프라라는 단어로 자신이 모르는 영역에 뚜껑을 닫아버리는 경향이 있습니다. 실제로는 인프라 엔지니어를 두려워하고 있어요. 자신 있게 일을 하고 있으면, 개발자가 인프라 영역에 대해서는 무지하다는 것이 명확히 드러납니다. 필요한 것은 서로를 존중하는 것이라고 생각합니다.  

</details>

---

<!-- devtrack-draft-id: bb9a9f74-a813-4b06-94d9-d7c3fe7bc4a8 -->
<details>
<summary><strong>컨테이너 vs VM vs 샌드박스.</strong></summary>

이 세 가지는 기본적인 역할이 같습니다. 코드 하나가 다른 모든 것에 영향을 미치지 못하게 막는 거죠. 차이는 그 벽이 얼마나 튼튼한지, 그리고 그 대가가 얼마인지입니다.  

컨테이너는 앱과 라이브러리를 함께 묶어 호스트의 커널 위에서 실행합니다. 여러 컨테이너가 그 하나의 커널을 공유하죠. 그래서 몇 초 만에 시작하고 크기는 몇 MB에 불과합니다. 하지만 그게 약점이기도 합니다. 커널 버그 하나가 그 머신의 모든 컨테이너를 위험에 빠뜨릴 수 있으니까요.  

VM은 정반대입니다. 각 VM은 하이퍼바이저 위에서 자체 커널을 갖춘 완전한 게스트 OS를 실행합니다. 덕분에 격리 수준은 가장 높지만, VM 크기는 몇 GB이고 부팅하는 데도 훨씬 오래 걸립니다.  

샌드박스는 그 중간에 있습니다. 직접 작성하지 않은 코드를 위해 만들어진 거죠. gVisor나 Firecracker 같은 도구는 시스템 호출을 필터링하고, 네트워크와 파일 접근을 제한하며, 밀리초 만에 시작합니다. Firecracker는 각 샌드박스에 별도의 작은 VM까지 제공합니다.  

그래서 샌드박스가 갑자기 곳곳에 쓰이고 있는 겁니다. AI 에이전트가 이제 스스로 코드를 작성하고 실행하는데, 그 코드가 호스트에서 모든 권한을 갖고 실행되는 걸 원하는 사람은 없으니까요.  

고르는 간단한 기준:  
믿고 빠르게 실행하고 싶은 코드 → 컨테이너.  
직접 작성하지 않은 코드 → 샌드박스.  
완전한 OS나 고객 간 엄격한 분리 → VM.  

</details>

---

---

<!-- devtrack-draft-id: 697f0c5f-2519-4b91-a7c5-be598e869ca3 -->
<details>
<summary><strong>서버 부하가 급증하면 우선 “비인가 접근이나 DDoS, 스크래핑인가” 하고 외부 요인을 의심하게 되죠.</strong></summary>

하지만 현장에서 조사해 보면, “가장 중요한 이해관계자(사장이나 현장 담당자)의 일상적인 조작이 가장 무거운 처리를 실행하고 있었다”는 결말은 시스템 운영에서 흔히 겪는 일이라는 점에서 매우 상징적입니다.

이는 누군가의 악의가 아니라, “업무 흐름”, “화면 사양”, “데이터 누적량”, “인프라 구성”이 시간이 지나면서 어긋난 결과로 발생합니다

</details>
<!-- devtrack-draft-id: 95da22d4-5b39-41b6-a23b-82d33f8879bc -->
<details>
<summary><strong>인프라 엔지니어 분들 중에서 “이건 공부해 둬서 정말 잘했어!”라고 할 만한 기술이 있나요?</strong></summary>

- OS의 작동 원리（프로세스 관리, 가상 메모리, 파일 시스템）
- TCP/IP
- 컴퓨터 아키텍처（CPU, 메모리, I/O）

이 정도 분야는 제 스스로 생각해도 꽤 공부했습니다.  
저는 이걸 “원리원칙”의 작동 원리라고 부르고 있습니다.

인프라 엔지니어도 분야가 다양해서 물리(DC나 랙 작업), 네트워크, 서버 OS, 클라우드 IaC, SRE 플랫폼, DB 미들웨어 등 분야에 따라 요구되는 것이 크게 다릅니다. 

다만 전체적으로 봤을 때 이건 알아두는 게 좋겠다고 꼽는다면 TCP/IP와 Linux 기초가 아닐까 싶습니다.

</details>

---
<!-- devtrack-draft-id: 875a98e5-6a5d-465c-8ea8-0ff0ace0a0f8 -->
<details>
<summary><strong>운영체제를 이해하는 건 면접에만 유용한 게 아닙니다.</strong></summary>

AI를 더 잘 활용하고, 성능을 개선하고, 더 효율적으로 디버깅하는 데 도움이 됩니다.

그래서 운영체제 개념을 시각적으로 배울 수 있는 인터랙티브 앱을 만들었습니다.

os-visualized.vercel.app

<a href="../assets/drafts/5afe6218-574e-4b18-aaaa-2ae954f21386.png"><img src="../assets/drafts/5afe6218-574e-4b18-aaaa-2ae954f21386.png" alt="clip-20261217-220411-933.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: a127c346-badb-4c8d-bf8d-74e4b017ccba -->
<details>
<summary><strong>낡은 노트북 한 대로 시작하는 첫 홈랩</strong></summary>

- 🐧 Ubuntu Server: 데스크톱 없이 SSH만
- 📦 Docker: 앱마다 컨테이너 하나씩
- ☸️ k3s: 머신 한 대에서 돌아가는 진짜 Kubernetes
- 📊 Grafana + Prometheus: 무엇이 고장 났는지 확인
- 🔐 Tailscale: 포트를 열지 않고도 어디서든 접속

주니어 인프라 직무에서 요구하는 대부분의 내용을 익히기에 충분합니다

</details>

---
<!-- devtrack-draft-id: c815c031-6d0b-415b-980e-b0f8af3bb422 -->
<details>
<summary><strong>코딩은 확실히 끝났다 하지만 이제 뭘 해야 하지? 전기기사나 배관공이 되라고?</strong></summary>

우리 대부분은 웹 개발 말고는 컴퓨터 과학을 제대로 탐구해 보지도 않았다.

- 데이터베이스가 내부적으로 어떻게 작동하는지 배우기
- 처음부터 컴파일러 만들기
- 운영체제/ 네트워킹/ 하드웨어 이해하기
- 임베디드 시스템과 하드웨어 분야에 뛰어들기
- 로봇공학과 분산 시스템 탐구하기
- GPU가 실제로 어떻게 작동하는지 배우기

우리 대부분이 겨우 표면만 살짝 건드려 본 공학의 세계가 아직 무궁무진하다.

우리는 CRUD 앱을 만드는 법을 배웠고, AI가 그걸 30초 만에 하는 걸 보고, 공학의 한 분야 전체가 끝났다고 결론 내렸다

</details>

---

<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: c8a63f67-125b-49a5-9317-dcff11eff0a1 -->
<details>
<summary><strong>AI 데이터센터의 “신경계 모니터링 시스템”</strong></summary>

RELIANT가 하는 일

데이터센터 전체 인터커넥트를 실시간으로 모니터링하는 플랫폼

광모듈, 전기모듈, PCIe 리타이머까지 랙 내부 + 랙 간 연결 전체를 커버

Fleet 대시보드 — 네트워크 전체 건강 상태를 한눈에 파악, 개별 링크까지 드릴다운 가능

토폴로지 뷰 — 랙 간 시스템 연결 구조를 시각화, 성능 저하 전에 문제 지점 사전 식별

Marvell이 칩 회사에서 AI 인프라 플랫폼 회사로 진화하고 있다는 신호입니다.

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../README.md)　|　[인프라 · 운영 · 도구 목차](../README.md#operations)　|　[다음 · 클라우드 →](cloud/notes.md)
<!-- /devtrack-footer -->
