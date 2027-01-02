<a name="devtrack-top"></a>

# Docker 🐳

<!-- devtrack-header -->
[전체 목차](../../README.md) › [인프라 · 운영 · 도구 목차](../../README.md#operations)　·　메모 **32**개　·　[최신 메모 ↓](#devtrack-latest)

[인프라](../notes.md) · [클라우드](../cloud/notes.md) · [Kubernetes](../kubernetes/notes.md) · **Docker** · [리눅스](../linux/notes.md) · [데브옵스](../../devops/notes.md) · [CI/CD](../../devops/ci-cd/notes.md) · [데이터 엔지니어링](../../data-engineering/notes.md) · [오픈소스](../../open-source/notes.md)
<!-- /devtrack-header -->

속성: Infra


<details>
<summary><strong>Docker container security best practices</strong></summary>


Docker 컨테이너 보안 모범 사례

1⃣ No root access: Use --user. If someone breaks in, they won't have the keys to your whole server.

루트 액세스 금지: --user 옵션을 사용하세요. 누군가 침입하더라도 서버 전체에 대한 접근 권한을 얻지 못합니다.

2⃣ Avoid privileged mode: Never use --privileged unless you really have to. It gives the container way too much control.

특권 모드 사용 금지: 정말 필요한 경우가 아니면 --privileged 옵션을 절대 사용하지 마십시오. 컨테이너에 너무 많은 제어 권한을 부여하게 됩니다.

3⃣ Hide your ports: Only open the ones you actually need. Don't leave extra doors unlocked.

포트를 숨기세요: 실제로 필요한 포트만 여세요. 불필요한 문은 잠그지 않은 채로 두지 마세요.

4⃣ Set limits: Use --memory and --cpus so one container can't hog all your resources and crash the system.

제한 설정: 하나의 컨테이너가 모든 리소스를 독차지하여 시스템을 다운시키지 않도록 --memory 및 --cpus 옵션을 사용하십시오.

5⃣ Go read-only: Use --read-only. This stops hackers from changing your files or adding malicious scripts.

읽기 전용으로 설정: --read-only 옵션을 사용하십시오. 이렇게 하면 해커가 파일을 변경하거나 악성 스크립트를 추가하는 것을 방지할 수 있습니다.

6⃣ No easy upgrades: Use --security-opt=no-new-privileges so a process can't sneakily gain more power.

쉬운 업그레이드는 없습니다. 프로세스가 몰래 더 많은 권한을 얻지 못하도록 --security-opt=no-new-privileges를 사용하십시오.

Only give your container exactly what it needs to work. Nothing more.

컨테이너가 제대로 작동하는 데 필요한 것만 정확히 제공하세요. 그 이상은 주지 마세요.


</details>

---


<details>
<summary><strong>도커의 작동 원리</strong></summary>


<a href="../../assets/docker/image-025.png"><img src="../../assets/docker/image-025.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>2분 만에 이해하는 Docker</strong></summary>


대부분의 개발자들은 Docker를 매일 사용하지만, 그 내부에서 무슨 일이 일어나는지 이해하지 못합니다. 여기서 알아야 할 모든 것을 알려드리겠습니다.

Docker는 3개의 주요 구성 요소를 가지고 있습니다:

1. Docker 클라이언트: API를 통해 Docker 데몬과 통신하는 명령어를 입력하는 곳입니다.
2. Docker 호스트: 데몬이 여기서 실행되며, 모든 무거운 작업(이미지 빌드, 컨테이너 실행, 자원 관리)을 처리합니다.
3. Docker 레지스트리: Docker 이미지를 저장합니다. Docker Hub는 공개적이지만, 회사들은 프라이빗 레지스트리를 운영합니다.

"docker run"을 실행할 때 무슨 일이 일어나는지 설명하겠습니다:

- Docker는 (로컬에 없으면) 레지스트리에서 이미지를 가져옵니다  
• Docker는 그 이미지로부터 새로운 컨테이너를 생성합니다  
• Docker는 컨테이너에 읽기-쓰기 파일 시스템을 할당합니다  
• Docker는 컨테이너를 연결하기 위한 네트워크 인터페이스를 생성합니다  
• Docker는 컨테이너를 시작합니다

그게 전부입니다.

클라이언트, 호스트, 레지스트리는 서로 다른 머신에 있을 수 있습니다. 이것이 Docker가 잘 확장되는 이유입니다.

이 아키텍처를 이해하면 컨테이너 문제 디버깅이 훨씬 쉬워집니다. 무언가 고장 날 때 정확히 어디를 봐야 할지 알게 될 것입니다.

<a href="../../assets/docker/image-026.png"><img src="../../assets/docker/image-026.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>도커 아키텍처의 기초</strong></summary>


Docker Client -->  
여기서 docker build, docker pull, docker push, docker run 등의 명령어를 실행합니다.  
명령어를 실행할 때, 클라이언트는 Docker 데몬으로 REST API 호출을 보냅니다.

Docker Daemon (dockerd 또는 containerd) -->  
이미지를 빌드하고, 컨테이너를 생성하며, 이미지의 push&pull을 처리하고 네트워킹 및 스토리지 등을 관리하는 엔진입니다.

클라이언트로부터 REST API 호출을 받아 필요한 기능을 수행합니다.

Docker Images -->

컨테이너를 생성하는 데 사용되는 읽기 전용 템플릿입니다. 애플리케이션과 그 라이브러리 및 기타 필요한 구성 요소가 Docker 이미지로 패키징되어 컨테이너를 생성하는 데 사용됩니다.

Docker Containers -->

애플리케이션을 실행하는 이미지의 실행 인스턴스입니다.

Docker Registry -->  
Docker 이미지를 저장하는 원격 저장소(예: Artifactory registry/Nexus Registry/Docker Hub 등)입니다.

아래 다이어그램에서 흐름이 설명되어 있습니다.

1. 클라이언트에서 docker 명령어가 실행됩니다.  
docker build --> Dockerfile과 애플리케이션 코드 및 라이브러리 등을 사용하여 Docker 이미지를 빌드하기 위해.  
docker pull --> Docker Registry에서 Docker 이미지를 가져오기 위해  
docker push--> Docker 이미지를 Docker 레지스트리에 푸시하기 위해  
docker run --> 컨테이너를 생성하고 실행하기 위해.  
docker stop/start --> Docker 컨테이너를 각각 중지하고 시작하기 위해
2. 클라이언트가 데몬으로 REST API 요청을 보냅니다.
3. 데몬이 레지스트리에서 이미지를 가져옵니다(이미지가 없으면).
4. 데몬이 이미지( docker push 명령어를 실행한 경우)를 레지스트리에 푸시합니다.
5. 컨테이너가 생성되고 시작됩니다( docker run 명령어를 실행한 경우)

<a href="../../assets/docker/image-027.png"><img src="../../assets/docker/image-027.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>가상화 vs 컨테이너화</strong></summary>


𝗩𝗶𝗿𝘁𝘂𝗮𝗹𝗶𝘇𝗮𝘁𝗶𝗼𝗻 (VMs)은 각 워크로드에 독립적인 전체 머신을 제공하며, 고유한 게스트 OS와 커널을 갖춥니다. 격리와 OS 유연성에 뛰어나지만, 각 워크로드마다 전체 운영 체제를 부팅하고 관리하는 비용을 지불해야 합니다.

𝗖𝗼𝗻𝘁𝗮𝗶𝗻𝗲𝗿𝗶𝘇𝗮𝘁𝗶𝗼𝗻은 공유 OS에서 격리된 프로세스로 워크로드를 실행합니다. 빠르고 효율적이지만, 격리가 약하고 보안 및 OS 호환성에 더 많은 제약이 따릅니다.

VMs은 강력한 경계와 완전한 환경을 제공합니다. 컨테이너는 속도와 효율적인 배포를 제공합니다.

VM을 사용해 본 적이 있다면, 고통의 원인이 VM 자체가 아니라 주변 요소임을 알 것입니다: 프로비저닝, 네트워킹, 노출, 지속성 등입니다.

여기서 exe[.]dev가 등장합니다.  
SSH를 통한 즉시 VM을 제공하며, 다음 기능을 갖추고 있습니다:

- 내장 HTTPS 노출  
• 지속적인 환경  
• 제로 클라우드 구성 오버헤드  
• 에이전트를 위한 안전한 샌드박스 실행 계층 (Integrations를 통한 보안 자격 증명 주입 포함)

인프라를 이렇게 빠르게 시작할 수 있다면, 망설이지 않고 테스트를 시작하게 됩니다.

<a href="../../assets/docker/image-028.png"><img src="../../assets/docker/image-028.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>Dockerfile 명령어 순서 및 의미</strong></summary>


1. FROM → 기본 이미지 (첫 번째 줄)
2. LABEL → 메타데이터 (작성자, 버전)
3. ARG → 빌드 시점 변수
4. ENV → 이미지 내부 환경 변수
5. WORKDIR → 작업 디렉토리
6. COPY / ADD → 소스/아티팩트 복사
7. RUN → 패키지 설치, 빌드 및 정리
8. EXPOSE → 컨테이너 포트 문서화 (선택 사항)
9. VOLUME → 영구 저장소 (필요한 경우)
10. USER → 비루트로 전환
11. HEALTHCHECK → 헬스체크 정의
12. ENTRYPOINT / CMD → 실행할 명령어


</details>

---


<details>
<summary><strong>생산 환경에서 당신의 베이컨을 구해줄 Dockerfile 팁들</strong></summary>


1 - 가능한 한 COPY --link 사용하세요.  
이렇게 하면 레이어가 독립적이 됩니다 — 한 스테이지를 다시 빌드해도 나머지는 여전히 캐시를 히트합니다. CI 시간에 절대적인 게임 체인저예요. 아무도 이 얘기를 안 하죠

2 - BuildKit 캐시 마운트  
RUN --mount=type=cache,target=/root/.cache/pip pip install -r requirements.txt  
— 의존성 캐시는 빌드 간에 살아남지만 이미지에는 절대 포함되지 않습니다. node_modules/apt/pip 설치가 터무니없이 빨라집니다

3 - PID 1이 당신의 하루를 망칠 겁니다. CMD가 셸 스크립트를 실행한다면, SIGTERM이 먹히지 않고 k8s가 30초 유예 기간 후에 당신의 파드를 죽입니다.   
exec 형식 사용하거나   
CMD ["node", "server.js"]  
아니면 "tini"를 거기에 붙이세요. 이건 고통스러운 방법으로 배웠어요

4 - 맨 위에 SHELL ["/bin/bash", "-o", "pipefail", "-c"]  
pipefail 없이  
RUN curl ... | tar x  
curl이 404를 반환해도 조용히 성공합니다. 아무것도 없는 "작동하는" 이미지를 빌드하게 될 거예요

5 - FROM 전에 ARG를 두면 베이스 이미지를 파라미터화할 수 있습니다 —   
ARG BASE=node:20-slim  
그리고 FROM $BASE

디버그/프로덕션 베이스를 두 개의 Dockerfile을 유지하지 않고 교체하는 데 최고예요.

<a href="../../assets/docker/image-029.png"><img src="../../assets/docker/image-029.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>도커 사실</strong></summary>


:latest는 가장 최근에 빌드된 이미지를 의미하지 않습니다.

푸시할 때 :latest로 태그된 이미지를 의미합니다.

누군가 :latest로 태그하지 않고 v2.0을 푸시하면,  
:latest는 여전히 이전 버전입니다.

docker pull myapp:latest  
→ 마지막으로 :latest로 태그된 것을 가져옵니다  
→ 반드시 존재하는 가장 최신 버전은 아닙니다

이것이 이미지 태그를 고정하는 것이 중요한 이유입니다.  
myapp:abc123  (git SHA)  
myapp:v2.1.0  (semver)

쿠버네티스 매니페스트에서 :latest를 절대 사용하지 마세요. 절대요.


</details>

---


<details>
<summary><strong>도커 실습: 컨테이너 이미지를 에어갭 환경으로 전송하기</strong></summary>


팀에서 온프레미스 서버에 새로운 애플리케이션 스택을 배포할 준비를 하고 있지만, 해당 서버는 공용 인터넷과 완전히 격리되어 있습니다 - 외부 네트워크나 컨테이너 레지스트리에 대한 경로가 전혀 없는 강화된 에어갭 환경입니다.

필요한 컨테이너 이미지를 에어갭 서버로 전송할 방법을 찾을 수 있나요?

<a href="../../assets/docker/image-030.png"><img src="../../assets/docker/image-030.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>Docker Android 에뮬레이터</strong></summary>


docker-android라는 이름입니다. 하나의 Docker 명령어만으로 ADB 포트 포워딩, KVM, GPU 가속을 지원하는 완전한 Android 기기를 실행할 수 있습니다. 완전히 헤드리스이며 CI 준비가 완료되어 있습니다.

100% 오픈소스.https://github.com/HQarroum/docker-android/


</details>

---


<details>
<summary><strong>도커 빌드 크기를 ~99.8% 줄이기</strong></summary>


 (1.87 GB → 2.5 MB)

[https://github.com/Kikobeats/untracked](https://t.co/3t0TQ3aP9Q)

사용하기만 하면 돼요


</details>

---


<details>
<summary><strong>애플이 공식 네이티브 “Docker” 출시</strong></summary>


macOS에서 가벼운 가상 머신을 통해 리눅스 컨테이너를 실행할 수 있게 해줍니다.

✓ Docker Hub의 OCI 이미지와 호환  
✓ Apple Silicon에 최적화  
✓ Swift로 작성

[https://github.com/apple/container](https://github.com/apple/container)


</details>

---


<details>
<summary><strong>Docker 인터뷰에서 이 말을 하면 즉시 더 경험이 많아 보일 거예요:</strong></summary>


기억해야 할 것은 모두 이것뿐이에요:

먼저 전체 코드베이스를 복사하지 마세요.

대신:

- 의존성 파일 복사
- 의존성 설치
- 애플리케이션 코드 복사
- 앱 빌드

코드가 아니라 의존성을 캐시하세요.

<a href="../../assets/docker/image-031.png"><img src="../../assets/docker/image-031.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>초보자들의 Dockerfile에서 흔히 보이는 Docker 실수</strong></summary>


```
COPY . .
RUN npm install
```

이렇게 해야 함:

```
COPY package*.json ./
RUN npm install
COPY . .
```

왜 중요한가?

- Docker는 각 명령어를 독립적인 레이어로 캐싱함.
- 소스 코드는 매 커밋마다 변경됨.
- 그래서 COPY . . 이 캐시를 깨뜨리고, 그 뒤의 모든 명령어(포함 npm install)가 매 빌드마다 처음부터 다시 실행됨.
- 순서를 바꾸면 코드가 변경되어도 install 레이어만 package.json에 의존하므로 캐시가 유지됨.

한 줄만 바꿈. 매 리빌드에서 40초 이상 절약. 코드가 아니라 의존성을 캐싱하세요.

<a href="../../assets/docker/image-032.png"><img src="../../assets/docker/image-032.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>Docker Compose가 마침내 init 컨테이너에 대한 네이티브 지원을 출시했습니다.</strong></summary>


예를 들어 DB 마이그레이션이나 유사한 일회성 작업을 실행하는 경우입니다.

k8s와 다소 유사하게, 이들은 서비스 컨테이너가 시작되기 전에 성공적으로 종료되어야 하는 일시적인 컨테이너입니다. Compose 파일에서 pre_start 훅으로 정의됩니다.

몇 달 전에 Uncloud를 위해 pre_deploy 훅으로 설계된 매우 유사한 기능을 출시했습니다.

근본적인 차이는 없고, 몇 가지 매개변수만 다릅니다. 하지만 Uncloud는 "deploy"가 별도의 일류 작업인 멀티 호스트 오케스트레이터이므로 pre_deploy라는 이름이 서비스 롤아웃이 시작되기 전에 무언가를 실행하려는 의도를 더 명확하게 설명한다고 믿습니다.

결국 우리는 새로운 pre_start 사양을 채택할 수도 있습니다. 예를 들어, 서비스 배포당 한 번뿐만 아니라 모든 서비스 복제본을 시작하기 전에 실행되는 컨테이너 수명 주기 훅을 지정하기 위해요.


</details>

---


<details>
<summary><strong>7가지 알아야 할 Docker 보안 명령어 🐳</strong></summary>


1️⃣ docker inspect → 컨테이너가 어떻게 구성되었는지 정확히 확인하세요. 권한, 기능, 마운트, 사용자 및 네트워킹을 포함합니다.

2️⃣ docker history → 이미지의 모든 레이어를 검사하여 하드코딩된 비밀, 불필요한 패키지 및 위험한 빌드 단계를 찾아내세요.

3️⃣ --cap-drop ALL → 기본적으로 모든 Linux 기능을 제거하고, 애플리케이션이 실제로 필요로 하는 것만 다시 부여하세요.

4️⃣ --security-opt no-new-privileges → 컨테이너 내부에서 권한 상승을 방지하세요. 프로세스가 setuid 바이너리를 실행하더라도요.

5️⃣ docker events → 컨테이너 생명 주기 이벤트를 실시간으로 모니터링하고, 예상치 못한 exec 세션이나 재시작을 감지하세요.

6️⃣ --log-driver syslog → 컨테이너 로그를 중앙 로깅 시스템으로 전달하여, 컨테이너가 삭제된 후에도 로그가 남도록 하세요.

7️⃣ docker scout cves → 알려진 취약점을 위해 이미지를 스캔하고, 중요한 CVE가 프로덕션에 도달하기 전에 CI/CD 파이프라인을 실패시키세요.

이 명령어들은 다음 보안 사고로부터 당신을 구할 수 있습니다.


</details>

---


<details>
<summary><strong>Docker의 기본 포트 퍼블리싱 동작은 편리하지만 보안에 취약합니다:</strong></summary>


`docker run -p 5432:5432`는 호스트의 모든 인터페이스에서 포트 5432를 열어 호스트 네트워크의 모든 머신이 접근할 수 있게 만듭니다.

재미있는 점은 모든 포트를 차단하는 호스트 수준 방화벽(예: ufw)이 이 동작으로부터 항상 보호하지 못할 수 있다는 것입니다. 왜냐하면 많은 Linux 배포판에서 Docker의 포트 퍼블리싱 규칙이 더 높은 우선순위를 가지기 때문입니다.

따라서 daemon.json에서 기본값을 변경하거나 -p|--publish 플래그의 전체 형태를 사용하여 포트를 명시적으로 일부 호스트 인터페이스(예: localhost)에만 퍼블리싱하세요:

-p <host-ip>:<host-port>:<container-port>

<a href="../../assets/docker/image-033.png"><img src="../../assets/docker/image-033.png" alt="image.png" width="600"></a>

Docker 포트 공개는 방화벽보다 바인딩 주소부터 점검해야 합니다.  
✓ -p 127.0.0.1:5432로 제한 ✓ 외부 노출 시 방화벽·보안그룹 확인  
✓ 컨테이너 네트워크도 분리


</details>

---


<details>
<summary><strong>수년 동안 Docker 설정에서 Nginx를 사용했어요.</strong></summary>


잘 작동했지만, 새로운 서비스를 추가할 때마다 설정 파일을 수정하고 Nginx를 다시 로드하며 SSL을 수동으로 처리해야 했죠.  
점점 짜증이 나더라고요.

그러다 Traefik을 써보게 됐는데, 솔직히 말해서 삶이 훨씬 편해졌어요. docker-compose.yml 안에 라벨로 바로 라우트를 정의할 수 있고, Traefik이 자동으로 감지해 주거든요. 수동 설정도 없고, 재시작도 필요 없어요. Let’s Encrypt으로 SSL도 자동 처리돼요.

게다가 멋진 대시보드가 있고, 스케일링도 엄청 간단해요.

Nginx 파일을 서비스 추가할 때마다 수정하느라 지쳤다면, Traefik을 한 번 써보세요. 제 설정이 더 깔끔해지고 거의 유지보수가 필요 없어졌어요.
</details>

---

<!-- devtrack-draft-id: db54f17b-dd63-46b7-91b4-6c378dcec625 -->
<details>
<summary><strong>Docker가 AI 코딩 에이전트들에게 고립된 클라우드를 제공했습니다.</strong></summary>

Docker Cloud Sandboxes라고 불리며, Claude Code, Codex, 그리고 다른 AI 에이전트들이 고립된 microVM에서 로컬 또는 클라우드에서 실행되도록 합니다.

에이전트는 로컬에서 작업을 시작할 수 있고, 클라우드로 이동하며, 노트북을 닫은 후에도 몇 시간 동안 계속 실행될 수 있습니다.

각 샌드박스는 Docker, Git, 비밀, 네트워크 정책 및 영속 스토리지를 포함한 고유의 고립된 환경을 받습니다.

microVM 내부에서 실행되기 때문에, 에이전트는 호스트 머신과 분리된 상태를 유지하면서도 패키지를 설치하고, 컨테이너를 실행하며, 환경을 수정할 수 있습니다.

Docker는 기본적으로 AI 코딩 에이전트들에게 클라우드에서 독립적으로 작업할 수 있는 일회용 컴퓨터를 제공하는 셈입니다.

</details>

---

<!-- devtrack-draft-id: d8ccbf4b-a896-4645-bb48-c881b7313336 -->
<details>
<summary><strong>도커 Run 명령어가 작동하는 방식 </strong></summary>

터미널에서 "docker run nginx"를 실행할 때, 이는 일반적인 전경 프로세스를 시작하는 것처럼 느껴집니다 - stdin, stdout, stderr이 오가며 스트리밍되고, Ctrl+C로 종료할 수 있습니다. 하지만 내부적으로 일어나는 일은 훨씬 더 복잡합니다

<a href="../../assets/drafts/1db548a5-48e6-4e5f-be3e-e3ce88e83eaa.png"><img src="../../assets/drafts/1db548a5-48e6-4e5f-be3e-e3ce88e83eaa.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: be1e02d3-f330-473c-90ad-aa6cc3b0cb04 -->
<details>
<summary><strong>Docker는 무엇에 사용되며, 어떤 문제를 해결하나요?</strong></summary>

Node.js로 API를 개발하고 내 컴퓨터에서는 완벽하게 작동하지만, 프로덕션 환경으로 옮기면 문제가 발생합니다:

-> 서버에 다른 버전의 Node.js가 설치되어 있습니다.  
-> 시스템의 종속성이나 라이브러리가 누락되어 있습니다.  
-> 환경이 다르게 구성되어 있습니다.

각 서버마다 모든 것을 수동으로 설치하고 구성할 수는 있지만, 그 과정을 반복하는 것은 시간이 많이 걸리고 실수하기 쉽습니다.

그래서 Docker를 사용합니다.

Docker는 코드, Node.js, 그리고 실행에 필요한 종속성을 포함하는 이미지를 생성할 수 있게 해줍니다.

각 서버를 처음부터 구성하는 대신, 그 이미지를 사용해 컨테이너를 실행합니다: API가 실행되는 격리된 환경입니다.

이렇게 하면 무엇을 얻나요?

1) 일관성: 개발과 프로덕션에서 동일한 이미지를 사용합니다.  
2) 이식성: 호환되는 다른 서버에서 실행할 수 있습니다.  
3) 격리: 서로 다른 애플리케이션이 각자의 종속성과 함께 공존할 수 있습니다.

