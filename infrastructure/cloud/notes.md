<a name="devtrack-top"></a>

# Cloud

<!-- devtrack-header -->
[전체 목차](../../README.md) › [인프라 · 운영 · 도구 목차](../../README.md#operations)　·　메모 **16**개　·　[최신 메모 ↓](#devtrack-latest)

[인프라 일반](../notes.md) · **클라우드** · [Kubernetes](../kubernetes/notes.md) · [Docker](../docker/notes.md) · [리눅스](../linux/notes.md) · [데브옵스](../../devops/notes.md) · [CI/CD](../../devops/ci-cd/notes.md) · [데이터 엔지니어링](../../data-engineering/notes.md) · [오픈소스](../../open-source/notes.md)
<!-- /devtrack-header -->

속성: Infra


<details>
<summary><strong>Cloud Concepts</strong></summary>


- Compute (VMs) - 🟢 Easy
- Storage (S3, Blob) - 🟢 Easy

- Databases (RDS, NoSQL) - 🟡 Medium
- IAM (Users, Roles) - 🟡 Medium
- Networking (VPC) - 🟡 Medium
- Load Balancing - 🟡 Medium
- DNS - 🟡 Medium

- Auto Scaling - 🟠 Medium
- Infrastructure as Code - 🟠 Medium
- Monitoring & Logging - 🟠 Medium
- CDN - 🟠 Medium
- Backup & Recovery - 🟠 Medium

- Cost Optimization - 🔴 Hard
- Security Best Practices - 🔴 Hard
- Multi-region Architecture - 🔴 Hard
- Disaster Recovery - 🔴 Hard
- High Availability Design - 🔴 Hard


</details>

---


<details>
<summary><strong>클라우드 재해 복구 전략</strong></summary>


모든 DR 전략은 다음을 확정짓는 것으로 시작합니다:  
𝟭. 𝗥𝗧𝗢 (𝗥𝗲𝗰𝗼𝘃𝗲𝗿𝘆 𝗧𝗶𝗺𝗲 𝗢𝗯𝗷𝗲𝗰𝘁𝗶𝘃𝗲):  
허용할 수 있는 다운타임은 얼마나 될까?

𝟮. 𝗥𝗣𝗢 (𝗥𝗲𝗰𝗼𝘃𝗲𝗿𝘆 𝗣𝗼𝗶𝗻𝘁 𝗢𝗯𝗷𝗲𝗰𝘁𝗶𝘃𝗲):  
허용할 수 있는 데이터 손실은 얼마나 될까?

재해 복구 전략:  
𝟭. 𝗕𝗮𝗰𝗸𝘂𝗽 𝗮𝗻𝗱 𝗥𝗲𝘀𝘁𝗼𝗿𝗲:  
재해 발생 시 복구를 위해 주기적으로 데이터와 시스템의 복사본을 생성하는 방식

전형적으로,  
𝘙𝘛𝘖: 몇 시간에서 며칠  
𝘙𝘗𝘖: 몇 시간에서 마지막 성공적인 백업까지 다양할 수 있음

𝟮. 𝗣𝗶𝗹𝗼𝘁 𝗟𝗶𝗴𝗵𝘁:  
재해 발생 시 인프라를 빠르게 확장하기 위해 필수 구성 요소를 대기 상태로 유지하는 방식

전형적으로,  
𝘙𝘛𝘖: 몇 분에서 몇 시간  
𝘙𝘗𝘖: 데이터 동기화 빈도

𝟯. 𝗪𝗮𝗿𝗺 𝗦𝘁𝗮𝗻𝗱𝗯𝘆:  
복구 중 다운타임을 최소화하기 위해 최신 데이터로 부분적으로 운영 가능한 환경을 준비하는 방식

전형적으로,  
𝘙𝘛𝘖: 몇 분에서 몇 시간  
𝘙𝘗𝘖: 지난 몇 분 또는 몇 시간 이내

𝟰. 𝗛𝗼𝘁 𝗦𝗶𝘁𝗲 / 𝗠𝘂𝗹𝘁𝗶 𝗦𝗶𝘁𝗲:  
기본 시스템과 병렬로 완전히 중복된 활성 프로덕션 환경을 운영하여 지속적인 비즈니스 운영을 보장하는 방식

전형적으로,  
𝘙𝘛𝘖: 거의 0 또는 몇 분  
𝘙𝘗𝘖: 매우 최소, 종종 지난 몇 초 이내

55K+가 제 DevOps와 클라우드 뉴스레터를 읽었습니다: [https://techopsexamples.com/subscribe](https://techopsexamples.com/subscribe)

'The Practical Linux Guide for DevOps Engineers'를 받으려면 구독하세요

다루는 내용:  
DevOps, Cloud, Kubernetes, IaC, GitOps, MLOps

<a href="../../assets/cloud/image-017.png"><img src="../../assets/cloud/image-017.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>클라우드 제공업체 학습 난이도</strong></summary>


🟢 쉬움

- Railway
- Render
- Vercel

🟡 보통

- GCP
- Azure

🔴 어려움

- AWS

🔥 극한

- Bare metal + Kubernetes self-hosted


</details>

---


<details>
<summary><strong>2026년에 쓸모없어지는 5가지 클라우드 인증</strong></summary>


AI가 대신 통과해줄 수 있는 배지를 쫓는 걸 멈춰.

다음 10년을 버틸 수 있는 진짜 스킬을 배우기 시작해:

❌ Cloud Practitioner

❌ AZ-900

❌ Jenkins Engineer

❌ CEH

❌ 구문 기반 코딩 인증

대신 이걸 배워:

✅ IaC (Terraform)

✅ GitOps (ArgoCD)

✅ 시스템 디자인

✅ SRE 개념

✅ 클라우드 보안 (CKS/OSCP)


</details>

---


<details>
<summary><strong>아직 AWS에서 무엇을 구축할지 과도하게 고민하고 계신가요?</strong></summary>


- 정적 웹사이트 (S3 + CloudFront)
- EC2 앱 배포 (SSH + 설정)
- 서버리스 API (Lambda + API Gateway)
- 파일 업로드 시스템 (S3 + Lambda)
- 모니터링 알림 (CloudWatch + SNS)
- 자동 스케일링 앱 (ASG + ALB)
- RDS 백엔드 통합
- 보안 VPC 설정 (공용/비공용)
- CI/CD 파이프라인 (CodePipeline)
- 백업 시스템 (S3 + 라이프사이클)


</details>

---


<details>
<summary><strong>AWS 실제로 사용하게 되는 것들</strong></summary>


1. EC2 → 서버 실행 🖥️
2. S3 → 파일 저장 📦
3. RDS → 관리형 DB 🗄️
4. Lambda → 서버리스 컴퓨트 ⚡
5. VPC → 프라이빗 네트워크 🌐
6. IAM → 권한 🔐
7. CloudFront → 빠른 배포 🚀
8. API Gateway → API 노출 🔗
9. CloudWatch → 로그 & 메트릭 📊
10. SQS → 작업 큐 📬
11. SNS → 알림 🔔
12. EKS → Kubernetes ☸️
13. ECS → 컨테이너 🐳


</details>

---


<details>
<summary><strong>팀들이 저지르는 25가지 인프라 실수</strong></summary>


1. 백업 전략 없음.
2. 재해 복구 계획 없음.
3. 자원 과다 프로비저닝.
4. 자원 부족 프로비저닝.
5. 취약한 비밀 관리.
6. 수동 배포.
7. 프로덕션과 스테이징 간 패리티 없음.
8. 비용 가시성 무시.
9. 단일 실패 지점.
10. 부적절한 IAM 권한.
11. 오토스케일링 규칙 없음.
12. 모니터링 커버리지 없음.
13. 취약한 네트워크 세그먼테이션.
14. 인프라 as 코드 없음.
15. 패치되지 않은 시스템.
16. 롤백 계획 없음.
17. 부적절한 DNS 관리.
18. 에지에서 속도 제한 없음.
19. CDN 사용 무시.
20. 로드 테스트 없음.
21. 취약한 로그 보존 정책.
22. 공유된 프로덕션 자격 증명.
23. 용량 계획 없음.
24. 소유권 명확성 없음.
25. 인프라를 사후 생각으로 다룸.


</details>

---


<details>
<summary><strong>포트 포워딩</strong></summary>


포트 포워딩은 내가 거의 매일 의지하게 되는 그런 트릭 중 하나입니다. 예를 들어, 내 마지막 기능 - 로컬 머신에서 원격 쿠버네티스 클러스터에 접근하기 -에서는 끝까지 포트 포워딩이었습니다. 이 기술을 익히는 것을 강력히 추천합니다. 나중에 나에게 감사하게 될 겁니다.

- socat을 사용하여 포트 포워딩하기[https://labs.iximiuz.com/challenges/port-forwarding-using-socat](https://t.co/BMJ4tflgpL)
- netcat을 사용하여 포트 포워딩하기[https://labs.iximiuz.com/challenges/port-forwarding-using-netcat](https://t.co/ANRAQITrvP)
- 프록시 프로세스를 시작하지 않고 포트 포워딩하기
    
    <a href="../../assets/cloud/image-018.png"><img src="../../assets/cloud/image-018.png" alt="image.png" width="600"></a>
    


</details>

---


<details>
<summary><strong>엔지니어가 알고 싶어 하는 AWS 서비스 5선</strong></summary>


EC2 → 가상 서버 

S3 → 파일 저장

RDS → 관리형 DB

Lambda → 서버리스 실행

CloudWatch → 모니터링·로그 관리

AWS의 기본은 먼저 이 5가지.


</details>

---


<details>
<summary><strong>엔지니어가 이해하고 싶은 클라우드 용어 5선</strong></summary>


IaaS → 서버를 빌리다

PaaS → 앱 실행 환경을 빌리다

SaaS → 소프트웨어를 이용하다

리전 → 클라우드의 설치 지역

AZ → 장애 대책용 거점

ㄴAWS나 GCP를 다룬다면 처음에 익히고 싶은 것.


</details>

---


<details>
<summary><strong>제 전체 2026 스택은 클라우드플레어에서 실행되며, 이를 위해 매달 5달러를 지불합니다</strong></summary>


- workers (컴퓨트)
- d1 (sql db) + 더 나은 인증
- kv (캐시)
- r2 (객체 스토리지)
- queues (백그라운드 작업)
- hyperdrive (db 가속)
- email routing (발송)


</details>

---


<details>
<summary><strong>사이드 프로젝트 운영비 때문에 접어본 적 있다면 이 조합을 참고하세요</strong></summary>


혼자 만든 해외 송금 비교 서비스인데  
운영비가 도메인값 빼면 사실상 0원이라는 사람이 쓴 조합 구성

① Next.js + Vercel - 화면·서버를 한 프로젝트에서 → 무료 티어로 배포  
② Supabase 무료 티어 - DB·로그인·실시간 업데이트 → 서버비 0  
③ Puppeteer + Cheerio - 업체 사이트에서 환율·수수료 수집 → 오픈소스  
④ GitHub Actions - 그 수집을 매시간 자동 실행 → 추가 비용 0

- 유료로 돌아가는 건 AI 분석뿐이라 회원 전용으로 빼서 비용 새는 걸 막았다고 함
- 사용자가 폭증하면 무료 한도를 넘어갈 수 있지만, 저장해둘 만한 조합입니다

<a href="../../assets/cloud/image-019.png"><img src="../../assets/cloud/image-019.png" alt="image.png" width="600"></a>
</details>

---

<!-- devtrack-draft-id: acb7d6de-9174-4453-8f69-ade87dfc5fcb -->
<details>
<summary><strong>클라우드 대시보드가 단순히 전통적인 예쁜 대시보드나 보고서를 만드는 데만 쓰이도록 설계된 건 아닌 것 같아요. </strong></summary>

그런 건 할 수 있지만, 그게 진짜 가치가 있는 곳은 아니라고 생각해요.

저는 클라우드 대시보드를 더 복잡한 데이터 개념을 시각 자료를 활용해 제대로 설명하고, 데이터를 생각하고 활용하는 데 도움을 주는 데이터 에이전트처럼 봐요. 이걸 잘 해내면서도 비즈니스 사용자와 분석가들로부터 불필요한 "코드 소시지 만들기" 과정을 숨겨주고, 쿼리를 투명하게 유지하는 도구는 제가 처음 써본 거예요.

이걸 클라우드 데이터 분석이나 클라우드 데이터 에이전트라고 불렀으면 더 좋았을까 싶기도 해요. AI 시대 이전의 보고서/대시보드라는 짐이 좀 붙어서 그걸 억제하는 느낌이 들거든요.

</details>

---


<!-- devtrack-draft-id: f14ceae6-ac99-4c50-88ae-92b5c9257b40 -->
<details>
<summary><strong>AWS 완전 로드맵: 2027년, 아무것도 몰라도 클라우드 엔지니어가 되는 길</strong></summary>

AWS를 처음부터 배워야 한다면, 나는 정확히 이 순서로 배울 것이다:  

1. 클라우드 기초  
→ 클라우드 컴퓨팅 기본 개념  
→ 리전 및 가용 영역  
→ 공동 책임 모델  

2. 리눅스 필수 지식  
→ 리눅스 명령어  
→ 파일 권한  
→ SSH 및 셸 스크립팅  

3. 네트워킹 기초  
→ IP 주소 지정 및 CIDR  
→ DNS, HTTP/HTTPS  
→ TCP와 UDP 및 라우팅  

4. AWS 핵심 서비스  
→ EC2 → 컴퓨팅  
→ S3 → 스토리지  
→ IAM → 권한  
→ RDS → 데이터베이스  

5. AWS 네트워킹  
→ VPC 및 서브넷  
→ 라우팅 테이블 및 NAT 게이트웨이  
→ 보안 그룹 및 네트워크 ACL  

6. 서버리스 아키텍처  
→ AWS Lambda  
→ API Gateway  
→ DynamoDB  
→ SQS 및 EventBridge  

7. 확장성 및 가용성  
→ 애플리케이션 로드 밸런서  
→ EC2 오토 스케일링  
→ 다중 가용 영역 배포  
→ Route 53 및 CloudFront  

8. 컨테이너  
→ 도커 기초  
→ Amazon ECS 및 Fargate  
→ Amazon ECR  
→ 쿠버네티스 기초 및 EKS  

9. 코드형 인프라  
→ 테라폼  
→ 클라우드포메이션  
→ AWS CDK  
→ Git 및 GitHub  

10. CI/CD 및 자동화  
→ CodePipeline  
→ CodeBuild  
→ GitHub Actions  
→ 자동화된 배포  

11. 보안 및 모니터링  
→ IAM 최소 권한 원칙  
→ CloudWatch 및 CloudTrail  
→ KMS 및 Secrets Manager  
→ AWS Budgets 및 Cost Explorer  

12. 실전 프로젝트  
→ 3계층 웹 애플리케이션 배포  
→ 서버리스 REST API 구축  
→ CI/CD 파이프라인 생성  
→ 고가용성 애플리케이션 설계  
→ 인프라 배포 자동화  

최종 점검 목록:  

✅ AWS에 애플리케이션 배포하기  

✅ 네트워킹 및 보안 이해하기  

✅ 확장 가능한 아키텍처 구축하기  

✅ 배포 자동화하기  

✅ 장애 모니터링 및 문제 해결하기  

✅ GitHub에 프로젝트 문서화하기  

</details>

---

<!-- devtrack-draft-id: 2f49ba8d-d051-4215-b3dc-2b931dbf3231 -->
<details>
<summary><strong>지금부터 혼자 SaaS를 만든다면, 나는 Cloudflare를 중심으로 이런 구성으로 만들 것이다.</strong></summary>

・서버 → Workers  
・데이터베이스 → D1  
・파일 저장 → R2  
・캐시 → KV  
・정기 실행 → Cron Triggers  
・비동기 처리 → Queues  
・이메일 발송 → Email Sending  
・도메인 등록 → Registrar  
・이미지 전송·최적화 → Images  
・동영상 전송 → Stream  

SaaS 운영에 필요한 인프라의 대부분이 Cloudflare만으로 거의 무료로 해결된다.  

혼자 자신의 제품을 만드는 진입 장벽이 극적으로 낮아지고 있다.  

<a href="../../assets/drafts/27018d2e-f8f9-492c-b83c-906c36ef20c5.png"><img src="../../assets/drafts/27018d2e-f8f9-492c-b83c-906c36ef20c5.png" alt="clip-20261129-225405-722.png" width="600"></a>

</details>

---

---

<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 9dff0b43-af0c-4783-83a0-2641f00139a0 -->
<details>
<summary><strong>Anthropic이 Claude Platform용 Terraform 프로바이더를 공개 베타로 출시했습니다</strong></summary>

> 워크스페이스, 멤버, 관리형 에이전트를 코드로 정의
> 모든 변경 사항을 terraform plan으로 검토
> 삭제 보호가 기본적으로 활성화됨

Anthropic이 공식 Terraform 프로바이더(`anthropics/anthropic`)를 공개 베타로 출시했습니다. 이제 팀들은 나머지 인프라와 함께 Claude Managed Agents, 샌드박스, 워크스페이스, 접근 제어를 코드로 정의할 수 있습니다.

흥미로운 점은 AI 에이전트 구성도 이제 클라우드 인프라와 같은 엔지니어링 수명 주기를 따를 수 있게 됐다는 것입니다. 버전 관리, 풀 리퀘스트, 계획 검토, 통제된 배포가 그 과정입니다. AgentOps가 DevOps와 수렴하기 시작하고 있습니다.

또한 익숙한 DevSecOps 원칙도 함께 도입됩니다. Terraform 상태와 계획에는 시스템 프롬프트, 도구 스키마, MCP 서버 URL이 평문으로 저장되므로, 상태를 보호하고 시크릿을 제대로 관리하는 것이 첫날부터 에이전트 아키텍처의 일부가 됩니다.

Claude 관리형 에이전트
- 환경 및 볼트
- 스킬 및 메모리 저장소
- 배포

관리자 API
- 서비스 계정 및 워크로드 ID 페더레이션
- 고객 관리형 암호화 키

<a href="../../assets/drafts/bb0e3a32-f540-4ed9-9cdd-33fec410a93f.gif"><img src="../../assets/drafts/bb0e3a32-f540-4ed9-9cdd-33fec410a93f.gif" alt="tweet_2128621163396088106.gif" width="480"></a>

</details>

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../../README.md)　|　[인프라 · 운영 · 도구 목차](../../README.md#operations)　|　[← 이전 · 인프라 일반](../notes.md)　|　[다음 · Kubernetes →](../kubernetes/notes.md)
<!-- /devtrack-footer -->
