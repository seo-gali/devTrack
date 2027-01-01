<a name="devtrack-top"></a>

# Networking

<!-- devtrack-header -->
[전체 목차](../README.md) › [개발 · 설계 목차](../README.md#development)　·　메모 **27**개　·　[최신 메모 ↓](#devtrack-latest)

[백엔드](../backend/notes.md) · [프로그래밍 언어](../programming-languages/notes.md) · [데이터베이스](../database/notes.md) · [Redis](../database/redis/notes.md) · [Kafka](../database/kafka/notes.md) · **네트워크** · [보안](../security/notes.md) · [시스템 디자인](../system-design/notes.md) · [소프트웨어](../software/notes.md) · [인터뷰 질문](../interview/notes.md)
<!-- /devtrack-header -->

속성: Infra


<details>
<summary><strong>Networking Concepts</strong></summary>


- DNS - 🟢 Easy
- IP Address - 🟢 Easy
- Ports - 🟢 Easy
- HTTP - 🟢 Easy
- TCP / UDP - 🟡 Easy–Medium
- Subnets - 🟡 Easy–Medium
- NAT - 🟡 Easy–Medium
- Firewall - 🟡 Easy–Medium
- Routing - 🟡 Easy–Medium
- ARP - 🟡 Easy–Medium
- Load Balancer - 🟠 Medium
- Reverse Proxy - 🟠 Medium
- CDN - 🟠 Medium
- VPC - 🟠 Medium
- VPN - 🟠 Medium
- TLS - 🔴 Hard
- HTTPS (internals) - 🔴 Hard
- TLS - 🔴 Hard
- DNS Internals - 🔴 Hard
- BGP - 🔴 Hard
- MTU / Fragmentation - 🔴 Hard


</details>

---


<details>
<summary><strong>아무도 컴퓨터 네트워킹을 이렇게 설명하지 않아</strong></summary>


- 인터넷 = 네트워크들이 서로 대화하는 것
- IP 주소 = 당신 기기의 신분증
- DNS = 인터넷의 전화번호부
- TCP 대 UDP = 신뢰성 대 속도
- 라우터 = 교통 통제자
- 방화벽 = 보안 게이트
- 지연 = 거리 + 지체

네트워킹은 암기가 아니야. 데이터가 어떻게 이동하는지 이해하는 거지.


</details>

---


<details>
<summary><strong>Targeted Ports by Hackers</strong></summary>


🔒 Port 21 (FTP)

🚪 Port 22 (SSH)

💻 Port 23 (Telnet)

📧 Port 25 (SMTP)

🌐 Port 53 (DNS)

🌐 Port 80 (HTTP)

🔒 Port 443 (HTTPS)

🎮 Port 3074 (Xbox Live)

📲 Port 5060 (SIP)

🎲 Port 8080 (Proxy)

📁 Port 135 (RPC)

🖥️ Port 139 (NetBIOS)

🔓 Port 1433 (MSSQL)

🎲 Port 1521 (Oracle)

🔓 Port 1723 (PPTP)

📤 Port 1900 (UPnP)

🎮 Port 2302 (DayZ)

🖨️ Port 3389 (RDP)

🔒 Port 3306 (MySQL)

🕸️ Port 4000 (Elasticsearch)

📂 Port 4444 (Metasploit)

📤 Port 5000 (Python Flask)

🎮 Port 5555 (Android Debug Bridge)

📤 Port 5900 (VNC)

🖥️ Port 6667 (IRC)

📧 Port 6697 (IRC SSL)

📂 Port 8000 (HTTP Alt)

🖥️ Port 8081 (HTTP Proxy)

🔓 Port 9100 (Printer)

📂 Port 27017 (MongoDB)

🌐 Port 28017 (MongoDB HTTP Interface)

📂 Port 9090 (Web Debugging)

📁 Port 445 (SMB)

💻 Ports 5985/5986 (WinRM)

🔄 Port 6379 (Redis)

📂 Port 6666 (IRC)

📧 Port 993 (IMAP SSL)

🔒 Port 995 (POP3 SSL)

🎲 Port 1434 (Microsoft SQL Monitor)


</details>

---


<details>
<summary><strong>Network Protocols</strong></summary>


https://x.com/i/status/2047835811958382792

<a href="../assets/networking/image-014.png"><img src="../assets/networking/image-014.png" alt="image.png" width="495"></a>


</details>

---


<details>
<summary><strong>대부분의 사람들은 자신의 앱이 사용자를 처리한다고 생각합니다.</strong></summary>


그렇지 않습니다. Nginx가 처리합니다.

사용자 → Nginx → 당신의 앱

- 웹사이트를 빠르게 제공합니다
- 요청을 백엔드로 전송합니다
- 서버 간 트래픽을 균형 있게 분산합니다
- 속도를 위해 응답을 캐시합니다

가볍습니다. 빠릅니다. 대규모 트래픽을 처리합니다.

대부분의 앱은 사용자를 직접 상대하지 않습니다. Nginx가 합니다.

당신의 설정에서 Nginx를 사용해 보셨나요?

<a href="../assets/networking/image-015.png"><img src="../assets/networking/image-015.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>카페 wi-fi 는 방화벽을 카페에 설치 안해두면 위험하겠다 생각이 든게</strong></summary>


지금은 없어진 집근처 카x베네 wi-fi 라우터가 악성코드 감염되어 있어서 비보안(http) 통신은 중간에서 가로채 도박 사이트 배너 띄우고 그랬음.

보안(https) 통신은 문제가 없었음. 그래서 https가 왜 중요한지 그때 다시 상기시켜줬지

http는 모든 구간에서 그 내용을 들여다보고 변경할 수 있는 평문 전송입니다. 그래서 라우터도 이걸 변경해서 다른 정보를 보여줄 수 있죠

https는 양 끝 단에서만 해석이 가능한 보안 통신입니다. 그래서 라우터가 악성코드 감염되어도 멀쩡한 정보를 받을 수 있죠


</details>

---


<details>
<summary><strong>SSH 터널 심층 탐구 - 원격 포트 포워딩</strong></summary>


<a href="../assets/networking/image-016.png"><img src="../assets/networking/image-016.png" alt="image.png" width="600"></a>

### 1. 기본 명령어 구조

SSH 원격 포트 포워딩을 설정하는 기본 명령어 구문은 다음과 같습니다.

```jsx
$ ssh -R [remote_addr:]remote_port:local_addr:local_port [user@]sshsrv_addr
```

이미지에서 제시된 예시 명령어는 작성 방식에 따라 두 가지로 나뉩니다.

- **Long Form**
    
    ```jsx
    ssh -R 0.0.0.0:8080:localhost:80 user@pub-ssh-server
    ```
    
- **Short Form**
    
    ```jsx
    ssh -R 8080:localhost:80 user@pub-ssh-server
    ```
    

### 2. 명령어 구성 요소 분석

- **`R`**: SSH 클라이언트에게 원격 포트 포워딩 설정을 지시합니다.
- **`0.0.0.0:8080` (원격 주소 및 포트)**: 원격 SSH 서버가 수신(Listen)을 대기할 주소와 포트입니다. 서버 설정(GatewayPorts)이 허용될 경우 모든 네트워크 인터페이스(`0.0.0.0`)에서 포트 `8080`으로 들어오는 트래픽을 수신합니다.
- **`localhost:80` (로컬 주소 및 포트)**: 원격 서버에서 받은 트래픽이 최종적으로 전달될 SSH 클라이언트 측의 주소와 포트입니다. 해당 예시에서는 클라이언트 기기(James의 머신)의 `localhost:80`으로 트래픽을 보냅니다.
- **`user@pub-ssh-server`**: 터널을 생성하기 위해 접속할 대상 퍼블릭 SSH 서버의 계정과 주소입니다.

### 3. 핵심 주의 사항: 서버의 `GatewayPorts` 설정

원격 포트 포워딩이 외부망에서 정상적으로 작동하기 위해서는 SSH 서버 측의 설정 확인이 필수적입니다.

- **기본 동작의 한계:** 기본적으로 `R` 옵션을 사용하면 원격 SSH 서버는 보안상 루프백 인터페이스(`127.0.0.1`)에서만 수신 대기합니다. 즉, 외부 IP(예: `10.2.0.2` 등)를 명시적으로 지정해도 서버 외부에서는 접근할 수 없습니다.
- **설정 파일 위치:** 이 동작은 서버의 `sshd_config` 파일 내 `GatewayPorts` 설정에 의해 제어되며 기본값은 `no`입니다.
- **해결 및 변경 방법:**
    - **`GatewayPorts yes`**: 서버가 포워딩된 포트에 대해 모든 인터페이스에서 수신을 허용합니다. 이 설정을 켜면 명령어에서 `0.0.0.0`을 생략(Short Form)하더라도 서버가 자동으로 모든 인터페이스에서 수신 대기합니다.
    - **`GatewayPorts clientspecified`**: 클라이언트가 `R` 명령어에서 명시한 바인드 주소(Bind Address)를 서버가 그대로 존중하여 동작하게 합니다.

### 4. 동작 원리 및 트래픽 흐름 모델링

**[네트워크 참여 요소]**

1. **James (로컬 측 / 내부 네트워크):** 방화벽/NAT 뒤에 위치한 SSH 클라이언트이며, 내부적으로 웹 서버(`localhost:80`)를 구동 중입니다.
2. **Public SSH Server (퍼블릭 서버):** 공인 IP를 가져 외부 통신이 가능한 중간 서버입니다.
3. **Kay (원격 측 / 외부 네트워크):** James의 내부 웹 서버에 접근하고자 하는 외부 사용자입니다.

**[포워딩 및 통신 프로세스]**

1. **터널 생성:** James가 자신의 환경에서 퍼블릭 SSH 서버로 `ssh -R` 명령어를 실행하여 **SSH 터널을 확립**합니다.
2. **요청 발생:** 외부 사용자 Kay가 퍼블릭 SSH 서버의 노출된 포트로 접근을 시도합니다.
    - 실행 명령어: `$ curl public-ssh-server:8080`
3. **트래픽 전달:** 퍼블릭 SSH 서버는 `8080` 포트로 들어온 요청을 앞서 생성된 **SSH 터널을 통해 James의 머신으로 포워딩**합니다.
4. **최종 응답:** 트래픽을 넘겨받은 James의 SSH 클라이언트는 이를 자신이 구동 중인 로컬 웹 서버(`localhost:80`)로 라우팅하여 Kay에게 응답을 반환합니다.


</details>

---


<details>
<summary><strong>HTTPS .local 도메인</strong></summary>


localhost에서 "연결이 비공개가 아닙니다" 오류에 지쳤나요? 몇 초 만에 로컬 프로젝트를 위한 신뢰할 수 있는 HTTPS .local 도메인을 설정하세요.

https://www.tecmint.com/setup-https-local-domain-linux/

로컬 개발할 때 브라우저 보안 경고 때문에 쿠키나 세션 꼬여서 고생해본 사람들은 무조건 챙겨둘 자료임. 리눅스 환경에서 .local 도메인으로 HTTPS 인증 간단하게 붙이는 가이드인데, 설정 한 번 해두면 테스트할 때마다 터지는 귀찮은 예외 상황에서 해방임. 실무랑 똑같은 보안 환경 미리 맞추는 게 나중에 삽질 비용 줄이는 답임.


</details>

---


<details>
<summary><strong>초보자가 알아야 할 10가지 네트워킹 도구</strong></summary>


- Ping – 연결성 테스트
- Traceroute – 패킷 경로 추적
- Netstat – 네트워크 연결 검사
- Wireshark – 패킷 분석
- Nslookup – DNS 문제 해결
- Curl – API 및 엔드포인트 테스트
- SSH – 서버 안전 접근
- IPConfig / IFConfig – 네트워크 설정 검사
- Speedtest – 대역폭 측정
- Nmap – 네트워크 및 포트 스캔
</details>

---

<!-- devtrack-draft-id: 919c7856-12fe-4c5a-ac81-e7a7d98734e3 -->
<details>
<summary><strong>누군가가 TCP 핸드셰이크나 DNS 조회에 대해 언급했을 때, 그게 어떻게 작동하는지 정말로 모르는데도 고개를 끄덕인 적 있나요?</strong></summary>

그럼 이건 당신을 위한 거예요.

14개의 인터넷 프로토콜에 대한 시각적 빠른 참고 자료로, 내장된 패킷 검사기 포함.  
https://protocol-explorer-alpha.vercel.app

<a href="../assets/drafts/261d5825-2a2d-477a-9cd2-b8ac2f2f6c58.png"><img src="../assets/drafts/261d5825-2a2d-477a-9cd2-b8ac2f2f6c58.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 972b9f75-c937-408f-96ea-7de42736ea8f -->
<details>
<summary><strong>외부에서 집 컴퓨터 SSH 접속해서 쓸 때 유용한 방법을 찾았습니다.</strong></summary>

### 배경

1호기 : 상시 가동. 소비전력 약 5W  
2호기: 평소 절전상태 대기 30분 유휴 상태면 자동 절전. 소비전력 약 15~20W

1호기는 i3고 2호기는 i5라 개발 작업은 2호기에서 하는게 좋은데, 항상 켜두기에는 전기요금이 아까워서 개발 작업도 1호기에서 했었습니다.

### 개선

1호기 주소 2222포트로 접속하면 1호기가 2호기를 절전에서 깨우고(약 8초 소요), 2호기 SSH 접속되게 만들었습니다.

1호기는  2호기 WOL제어 + 스마트플러그로 fallback (전원 내렸다 켜면 power loss후 재부팅)해서 절전과 깨우기를 컨트롤할 수 있게 준비 해 뒀고, 1호기 2222포트로 접속 시도가 오면 깨우기 + 2호기로 프록시 중계하는 구성입니다.

</details>

---

<!-- devtrack-draft-id: 1b96da66-e00d-4bce-99de-b75e7dea876d -->
<details>
<summary><strong>개발자가 알아야 할 네트워크 포트</strong></summary>

🟢 80 — HTTP  
🟢 443 — HTTPS  
🟢 22 — SSH  
🟢 21 — FTP  
🟢 25 — SMTP  
🟡 53 — DNS  
🟡 3306 — MySQL  
🟡 5432 — PostgreSQL  
🟡 6379 — Redis  
🟡 27017 — MongoDB  
💀 3000 — 프론트엔드가 이미 실행 중이야  

</details>

---

<!-- devtrack-draft-id: c7637de6-24d5-4804-82a5-aa52bb4e06cb -->
<details>
<summary><strong>네트워크 엔지니어의 웹 관리 화면을 쓰지 않고 명령어만으로 끝내버리는 비정상적인 집념</strong></summary>

서버 쪽도 그렇지만…  

・CLI가 더 명확한 절차로 정리할 수 있음.  
・터미널을 사용할 수 있다는 전제라면, 복붙으로 실행할 수 있어서 운영 실수의 발생률을 낮출 수 있음  
・잘되면 자동화(스크립트 등)도 고려할 수 있음  
 
그리고 나서서… 인프라 쪽 입장에서는 CLI의 장점이 꽤 풍부하다고 생각함.  

</details>

---

<!-- devtrack-draft-id: 21f78d1c-eb4b-4e4b-8d11-16f65117e422 -->
<details>
<summary><strong>모든 네트워크 엔지니어는 하드웨어(Hardware) 또는 소프트웨어(Software) 분야에서 다음 기술을 배우고 익혀야 합니다:</strong></summary>

첫째: 하드웨어 기술 (Hardware Skills)  

- 라우터 : 라우터 장치의 설치 및 설정.  
- 스위치 : 스위치의 설정 및 연결.  
- 방화벽 : 보호 장치의 다루기.  
- 액세스 포인트 : 무선 네트워크의 설치 및 설정.  
- 광섬유 : 광섬유의 배선 및 검사.  
- 구조화 케이블링 : 네트워크 케이블의 배선 및 정리.  
- 패치 패널 및 랙 : 네트워크 장비의 정리 및 연결.  
- 서버 및 UPS : 서버와 예비 전원의 다루기.  
- 하드웨어 문제 해결 : 물리적 고장의 진단.  

둘째: 소프트웨어 기술 (Software Skills)  

- TCP/IP 및 OSI 모델 : 연결의 기본 이해.  
- IP 주소 지정 및 서브넷팅 : 네트워크의 주소 지정 및 분할.  
- 라우팅 및 스위칭 : VLAN, STP, OSPF, BGP.  
- 네트워크 보안 : 방화벽, VPN, ACL.  
- Windows 서버 : Active Directory, DNS, DHCP.  
- 리눅스 관리 : 리눅스 시스템 관리.  
- 네트워크 모니터링 : Wireshark, PRTG, Zabbix.네트워크 시뮬레이션 : Cisco Packet Tracer, GNS3, EVE-NG.  
- 가상화 및 클라우드 : VMware, Hyper-V, Azure, AWS.  
- 네트워크 자동화 : Python, Ansible, PowerShell.  

기억하세요: 전문 네트워크 엔지니어는 장치 지식(Hardware)과 네트워크 및 시스템 관리(Software)를 결합한 사람입니다.  

</details>

---

---

<!-- devtrack-draft-id: 5d14026c-c5e3-461f-86fa-0c9216cf3724 -->
<details>
<summary><strong>IPv4와 IPv6의 성격</strong></summary>

IPv4  
・주소는 약 43억 개  
・전 세계에 다 나눠 줘서, 이제 남아 있지 않다  
・집 안에서는 하나의 주소를 여러 대가 나눠 쓰며, 어떻게든 버티고 있다  
・192.168.1.1은 대충 다들 기억한다

IPv6  
・주소는 약 340간(간) 개  
・지구의 모래알 하나하나에 나눠 줘도 아직 남는다  
・다만, 주소가 너무 길어서 아무도 기억하지 못한다  
　예：2001:0db8:85a3:0000:0000:8a2e:0370:7334  
・0이 이어지는 부분은 「::」로 생략할 수 있다  
・어디를 생략했느냐를 두고 팀이 다툰다

</details>
<!-- devtrack-draft-id: 1e805ce5-6383-4d73-8225-21396414c15b -->
<details>
<summary><strong>Tailscale 팀이 인터넷을 통해 컴퓨터를 안전하게 연결할 수 있는 흥미로운 걸 출시했어. 📡</strong></summary>

이름은 Tailcat. Tailscale 계정 없이도 컴퓨터 간에 비공개 암호화 연결을 만들 수 있는 명령줄 도구야.

그런데 혹시 모른다면...

Tailscale이 뭐야?

Tailscale은 완전히 다른 Wi-Fi 네트워크나 장소에 있어도 모든 기기를 비공개 네트워크로 연결해 줘.

그럼 Tailcat은 뭐야?

Tailscale 계정이나 중앙 조정 서버 없이도 비슷한 네트워킹 기능을 터미널에서 바로 쓸 수 있게 해주는 독립형 도구야.

이걸로 할 수 있는 건 이거야:

~ 컴퓨터 간에 파일을 전송해.  
~ SSH로 다른 컴퓨터에 연결해.  
~ 포트를 안전하게 포워딩해.  
~ 다른 기기에 실행 중인 서비스에 접속해.  
~ 서로 다른 네트워크에 있는 컴퓨터들을 연결해.  
~ WireGuard를 사용해 암호화된 연결을 만들어.

복잡한 네트워크 설정 없이 컴퓨터들 사이에 나만의 비공개 네트워크를 만드는 것과 같아.

Tailscale 계정은 필요 없어 :)  
https://github.com/tailscale/tailcat