이미지를 한 번 구축하면 다양한 환경에서 사용할 수 있으며, 처음부터 모든 것을 준비할 필요가 없습니다.

그리고 수백 개의 컨테이너를 여러 서버에 분산해서 관리해야 한다면? 그때는 Kubernetes를 사용할 수 있습니다.

<details>
<summary>🖼️ 첨부 이미지 2장 보기</summary>

<a href="../../assets/drafts/ae82a41c-c8a6-4adf-9318-32856c21f650.png"><img src="../../assets/drafts/ae82a41c-c8a6-4adf-9318-32856c21f650.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/8a9875fc-d25c-4e5f-b130-fa27cc3c6f5a.png"><img src="../../assets/drafts/8a9875fc-d25c-4e5f-b130-fa27cc3c6f5a.png" alt="image.png" width="600"></a>

</details>


</details>

---

<!-- devtrack-draft-id: befdf155-8d7c-43f7-912b-20abe5f3ded5 -->
<details>
<summary><strong>Docker는 컨테이너 안에서 애플리케이션을 실행할 수 있게 해줍니다. 하지만 단일 인스턴스 하나만으로는 부족해지면 어떻게 될까요?</strong></summary>

당신의 API가 많은 트래픽을 받기 시작해서 서로 다른 서버에서 10개의 인스턴스를 실행해야 한다고 가정해 봅시다.