</details>

---
<!-- devtrack-draft-id: 985cbb88-401f-44c2-9596-c7e0fddfe4cc -->
<details>
<summary><strong>내 모든 기기는 진작에 Tailscale + 자체 구축한 Headscale로 하나로 연결해 뒀다.</strong></summary>

오늘은 Tailcat을 한번 써 보려고 했는데, 로컬 서비스를 임시로 네트워크에 접속하지 않은 사람에게 보여줄 수 있는지 보고 싶었다.

알아보니 아이디어는 꽤 멋지지만, 일반적인 포워딩은 상대방도 클라이언트를 실행해야 하고, 보안 측면에서도 기존 Headscale을 그대로 쓸 수는 없다.

나한테는 좀 번거로워서, 외부 시연은 여전히 frp로 도메인을 연결해 링크를 보내고, 기기 간 연결은 계속 Tailscale에 맡기기로 했다.

</details>

---
<!-- devtrack-draft-id: 76499a1b-2d0b-4f97-a381-524f2ed6bccf -->
<details>
<summary><strong>Tailscale（테일스케일）</strong></summary>

“이름은 들어봤는데 결국 뭐 하는 건데?” “네트워크 쪽은 어려워 보이니까” 하고 그냥 넘어가는 사람, 아마 많을 것 같아.