이제 새로운 문제가 생깁니다: 각각을 어떤 서버에서 실행할 건가요? 만약 어떤 인스턴스가 실패하면 어떻게 될까요? 트래픽이 증가할 때 더 많은 인스턴스를 어떻게 추가할까요?

이 문제를 해결하기 위해 Kubernetes를 사용합니다.

Kubernetes는 여러 서버에 분산된 컨테이너를 관리하고 조정할 수 있는 시스템입니다.

각 인스턴스를 수동으로 시작하는 대신, API의 10개의 복제본을 유지하고 싶다고 지정하면 됩니다.

Kubernetes는 무엇을 할까요?

1) 분배: 각 복제본을 어떤 서버에서 실행할지 결정합니다.  
2) 복구: 어떤 인스턴스가 실패하면 자동으로 교체하려고 시도합니다.  
3) 확장성: 복제본을 늘리거나 줄일 수 있으며, 설정하면 자동으로도 가능합니다.  
4) 배포: API를 점진적으로 업데이트할 수 있어 모든 복제본을 동시에 중단하지 않습니다.

최고의 점은 모든 작업을 일일이 지정할 필요가 없다는 것입니다. 원하는 상태를 정의하면 Kubernetes가 지속적으로 그것을 유지하기 위해 일합니다.

10개의 복제본이 필요하고 8개만 있다면, 부족한 2개를 만들려고 시도합니다.

참고로:  
> Docker는 애플리케이션을 패키징하고 실행할 수 있게 해줍니다.  
> Kubernetes는 인프라가 성장하기 시작할 때 그것들을 관리하는 데 도움을 줍니다.

<details>
<summary>🖼️ 첨부 이미지 2장 보기</summary>

<a href="../../assets/drafts/bf93f8ed-8b16-40f9-a7d4-074d99931441.png"><img src="../../assets/drafts/bf93f8ed-8b16-40f9-a7d4-074d99931441.png" alt="image.png" width="600"></a>

<a href="../../assets/drafts/78a4ec2d-1a64-48bc-a65f-4d93e5e90fe4.png"><img src="../../assets/drafts/78a4ec2d-1a64-48bc-a65f-4d93e5e90fe4.png" alt="image.png" width="600"></a>

</details>


</details>

---

<!-- devtrack-draft-id: 18ad0ceb-d315-4fef-b5cf-6bb93fa42ff7 -->
<details>
<summary><strong>"Docker 샌드박스가 AI 시대에 배울 가장 중요한 도구"라는 글에 보안 쪽 사람들이 발끈한 이유</strong></summary>

11월 7일 한 개발자가 이렇게 쓰자   
"Docker는 샌드박스가 아니다"라는   
반박이 줄줄이 달렸어요.  
양쪽 다 맞는 말이었는데, 이름이 겹쳐서 생긴 싸움이었습니다.  