근데 이건 원리가 놀랄 만큼 단순하고, 한 번 설치하면 AI 쓰는 방식이 완전히 달라지니까, 최대한 전문 용어 없이 설명해 볼게.

■ 한 마디로 뭐 하는 건데?

Tailscale은 밖에 있는 스마트폰이나 노트북과 집 PC를 “같은 방의 Wi-Fi에 연결된 상태”로 만들어 주는 무료 앱이야.

예를 들어 집 PC에서만 돌리는 AI 도구나 집 PC에 있는 파일이 있지.  
보통은 집 밖으로 나가는 순간 스마트폰에서 접근할 수 없게 돼.

이걸 억지로 밖에서 접근하려고 하면, 예전에는 라우터의 복잡한 설정을 건드려서 “집 PC의 현관문을 인터넷 전체에 활짝 열어 놓는” 작업을 해야 했어. 지식도 필요하고, 무엇보다 보안이 엄청 불안하지.

Tailscale이 해 주는 건 그 정반대야.  
인터넷 전체에 공개하는 게 아니라, 내 스마트폰과 집 PC 사이에만 “나만의 비밀 터널”을 직접 연결해 주는 거지.

그러니까 Tail(터널) scale(길)이라는 이름이 붙은 거야.

밖에서 보면 집 PC의 존재조차 1밀리미터도 보이지 않으니까 안전하고, 번거로운 라우터 설정도 전혀 필요 없어. 게다가 개인이 비상업적으로 쓰면 계속 무료야.