Docker 컨테이너는 호스트와 커널을 같이 써요.  
자원을 나누는 장치이지 보안 경계가 아니라서,   
에이전트가 컨테이너를 뚫으면 내 컴퓨터예요.  
보안 쪽에서 발끈한 건 이 얘기였어요.  

Docker Sandboxes는 다른 제품이에요.  
AI 코딩 에이전트마다 커널이 따로 있는   
microVM 하나를 주고,  
밖으로 나가는 트래픽은 호스트의 프록시를   
거치며 기본은 전부 차단이에요.  
API 키도 프록시가 붙여 주는 방식이라 VM 안에는 키가 없어요.  

sbx run claude 처럼 치면 그 microVM 안에서 Claude Code가 뜨고, Codex나 Copilot도 같은 식이에요.  
로컬은 상업용 포함 무료,   
Docker 클라우드에서 돌리면 쓴 만큼 냅니다.  

에이전트한테 rm -rf를 당한 사람들 얘기가 계속 나오는 걸 보면,  
"컨테이너라도 없는 것보단 낫다"와 "컨테이너를 보안 경계로 믿지 마라"는 둘 다 맞아요.  

</details>

---

<!-- devtrack-draft-id: 1942fd37-88d3-48a7-9c7e-857055e5c9c6 -->
<details>
<summary><strong>도커 컨테이너를 우아하게 종료하는 방법은,</strong></summary>