■ 왜 AI를 쓰는 사람들이 다들 설치하는 거야?

AI를 쓰기 시작하면 “처리는 집에 있는 성능 좋은 PC에 시키고 싶지만, 조작은 밖에 있는 스마트폰이나 가벼운 PC로 하고 싶다”는 상황이 반드시 생겨.  
Tailscale이 있으면 이게 한 번에 가능해져.

① 집의 AI를 밖에 있는 스마트폰에서 그대로 쓸 수 있어  
집 PC에서 돌리는 이미지 생성 도구(ComfyUI)나 로컬 LLM에 나만의 URL로 접속할 수 있게 돼. 전철 안에서 스마트폰 브라우저를 열고, 집의 GPU 머신에서 AI를 돌리는 식의 일을 그냥 할 수 있어.

② 카페의 가벼운 노트북으로 집의 메인 PC에서 개발할 수 있어  
Claude Code나 Google Antigravity 같은 AI 개발 도구도 Tailscale을 통해 집 PC에 연결하면, 내 손에는 가벼운 노트북을 그대로 두고 무거운 처리만 집의 메인 PC에 통째로 맡길 수 있어.

③ 클라우드 AI 에이전트를 “집 PC”에 초대할 수 있어  
지금 가장 핫한 핫한 게 바로 이거야

예를 들어 Meta의 AI 에이전트 “Muse”는 처음부터 Tailscale을 지원해.

연동을 승인하고 집 PC 쪽에서 받아들이는 설정을 해 두면, Muse 자체가 “또 하나의 기기”로 비밀 터널에 들어와.

즉, 외출 중 스마트폰에서 Muse에게 채팅으로 부탁만 하면, Muse가 터널을 통해 집 PC에 들어가 집의 AI 도구를 써서 작업을 진행해 주는 거야.  
그리고 승인이 났을 때만 Muse에 표시해 주기도 하고.

Tailscale을 통해 PC의 DSH 같은 걸 직접 만질 수도 있는데, 중간에 끼워 두면 오케스트레이터 정도는 아니지만 작은 비서처럼 언어 게임을 해 주는 거야ㅋㅋ

■ 시작은 진짜 3분이면 끝나 할 일은 놀랄 만큼 적어.

① 공식 사이트에서 무료 계정을 만든다(Google이나 GitHub로 로그인만 하면 돼)  
https://tailscale.com  
② 집 PC에 Tailscale을 설치하고 로그인  
③ 스마트폰(이나 노트북)에도 설치하고 같은 계정으로 로그인

이걸로 비밀 터널이 뚫려.  
복잡한 숫자 주소를 외우지 않아도 “내 PC 이름”만으로 연결되게 돼 있어.