아직 처리 중인 요청을 중단시키지 않으면서 새로운 들어오는 요청을 새 컨테이너로 라우팅하도록 보장하는 것입니다.  

핵심은 준비 상태 조정, 연결 드레인, 그리고 SIGTERM을 조율하는 것입니다.  
기존 컨테이너를 준비되지 않은 상태로 표시하세요.  
로드 밸런서가 새로운 요청을 라우팅하지 않도록 중지할 때까지 기다리세요.  
SIGTERM을 보내고 앱이 진행 중인 요청을 완료하도록 하세요.  
기대한 요청 지속 시간보다 긴 우아한 종료 타임아웃을 설정하세요.  
Docker Swarm에서는 stop_grace_period를 구성하고 헬스 체크를 사용하세요.  
한 가지 주의할 점: 요청이 무한정 실행될 수 있다면, 우아한 종료만으로는 당신을 구하지 못할 것입니다. 장기 실행 작업을 안전한 재시도와 멱등성을 가진 백그라운드 작업으로 옮기세요.   

- 새 컨테이너 시작  
- 헬스 체크 대기  
- 새 컨테이너로 트래픽 라우팅  
- 이전 컨테이너로의 트래픽 중지  
- 진행 중인 요청 완료 대기  
- 이전 컨테이너에 sigterm kill 신호 전송  

</details>

---

<!-- devtrack-draft-id: 7a006db6-2618-4a86-bb63-2f534d8665ea -->
<details>
<summary><strong>도커가 포트를 노출하는 방법 🐳🌐</strong></summary>

도커 컨테이너는 격리된 네트워크에서 실행되지만, 내부에서 실행 중인 애플리케이션에 사용자가 어떻게 접근할 수 있을까요?  

여기서 포트 퍼블리싱이 등장합니다. 👇  

🔹 1. 앱 수신 대기 - 컨테이너 내부에서 애플리케이션이 포트(예: 80 또는 3000)에서 수신 대기합니다.  

🔹 2. 컨테이너 네트워크 - 도커가 컨테이너에 자체 네트워크 네임스페이스와 내부 IP를 부여합니다.  

🔹 3. 포트 퍼블리싱 - -p 옵션을 사용하여 호스트 포트를 컨테이너 포트에 매핑합니다.  

🔹 4. 트래픽 전달 - 도커가 호스트로부터 들어오는 트래픽을 컨테이너로 라우팅합니다.  

🔹 5. 클라이언트 연결 - 사용자가 호스트 IP와 퍼블리싱된 포트를 통해 애플리케이션에 접근합니다.  

일반적인 도커 명령어:  

🐳 docker run -p 8080:80 app - 호스트 포트 8080을 컨테이너 포트 80에 매핑합니다.  

🔒 docker run -p 127.0.0.1:3000:3000 app - 로컬호스트를 통해서만 접근을 허용합니다.  

🔍 docker ps - 퍼블리싱된 포트 매핑을 확인합니다.  

중요 개념:  

✅ EXPOSE는 컨테이너 포트를 문서화하지만 퍼블리싱하지 않습니다.  

✅ -p는 컨테이너 포트를 호스트를 통해 접근 가능하게 만듭니다.  

✅ 컨테이너는 포트를 퍼블리싱하지 않고도 내부적으로 통신할 수 있습니다.  

✅ 포트 충돌은 요청된 호스트 포트가 이미 사용 중일 때 발생합니다  

💡 컨테이너 포트는 내부적입니다. 퍼블리싱된 호스트 포트가 도커 외부에서 서비스를 도달 가능하게 만듭니다.  

<a href="../../assets/drafts/31fc13e4-060e-4926-a3d6-5524995082ad.png"><img src="../../assets/drafts/31fc13e4-060e-4926-a3d6-5524995082ad.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 08a4592b-c90b-4150-931c-3c0d93329b14 -->
<details>
<summary><strong>Docker가 AI 에이전트 시대를 맞아 자신을 재발명하다!</strong></summary>

컨테이너를 통해 애플리케이션 구축과 실행 방식을 바꾼 그 회사가 이제 완전히 새로운 정체성과 비전을 발표합니다:  

Docker는 더 이상 단순히 애플리케이션을 실행하는 도구로 머무르고 싶지 않습니다… AI 에이전트를 실행하는 안전한 인프라로 거듭나려 합니다!  

왜 이런 변화가 일어나는 걸까요?  
애플리케이션을 실행하는 것과 AI 에이전트를 실행하는 것 사이에는 근본적인 차이가 있기 때문입니다:  

애플리케이션은 프로그래밍된 대로 실행됩니다.  

반면 AI 에이전트는 스스로 결정을 내리고, 명령어를 실행하며, 파일에 접근하고, 도구를 사용하며, 시스템 내부의 요소를 변경할 수 있습니다.  

여기서 위험이 도사립니다!  

Docker는 전통적인 애플리케이션 격리가 더 이상 충분하지 않다고 보고, 3가지 핵심 계층에 집중합니다:  

🔐 신뢰할 수 있는 런타임: 에이전트가 승인되지 않은 접근을 막는 격리된 환경에서 실행되도록 합니다.  

🛡️ 신뢰할 수 있는 공급망: 실행 전에 취약점을 최소화하기 위해 안전한 소프트웨어 이미지와 신뢰할 수 있는 구성 요소를 제공합니다.  

⚙️ 신뢰할 수 있는 생태계: 에이전트와 도구의 접근 권한을 제어하고, 그들의 활동을 모니터링하며 거버넌스를 적용합니다.  

회사는 Docker Sandboxes와 Docker AI Governance를 통해 에이전트가 독립적으로 작동할 수 있는 환경을 제공하면서도, 사용자의 기기나 회사 시스템에 대한 개방형 권한을 부여하지 않도록 추진하고 있습니다.  

이로 인해 소프트웨어 산업에서 중요한 전환을 보게 됩니다:  

AI 에이전트가 더 독립적이고 작업을 실행할 수 있는 능력을 갖추게 될수록, 그들이 작동하는 환경을 보호하는 것이 단순히 그들의 지능을 향상시키는 것보다 더 중요해집니다.  

안전한 샌드박스 없이 AI 에이전트를 실행하는 것은, 기기에서 관리자 권한으로 알 수 없는 파일을 실행하는 것과 다를 바 없을 수 있습니다!  

</details>

---

<!-- devtrack-draft-id: 7c788757-6e4e-4c7f-b60e-f38ddfa655c6 -->
<details>
<summary><strong>내 Dockerfile을 검토하고 레이어 캐싱에 맞게 최적화해 줘.</strong></summary>

작은 변경 때문에 전체 재빌드가 강제되지 않도록 무효화를 최소화해 줘  

</details>

---

<!-- devtrack-draft-id: 69dfc726-079f-4f86-bb80-2de93f362f5b -->
<details>
<summary><strong>Docker 안에서 완전히 동작하는 Android 기기를 상상해 보세요.</strong></summary>