■ 처음에 알아 둘 주의점은 딱 두 가지

- 집 PC의 전원이 꺼져 있거나 절전 상태면 당연히 연결되지 않아(밖에서 쓸 날은 절전을 꺼 둬)
- Muse 같은 AI를 터널에 넣을 때는 만약을 위해 집 PC 전체를 만지게 하지 않도록 “들어가도 되는 범위”만 좁혀 둬(Tailscale 쪽에서도 PC 쪽에서도 잠글 수 있어)

일단 AI 연동 같은 건 어렵게 생각하지 말고, 집 PC와 스마트폰 두 대에 Tailscale을 설치해서 “밖에 있는데 집 PC에 연결되는 느낌”을 한 번 체험해 봐 줬으면 해.

이 토대가 잡히면 손에 있는 AI 도구가 진짜 완전히 달라지니까. Tailscale, 이름은 들어봤는데 뭐 어쩌다 보니 써 본 적 없다는 사람은 꼭 한번 써 봐!

https://tailscale.com/

</details>

---
<!-- devtrack-draft-id: 678228e7-a2e6-4bf6-9e77-786da3302b25 -->
<details>
<summary><strong>취업에 도움이 되는 네트워킹 개념</strong></summary>

- IP 주소 → 장치 식별을 이해한다는 증거
- 서브넷 분할 → 네트워크를 나눌 수 있다는 증거
- DNS → 도메인의 작동 원리를 안다는 증거
- DHCP → 자동 IP 할당을 이해한다는 증거
- TCP/IP → 인터넷 통신을 안다는 증거
- 포트 → 서비스를 이해한다는 증거
- 방화벽 → 트래픽 제어를 안다는 증거
- NAT → 사설 접근과 공인 접근의 차이를 이해한다는 증거
- VPN → 안전한 원격 연결을 안다는 증거
- 라우팅 → 트래픽 경로를 이해한다는 증거
- 스위칭 → 로컬 네트워크를 이해한다는 증거
- 로드 밸런싱 → 트래픽 분산을 안다는 증거
- HTTP/HTTPS → 웹 통신을 이해한다는 증거

</details>

---
<!-- devtrack-draft-id: a4a7c3ad-7750-4996-a04e-8f20084e30e1 -->
<details>
<summary><strong>누군가 내 VPS에 SSH로 계속 접속을 시도하고 있는데, 지금까지 4개의 서로 다른 IP를 확인했어요.  예방 차원에서 뭘 해야 할지 조언해 줄 분 있나요?</strong></summary>

SSH 포트를 외부에 열어 두되 숨기고 싶다는 분들과, 이를 위해 여러 가지를 시도해 보고 싶은 분들에게 흥미로운 방법 하나: 포트 노킹.

SSH 포트는 기본적으로 인터넷에 닫혀 있지만, 정해진 순서대로 다른 포트의 문을 두드리면 SSH가 여러분에게 열립니다.

예를 들어 5643, 7634, 9826 세 개의 포트를 지정했다고 합시다. 이 포트들을 순서대로 트리거하면 시스템이 22번(또는 설정한 번호) SSH 포트를 잠시 여러분에게 열어 줍니다. 즉, 포트 번호와 순서가 숨겨진 SSH 포트를 찾아 여는 비밀번호 역할을 하며, SSH는 여러분의 IP에만 잠시 열리게 됩니다.

</details>

---
<!-- devtrack-draft-id: 3c7c968a-d8ec-4b68-9aaf-f2dd96254a29 -->
<details>
<summary><strong>Tailscale을 이렇게 오래 썼는데, 그냥 내부망 구축에만 쓰는 건 정말 너무 아까운 일이야</strong></summary>

Tailscale은 많은 사람들이 사용했을 거라 믿어, 나 자신도 충실한 사용자지만, 많은 사람들이 그냥 내부망 구축에만 쓰고 있어, 이건 정말 너무 아깝다

집에 있는 NAS나 서버 같은 건 다 Tailscale을 통해 내부망을 구축해야 해, 이렇게 하면 네트워크 보안을 유지하면서도 언제든 집 안 장치에 연결할 수 있어

하지만 내가 발견한 건 많은 사람들이 Tailscale의 가장 기본 기능인 내부망 구축 기능만 사용하고 있다는 거야, 그런데 사실 Tailscale에는 바로 쓸 수 있는 기능들이 꽤 있는데, 아는 사람이 별로 없어

여기서는 내 사용 습관을 바탕으로 바로 쓸 수 있는 4가지 팁을 공유할게

1. MagicDNS｜IP 주소 외우기 완전 작별
    
    많은 사람들이 내부망 장치를 연결할 때 아직도 100.x.x.x 같은 가상 IP를 외우고 있어, 사실 컨트롤 패널에서 MagicDNS만 켜면 앞으로는 장치 이름으로 바로 기기에 접근할 수 있어서 훨씬 편해
    
2. Tailscale Serve & Funnel｜제로 비용으로 내부망 서비스에 HTTPS 적용
    
    도메인을 사고 싶지 않고, 리버스 프록시나 인증서 설정도 귀찮을 때, 그냥 tailscale serve 명령어만 실행하면 로컬 포트를 자동으로 유효한 HTTPS 인증서가 붙은 내부망 주소로 리버스 프록시해줘
    
    만약 임시로 Tailscale을 설치하지 않은 외부 인원이 접근해야 한다면, tailscale funnel을 함께 쓰면 바로 공인망으로 뚫려
    
3. Tailscale SSH｜공개키 관리의 번거로움 없애기
    
    이 기능만 켜면 Tailscale 자체의 인증과 권한 제어를 통해 내부망의 SSH 연결을 장악할 수 있어서, 새 기기마다 SSH 공개키를 반복해서 복사하고 관리할 필요가 없어
    
4. Taildrop｜크로스 플랫폼 직연결 파일 전송
    
    휴대폰이나 컴퓨터의 공유 메뉴에서 Tailscale을 선택하기만 하면 포인트 투 포인트로 파일을 보낼 수 있고, 크기 제한도 없어
    
    두 기기가 같은 로컬 네트워크에 있으면 자동으로 로컬 Wi-Fi나 유선 직연결을 타서 공인망 대역폭을 안 먹고, 속도는 바로 네트워크 카드와 하드디스크 한계까지 꽉 차
    

사실 소프트웨어 사용은 다 이런 식이야, 많은 경우 우리는 설명서나 튜토리얼을 뒤질 게 귀찮아서 포기하곤 해

하지만 이제는 달라졌어, AI가 생긴 후로는 설정도 쉽고, 배우는 것도 엄청 간단해졌어

나는 모두에게 AI를 써서 소프트웨어 사용법을 배우거나, 아예 AI에게 직접 조작하게 하라고 강력히 추천해, 이렇게 하면 시간을 엄청 절약하면서도 유용한 방법들을 쓸 수 있어

</details>

---
<!-- devtrack-draft-id: 5dcdfdf9-1138-45f4-9fc3-07ee6426c8b9 -->
<details>
<summary><strong>신입 시절, 이제 와서 물어보기 어려웠던 네트워크 이야기 5가지.</strong></summary>

① localhost는 누구를 말하는 거야?  
② 127.0.0.1과 0.0.0.0은 뭐가 달라?  
③ 포트 80과 443은 무슨 번호야?  
④ ipconfig와 ip addr은 뭐가 달라?  
⑤ 프라이빗 IP의 192.168.x.x는 뭐야?

① localhost＝지금 만지고 있는 내 PC  
② 127.0.0.1은 나만 쓰는 주소, 0.0.0.0은 외부에서도 접속 가능  
③ 80과 443＝웹사이트의 출입구 번호(443은 암호화 있음)  
④ ipconfig는 Windows, ip addr은 Linux의 IP 확인 명령어  
⑤ 192.168.x.x＝집이나 회사 안에서만 쓰는 로컬 주소

</details>

---
<!-- devtrack-draft-id: 66ff28e1-996a-4e16-a6ad-03bad716a8a3 -->
<details>
<summary><strong>서버 운영하시면 그냥 노출을 하지마세요. 제발요.</strong></summary>

실무자로서 보안에 제일 중요한 건 우리집에 들어오는 경로 자체를 줄이는 일.  
VPC + LB 패턴 반복해서 얘기하는 게, 들어오는 문이 단 하나로 제한되기 때문인데,  
인스턴스에 퍼블릭 IP를 직접 할당하면, (닫혀있다고 해도) 문이 무한개인 집 같은 거라고 생각함.

똑같은 원리임, 집에서 포트 포워딩을 왜 해요... TailScale 쓰세요. 근데 헤비하게 쓰기 시작하면 TailScale도 어질어질하긴 함.

</details>

---
<!-- devtrack-draft-id: 0604981b-e411-490f-9780-63215f98b7dd -->
<details>
<summary><strong>내 VPS에서 SSH를 이렇게 잠가 둡니다:</strong></summary>