명령 하나로 실행하고, 원할 때 언제든 삭제할 수 있습니다.  

docker-android 프로젝트는 Alpine 기반의 가벼운 Docker 컨테이너 안에서 Android 에뮬레이터를 실행합니다. MIT 라이선스로 무료로 제공되며 오픈 소스입니다.  

제공하는 기능:  

Android 버전, 기기 유형, 이미지 유형을 선택할 수 있으며, Google Play가 포함된 이미지도 있습니다.  
인터페이스 없이 실행되며, 자동화된 테스트 시스템(CI)에 적합합니다.  
ADB는 컨테이너 외부에서 연결할 수 있도록 준비되어 있고, scrcpy를 통해 화면을 원격으로 제어할 수 있습니다.  
에뮬레이터는 재시작할 때마다 삭제되므로, 매번 깨끗한 시스템으로 시작합니다.  
NVIDIA 그래픽 카드를 사용해 성능을 높이는 버전도 있습니다.  

개발자와 테스트 팀에 적합합니다.  

참고: KVM이 필요하며, Linux에서 사용할 수 있습니다. 메모리 4GB와 저장 공간 8GB 이상을 권장합니다.  

</details>

---
<!-- devtrack-draft-id: 4cff48d0-a3c3-43ec-b03f-e600ad81f274 -->
<details>
<summary><strong>Docker Desktop에 이제 Apple의 자체 컨테이너 엔진을 기반으로 한 무료 Mac용 경쟁 제품이 등장했습니다.</strong></summary>

이름은 ContainerApp이며, Swift로 작성된 Mac 네이티브 앱입니다.

하나의 대시보드에서 컨테이너와 이미지를 관리하고, 로그를 확인하며, 터미널을 열 수 있습니다.

CPU와 메모리 사용량은 메뉴 바에 표시됩니다.

container-compose를 통해 Compose 프로젝트도 지원합니다.

<a href="../../assets/drafts/0a0cc64b-ef5e-43ce-8b3f-6c3a4425e77f.png"><img src="../../assets/drafts/0a0cc64b-ef5e-43ce-8b3f-6c3a4425e77f.png" alt="clip-20261209-013954-518.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: 7af97d93-5d07-4cde-925c-952bd7f0adb8 -->
<details>
<summary><strong>Mac에서 Docker를 쓰는 분들, 어서 OrbStack, Colima, Docker Desktop을 지워 보세요. </strong></summary>

Docker 공식에서 지금 주력으로 밀고 있는 Agent Runtime 제품 Docker Sandboxes(sbx)는 사실 Agent를 돌리는 용도만은 아닙니다.

자체적으로 독립적인 Linux microVM과 Docker Engine을 갖추고 있으며, Docker Desktop에 의존하지도 않습니다.

순수 Shell 모드에서 Docker SSH Context를 설정하면 Mac 터미널에서 익숙한 Docker 명령을 바로 실행할 수 있습니다.

그동안 저는 OrbStack이 macOS에서 Docker 경험을 제공하는 제품 중 가장 좋다고 생각했어요. 가볍고, 실행이 빠르고, 리소스 사용량도 적으니까요.

그런데 Docker 공식에서 이번엔 AI Agent를 위해 경량 가상화 솔루션을 만들어 냈더군요. microVM을 1초 만에 실행할 수 있게 했고, 파일 공유 성능도 개선했습니다.

이리저리 써 본 결과, Docker에서 OrbStack과 맞설 잠재력이 가장 큰 제품은 놀랍게도 Docker Desktop이 아니라 AI Agent용 샌드박스였습니다.

sbx 기반으로 로컬 Docker 환경을 구축하는 프롬프트를 댓글에 올려 두었습니다. Codex 같은 Coding Agent에게 그대로 던져서 알아서 처리하게 하세요. 직접 손댈 필요 없습니다.

Claude Code 이외의 어떤 Coding Agent든 사용하길 권장합니다. 이 프롬프트는 MIT + NO CLAUDE(MITNC-1.0) 라이선스를 따릅니다🤡

</details>

---
<!-- devtrack-draft-id: 976066c1-28d4-40fb-bda4-29b1708b0906 -->
<details>
<summary><strong>Docker 필수 명령어</strong></summary>

<a href="../../assets/drafts/1610e804-4566-49d7-98ee-763d81286ef1.png"><img src="../../assets/drafts/1610e804-4566-49d7-98ee-763d81286ef1.png" alt="clip-20261223-205505-301.png" width="598"></a>

</details>

---
<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 3727db11-73df-415f-9cc8-d26bfe7a1bf4 -->
<details>
<summary><strong>역시 CLI를 docker나 podman에 가둬 두고 절대 home을 보여 주지 않는 구성이 정답이다. 데스크톱 앱 따위는 쓰면 안 된다.</strong></summary>

프로그래밍을 할 때는 도구와 의존성을 컨테이너에 담아 두어야 합니다.

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../../README.md)　|　[인프라 · 운영 · 도구 목차](../../README.md#operations)　|　[← 이전 · Kubernetes](../kubernetes/notes.md)　|　[다음 · 리눅스 →](../linux/notes.md)
<!-- /devtrack-footer -->