1. 키 인증만 허용 (비밀번호 로그인 비활성화)
2. root 로그인 비활성화
3. 22번 포트 닫기
4. Tailscale을 통해서만 접속

공개 SSH 없음, 스캐너/무차별 대입 공격 없음

설정하는 데 10분이면 되고, 나중에 분명 고마워하게 될 거예요 

</details>

---
<!-- devtrack-draft-id: e104e003-d25a-4b24-b288-89837681f397 -->
<details>
<summary><strong>URL을 입력하고 Enter를 누르면 무슨 일이 일어날까?</strong></summary>

1. DNS: 서버의 IP 주소를 찾는다
2. TCP: 연결을 연다
3. TLS: 암호화를 합의한다
4. HTTP: 페이지를 요청한다
5. 렌더링: HTML을 픽셀로 바꾼다

<a href="../assets/drafts/7d09ca06-3b44-4ee4-aeee-da6a4da3db10.gif"><img src="../assets/drafts/7d09ca06-3b44-4ee4-aeee-da6a4da3db10.gif" alt="tweet_2135333899597390266.gif" width="480"></a>

</details>

---

<details>
<summary><strong>포트 포워딩</strong></summary>


포트 포워딩은 내가 거의 매일 의지하게 되는 그런 트릭 중 하나입니다. 예를 들어, 내 마지막 기능 - 로컬 머신에서 원격 쿠버네티스 클러스터에 접근하기 -에서는 끝까지 포트 포워딩이었습니다. 이 기술을 익히는 것을 강력히 추천합니다. 나중에 나에게 감사하게 될 겁니다.

- socat을 사용하여 포트 포워딩하기[https://labs.iximiuz.com/challenges/port-forwarding-using-socat](https://t.co/BMJ4tflgpL)
- netcat을 사용하여 포트 포워딩하기[https://labs.iximiuz.com/challenges/port-forwarding-using-netcat](https://t.co/ANRAQITrvP)
- 프록시 프로세스를 시작하지 않고 포트 포워딩하기
    
    <a href="../assets/cloud/image-018.png"><img src="../assets/cloud/image-018.png" alt="image.png" width="600"></a>
    


</details>

---
<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 2648c755-1a21-4004-b672-f37fc7190bb0 -->
<details>
<summary><strong>기술 업계에서 바보처럼 느껴지지 않으려면 반드시 알아야 할 네트워킹 개념 35가지.</strong></summary>


① OSI 모델 → 네트워킹의 7개 계층  
② TCP/IP 모델 → 인터넷 통신  
③ IPv4 vs IPv6 → 네트워크 주소 지정  
④ 서브넷팅 → IP 네트워크 분할  
⑤ CIDR → IP 주소 범위  
⑥ MAC 주소 → 2계층 식별자  
⑦ DNS → 도메인을 IP로 변환  
⑧ DHCP → 자동 IP 구성  
⑨ ARP → IPv4를 MAC으로 변환  
⑩ 기본 게이트웨이 → 네트워크 밖으로 나가는 출구

⑪ 라우터 → 서로 다른 네트워크를 연결  
⑫ 스위치 → LAN 트래픽 전달  
⑬ TCP → 신뢰성 있고 순서대로 전달  
⑭ UDP → 연결 없이 최선을 다해 전달  
⑮ TCP 핸드셰이크 → SYN, SYN-ACK, ACK  
⑯ 포트 → 애플리케이션 엔드포인트 식별  
⑰ HTTP vs HTTPS → 웹 vs 보안 웹  
⑱ TLS → 연결 암호화  
⑲ NAT → IP 주소 변환  
⑳ VLAN → 논리적 네트워크 분리

㉑ 라우팅 테이블 → 다음 홉 결정  
㉒ OSPF → 네트워크 내부 라우팅  
㉓ BGP → 네트워크 간 라우팅  
㉔ 방화벽 → 네트워크 트래픽 필터링  
㉕ VPN → 암호화된 네트워크 터널  
㉖ ICMP → 진단 및 오류 메시지  
㉗ Ping → 호스트 도달 가능성 테스트  
㉘ Traceroute → 네트워크 경로 탐색  
㉙ MTU → 링크당 최대 패킷 크기  
㉚ 로드 밸런서 → 트래픽 분산

㉛ CDN → 사용자에게 더 가까운 곳에서 콘텐츠 제공  
㉜ 지연 시간 → 통신 지연  
㉝ 대역폭 → 링크의 최대 용량  
㉞ 처리량 → 실제 데이터 전송 속도  
㉟ 패킷 손실 → 전송 중 손실되는 패킷

이 정의들을 단순히 외우지 마세요.  
이 요소들이 어떻게 함께 작동하는지 이해하세요.  
그래야 네트워킹이 비로소 이해되기 시작합니다.

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../README.md)　|　[개발 · 설계 목차](../README.md#development)　|　[← 이전 · Kafka](../database/kafka/notes.md)　|　[다음 · 보안 →](../security/notes.md)
<!-- /devtrack-footer -->
