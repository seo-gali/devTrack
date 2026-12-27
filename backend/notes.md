<a name="devtrack-top"></a>

# Backend

<!-- devtrack-header -->
[전체 목차](../README.md) › [개발 · 설계 목차](../README.md#development)　·　메모 **107**개　·　[최신 메모 ↓](#devtrack-latest)

**백엔드** · [프로그래밍 언어](../programming-languages/notes.md) · [데이터베이스](../database/notes.md) · [Redis](../database/redis/notes.md) · [Kafka](../database/kafka/notes.md) · [네트워크](../networking/notes.md) · [보안](../security/notes.md) · [시스템 디자인](../system-design/notes.md) · [소프트웨어](../software/notes.md) · [인터뷰 질문](../interview/notes.md)
<!-- /devtrack-header -->

속성: Backend


<details>
<summary><strong>지우기 쉬운 코드가 좋은 코드다</strong></summary>


갠적인 경험으론 이게 설계의 진리임  
확장성 있는 설계 <- 애매함  
접기 쉬운 설계 <- 뭔가 확신이 듦


</details>

---


<details>
<summary><strong>백엔드 뼈 때리는 말 모음</strong></summary>


- 결국 백엔드는 API 잘 짜는 걸 넘어서 DB 트랜잭션이나 분산 환경에서의 데이터 정합성 싸움인 듯. 시스템 디자인이랑 비동기 아키텍처까지 훑어야 진짜 서비스 돌아가는 구조가 보임. 리스트 보니까 공부할 건 산더미인데  이거 다 제대로 파면 진짜 몸값은 확실히 뛰겠네.
- 프레임워크 유행 쫓아다니는 것보다 이런 고전 원칙 파는 게 가성비 훨씬 좋음. 코드는 결국 사람이 읽는 거라 네이밍이랑 모델링 같은 기본기가 실무의 80% 이상임. AI한테 일 시킬 때도 이런 지식이 있어야 아키텍처가 안 무너짐. 한 번 제대로 익혀두면 평생 써먹는 거라 무조건 봐야 함.


</details>

---


<details>
<summary><strong>Backend Tools</strong></summary>


1. Docker – to separate tasks
2. Kubernetes – to group and manage containers
3. Nginx – for web serving
4. Postman – to manage APIs
5. Jira – to track app issues
6. Back4App – to construct apps
7. Redis – for caching and fast data access
8. MongoDB – to store flexible data
9. Node.js – to run backend code
10. Git – to manage code and collaboration
11. 실시간이라면 → WebSockets
12. 규모라면 → Kafka
13. 단순함이라면 → REST
14. 혼란이면 → GraphQL
15. AI라면 → Python
16. 인프라라면 → Go
17. 로그라면 → ElasticSearch
18. 저지연이라면 → Redis
19. 고가용성이라면 → Postgres
20. 스트리밍이라면 → Flink
21. 저수준이라면 → C
22. 고성능이라면 → C++
23. 엔터프라이즈라면 → Java


</details>

---


<details>
<summary><strong>데이터 정리 치트 시트</strong></summary>


<a href="../assets/backend/image-000.png"><img src="../assets/backend/image-000.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>이 주제들에 대해 편하지 않다면 스스로를 백엔드 개발자라고 부르지 마세요</strong></summary>


- SOLID 설계 원칙
- 싱글톤 패턴
- 옵저버블
- 멀티스레딩
- 불변성
- 직렬화
- 보안
- 팩토리 설계 패턴


</details>

---


<details>
<summary><strong>상위 1% 개발자 스택</strong></summary>


- 데이터 구조 & 알고리즘
- 시스템 설계
- 소프트웨어 아키텍처
- 데이터베이스 & SQL
- 분산 시스템
- 테스트 & 디버깅
- 네트워킹 기초
- 리눅스 & 컨테이너
- 컴퓨팅을 위한 수학
- 끈질긴 문제 해결
- AI 프롬프팅
- 커뮤니케이션


</details>

---


<details>
<summary><strong>백엔드 아키텍트</strong></summary>


1. 마이크로서비스 설계  
서비스 분해, 경계 컨텍스트, 복원력 (서킷 브레이커, 벌크헤드)
2. 분산 시스템 기초  
CAP 정리, 이벤트 소싱, CQRS, 데이터 일관성 모델 (ACID vs. BASE)
3. 고성능 데이터 관리  
데이터베이스 파티셔닝, 인덱스 최적화, NoSQL 데이터 모델링
4. 고급 API 설계  
gRPC, GraphQL, API 게이트웨이, 비동기 API
5. 이벤트 주도 아키텍처  
Kafka, 메시지 큐, Pub/Sub 패턴, 사가 패턴
6. 클라우드 네이티브 패턴  
컨테이너 오케스트레이션 (Kubernetes), 서버리스, 멀티 클라우드 전략
7. 관찰 가능성  
분산 추적 (OpenTelemetry), 중앙화된 로깅 (ELK), 실시간 모니터링
8. 인프라 as 코드  
Terraform, Helm, 구성 관리 모범 사례
9. 고급 보안  
제로 트러스트, OAuth2, JWT, 전송 중 및 저장 시 데이터 암호화
10. 스케일링 전략  
로드 밸런싱, 샤딩, 수평 스케일링 vs. 수직 스케일링


</details>

---


<details>
<summary><strong>HTTP 상태 코드</strong></summary>


2xx: 성공  
요청이 예상대로 작동했습니다.  
(시스템이 자신의 일을 잘 수행했습니다.)

3xx: 리다이렉션  
요청은 유효하지만, 다른 곳을 확인하세요.  
(URL이 이동되었거나, 캐시가 사용되었거나, 리다이렉트되었습니다.)

4xx: 클라이언트 실수  
요청이 잘못되었거나 불완전합니다.  
(인증 누락, 잘못된 입력, 리소스 미발견.)

5xx: 서버 실패  
요청은 괜찮았습니다. 서버가 고장 났습니다.  
(크래시, 타임아웃, 잘못된 종속성.)


</details>

---


<details>
<summary><strong>백엔드 스킬 난이도 분석</strong></summary>


🟢 쉬움 (시작하기)  
REST API → 기본 엔드포인트 🔗  
CRUD 작업 → 생성 / 읽기 / 업데이트 / 삭제 📦  
JSON 처리 → 데이터 교환 📄  
상태 코드 → API 응답 📶

🟡 쉬움 → 중간 (진짜 백엔드가 시작됨)  
인증 → 로그인 / 회원가입 🔐  
미들웨어 → 요청 처리 ⚙️  
검증 → 깨끗한 입력 처리 🧹  
오류 처리 → 안정적인 API 🚧

🟠 중간 (프로덕션 준비)  
데이터베이스 설계 → 스키마 생각 🗄️  
캐싱 → 성능 향상 ⚡  
비동기 처리 → 백그라운드 작업 🔄  
페이지네이션 → 대용량 데이터 처리 📊  
연결 풀링 → 효율적인 DB 사용 🔌

🔴 어려움 (스케일링 시스템)  
속도 제한 → 트래픽 제어 🚦  
분산 시스템 → 다중 서비스 🌐  
메시지 큐 → 비동기 통신 📩  
로드 밸런싱 → 트래픽 분산 ⚖️

🟣 매우 어려움 (전문가 수준)  
시스템 설계 → 엔드투엔드 아키텍처 🧠  
관찰 가능성 → 로그 / 메트릭 / 추적 📈  
장애 내성 → 실패 처리 💥

⚠️ 대부분의 개발자는 CRUD에서 멈춥니다.  
그건 백엔드가 아니에요… 기본일 뿐입니다.

진짜 백엔드 = 확장 가능 + 신뢰성 + 관찰 가능 🚀


</details>

---


<details>
<summary><strong>개발자 설명 필수</strong></summary>


- 로드 밸런서
- API 게이트웨이
- 리버스 프록시
- 스로틀링
- 속도 제한
- 멱등성
- 페이지네이션
- 캐시 스태피드
- gRPC
- GraphQL
- 웹훅
- OAuth
- JWT
- 캐시 무효화
- 쿼리 최적화
- 복합 인덱스
- ACID
- CAP 정리
- 샤딩
- 서킷 브레이커
- 라이브락
- CSRF
- 백프레셔
- 거짓 공유
- mTLS


</details>

---


<details>
<summary><strong>배포 전 체크리스트</strong></summary>


```
보안
[ ] 프론트엔드 코드에 API 키나 비밀 키가 없음
[ ] 모든 라우트가 인증을 확인 (명백한 것뿐만 아니라 모든 엔드포인트 감사)
[ ] 모든 곳에서 HTTPS 강제, HTTP 리다이렉트
[ ] CORS를 도메인으로 잠금 — 와일드카드 아님
[ ] 서버 측에서 입력 검증 및 정제
[ ] 인증 및 민감한 엔드포인트에 속도 제한
[ ] 비밀번호를 bcrypt 또는 argon2로 해싱
[ ] 인증 토큰에 만료 시간 있음
[ ] 로그아웃 시 세션 무효화 (서버 측)

데이터베이스
[ ] 백업 설정 및 테스트 (백업만이 아니라 복원 테스트)
[ ] 모든 곳에서 매개변수화된 쿼리 — 문자열 연결 없음
[ ] 개발 및 프로덕션 데이터베이스 분리
[ ] 연결 풀링 설정
[ ] 마이그레이션이 버전 컨트롤에 있음, 수동 변경 아님
[ ] 앱이 루트가 아닌 DB 사용자 사용

배포
[ ] 프로덕션 서버에 모든 환경 변수 설정
[ ] SSL 인증서 설치 및 유효
[ ] 방화벽 설정 (80/443만 공개)
[ ] 프로세스 매니저 실행 (PM2, systemd)
[ ] 롤백 계획 존재
[ ] 프로덕션 배포 전에 스테이징 테스트 통과

코드
[ ] 프로덕션 빌드에 console.log 없음
[ ] 모든 비동기 작업에 오류 처리
[ ] UI에 로딩 및 오류 상태
[ ] 모든 리스트 엔드포인트에 페이지네이션
[ ] npm 감사 실행, 치명적 문제 해결
```


</details>

---


<details>
<summary><strong>백엔드 개발자로서 모르면 고통과 눈물을 가져다줄 알고리즘 순위</strong></summary>


1. 해싱 – 모든 조회가 악몽이 됨
2. 이진 탐색 – 비효율적인 쿼리 & 느린 성능
3. 정렬 알고리즘 – 정렬 없음, BS 없음, 최적화 없음.
4. 재귀/분할정복 – 효율적인 자원 할당에 고군분투
5. 동적 프로그래밍 – 재계산이 조용히 전체 서버를 삼켜버림.
6. 그래프 알고리즘 (BFS/DFS) – 엉망이 된 워크플로 & 자원 라우팅.
7. 힙 & 우선순위 큐 – 속도 제한 없음 & 망가진 메시지 큐.
8. 트라이 – 느린 검색 & 자동완성
9. 탐욕 알고리즘 – 거대한 컴퓨트 청구서에 울며 자원 할당 엉망
10. 위상 정렬 – 순환 종속성이 CPU를 갉아먹음


</details>

---


<details>
<summary><strong>백엔드 - UI 뒤의 모든 것 🧩</strong></summary>


1. API → 요청 처리 🔗
2. Auth → 사용자 인증 👤
3. AuthZ → 권한 부여 ✅
4. 비즈니스 로직 → 핵심 규칙 ⚙️
5. DB → 데이터 저장 🗄️
6. Cache → 속도 향상 ⚡
7. 큐 → 비동기 처리 📬
8. 워커 → 백그라운드 작업 🔄
9. 검색 → 빠른 조회 🔍
10. 파일 저장소 → 업로드 📦
11. 로깅 → 이벤트 추적 🧾
12. 모니터링 → 시스템 상태 📊
13. 속도 제한 → 남용 방지 🚫
14. 스케일링 → 성장 대응 📈


</details>

---


<details>
<summary><strong>API 설계 - 핵심 규칙 🔗</strong></summary>


1. 명확한 경로 → /users, /orders 📍
2. HTTP 메서드 → GET, POST, PUT, DELETE 🔁
3. 상태 코드 → 200, 201, 400, 404, 500 📊
4. 명명 → 일관성 있고 예측 가능 🏷️
5. 페이지네이션 → 대용량 응답 제한 📦
6. 필터링 → 쿼리 파라미터 (?status=active) 🔍
7. 검증 → 잘못된 입력 거부 ❌
8. 인증 → 보안 엔드포인트 보호 🔐
9. 속도 제한 → 남용 방지 🚫
10. 버전 관리 → /v1, /v2 🔄
11. 멱등성 → 안전한 재시도 ♻️
12. 문서화 → 사용하기 쉬움 📚


</details>

---


<details>
<summary><strong>백엔드 개발은 이러한 기본 사항을 이해하는 한 “간단”합니다:</strong></summary>


HTTP 기본

- 메서드
- 상태 코드
- 요청 및 응답 헤더

보안 & ID

- 인증 vs 권한 부여
- JWT, 세션, 쿠키
- OAuth 2.0
- 비밀번호 해싱 (bcrypt / Argon2)
- 솔팅과 페퍼링
- 2FA 및 SSO
- RBAC 및 ABAC

API 기본

- API 설계 원칙
- RESTful API
- GraphQL
- WebSockets
- API 버저닝
- 속도 제한 및 스로틀링
- 페이징, 필터링, 정렬
- 파일 업로드 및 스트리밍

서버 개념

- 미들웨어
- 오류 처리
- 로깅 및 모니터링
- APM (성능 모니터링)
- 서버사이드 렌더링

데이터베이스

- 데이터베이스 설계
- SQL 및 NoSQL
- 인덱싱 및 쿼리 최적화
- ACID 속성
- CAP 정리
- 정규화 vs 비정규화
- ORMs
- 연결 풀링
- 트랜잭션, 마이그레이션, 시딩

캐싱 & 성능

- 캐싱 전략
- Redis 및 Memcached
- CDN 통합

확장성 & 아키텍처

- 로드 밸런싱
- 수평 vs 수직 스케일링
- 모놀리스, 마이크로서비스, SOA
- 메시지 큐 및 Pub/Sub
- 이벤트 기반 시스템
- CQRS 및 Saga 패턴
- API 게이트웨이 및 서비스 메쉬

인프라 & DevOps

- Docker 컨테이너
- Kubernetes 오케스트레이션
- CI/CD 파이프라인
- 환경 변수
- 구성 및 비밀 관리

보안 강화

- CORS
- CSRF 보호
- XSS 방지
- SQL 인젝션 방지
- 입력 검증 및 출력 위생화

백그라운드 처리

- 백그라운드 작업
- 크론 작업 및 스케줄러
- 워커 프로세스

동시성 & 런타임

- Async/await
- 프로미스 및 콜백
- 스레드 풀
- 프로세스 및 메모리 관리
- 가비지 컬렉션

품질 & 도구

- 테스트 (단위, 통합, E2E)
- 모킹 및 스터빙
- API 문서화 (Swagger / OpenAPI)
- Postman 또는 Insomnia
- Git 및 버전 관리
- 코드 리뷰
- 디버깅 및 벤치마킹

프로덕션

- 배포 전략
- 프로덕션 모니터링


</details>

---


<details>
<summary><strong>백엔드 시스템에 필요한 9가지 관찰 가능성 관행:</strong></summary>


1. 구조화된 로깅 (print 문 아님)
2. 메트릭 (지연 시간, 처리량, 오류)
3. 알림 (실행 가능한, 소음이 아닌)
4. 오류 추적 (Sentry 등)
5. 상관 ID
6. 주요 흐름에 대한 대시보드
7. 분산 추적
8. 대규모 로그 샘플링
9. 인시던트 후 분석

보이지 않으면 고칠 수 없습니다.

<a href="../assets/backend/image-001.png"><img src="../assets/backend/image-001.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>고급 시나리오 기반 Spring Boot 질문</strong></summary>


1) API가 높은 트래픽에서만 느려집니다. CPU는 정상입니다. 병목 현상이 무엇일 수 있나요?

2) DB 연결 풀(HikariCP)이 갑자기 고갈됩니다. 왜 그런가요?

3)[@Transactional](https://x.com/Transactional) 이 있지만 중첩 호출에서 롤백이 일어나지 않습니다. 왜 그런가요?

4) API는 로컬에서 작동하지만 Kubernetes 배포에서 실패합니다. 먼저 무엇을 확인하나요?

5) 서비스는 작동하지만 메모리가 시간이 지나면서 계속 증가합니다. 무엇이 원인일 수 있나요?

6) 다운스트림 서비스가 건강한데도 회로 차단기가 자주 열립니다. 왜 그런가요?

7) 캐싱을 추가해 성능이 향상되었지만 데이터 불일치가 발생합니다. 왜 그런가요?

8) 비동기 처리([@Async](https://x.com/Async))가 시스템을 더 느리게 만듭니다. 어떻게요?

9) 로그는 로컬에서 보이지만 프로덕션에서 누락됩니다. 무엇이 잘못된 것일 수 있나요?

10) 여러 인스턴스를 배포했지만 성능이 향상되지 않습니다. 왜 그런가요?

11) API 게이트웨이 호출은 성공하지만 다운스트림 서비스에서 헤더가 누락됩니다. 왜 그런가요?

12) 부하 시 애플리케이션이 무작위로 503 오류를 발생시킵니다. 무슨 일이 일어나고 있을까요?

13) 배포 후 사용자들이 여전히 이전 동작을 봅니다. 문제가 무엇일 수 있나요?

14) 스케줄링된 작업이 API 지연에 영향을 미칩니다. 어떻게 격리하나요?

15) 외부 API 통합이 무작위 타임아웃을 유발합니다. 무엇을 구성해야 하나요?

16) 애플리케이션은 스테이징에서 잘 작동하지만 프로덕션에서 실패합니다. 어떤 차이점이 중요한가요?

17) 높은 GC 활동이 응답 시간을 영향을 줍니다. 무엇이 원인일 수 있나요?

18) 서비스가 마이크로서비스 아키텍처에서 병목이 됩니다. 어떻게 식별하나요?

19) 재시도 메커니즘이 서비스 간 연쇄 실패를 유발합니다. 왜 그런가요?

20) 리소스(CPU/RAM)를 늘렸지만 성능이 향상되지 않습니다. 진짜 문제는 무엇인가요?


</details>

---


<details>
<summary><strong>Node.js</strong></summary>


Node.js + TypeScript – Type safety and scalable code

Node.js + Express – Web framework

Node.js + Fastify – High performance APIs

Node.js + NestJS – Scalable backend architecture

Node.js + Mongoose – MongoDB ODM

Node.js + Prisma – Modern, type-safe ORM

Node.js + Sequelize – SQL ORM

Node.js + SocketIO – Real-time communication

Node.js + BullMQ – Background jobs and queues

Node.js + Node-Cron – Task scheduling

Node.js + Passport – Authentication

Node.js + JWT – Secure authorization

Node.js + Zod – Schema validation

Node.js + Redis – Caching, sessions, pub/sub

Node.js + Jest – Testing

Node.js + Swagger (OpenAPI) – API documentation

Node.js + ESLint / Prettier – Code quality and formatting

Node.js + PM2 – Process management

Node.js + Docker – Containerization

Node.js + Nginx – Reverse proxy and load balancing

Node.js + Winston / Pino – Logging

Node.js + Puppeteer – Browser automation

Node.js + GraphQL – API query language

Node.js + tRPC – End-to-end type safety


</details>

---


<details>
<summary><strong>REST vs GraphQL</strong></summary>


Both REST and GraphQL are used to build APIs but they solve different problems.

🔹 𝐑𝐄𝐒𝐓 (𝐑𝐞𝐩𝐫𝐞𝐬𝐞𝐧𝐭𝐚𝐭𝐢𝐨𝐧𝐚𝐥 𝐒𝐭𝐚𝐭𝐞 𝐓𝐫𝐚𝐧𝐬𝐟𝐞𝐫)  
A resource-based API style using multiple endpoints.  
Different URLs represent different resources — /users, /orders, /products

Pros:

- Simple, predictable, widely adopted
- Caches well at HTTP layer (CDNs, proxies)
- Easy to reason about and debug

Cons:

- Over-fetching (you get more than you need)
- Under-fetching (you need multiple calls for one screen)
- Evolving versions often need /v1, /v2 style endpoints

Best For: Public APIs, CRUD services, simple domain models

🔹 𝐆𝐫𝐚𝐩𝐡𝐐𝐋  
A query language for APIs with a single endpoint: /graphql  
Client asks exactly for the fields it needs in a single query.

Pros:

- No over/under-fetching. The client controls shape of data
- One round trip for complex UI screens
- Strong schema + introspection = great developer experience

Cons:

- Harder caching (no URL per response)
- More complex backend + performance tuning
- Needs stronger query guardrails to avoid abuse (N+1, deep queries)

Best For: Complex UIs, mobile apps, microservices aggregation, product teams iterating fast

𝐈𝐧 𝐬𝐡𝐨𝐫𝐭:

- Use REST when simplicity, caching, and stability matter.
- Use GraphQL when clients need flexibility and efficiency across many data sources.

<a href="../assets/backend/image-002.png"><img src="../assets/backend/image-002.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>Java 팁: 깊은 if-else 피하기 - 가드 절 사용</strong></summary>


Java 코드에서 가장 흔한 문제 중 하나는 깊게 중첩된 조건문입니다.  
코드가 형식적으로는 작동하지만, 읽기 어렵고 유지보수하기 어렵습니다.

× 나쁜 예: 중첩된 if-else

- 읽기 어렵다
- 로직이 흩어져 있다
- 어떤 수정도 골칫거리로 변한다

✓ 좋은 예: 가드 절 (조기 종료)

- 즉시 체크하여 유효하지 않은 상태를 차단한다
- 주요 시나리오를 위에서 아래로 읽을 수 있다
- 코드가 더 짧고 명확하다

가드 절이 전문적인 접근인 이유:

- 인지 부하를 줄인다
- 비즈니스 로직을 명확하게 만든다
- 리팩토링과 테스트를 단순화한다
- fail-fast 철학과 완벽하게 맞는다

규칙은 간단하다:  
조건이 오류이거나 정상 흐름의 예외라면, 즉시 체크하고 메서드를 종료하라.

이렇게 하면 코드가 된다:

- 선형적이다
- 예측 가능하다
- 유지보수하기 쉽다

문법 수준에서는 사소한 일이지만, 코드 품질에서는 엄청난 차이를 만든다.


</details>

---


<details>
<summary><strong>실제로 채용되는 기술들</strong></summary>


- 인증 흐름 (OAuth, JWT, 세션)
- 데이터베이스 설계 및 마이그레이션
- 캐싱 (Redis, CDN)
- 백그라운드 작업 및 큐
- 파일 업로드 및 저장
- 실시간 시스템 (WebSocket, pub/sub)
- 폼 및 유효성 검사
- 상태 관리
- 테스트 (단위 + e2e)
- 배포 및 모니터링


</details>

---


<details>
<summary><strong>2026년 백엔드 개발자 생존 키워드</strong></summary>


**'시스템'**

단순히 코드 짜는 걸 넘어 인증, 캐싱, 이벤트 기반 아키텍처를 이해 못 하면 시장에서 바로 도태됨. 

여기에 AI 연동이랑 벡터 DB 같은 최신 트렌드까지 얹어야 비빌 수 있음. 

새로운 언어 찍먹하는 시간에 이 11가지 핵심 역량 중 내 강점이 뭔지부터 고민하는 게 훨씬 이득임.

1. API 설계 - REST/GraphQL/gRPC
2. 인증 & 권한 부여 - OAuth2, JWT, OpenID Connect, Passkeys
3. 데이터베이스 - SQL, NoSQL, 샤딩, 인덱싱, 쿼리 튜닝
4. 캐싱 - Redis, CDN, 에지 캐싱 전략
5. 이벤트 기반 시스템 - Kafka, Pulsar, 스트리밍 파이프라인
6. 동시성 & 비동기 - 리액티브 프로그래밍, 구조화된 동시성
7. 분산 시스템 - 마이크로서비스, 서비스 메시, 최종 일관성
8. 보안 - HTTPS, 암호화, 제로 트러스트, OWASP 상위 10
9. 관찰 가능성 - 로깅, 트레이싱, 메트릭, OpenTelemetry
10. 클라우드 & 배포 - Docker, Kubernetes, 서버리스, GitOps
11. AI 통합 - LLM API, 벡터 데이터베이스, 검색 증강 시스템


</details>

---


<details>
<summary><strong>속도 제한 (Rate Limiting)</strong></summary>


- Rate limiting은 “도구” 문제가 아니라 “정책 설계 문제”
- Redis + token bucket부터 말하면 감점 요소
- 항상 순서:
    1. 보호 대상
    2. 목적
    3. 기준
    4. 동작


</details>

---


<details>
<summary><strong>너무 자주 보게 되는 API 설계 실수</strong></summary>


엔드포인트를 통해 데이터베이스 스키마를 직접 노출하는 것.

이렇게 하면 강한 결합이 생기고, 미래의 변경이 고통스러워집니다.

대신, API 계약을 독립적으로 설계하세요. 클라이언트가 필요로 하는 것에 대해 생각하고, 데이터베이스가 어떻게 생겼는지에 대해 생각하지 마세요. 당신의 미래 자아가 감사할 겁니다.


</details>

---


<details>
<summary><strong>API가 실제로 어떻게 작동하는지</strong></summary>


대부분의 개발자들은 “API를 사용합니다.”

매우 적은 수만이 API가 시스템을 실제로 어떻게 구동하는지 이해합니다.

코드 작성과 확장 가능한 제품 구축의 차이점이 바로 그겁니다.

API가 실제로 어떻게 작동하는지 여기 있습니다

```
APIs
│
├── Open APIs (외부 시스템)
│   ├── REST API
│   │   ├── 날씨 데이터
│   │   ├── 로그인/인증 시스템
│   │   └── 제품 정보
│   │
│   ├── SOAP API
│   │   ├── 은행 이체
│   │   ├── 보험 청구
│   │   └── 정부 기록
│   │
│   └── GraphQL API
│       ├── 소셜 피드 (Facebook 등)
│       ├── GitHub 통계
│       └── 사용자 지정 쿼리 (필요한 것만 가져오기)
│
├── Internal APIs (시스템 백본)
│   ├── Frontend ↔ Backend
│   │   ├── 로그인 요청
│   │   ├── 프로필 가져오기
│   │   └── 실시간 검색
│   │
│   ├── Backend ↔ Backend
│   │   └── 마이크로서비스 통신
│   │
│   └── Service ↔ Database
│       ├── 사용자 삽입/업데이트
│       └── 보고서 및 쿼리
│
└── Partner APIs (비즈니스 통합)
    ├── B2B 통합
    │   ├── 결제 게이트웨이
    │   ├── 항공/호텔 예약
    │   └── 외부 서비스 데이터
    │
    ├── 제휴 시스템
    │   ├── 제품 링크
    │   ├── 수수료 추적
    │   └── 클릭 분석
    │
    └── 데이터 공유 API
        ├── 건강 기록
        ├── 금융 데이터
        └── 물류 추적
```

이제 중요한 부분입니다:

대부분의 사람들은 “API 호출”에서 멈춥니다.

하지만 진짜 엔지니어들은 이렇게 생각합니다:

→ 이 API는 시스템에서 어디에 맞는가?

→ 외부, 내부, 아니면 파트너 수준인가?

→ 계층 간 데이터 흐름은 어떻게 되는가?

→ 사용자가 10배 증가할 때 확장될 수 있는가?

실제 애플리케이션에서:

- Open API는 데이터를 가져옵니다
- Internal API는 제품을 실행합니다
- Partner API는 비즈니스를 성장시킵니다

회사가 구축하는 방식이 바로 이것입니다:

→ SaaS 플랫폼  
→ 마켓플레이스  
→ 핀테크 시스템  
→ 확장 가능한 제품

변화는 간단합니다:

아마추어 → 엔드포인트 호출

전문가 → API 아키텍처 설계

이렇게 API를 이해한다면, 단순히 기능을 구축하는 것이 아닙니다. 시스템을 구축하는 것입니다.

https://x.com/i/status/2048000336049160404

<a href="../assets/backend/image-003.png"><img src="../assets/backend/image-003.png" alt="image.png" width="543"></a>


</details>

---


<details>
<summary><strong>최소 API와 API 버전 관리는 엉망입니다.</strong></summary>


올바른 방법으로 하지 않는 한...

모든 엔드포인트에 ApiVersionSet을 태깅하는 대신, 라우트 그룹을 정의하세요.

버전을 한 번 설정하면 그룹 내 모든 엔드포인트에 적용됩니다.

더 깔끔한 라우트, 중복 감소. /v1 같은 버전 접두사에도 훌륭하게 작동합니다.

최소 API와 컨트롤러 모두에서 작동하는 방식을 보고 싶으신가요?

<a href="../assets/backend/image-004.png"><img src="../assets/backend/image-004.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>HTTP 상태 코드 치트시트</strong></summary>


1xx :   잠깐만요  
2xx:   여기 있습니다  
3xx :  가세요  
4xx :  당신이 잘못했어요  
5xx :  우리가 잘못했어요

- 모든 개발자가 알아야 할 HTTP 상태 코드
    - 200 - 성공
    - 201 - 생성됨
    - 204 - 콘텐츠 없음
    - 301 - 영구 이동
    - 304 - 수정되지 않음
    - 400 - 잘못된 요청
    - 401 - 인증되지 않음
    - 403 - 금지됨
    - 404 - 찾을 수 없음
    - 405 - 메서드 허용 안 됨
    - 409 - 충돌
    - 422 - 유효성 검사 오류
    - 429 - 속도 제한
    - 500 - 내부 서버 오류
    - 502 - 잘못된 게이트웨이
    - 503 - 서비스 사용 불가
    - 504 - 게이트웨이 타임아웃
- HTTP 상태 코드를 모르면 개발자가 아니야
    - ✅ 200 → OK. 요청 성공
    - 🆕 201 → Created. 새 리소스 추가됨
    - ↩️ 301 → Moved Permanently. URL이 영구적으로 변경됨
    - 🔄 302 → Found. 임시 리다이렉트
    - ❌ 400 → Bad Request. 잘못된 데이터 전송
    - 🔐 401 → Unauthorized. 로그인 필요
    - 🚫 403 → Forbidden. 접근 거부됨
    - 🔍 404 → Not Found. 페이지가 존재하지 않음
    - ⏳ 408 → Request Timeout. 서버가 대기 시간을 포기함
    - 💥 429 → Too Many Requests. 속도를 늦춰!
    - 🔥 500 → Internal Server Error. 서버가 고장 났음
    - 🚧 502 → Bad Gateway. 서버가 잘못된 응답을 받음
    - 😴 503 → Service Unavailable. 서버가 다운됨
    - ⏰ 504 → Gateway Timeout. 서버가 너무 오래 걸림


</details>

---


<details>
<summary><strong>엔지니어가 &quot;자주 보는 에러의 정체&quot; 5선</strong></summary>


- 「500 에러」 → 서버 측 문제
- 「404」 → 라우팅
- 「CORS 에러」 → 설정 부족
- 「타임아웃」 → 처리 or 통신
- 「권한 에러」 → IAM나 설정


</details>

---


<details>
<summary><strong>아무도 백엔드 로드맵을 주지 않았어, 내가 처음 시작했을 때.</strong></summary>


1. 하나의 언어를 제대로 배워  
Python이나 JavaScript (Node.js). 둘 다 말고. 하나 골라서 깊이 파고들어.

2. HTTP 이해하기  
URL을 입력하면 무슨 일이 일어나? 요청, 응답, 상태 코드 배워. 이게 기초야.

3. 첫 번째 REST API 만들기  
Express나 FastAPI 써서. 진짜 뭔가 만들어봐. 할 일 앱, 간단한 블로그. 뭐든 상관없어.

4. 데이터베이스 배우기  
PostgreSQL부터 시작해. 테이블, 쿼리, 관계 이해해. 그다음 MongoDB를 살짝 만져봐서 차이점을 알아.

5. 인증  
JWT, 세션, bcrypt로 비밀번호 해싱. 모든 앱에 이게 필요해.

6. 뭔가 배포하기  
Railway, Render, "내 노트북에서는 잘 돼"는 진지하게 받아들여지지 않아.

7. 버전 컨트롤을 종교처럼 배우기  
Git. 브랜치. PR. 변명 말고 그냥 배워.

8. 다른 사람들 코드 읽기  
오픈 소스 프로젝트. 실제 시스템이 어떻게 구조화됐는지 봐.


</details>

---


<details>
<summary><strong>대부분의 개발자들이 너무 늦을 때까지 건너뛰는 시스템 설계 개념들</strong></summary>


- 로드 밸런싱: 한 서버가 모든 걸 떠맡지 않게 하세요
- 캐싱: 거의 변하지 않는 데이터 때문에 DB를 계속 쿼리하지 마세요
- 속도 제한: 아니면 한 사용자가 전체 API를 다운시킬 거예요
- 데이터베이스 인덱싱: 인덱싱되지 않은 쿼리는 당신을 늙게 만들 거예요
- 메시지 큐: 지금 당장 일어나지 않아도 되는 걸 분리하세요
- 수평 스케일링: 하나의 큰 서버는 한계가 있어요. 작은 서버 여러 대는 그렇지 않죠

이 모든 걸 한 번에 마스터할 필요는 없어요.

하지만 진짜 사용자들을 위해 빌드한다면, 이런 개념들이 존재한다는 걸 알아야 해요.  
이걸 저장하세요.


</details>

---


<details>
<summary><strong>시니어 Java 인터뷰의 95.7%는 이 7가지 주제입니다.</strong></summary>


1. JVM 내부 구조
    
    힙, 스택, 가비지 컬렉션, 클래스 로딩, JIT, 메모리 누수, 그리고 CPU가 정상으로 보이는데도 앱이 느려지는 이유.
    
2. 동시성  
스레드, 실행자, 동기화, 휘발성, 락, CompletableFuture, 경쟁 상태, 교착 상태, 그리고 부하 하에서 안전한 코드를 작성하는 방법.
3. 컬렉션  
HashMap, ConcurrentHashMap, ArrayList, LinkedList, TreeMap, 큐, 시간 복잡도, 그리고 리사이징 중에 실제로 일어나는 일.
4. **Spring Boot**  
의존성 주입, REST API, 필터, 인터셉터, 트랜잭션, 프로파일링, 자동 구성, 그리고 Spring의 내부 작동 원리에 대해 알아봅니다.
5. 데이터베이스 통합  
JPA, Hibernate, N+1 쿼리, 트랜잭션 경계, 연결 풀, 지연 로딩, 인덱스, 그리고 ORM이 성능을 조용히 망칠 수 있는 이유.
6. 시스템 설계  
API 설계, 캐싱, 큐, 재시도, 멱등성, 속도 제한, 분산 잠금, 서비스 간 통신 및 오류 처리가 포함됩니다.
7. 프로덕션 디버깅  
스레드 덤프, 힙 덤프, 로그, 메트릭, 트레이스, GC 일시 중지, 느린 쿼리, 메모리 압박, 그리고 추측 없이 라이브 이슈를 디버깅하는 방법.


</details>

---


<details>
<summary><strong>10가지 중요한 백엔드 도구</strong></summary>


1. Docker – 작업을 분리하기 위해
2. Kubernetes – 컨테이너를 그룹화하고 관리하기 위해
3. Nginx – 웹 서버를 위해
4. Postman – API를 관리하기 위해
5. Jira – 앱 문제를 추적하기 위해
6. Back4App – 앱을 구축하기 위해
7. Redis – 캐싱 및 빠른 데이터 액세스를 위해
8. MongoDB – 유연한 데이터를 저장하기 위해
9. Node.js – 백엔드 코드를 실행하기 위해
10. Git – 코드와 협업을 관리하기 위해


</details>

---


<details>
<summary><strong>IP 필터링, 속도 제한, 침투 탐지를 포함한 FastAPI 미들웨어</strong></summary>


https://github.com/rennf93/fastapi-guard


</details>

---


<details>
<summary><strong>Rate limiting</strong></summary>


다층 방어를 추가하겠습니다:

- 사용자/API 키/디바이스별 속도 제한, IP만이 아닌

• 토큰 기반 제한 (JWT / API 키)

• 행동 탐지 (버스트 패턴, 이상 징후)

• 의심스러운 트래픽에 대한 CAPTCHA / 챌린지

• WAF / 봇 보호 (Cloudflare 등)

• 지리/ IP 평판 필터링

• 요청 지문 추적 (UA, 헤더, 디바이스 신호)

• 서킷 브레이커 + 백프레셔

• 스파이크에 대한 큐 + 비동기 처리

목표:  
IP로만 차단하는 것이 아니라, 남용을 비용이 많이 들게 만드는 것.

<a href="../assets/backend/image-005.png"><img src="../assets/backend/image-005.png" alt="image.png" width="600"></a>

시작 신호:  
• 사용자/IP/디바이스당 초당 요청 수

• 버스트 패턴 (급격한 스파이크)

• 실패 대 성공 비율

• 비정상적인 엔드포인트 순서

• 지리적 변경 / 불가능한 이동

• 헤더 / 사용자 에이전트 일관성

그 다음 기능 구축:  
• 슬라이딩 윈도우 (지난 10초 / 1분 / 5분)

• 요청 빈도 분포

• 행동 엔트로피 (너무 반복적 = 봇)

탐지 계층:  
• 규칙 기반 임계값 (빠른 승리)

• 이상 탐지 (기준선 대 편차)

• 간단한 점수 시스템 (요청당 위험 점수)

조치:  
• 낮은 위험 → 허용

• 중간 → 제한 / 도전 (CAPTCHA)

• 높은 위험 → 차단 / 강력 속도 제한

인프라:  
• 스트림 로그 (Kafka)

• 처리 (Flink / Spark / Redis 카운터)

• 게이트웨이/WAF에서의 실시간 결정

핵심 아이디어:  
하나의 신호에 의존하지 말고 → 약한 신호들을 강력한 결정으로 결합하세요.

<a href="../assets/backend/image-006.png"><img src="../assets/backend/image-006.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>모든 백엔드는 결제 처리 방법을 알아야 합니다.</strong></summary>


결제 재시도에 대한 간단한 소개.

결제를 처리하는 모든 시스템은 신뢰할 수 있어야 하며 장애 내성을 구축해야 합니다.

언뜻 보기엔 무섭게 들리지만, 가장 간단한 방법 중 하나는 결제 상태를 추적하는 것입니다.

실패가 발생하면, 현재 상태에 접근해 재시도를 할지 아니면 환불이 필요한지를 결정할 수 있습니다.

이를 위해 결제 상태를 저장할 수 있으며, 이는 추가 전용 데이터베이스 테이블에 지속적으로 보관될 수 있습니다.

도움이 될 수 있는 또 다른 두 가지 구성 요소는 재시도 큐(Retry Queue)와 데드 레터 큐(Dead Letter Queue)입니다.

- 재시도 큐: 일시적인 오류를 재시도하는 데 사용됩니다.
- 데드 레터 큐: 메시지가 여러 번 실패하면 데드 레터 큐로 이동합니다. 이는 디버깅에 유용하며, 문제가 있는 메시지를 격리해 검사하여 왜 성공적으로 처리되지 않았는지 파악하는 데 도움이 됩니다.

다음 다이어그램에서:

결제 프로세스에서 실패가 발생합니다.  
시스템은 실패가 재시도 가능한지 확인합니다.  
실패가 재시도 가능하다면, 해당 실패는 재시도 큐로 전송됩니다.  
실패가 재시도 불가능하다면, 실패는 데이터베이스에 로깅되거나 기록됩니다.  
재시도 큐의 메시지는 결제 서비스에 의해 다시 처리됩니다.  
재시도가 실패하면, 프로세스는 다음 재시도 가능성 검사로 이동합니다.  
시스템은 다시 실패가 재시도 가능한지 확인합니다.  
실패가 재시도 불가능하다면, 메시지는 추가 조사를 위해 데드 레터 큐로 전송됩니다.  
여러 번 재시도 후에도 실패하고 재시도 불가능하다고 판단된 메시지는 데드 레터 큐로 전송됩니다.

<a href="../assets/backend/image-007.png"><img src="../assets/backend/image-007.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>REST API에서 가장 많이 묻는 4가지 개념</strong></summary>


- HTTP 메서드의 멱등성(GET, PUT, DELETE).
- PUT과 PATCH의 차이점.
- 페이지네이션, 필터링, 버전 관리 전략.
- 속도 제한 & 스로틀링.


</details>

---


<details>
<summary><strong>주말에 백엔드를 배우기 위한 아이디어</strong></summary>


1. 리버스 프록시
2. API 게이트웨이
3. 간단한 크론 스케줄러
4. KV 스토어
5. 일관된 해싱
6. TCP를 통한 Redis 클론
7. 인증 시스템
8. 서버-전송 이벤트 (SSEs)
9. 메시지 큐 시스템
10. 분산 락 서비스
11. 인증 시스템
12. 파일 업로드 (S3)
13. 알림 시스템 (푸시 큐)
14. 채팅 백엔드 (WebSockets)
15. 검색 자동완성 (트라이)
16. 결제 흐름 (멱등성/재시도)
17. 피드 생성 (팬아웃-쓰기/읽기)
18. 로깅 파이프라인
19. 메트릭 시스템 (시계열)
20. TCP 구현
21. HTTP 서버
22. 웹소켓 (간단한 채팅)
23. 속도 제한기 (모든 알고리즘)
24. 로드 밸런서
25. 메시지 큐
26. 분산 캐시 (Redis)
27. 미니 로그 수집기
28. 태스크 스케줄러
29. URL 단축기 (모두 결합)


</details>

---


<details>
<summary><strong>축하합니다, 이제 Java 백엔드 직업에 준비됐어요.</strong></summary>


Step-1: Java 배우기

Step-2: JVM, 힙, 스택, GC 이해하기

Step-3: 멀티스레드 서버 만들기 (라이브러리 사용 금지)

Step-4: OpenJDK 명세 읽기. 인생 선택에 의문 제기하기

Step-5: Spring Boot 배우기 (자동 구성, 빈, 라이프사이클)

Step-6: 프로덕션급 서버 만들기 (DB, 캐싱, 메시징, API)

Step-7: 부하를 견디게 만들기 (스레드 & 연결 풀, GC 튜닝)

Step-8: 프로파일링하기 (JFR, VisualVM) & 병목 현상 수정하기

Step-9: 배포하기


</details>

---


<details>
<summary><strong>백엔드 개발을 위해 배워야 할 10가지 API 설계 개념</strong></summary>


1. 멱등성
2. 페이지네이션 (커서/오프셋)
3. 속도 제한 (DDoS 보호)
4. 버전 관리 (하위 호환성)
5. 필터링/정렬 (쿼리 유연성)
6. 타임아웃 & 재시도
7. HATEOAS
8. API 게이트웨이
9. 부분 응답 (필드 선택)
10. 오류 모델링 (일관성)

백엔드 개발자라면 멱등성부터 HATEOAS까지 이 10가지 체크리스트는 무조건 머릿속에 박아둬야 함. 특히 결제나 주문 로직에서 멱등성 설계가 깨지면 CS 지옥을 맛보게 되고, 페이지네이션 커서 처리는 데이터가 쌓일수록 성능 병목의 주범이 됨. 실전 투입 전후로 내 API가 이 방어 기제들을 제대로 갖췄는지 검토하는 용도로 쓰기 딱 좋음.


</details>

---


<details>
<summary><strong>백엔드 엔지니어처럼 생각하기</strong></summary>


Node.js API가 프로덕션에서 잘 실행되고 있습니다.

갑자기 피크 트래픽 중에:

→ CPU가 100%에 도달함  
→ API 지연 시간이 80ms에서 5초로 급증함  
→ 일부 요청이 타임아웃 발생  
→ 데이터베이스는 정상으로 보임  
→ Redis는 정상으로 보임

먼저 무엇을 조사하시겠습니까?

대부분의 초보자는 즉시 데이터베이스를 탓합니다.  
하지만 Node.js에서 가장 먼저 의심해야 할 것은 이벤트 루프 블로킹입니다.

Node.js는 논블로킹 I/O를 사용하기 때문에 많은 동시 요청을 처리할 수 있습니다.

하지만 코드가 CPU 집약적인 동기 작업을 실행하면 이벤트 루프가 차단됩니다.

예시:

→ 대규모 JSON 파싱  
→ 무거운 암호화/압축  
→ 이미지 처리  
→ 큰 루프  
→ 동기 파일 작업  
→ 복잡한 정규 표현식  
→ PDF/보고서 생성

이벤트 루프가 차단되면 Node는 새로운 요청, 콜백, 타이머, 또는 I/O 완료를 효율적으로 처리할 수 없습니다.

따라서 데이터베이스가 건강하더라도 API가 고통스러울 정도로 느려질 수 있습니다.

선임 백엔드 엔지니어는 다음을 확인할 것입니다:

→ 이벤트 루프 지연  
→ CPU 프로파일링  
→ 느린 동기 함수  
→ 대규모 페이로드 처리  
→ 워커 스레드 필요성  
→ 큐/오프로드 전략

가능한 해결책:  
→ CPU 집약적 작업을 워커 스레드로 이동  
→ 백그라운드 큐 사용  
→ 버퍼링 대신 대규모 데이터 스트리밍  
→ 요청 경로에서 동기 API 피하기  
→ 추측 전에 프로파일링 추가

Node.js API 레이턴시가 80ms에서 5초로 점프하고 CPU 100% 찍을 때 요긴하게 써먹을 디버깅 체크리스트임. DB가 정상인데 서버가 터졌다면 워커 스레드 분리나 스트림 처리가 안 돼서 이벤트 루프가 블로킹된 상황일 확률이 존나 높음. 백엔드 엔지니어라면 성능 장애 터졌을 때 엄한 인프라 탓하기 전에 프로파일링 도구 들고 동기 함수부터 색출하는 습관을 들여야 함.


</details>

---


<details>
<summary><strong>Go로 간단한 웹 서버 만들기</strong></summary>


https://dormoshe.io/trending-news/building-a-simple-web-server-in-go-59hl-91000?utm_source=twitter&utm_campaign=twitter

https://dev.to/steve_omollo/building-a-simple-web-server-in-go-59hl?utm_source=dormosheio&utm_campaign=dormosheio

Go가 백엔드에서 깡패 소리 듣는 건 외부 프레임워크 주렁주렁 안 달고 표준 라이브러리만으로 고성능 서버가 뚝딱 나와서임. 입문용 튜토리얼 수준이지만 인프라 비용 아끼고 싶은 개발자라면 이 미니멀한 구조부터 뼈대에 새겨야 함.

실무에서 대용량 분산 서비스에서도 굉장히 안정적으로 운영하고 개발도 빠르고 배포시  라이브러리 의존성도 없고 여러모로 최강


</details>

---


<details>
<summary><strong>주니어 개발자가 할인 쿠폰 시스템을 만들었어요:</strong></summary>


테스트에서는 완벽하게 작동해요.

출시 24시간 이내에  
사용자들이 동일한 쿠폰을  
동시에 여러 번 사용하고 있어요.

정확한 결함은 뭐예요?  
그리고 어떻게 고치나요?

<a href="../assets/backend/image-008.png"><img src="../assets/backend/image-008.png" alt="image.png" width="600"></a>

백엔드 개발하면서 쿠폰이나 결제 동시성 버그로 대형 사고 치기 싫으면 이 코드 스니펫은 꼭 킵해두길 바람. Node.js 환경에서 사용 여부 조회하고 갱신하는 사이에 틈새가 벌어지는 전형적인 race condition 예시임 ㅋㅋㅋ 단일 쿼리 안에서 atomic UPDATE를 치고 변경된 행의 개수(rows affected)를 검증하는 구조로 뼈대를 고쳐야 나중에 트래픽 몰려도 회사 돈 안 깨짐.


</details>

---


<details>
<summary><strong>Node.JS로 백엔드를 개발하는 이유</strong></summary>


1. 구조적 타이핑
2. ADT 지원
3. 생태계가 최소 크기는 넘을것
4. 개발 이터레이션이 빠를것

동시에 만족하는 언어는 node + 타입스크립트 정도 말고는 없다. 다른 백엔드 언어는 위의 조건에서 하나씩 빵꾸나있어

Node로 백엔드를 왜만드냐니 세상에 백엔드가 게임서버랑 주식거래시장이랑 전자정부만 있는건 아닐텐데

백엔드 언어로 타입스크립트보다 좋은게 며 있나

Golang 쓰면 타입시스템 빵꾸나있고  
Java, c#은 구조적 타이핑 안되서 노가다 코딩 많이 해야되고  
러스트는 빌드시간 저세상이고  
하스켈은 라이브러리 뭐 있나 싶고  
...

뺑뺑 돌고 node 다시 보면 생각보다 좋아보인다


</details>

---


<details>
<summary><strong>대부분의 백엔드 보안 버그는 올바른 도구를 잘못 사용하는 데서 비롯됩니다.</strong></summary>


1. JWT: 액세스 토큰을 단기간(5-15분)으로 유지하세요. iss/aud/exp/nbf를 검증하세요. kid를 사용해 키를 순환시키세요. 클레임에 비밀 정보 또는 PII를 넣지 마세요.
2. OAuth: 이를 위임으로 취급하고, 로그인 마법으로 보지 마세요. Authorization Code + PKCE를 사용하세요. 리디렉션 URI를 정확히 검증하세요. 리프레시 토큰을 비밀번호처럼 저장하고 로그아웃 시 취소하세요.
3. mTLS: 서비스 간 인증에 사용하세요. 환경별로 신뢰를 분리하세요. 인증서를 자동으로 순환시키세요(일/주 단위로, 연 단위가 아닌). 여전히 앱 수준의 인증/인가를 수행하세요.
4. Webhooks: 상수 시간 비교로 HMAC 서명을 검증하세요. 재생 공격을 막기 위해 타임스탬프 + 논스를 포함하세요. 핸들러를 멱등으로 만들고 2xx를 빠르게 반환하며 작업을 큐에 넣으세요.
5. 비밀 관리: API 키나 자격 증명을 소스 코드, Docker 이미지, 또는 프론트엔드 번들에 하드코딩하지 마세요. 비밀 관리 도구를 사용하고 자격 증명을 정기적으로 갱신하세요.
6. 속도 제한: 속도 제한이 없는 인증 엔드포인트는 무차별 대입 공격의 놀이터가 됩니다. 로그인, OTP, 비밀번호 재설정, 토큰 갱신 API를 보호하세요.
7. 로깅: 로그를 정제하세요. 팀들은 토큰, 이메일, 헤더, 내부 페이로드를 로그 시스템에 실수로 유출하는 일이 생각보다 자주 발생합니다.
8. RBAC/AuthZ: 인증은 사용자가 누구인지 알려주고, 권한 부여는 그들이 무엇에 접근할 수 있는지 결정합니다. 대부분의 권한 상승 버그는 여기서 발생합니다.
9. 파일 업로드: MIME 타입을 검증하고, 파일을 스캔하며, 파일 이름을 무작위로 생성하고, 클라이언트 측 검증을 절대 신뢰하지 마세요. 업로드는 가장 쉬운 공격 표면 중 하나입니다.


</details>

---


<details>
<summary><strong>2026년 백엔드 인터뷰의 90%는 여전히 7가지 검토로 무너집니다.</strong></summary>


화이트보드나 레포에서 이걸 해낼 수 있다면, 합격입니다.

1. 디버깅: 모호한 500 에러 + 로그/메트릭을 10분 안에 1개의 근본 원인으로 좁히기
2. 데이터: Postgres vs Redis vs 큐 선택; 인덱스, 격리 수준, 장애 모드 설명
3. API: 페이지네이션, 멱등성 키, 속도 제한, 버전 관리를 포함한 엔드포인트 설계
4. 분산 시스템: 재시도, 타임아웃, 백프레셔; 재시도 폭풍과 중복 작업 피하기
5. 안정성: SLO, 에러 예산, 런북; 새벽 2시에 페이지할 만한 것 아는 것
6. 배포: CI, 마이그레이션, 롤백, 기능 플래그; 프로덕션을 다운시키지 않고 배포하기
7. 보안 기본: 인증/인가, 비밀 관리, 최소 권한, 일반적인 SSRF/SQLi 함


</details>

---


<details>
<summary><strong>URL보다 리소스가 먼저다: AI 시대의 REST API 설계</strong></summary>


“회원 가입 API 만들어 줘.”

Cursor나 Claude 같은 AI 에이전트에게 이렇게 말하면 곧바로 엔드포인트가 나옵니다.[**1**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fn-agent)

- **`POST /api/createUser`**
- **`POST /api/user/signup`**
- **`POST /api/register`**

셋 다 동작은 합니다. 하지만 리소스를 먼저 정하지 않은 결과입니다.

## **URL은 결과지, 출발점이 아니다**

REST에서 URL을 먼저 정하려고 하면 길을 잃습니다.

먼저 정해야 할 것은 **리소스가 무엇인가**입니다.

회원 가입은 동사처럼 보입니다.

그래서 **`createUser`**, **`register`** 같은 동사형 URL이 튀어나옵니다.

하지만 REST에서 리소스는 **개념**입니다.

URL은 리소스를 **식별**합니다.[**2**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fn-url)

비즈니스 행위가 아무리 복잡해도, REST는 그것을 리소스에 대한 조작으로 추상화합니다.[**3**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fn-rest)

리소스를 **`User`**로 잡으면 URL은 자연스럽게 따라옵니다.[**4**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fn-collection)

```
POST   /users        사용자 생성
GET    /users/{id}   사용자 조회
PATCH  /users/{id}   사용자 수정
DELETE /users/{id}   사용자 삭제
```

URL은 리소스를 정하고 나면 거의 자동으로 결정됩니다.

어려운 건 URL을 짓는 일이 아니라, **무엇을 리소스로 볼 것인가**를 정하는 일입니다.

리소스는 DB 테이블이 아닙니다.

Entity와 1:1로 대응하지도 않습니다.

리소스는 **어떤 개념**입니다.

테이블 구조가 어떻든, 도메인 객체가 어떻든, 내부에서 무엇을 하든 상관없습니다.

## **REST API 설계는 결국 약속을 정하는 일이다**

리소스와 URL을 정하면 끝일까요?

아닙니다.

REST API를 설계한다는 건 URL만 정하는 일이 아닙니다.

시스템과 시스템 사이의 **약속을 정하는 일**입니다.

정해야 할 것이 많습니다.

- 같은 요청을 두 번 보내면 어떻게 되는가?
    
    [**5**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fn-idempotent)
    
- 실패하면 어떤 **상태 코드**와 **에러 모델**을 돌려주는가?
- 목록은 어떻게 **페이지네이션**하는가?
- 이 약속이 바뀌면 기존 클라이언트는 어떻게 되는가? **버저닝**은 어떻게 할 것인가?

이 약속들은 AI가 추측해서 채울 수 있습니다. 실제로 잘 채웁니다.

문제는 **그 추측이 우리 의도와 같다는 보장이 없다**는 점입니다.

예를 들어, 결제 요청이 네트워크 오류로 재시도된다고 합시다.

같은 결제가 두 번 일어나면 안 됩니다.

그래서 요청마다 고유한 키를 붙여 중복을 막기로 정합니다.[**6**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fn-idempotency-key)

이건 설계 결정입니다.

AI가 알아서 정해 줄 일이 아니라, **사람이 먼저 정하고 AI에게 구현을 맡길 일**입니다.

## **구현은 가져가도, 약속은 남는다**

외부와 주고받기로 한 이 약속을 **계약**이라 부릅니다.

AI가 코드를 가져갈수록 이 계약은 더 중요해집니다.

구현은 바꿀 수 있습니다.

내부 로직을 다시 작성하고, 데이터베이스를 갈아끼우고, 프레임워크를 바꿔도 됩니다.

하지만 **계약은 한번 외부에 공개되면 함부로 바꿀 수 없습니다.**

다른 팀이, 다른 서비스가, 모바일 앱이 그 약속에 의존하기 때문입니다.

무엇을 리소스로 볼지,

무엇을 보장할지,

어떻게 진화시킬지.

이 약속을 사람이 또렷하게 정해 두어야 AI가 그 안에서 구현할 수 있습니다.

**리소스가 흐릿하면 URL도 흔들리고, 약속이 흐릿하면 계약도 흔들립니다.**

거꾸로 가면 AI가 아무리 빨라도 틀린 곳으로 빠르게 갈 뿐입니다.

이걸 제대로 배우고 싶다면, 와일드 백엔드로 오세요.

## **Footnotes**

1. AI 에이전트는 사용자의 지시를 받아 코드를 작성하고 실행까지 수행하는 AI 시스템입니다. [**↩**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fnref-agent)
2. 엄밀히는 URI라고 해야 합니다. URN도 URI의 일종이지만 실제로는 거의 쓰이지 않아, 이 글에서는 URL로 표기했습니다. [**↩**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fnref-url)
3. REST는 로이 필딩이 2000년 박사 논문에서 제안한 아키텍처 스타일로, 균일한 인터페이스 제약을 통해 복잡한 비즈니스 행위를 리소스에 대한 조작으로 추상화합니다. [**↩**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fnref-rest)
4. 이 예시는 Collection Pattern입니다. 복수형 명사로 컬렉션을 표현하고 **`{id}`**로 개별 리소스를 식별하는 방식은 널리 쓰이지만, REST가 요구하는 것은 아닙니다. 중요한 건 URL 형식이 아니라 **리소스를 올바르게 식별했는가**입니다. [**↩**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fnref-collection)
5. 멱등(idempotent)은 같은 요청을 여러 번 보내도 결과가 달라지지 않는 성질입니다. **`GET`**, **`PUT`**, **`DELETE`**는 멱등하지만 **`POST`**는 기본적으로 멱등하지 않습니다. [**↩**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fnref-idempotent)
6. 이 패턴을 Idempotency Key라고 부릅니다. Stripe 등의 결제 API에서 널리 사용합니다. [**↩**](https://wild-coding.com/blog/2026/06/17/rest-resource-before-url#user-content-fnref-idempotency-key)


</details>

---


<details>
<summary><strong>API 보안 모범 사례</strong></summary>


대부분의 API 침해는 깨진 권한 부여, 유출된 비밀, 또는 누락된 속도 제한 때문에 발생합니다. 몇 가지 기본 사항을 살펴보겠습니다.

- 현대 OAuth/OIDC + MFA 사용: 공용 클라이언트에는 PKCE, 단기 토큰, 그리고 민감한 모든 작업에는 단계별 MFA를 적용하세요. 암시적 및 비밀번호 그랜트는 이제 사멸해야 합니다.
- 세밀한 권한 부여 강제: 모든 요청에서 객체, 함수, 필드 수준의 권한을 확인하세요. BOLA는 여전히 최고의 API 취약점입니다.
- 스코프와 데이터 최소화: 각 클라이언트에 가장 작은 토큰 스코프와 필요한 최소 데이터를 부여하세요. 호출자가 실제로 필요로 하는 필드만 반환하세요.
- 모든 홉 암호화: 외부 트래픽에는 TLS, 서비스 간에는 mTLS를 사용하세요. 네트워크 경계를 넘는다면 암호화하세요.
- 비밀 및 키 보호: 서명 키를 HSM 기반 볼트에 저장하세요. 주기적으로 교체하세요.
- 스키마로 요청 검증: 게이트웨이에서 알 수 없는 필드, 과도한 페이로드, 의심스러운 URL을 거부하세요. 잘못된 입력이 비즈니스 로직에 도달하지 않도록 하세요.
- 속도 제한 및 자원 상한 설정: 사용자별 할당량, 페이로드 크기 상한, 실행 시간 제한을 적용하세요. 이러한 조치 없이 한 명의 비정상적인 클라이언트가 전체 시스템을 다운시킬 수 있습니다.
- 민감한 비즈니스 흐름 방어: 로그인, 결제, OTP를 봇 방지, 멱등성 키, 단계별 인증으로 보호하세요.
- 아웃바운드 및 타사 호출 제어: API가 호출할 수 있는 대상을 허용 목록으로 제한하고 내부 메타데이터 엔드포인트를 차단하세요. 보안은 가장 약한 통합만큼 강력합니다.
- 구성 및 오류 처리 강화: CORS, 메서드, 디버그 엔드포인트에서 기본적으로 거부하세요. 일반 오류만 반환하고, 스택 트레이스는 절대 반환하지 마세요.
- API 및 버전 재고 관리: 모든 엔드포인트, 버전, 그림자 API를 추적하세요. 존재를 모르는 것을 보호할 수 없습니다.
- 로깅, 탐지, 대응: 인증 결정과 이상 징후를 SIEM으로 푸시하세요. 401 급증 시 경고를 발생시켜 인시던트가 되기 전에 대응하세요.

<a href="../assets/backend/image-009.png"><img src="../assets/backend/image-009.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>API 디자인 실수 Top 10</strong></summary>


1. 버저닝 계획 없음 (그리고 v1이 조용히 깨짐)
2. 내부 정보 유출 (DB ID, 테이블 이름, 스택 트레이스)
3. 일관성 없는 리소스 명명 (동사 + 명사 혼합, 복수형 무작위)
4. 비표준 상태 코드 (오류 시 200, 인증에 404, 검증에 500)
5. 모호한 오류 본문 (오류 코드 없음, 필드 경로 없음, 상관관계 ID 없음)
6. 수다스러운 API (N+1 요청, 벌크 엔드포인트 없음, 페이지네이션 없음)
7. 멱등성 누락 (재시도 시 중복 생성, 모든 것에 POST 사용)
8. 타임아웃이나 재시도 지침 없음 (클라이언트 스탬피드, 장애 시 썬더링 허드)
9. 약한 인증 경계 (스코프 불명확, 테넌트 검사 산재, 감사 추적 없음)
10. 관찰성 부족 (요청 ID 없음, 구조화된 로그 없음, 엔드포인트별 SLO 없음)


</details>

---


<details>
<summary><strong>인터뷰에서 다뤄지는 API 개념들, 백엔드 개발자라면 이걸 건너뛰지 마세요</strong></summary>


1. 멱등성(Idempotency): PUT/DELETE가 멱등한 이유를 알되, POST는 그렇지 않은 이유를 알아야 합니다. 우발적인 중복 쓰기를 피하는 데 도움이 됩니다.
2. 페이징(Pagination): 오프셋(Offset)은 규모가 커질 때까지는 괜찮지만, 대규모 데이터셋에서는 커서/키셋(Cursor/keyset)이 필요합니다.
3. 버저닝(Versioning): URI vs 헤더 vs 쿼리 파라미터. 정답은 없고, 트레이드오프만 있을 뿐입니다.
4. 속도 제한(Rate limiting): 공정성을 중시한다면, 단순 고정 윈도우(naive fixed window)보다 토큰 버킷(Token bucket)이 더 낫습니다.
5. 오류 계약(Error contracts): 400(잘못된 요청) ≠ 422(유효성 검사 문제) ≠ 409(충돌). 모든 곳에 500을 던지지 마세요.
6. 캐싱(Caching): ETag + Cache-Control이 불필요한 DB 부하를 줄여줍니다.
7. 보안(Security): JWT는 만료되는 이유가 있습니다. 사용자 PII를 그 안에 채워넣지 마세요.
8. N+1 쿼리(N+1 Queries): 일찍 죽여버리세요. 중첩 리소스를 반환할 때는 배칭이나 조인을 사용하세요.
9. 문서(Docs): OpenAPI/Swagger는 선택 사항이 아닙니다.
10. 일관성(Consistency): 때로는 캐시된 데이터로 충분합니다.


</details>

---


<details>
<summary><strong>2026년 자바의 90%는 이 10가지 개념을 마스터하는 데 달려 있습니다.</strong></summary>


나머지는 모두 구문 트리비아일 뿐입니다.

1. JVM 메모리 모델 + GC: 힙, 세대, 그리고 할당 속도가 힙 크기보다 일시 중지를 더 많이 유발하는 방식을 알아야 합니다.
2. 동시성 기본 요소: 락 vs 원자적 연산 vs 실행자; 프로덕션 버그의 대부분은 데드락이 아니라 놓친 가시성 문제입니다.
3. 컬렉션 + 복잡도: HashMap 리사이징, 반복 비용, 그리고 LinkedList가 언제 느린 ArrayList일 뿐인지.
4. I/O와 백프레셔: 블로킹 vs NIO, 요청당 스레드 제한, 그리고 큐가 과부하를 숨기다가 결국 숨기지 못하는 방식.
5. 예외와 실패 의미론: 체크드 예외는 신뢰성이 아닙니다; 타임아웃, 재시도, 그리고 멱등성이 진짜입니다.
6. 성능 기본: JIT 워밍업, 튜닝 전에 프로파일링, 그리고 JMH 없이 마이크로벤치마크가 왜 거짓말하는지.
7. 도구 유창성: Maven/Gradle, 의존성 트리, 쉐이딩, 그리고 CI와 노트북 간 재현 가능한 빌드.
8. 프로덕션 디버깅: 스레드 덤프, 힙 덤프, async-profiler, 그리고 추측 없이 스택 트레이스 읽기.
9. 보안 위생: 역직렬화, SSRF, 로그 속 비밀, 그리고 SBOM/SCA로 의존성 패치 유지.
10. 도움이 되는 관찰 가능성: 구조화된 로그, 카디널리티 제한이 있는 메트릭, 샘플링을 통한 트레이싱, 그리고 SLO 기반 경고.


</details>

---


<details>
<summary><strong>가장 중요한 분산 시스템 개념 중 하나:</strong></summary>


→ 멱등성

REST API를 설계할 때도 매우 중요합니다.

멱등한 작업은 첫 번째 API 요청 이후 시스템 상태를 변경하지 않고 여러 번 반복할 수 있습니다. 이는 분산 시스템에서 특히 중요합니다. 네트워크 장애나 타임아웃으로 인해 요청이 반복될 수 있습니다. 시스템은 이러한 일시적인 오류를 처리할 수 있어야 합니다.

멱등성을 구현하는 예시 흐름:

1. 클라이언트는 각 작업에 대해 고유한 키를 생성하고 사용자 지정 헤더에 포함하여 보냅니다.
2. 서버는 이 키를 이전에 본 적이 있는지 확인합니다
- 새로운 키의 경우, 요청을 처리하고 결과를 저장합니다
- 알려진 키의 경우, 재처리 없이 저장된 결과를 반환합니다

API에서 멱등성을 처리하고 계신가요?

<a href="../assets/backend/image-010.png"><img src="../assets/backend/image-010.png" alt="image.png" width="600"></a>

참고: 멱등성 키는 작업 자체에서 원자적으로 저장 및 검사되어야 합니다. 검사 후 실행 방식은 경쟁 조건(race condition)을 발생시킬 수 있습니다. 동일한 키를 가진 두 요청이 동시에 검사를 통과하여 실행될 수 있습니다. 안전한 패턴은 멱등성 키를 특정 위치에 삽입하는 것입니다.


</details>

---


<details>
<summary><strong>대부분의 엔지니어들은 락킹을 지나치게 복잡하게 생각합니다.</strong></summary>


여기 진실이 있습니다:

낙관적 락 → 애플리케이션 수준 제어  
비관적 락 → 데이터베이스 수준 제어

낙관적 = 모두가 편집하도록 허용하고, 저장 시 충돌을 확인합니다.  
(Google Docs를 생각해보세요.)

비관적 = 당신이 완료할 때까지 다른 모든 사람을 차단합니다.  
(도서관 책을 생각해보세요.)

대략적인 규칙

재시도가 저렴하다면 → 낙관적 사용  
재시도가 비용이 많이 든다면 → 비관적 사용

<a href="../assets/backend/image-011.png"><img src="../assets/backend/image-011.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>10회 이상의 백엔드 인터뷰를 진행한 후, 정말 마스터해야 할 20가지 주제만 찾았습니다 -</strong></summary>


백엔드 기초:

1. 서버 작동 방식 (요청–응답 사이클)
2. REST API 설계 원칙
3. HTTP 메서드 & 상태 코드
4. 미들웨어 & 요청 흐름
5. 인증 vs 권한 부여

Node.js & 백엔드 런타임:

1. 이벤트 루프 & 논블로킹 I/O
2. Async/Await & Promise
3. 오류 처리 & 전역 오류 미들웨어
4. 환경 변수 & 설정 관리
5. 로깅 & 디버깅

데이터베이스:

1. SQL vs NoSQL (언제 무엇을 사용할지)
2. 데이터베이스 스키마 설계
3. 인덱싱 & 쿼리 최적화
4. 트랜잭션 & ACID 속성
5. 관계 (1–1, 1–다수, 다수–다수)

보안 & 확장성:

1. JWT, 세션 & 쿠키
2. 비밀번호 해싱 & 보안 모범 사례
3. 속도 제한 & 캐싱 (Redis)
4. 확장성 개념 (로드 밸런싱, 수평 확장)
5. API 버전 관리 & 배포 기초

이것들을 마스터하면 대부분의 백엔드 인터뷰가 예측 가능해집니다


</details>

---


<details>
<summary><strong>바이브코딩할 때 자주 쓰는 서버 포트, 한 번 정리해 봤습니다.</strong></summary>


그런데 이런 질문을 자주 받습니다.

"포트 번호를 알아서 뭐가 좋은데요?"

외우는 게 목적은 아닙니다.

포트만 알아도 어디서 문제가 났는지 금방 찾을 수 있습니다.

- 3000 → Next.js
- 8000 → FastAPI
- 3001 / 4000 → NestJS
- 5432 → PostgreSQL
- 3306 → MySQL / MariaDB
- 6379 → Redis
- 11434 → Ollama

예를 들어 3000은 열리는데 API가 안 되면 백엔드를 보면 되고, API는 되는데 데이터가 안 나오면 DB를 의심하면 됩니다.

AI는 코드를 잘 만들어주지만, 문제를 찾는 건 아직 개발자의 역할입니다.

포트 번호는 암기 과목이 아니라, 가장 빠른 디버깅 지도입니다.


</details>

---


<details>
<summary><strong>백엔드 언어 산업 채택 순위 ⚙️</strong></summary>


🟢 Java — 엔터프라이즈 + 뱅킹  
🟢 C# — 엔터프라이즈 + Microsoft 생태계  
🟢 Python — AI + 데이터 + 백엔드  
🟢 JavaScript — 웹 + 풀스택  
🟢 TypeScript — 현대 백엔드 + SaaS

🔵 Go — 클라우드 + 인프라  
🔵 PHP — 웹 + 콘텐츠 플랫폼  
🔵 Kotlin — 백엔드 + 안드로이드  
🔵 Ruby — SaaS + 웹 제품

🔴 Rust — 시스템 + 성능 중심 소프트웨어  
🔴 Elixir — 분산 + 실시간 시스템


</details>

---


<details>
<summary><strong>학습 곡선별 API 기술 순위</strong></summary>


🟢 REST API — 쉬움  
🟢 GraphQL — 쉬움  
🟢 Webhooks — 쉬움  
🟢 Server Sent Events — 쉬움

🔵 WebSockets — 보통  
🔵 gRPC — 보통  
🔵 tRPC — 보통  
🔵 API Gateways — 보통

🟠 Message Queues — 어려움  
🟠 Kafka — 어려움  
🟠 Event Driven Architecture — 어려움  
🟠 Microservices — 어려움

🔴 Distributed Systems — 매우 어려움  
🔴 Eventual Consistency — 매우 어려움  
🔴 Consensus Algorithms — 매우 어려움  
🔴 Distributed Transactions — 매우 어려움


</details>

---


<details>
<summary><strong>AI 시대에 백엔드를 과도하게 고민하지 마세요.</strong></summary>


기본 사항은 여전히 필요합니다.

- HTTP 배우기 → 웹이 어떻게 소통하는지
- 데이터베이스 배우기 → 데이터가 어떻게 존재하는지
- 캐싱 배우기 → 앱이 어떻게 빨라지는지
- 인증 배우기 → 사용자가 어떻게 안전하게 유지되는지
- API 배우기 → 시스템이 어떻게 연결되는지
- 큐와 백그라운드 작업 배우기 → 비동기 작업이 어떻게 일어나는지
- 로깅과 관찰 가능성 배우기 → 프로덕션이 어떻게 디버깅되는지
- 테스트와 CI/CD 배우기 → 소프트웨어가 어떻게 안정적으로 배포되는지

그 다음 AI 레이어를 추가하세요:

- LLM API → 애플리케이션이 어떻게 지능을 사용하는지
- RAG와 검색 → AI가 어떻게 맥락을 얻는지
- 도구 호출 → AI가 어떻게 시스템과 상호작용하는지
- 에이전트와 워크플로 → AI가 어떻게 작업을 실행하는지
- 평가와 가드레일 → AI가 어떻게 신뢰할 수 있게 되는지

모든 프레임워크를 배울 필요는 없습니다. 먼저 기본 사항을 마스터하세요. AI는 그 위에 쌓이는 또 다른 레이어일 뿐입니다.


</details>

---


<details>
<summary><strong>모든 개발자가 알아야 할 기본 Localhost 포트</strong></summary>


- ⚛️ React (CRA) → :3000
- ⚡ Next.js → :3000
- 🚀 Vite → :5173
- 🅰️ Angular → :4200
- 🟢 Vue CLI → :8080
- 📦 Node.js / Express → :3000 / :5000
- 🐍 Django → :8000
- 🌶️ Flask → :5000
- 🏎️ FastAPI → :8000
- ☕ Spring Boot → :8080
- 🐘 Laravel → :8000
- 💎 Ruby on Rails → :3000
- 🍃 MongoDB → :27017
- 🐘 PostgreSQL → :5432
- 🐬 MySQL → :3306
- ⚡ Redis → :6379
- 🐳 Docker daemon → :2375
- 🔍 Elasticsearch → :9200


</details>

---


<details>
<summary><strong>모든 개발자가 알아야 할 백엔드 개념</strong></summary>


- 🌐 HTTP → 클라이언트와 서버 간 통신
- 🔗 API → 서로 다른 시스템 간 인터페이스
- 🔐 인증 → 당신은 누구인가?
- 🛡️ 권한 부여 → 무엇에 접근할 수 있는가?
- 🧠 미들웨어 → 요청과 응답 사이의 로직
- 💾 캐싱 → 자주 사용되는 데이터 저장
- 📄 페이지네이션 → 대량 데이터를 청크 단위로
- 🚦 속도 제한 → 요청 빈도 제어
- 📝 로깅 → 애플리케이션 이벤트 기록
- ❤️ 헬스 체크 → 서비스가 정상 작동하는지 확인
- 🔄 로드 밸런서 → 서버 간 트래픽 분산
- 📦 큐 → 작업을 비동기적으로 처리
- 🔁 재시도 → 실패한 작업을 다시 시도
- ⏱️ 타임아웃 → 너무 오래 걸리는 요청 중지
- 🔒 유효성 검사 → 입력이 올바른지 확인
- 🗄️ 데이터베이스 인덱스 → 데이터 조회 속도 향상
- 🔗 데이터베이스 트랜잭션 → 관련 작업의 일관성 유지
- 🧩 웹훅 → 이벤트에 대해 다른 시스템 알림
- 📡 WebSocket → 실시간 양방향 통신
- 🔍 모니터링 → 시스템 상태 및 성능 추적


</details>

---


<details>
<summary><strong>엔지니어가 &quot;어느 정도&quot;로 자주 쓰는 말들</strong></summary>


- API → 시스템 간의 창구
- 캐시 → 자주 사용하는 데이터를 임시 저장
- 세션 → 사용자의 상태를 유지
- 미들웨어 → OS와 앱 사이를 지탱하는 것
- 컨테이너 → 앱의 실행 환경을 묶는 것

설명하라고 하면 의외로 어렵다.  
"안다"와 "설명할 수 있다" 사이에는 꽤 큰 차이가 있다.


</details>

---


<details>
<summary><strong>웹사이트를 여는 &quot;고작 몇 초&quot; 동안 일어나는 일</strong></summary>


웹사이트를 여는 것만으로도,  
① DNS로 IP 주소를 조회  
② 서버에 연결  
③ HTTPS로 안전한 통신 확립  
④ HTTP 요청 전송  
⑤ 서버가 처리  
⑥ DB나 API에서 데이터 획득  
⑦ HTML 등을 반환  
⑧ 브라우저가 화면을 렌더링  
몇 초의 이면에서 이 모든 게 움직이고 있어.  
이 메커니즘을 알면 웹이 재미있어져.


</details>

---


<details>
<summary><strong>주니어 개발자: “인증은 쉽다.”</strong></summary>


로그인 → JWT → 완료. 😎

프로덕션:

이제 리프레시 토큰 처리,  
토큰 로테이션,  
만료,  
로그아웃, 세션,  
CSRF,  
비밀번호 재설정,  
속도 제한…”

주니어:

“console.log로 남아 있었어야 했어.” 💀


</details>

---


<details>
<summary><strong>모든 마이크로서비스 개발자가 알아야 할 패턴들:</strong></summary>


Circuit Breaker (Resilience4j)  
→ 실패하는 서비스 호출 중지  
→ 빠르게 실패하고 우아하게 복구  
→ 상태: CLOSED → OPEN → HALF_OPEN

Retry with Exponential Backoff  
→ 실패했나? 기다린 후 재시도  
→ 매번 더 오래 기다림  
→ 지터 추가 — 썬더링 허드 방지

Bulkhead  
→ 실패 격리  
→ 서비스별 별도 스레드 풀  
→ 한 서비스 느려도 다른 서비스 영향 없음

Saga Pattern  
→ 락 없이 분산 트랜잭션  
→ 코레오그래피: 이벤트가 다음 단계 주도  
→ 오케스트레이션: 중앙 코디네이터

API Gateway Pattern  
→ 단일 진입점  
→ 인증, 속도 제한, 라우팅  
→ 클라이언트가 한 곳과만 소통

Service Discovery  
→ 서비스들이 스스로 등록  
→ 클라이언트가 동적으로 발견  
→ Eureka, Consul


</details>

---


<details>
<summary><strong>프로덕션에서 나타나는 상위 10개 API 설계 실수:</strong></summary>


1. POST/웹훅에 대한 멱등성 없음. 재시도가 하나의 작업을 2번의 청구로 만듦.
2. 모호한 오류 의미론. 모든 것이 400/500으로, 클라이언트가 재시도 vs 수정 여부를 결정할 수 없음.
3. 타임아웃 + 취소 누락. 클라이언트가 떠난 후에도 서버가 계속 작동하며, 큐가 녹음.
4. 버전 관리 계획 없음. 동일한 경로/스키마 아래에서 파괴적 변경 사항 배포.
5. 일관성 없는 페이지네이션. 한 엔드포인트에서는 오프셋, 다른 곳에서는 커서 사용, 불안정한 정렬로 인해 중복 발생.
6. 수다스러운 엔드포인트. API가 테이블을 미러링하므로 사용 사례가 아닌 페이지 렌더링에 12번의 왕복 필요.
7. 새는 추상화. 내부 ID/상태 머신 노출 후 클라이언트 깨뜨리지 않고 리팩토링 불가.
8. 나쁜 속도 제한. IP당만 적용, 토큰/테넌트당 없음, Retry-After와 함께 429 없음.
9. 약한 authZ 모델링. 핸들러당 역할 검사 분산, 리소스 수준 정책 없음, 권한 버그 발생 쉬움.
10. 낮은 관찰 가능성. 요청 ID 없음, 구조화된 오류 없음, 상태 코드 및 경로별 메트릭 없음


</details>

---


<!-- devtrack-draft-id: 7d8597e2-413a-450d-9403-1f692da2ba70 -->
<details>
<summary><strong>2026년 백엔드 엔지니어링의 90%는 이 10가지 개념을 마스터하는 데 달려 있습니다:</strong></summary>

1. 동시성 + 백프레셔  
    
    모든 큐, 스레드 풀, 컨슈머를 제한하세요; 작업을 드롭하는 것이 DB를 녹이는 것보다 종종 더 낫습니다.
    
2. 데이터 모델링 + 불변량  
    
    절대 깨져서는 안 되는 것(고유성, 단조성, 균형 잡힌 장부)을 적어 두고 데이터베이스에서 강제하세요, 분위기로 하지 말고요.
    
3. 멱등성 + 재시도  
    
    모든 네트워크 호출은 재시도될 것입니다; 멱등성 키와 중복 제거를 사용해 최소 한 번 전달이 이중 청구로 변하지 않게 하세요.
    
4. 일관성 트레이드오프  
    
    쓰기 후 읽기 vs 최종 일관성을 어디서 필요한지 아세요; 대부분의 장애는 나쁜 코드가 아니라 기대치 불일치 때문입니다.
    
5. 캐시 정확성  
    
    TTL은 전략이 아닙니다; 스탬피드, 네거티브 캐싱, 그리고 진실의 원천이 변경될 때 무효화를 처리하세요.
    
6. 배포 안전성  
    
    작은 롤아웃, 빠른 롤백, 기능 플래그가 영웅적 디버깅을 이깁니다; 스키마 변경에는 제로 다운타임 계획이 필요합니다.
    
7. 질문을 답하는 관찰 가능성  
    
    골든 시그널 플러스 요청 ID에 연결된 고-카디널리티 트레이스; 컨텍스트 없는 로그는 그냥 비싼 텍스트일 뿐입니다.
    
8. 프로덕션 디버깅  
    
    시간이 어디로 갔는지 증명하는 법을 배우세요: CPU vs IO vs 락 vs 네트워크; p95는 보통 하나의 핫 키나 하나의 느린 의존성 때문입니다.
    
9. 물어뜯는 보안 기본기  
    
    모든 경계에서 AuthZ 체크, 최소 권한 IAM, 시크릿 로테이션, 그리고 적대적 클라이언트를 가정하는 입력 검증.
    
10. 도구와 런북  
    
    반복 가능한 로컬 재현(docker, 시드 데이터), 한 명령어 배포, 그리고 새벽 2시에 확인할 것(대시보드, 쿼리, 킬 스위치)을 말하는 런북.

</details>

---

<!-- devtrack-draft-id: a3b42b7a-a363-4696-a063-9e44b344cee4 -->
<details>
<summary><strong>프로그래밍이 비전공자에게도 쉬워지는 방향으로 가면서 생기는 부작용</strong></summary>

컴파일러와 빌드 시스템을 전부 "사기"라고 칭하는 사람들이 많아짐.

누구는 코드 몇자, 몇줄만 바꾸면 바로 반영되서 화면에 뜨던데

여긴 왜 컴파일이니 빌드니 주접을 떨어요?

이런 사람들 겁나 많으심.

이런걸 용어로 핫-로딩(Hot-loading)이라고 부르는데 php/jsp/asp 계열에서 처음 도입되어 현대 웹 프레임워크에서는 기본으로 지원되고 있음.

문제는 핫로딩도 내부적으로는 엄연한 해석 과정(컴파일, 빌드에 해당하는 과정)이 있음에도 이런 과정이 시각적으로 굳이 안보여도 될 정도로 발전된 환경만 보다보니

이런 일련의 과정이 명시적으로 필요할 때가 오면 딴데는 안그런다며 사기꾼이라 칭하는 사람들이 많아졌음. 개발자는 당연히 당황스러움.

</details>

---

<!-- devtrack-draft-id: 63b56f07-12cf-40e1-989e-9e954977dbba -->
<details>
<summary><strong>내가 계속 보게 되는 상위 10개 API 설계 실수</strong></summary>

1) 버저닝 계획 부재. /v1을 영원히 유지하면서 동일한 경로 뒤에서 파괴적 변경을 수행.  
2) 쓰기 작업에 멱등성 없음. 재시도가 중복 주문, 청구, 티켓을 생성.  
3) 모호한 오류 모델. 무작위 200 응답에 오류 필드 포함, 안정적 코드 없음, 재시도 지침 없음.  
4) 내부 구조 노출. DB ID 노출, 테이블 같은 명명, 또는 계약이 되는 스택 트레이스.  
5) 수다스러운 엔드포인트. 테이블별 API 설계로 인해 모바일이 하나의 화면을 렌더링하기 위해 12번 호출.  
6) 페이지네이션 + 필터링 표준 부재. 커서 없음, 최대 제한 없음, 일관된 정렬 순서 없음.  
7) 약한 인증 경계. AuthN만 있고 AuthZ 없음, 스코프 없음, 테넌트 격리 테스트 없음.  
8) 타임아웃이나 백프레셔 없음. 클라이언트가 연결을 영원히 유지 가능, 서버가 slowloris 아래에서 녹음.  
9) 나쁜 일관성 의미론. 캐시/복제본과 함께 읽기-후-쓰기 가정, 문서 없음.  
10) 관찰 가능성 훅 부재. 요청 ID 없음, 구조화된 로그 없음, 경로별 지연/오류 메트릭 없음.

</details>

---

<!-- devtrack-draft-id: 708df592-df4d-4fac-8b70-cf2c9dc61b29 -->
<details>
<summary><strong>앱이 서버랑 대화하는 법? REST API 구조와 데이터 흐름 1분 정리</strong></summary>

날씨 앱은 어떻게 서버에서 데이터를 받아올까요? 프로그램끼리 대화하는 규칙, REST API를 식당 주문에 비유해 쉽게 설명합니다.

✔ ① 주소(URL) = 무엇을: /users, /users/7 같은 리소스  
✔ ② 메서드 = 어떻게: GET 보기 · POST 만들기 · PUT/PATCH 고치기 · DELETE 지우기  
✔ ③ 요청 흐름: 앱 → API 서버 → DB  
✔ ④ 응답: 상태 코드(200, 201, 404, 401, 500) + JSON  
✔ 무상태(Stateless): 서버는 기억하지 않으니 요청마다 토큰을 같이!  
주소로 무엇을, 메서드로 어떻게!

GET 보기, POST 같은 메서드를 식당 주문에 빗댄 설명이 입문자한테 딱 맞네요. 같은 GET 요청은 몇 번을 보내도 서버 데이터가 바뀌지 않는다는 점까지 알면 POST와의 차이가 훨씬 잘 와닿는 것 같아요.

</details>

---

<!-- devtrack-draft-id: cfa14365-abb2-46d9-b68b-da2ca68240bd -->
<details>
<summary><strong>모든 백엔드 개발자가 배워야 할 상위 10가지:</strong></summary>

☐ HTTP & REST API 설계  
☐ SQL & 데이터베이스 인덱싱  
☐ 인증 & 권한 부여  
☐ Redis를 사용한 캐싱  
☐ 동시성 & 경쟁 상태  
☐ 메시지 큐 & Kafka  
☐ 시스템 설계 & 확장성  
☐ Docker & 배포  
☐ 테스트 & 디버깅  
☐ 로깅, 모니터링 & 관찰 가능성

</details>

---


<!-- devtrack-draft-id: 6376dee6-bcbc-42f4-b521-e44f6767e864 -->
<details>
<summary><strong>모든 백엔드 엔지니어는 이 15개의 프로젝트를 최소 한 번은 구축해야 합니다.</strong></summary>

단순한 또 다른 CRUD 앱이 아닙니다. 후드 아래에서 실제로 무슨 일이 일어나고 있는지 이해하는 데 도움이 되는 프로젝트들입니다.

1. 분산 속도 제한기 — 토큰 버킷, 슬라이딩 윈도우, Redis 원자성 및 분산 조정 탐구.

2. 고병렬성 HTTP 서버 — TCP 소켓, 이벤트 루프, 비동기 I/O, 연결 처리 및 백프레셔 이해.

3. API 게이트웨이 — 리버스 프록시, 요청 라우팅, 로드 밸런싱, 인증 및 서킷 브레이커 학습.

4. 메시지 큐 (미니 카프카) — 프로듀서, 컨슈머, 파티셔닝, 확인 응답 및 전달 보장 이해.

5. 분산 작업 스케줄러 — 워커 풀, 재시도, 지수 백오프, 지연 작업 및 멱등성 구현.

6. 분산 캐시 — 캐시 제거, TTL, 캐시 무효화, 복제 및 캐시 스탬피드 방지 탐구.

7. WebSocket 서버 — 지속 연결 처리, 하트비트, 브로드캐스팅 및 수천 개의 동시 클라이언트 처리.

8. 데이터베이스 연결 풀 — 연결 수명 주기, 풀링, 자원 고갈, 타임아웃 및 병렬성 이해.

9. 미니 데이터베이스 / 스토리지 엔진 — 쓰기 전 로그, 인덱싱, B-트리 및 충돌 복구 구현.

10. 분산 키-값 저장소 — 일관성 해싱, 파티셔닝, 복제 및 장애 감지 탐구.

11. DNS 리졸버 — DNS 레코드, 재귀 해석, UDP/TCP, TTL 및 캐싱 이해.

12. 병렬 작업 스케줄러 — 스레드, 프로세스, 락, 동기화 및 워커 풀 작업.

13. 로그 집계 시스템 — 로그 수집, 버퍼링, 인덱싱, 검색 및 보존 구축.

14. 변경 데이터 캡처 (CDC) 시스템 — 데이터베이스 변경 캡처 및 이벤트 스트리밍, 순서 지정 및 체크포인트 탐구.

15. CLI 프로세스 모니터 — OS 프로세스, CPU 및 메모리 모니터링, 신호 및 자원 관리 이해.

진정한 학습은 이들을 처음부터 구축하고, 장애 시나리오를 테스트하며, 성능을 벤치마킹하고, 트레이드오프를 이해하는 데서 옵니다.


</details>

---

<!-- devtrack-draft-id: 67e001e6-d0a9-45d2-8005-ad7e5ebad887 -->
<details>
<summary><strong>많은 사람들이 AI Engineering을 공부하지만, 정말로 가장 중요한 백엔드 기초를 무시하고 있는 경우가 많아요.</strong></summary>

요즘 다들 Agent, RAG, MCP, 다양한 Skill을 연구하느라 바쁘고, 하루에 열 개 넘는 AI 애플리케이션을 구축하고 싶어 안달이 나 있죠.  

하지만 HTTP, API, 데이터베이스, 비동기 작업, 멱등성, 권한 제어, 로그 모니터링 같은 시스템의 신뢰성을 진짜 결정짓는 것들은 오히려 제대로 배우려는 사람이 거의 없어요.  

가장 간단한 예를 들어볼게요. 한 기업에 AI 고객 서비스 Agent를 만들어준다고 해요.  

사용자가 질문을 보내면, 먼저 HTTP 요청으로 API를 호출해야 해요. 시스템은 신원을 검증하고, 권한을 확인하며, 데이터를 검증하고, 동시에 속도 제한도 제대로 해야 하죠.  

다음으로 지식 베이스와 데이터베이스를 쿼리해야 하는데, 캐싱, 인덱싱, 페이징, 그리고 트랜잭션이 관련돼요.  

작업이 복잡하다면 Queue를 사용해 비동기로 처리하고, Timeout을 설정하며, Retry를 처리하고, 중복 실행으로 오류가 발생하지 않도록 보장해야 해요.  

결과가 나오면, Webhook으로 다른 비즈니스 시스템에 알리거나 WebSocket으로 프론트엔드에 실시간으로 푸시할 수도 있어요.  

마지막으로 Logging, Monitoring, Health Check를 통해 문제가 발생했을 때 원인을 파악할 수 있도록 해야 하죠.  

보세요, 아주 간단해 보이는 AI 고객 서비스 하나를 기업에 실제로 제공하려면, 뒤에서 이렇게 많은 엔지니어링 지식이 필요하다는 거예요.  

제가 기업 AI 프로젝트를 직접 해본 후로 느낀 점은, 대형 모델 API 호출이 시스템 전체에서 아주 작은 부분에 불과하다는 거예요.  

진짜 어려운 건 Agent가 질문을 답하는 게 아니라, 실제 비즈니스 환경에서 안정적이고, 제어 가능하며, 복구 가능하게 작업을 완수하는 거예요.  

이제 Codex나 Claude Code가 대량의 코드를 생성해 주지만, 코드가 실행된다고 해서 시스템이 프로덕션 환경의 신뢰성을 갖추는 건 아니에요.  

AI는 코드를 쓰는 문턱을 낮췄지만, 시스템을 이해하고 아키텍처를 판단하며, 배포 책임을 지는 중요성은 낮추지 못했어요.  

그래서 AI Engineer나 FDE를 목표로 하는 사람들에게는, 매일 새로운 프레임워크만 쫓아다닐 필요가 없다고 생각해요.  

HTTP, 데이터베이스, 비동기 작업, 멱등 재시도, 권한 보안, 배포 모니터링 같은 기초를 탄탄히 다진 다음, 실제 프로젝트 하나를 완벽하게 배포해 보세요.  

그러면 과거에 이상하게 느껴지던 Agent 오류들이, 사실 엔지니어링 방법으로 충분히 파악하고 해결할 수 있는 문제였다는 걸 알게 될 거예요.  

AI 엔지니어의 격차를 진짜 벌리는 건, 더 많은 모델을 호출하는 사람이 아니라, AI 시스템을 제대로 만들고 안정적으로 운영할 수 있는 사람이에요.  

</details>

---

<!-- devtrack-draft-id: 108af698-a0ad-4737-9bcd-4929c3c20c70 -->
<details>
<summary><strong>분산 속도 제한기를 만드는 방법.</strong></summary>

이것은 처음에는 간단해 보이지만 깊이 파고들수록 정말 흥미로워지는 백엔드 프로젝트 중 하나입니다. 아이디어는 간단합니다.  
주어진 시간 내에 사용자가 보낼 수 있는 요청 수를 제어하고 싶습니다.  

예를 들어, 사용자당 분당 100개의 요청입니다. 한도를 초과하면 "429 Too Many Requests" 응답을 반환합니다. 충분히 쉽죠.  

하지만 애플리케이션이 5개의 다른 서버에서 실행된다면 어떻게 될까요?  

각 서버가 자체 카운터를 유지한다면, 사용자는 다른 서버로 요청을 보내 한도를 쉽게 우회할 수 있습니다.  

이제 진짜 분산 시스템 문제가 됩니다.  

여기 만들면 되는 내용입니다:  

1. 토큰 버킷과 슬라이딩 윈도우 알고리즘을 구현하세요.  
2. 공유 요청 카운터를 유지하기 위해 Redis를 사용하세요.  
3. 레이스 컨디션 없이 동시 요청을 처리하세요.  
4. 원자적 Redis 작업을 위해 Lua 스크립트를 사용하세요.  
5. 사용자 ID, IP 주소, API 키를 기반으로 한 속도 제한을 지원하세요.  
6. 적절한 속도 제한 헤더와 429 응답을 반환하세요.  
7. Redis 장애를 처리하세요. 시스템이 오픈 실패(fail open)로 가야 할까요, 아니면 클로즈드 실패(fail closed)로 가야 할까요?  
8. 거부된 요청, 트래픽, 지연을 추적하기 위해 모니터링을 추가하세요.  
9. 여러 백엔드 인스턴스를 실행하기 위해 Docker를 사용하세요.  
10. 시스템이 과도한 트래픽 하에서 어떻게 동작하는지 테스트하세요.  

제가 사용하는 기술 스택은 다음과 같습니다:  
Node.js 또는 Go, Redis, Lua, Docker, PostgreSQL, Prometheus 및 Grafana.  

기본 버전이 작동하면, 이러한 챌린지를 시도해보세요:  

- 10,000개의 요청이 동시에 도착하면 어떻게 될까요?  
- 초당 수백만 개의 요청을 어떻게 처리할 건가요?  
- Redis가 다운되면 어떻게 할 건가요?  
- 여러 지역에서 일관된 속도 제한을 어떻게 유지할 건가요?  
- Redis를 단일 실패 지점으로 만드는 것을 어떻게 피할 건가요?  

이번에는 단순히 429 응답을 반환하는 또 다른 API를 만드는 것이 목표가 아닙니다. 여러 서버가 동시에 동일한 결정을 내려야 할 때, 일관성을 깨뜨리지 않고 무슨 일이 일어나는지 이해하는 것입니다.  

그곳에서 진짜 분산 시스템을 배울 수 있습니다.  

</details>

---

<!-- devtrack-draft-id: 47a1eb68-6bc3-408c-b2bb-141db52d55cb -->
<details>
<summary><strong>10 백엔드 프로젝트: 모든 백엔드 엔지니어를 꿈꾸는 사람이 시도해봐야 할 것들.</strong></summary>

또 다른 CRUD 앱이나 기본 URL 단축기 말고요. 백엔드 실력을 진짜로 밀어붙일 수 있는 프로젝트들을 말하는 거예요.  

1. 분산 레이트 리미터를 구축하세요.  
2. Redis 같은 인메모리 데이터베이스를 직접 만드세요.  
3. 재시도와 데드레터 큐가 있는 작업 큐를 구축하세요.  
4. 웹훅 전송 시스템을 구축하세요.  
5. Kafka의 미니 버전을 만드세요.  
6. 멀티 테넌트 SaaS 백엔드를 구축하세요.  
7. S3 같은 파일 스토리지 시스템을 직접 만드세요.  
8. 실시간 협업 편집 백엔드를 구축하세요.  
9. 멱등성과 거래 조정을 가진 결제 시스템을 구축하세요.  
10. Temporal 같은 워크플로우 엔진을 만드세요.  

이걸 만들면서 시스템 설계, 데이터베이스, 동시성, 분산 시스템, 캐싱, 장애 처리 등으로 손을 더럽히게 될 거예요.  

그냥 작동하게 하는 데만 집중하지 마세요.  

문제가 생기거나 트래픽이 증가하거나 여러 서비스가 실패할 때 무슨 일이 일어나는지 이해하려고 노력하세요.  

그게 진짜 백엔드 엔지니어링이 시작되는 지점이에요.  

</details>

---

<!-- devtrack-draft-id: 2df7e2a9-2c2b-49c4-ad41-581e1b0f5517 -->
<details>
<summary><strong>백엔드 엔지니어</strong></summary>

약한 엔지니어:  

- API 작성 방법을 안다  
- 데이터베이스 인덱스를 무작위로 추가한다  
- 속도가 느려지면 Redis를 사용한다  
- 더 많은 if-else 조건으로 버그를 수정한다  
- API가 느릴 때 데이터베이스를 탓한다  

강한 엔지니어:  

- 요청의 전체 생명주기를 이해함  
- 데이터베이스가 실제로 어떻게 작동하는지 앎  
- 확장성과 안정성을 위해 API를 설계함  
- 캐싱의 장단점을 이해함  
- 동시성과 경쟁 상태를 처리함  
- 실패가 발생하기 전에 미리 생각함  

API 작성 ≠ 백엔드 엔지니어링 이해.  

</details>

---

<!-- devtrack-draft-id: b09d1941-622c-4f84-8040-55a88f7ef244 -->
<details>
<summary><strong>풀 스택 엔지니어</strong></summary>

약한 엔지니어:  

- React와 Node.js를 안다  
- 프론트엔드를 백엔드 API에 연결한다  
- 모든 프로젝트에 MongoDB를 사용한다  
- 튜토리얼에서 인증 코드를 복사한다  
- UI가 깨지면 백엔드를 탓한다  
- API가 실패하면 프론트엔드를 탓한다  

강한 엔지니어:  

- 브라우저와 서버 내부 구조를 이해함  
- 깔끔한 API 계약을 설계함  
- 데이터베이스와 쿼리 최적화를 이해함  
- 인증과 권한 부여를 처리함  
- 캐싱과 성능 최적화를 알고 있음  
- 배포와 인프라를 이해함  
- 전체 스택에 걸쳐 문제를 디버깅함  

React + Node.js를 안다고 해서 ≠ 풀 스택 엔지니어인 것은 아님.  

</details>

---

<!-- devtrack-draft-id: 5e1a5488-7182-499b-aed9-eea6653d0636 -->
<details>
<summary><strong>데이터는 1건씩 가져와서 Java의 루프로 처리하고 있습니다</strong></summary>

신입의 코드를 보면서 가끔 마주치는 작성 방식입니다.  

예를 들어, 회원이 1만 명 있었다면  

- 먼저 회원을 전부 가져오고  
- 루프 안에서 1명씩 주문을 SQL로 가져가기  

결과적으로 SQL이 1만 번 이상 실행됩니다.  

테스트 데이터가 10건일 때는  
아무런 문제 없이 쌩쌩 돌아갑니다.  

하지만, 실제 운영 데이터로 돌리는 순간  
화면이 전혀 돌아오지 않게 됩니다.  

Java와 SQL은 각각 단독으로는 쓸 수 있는 사람이 많습니다.  

하지만, 실제 현장에서 요구되는 것은  

어디까지를 SQL로 하고, 어디부터를 Java로 할지의 판단입니다.  

- 한꺼번에 가져올 수 있는 것은 JOIN이나 IN으로 한꺼번에 가져오기  
- 데이터베이스가 잘하는 일은 데이터베이스에 맡기기  

Java도 SQL도 둘 다 이해하고 있을 때에야 보이는 문제가 있습니다.  

그래서 저는, 어느 한쪽이 아니라 둘 다 제대로 배워주었으면 합니다.  

</details>

---

<!-- devtrack-draft-id: 18565c64-94d6-4f23-8e25-8546ef632329 -->
<details>
<summary><strong>모든 개발자가 알아야 할 HTTP 메서드</strong></summary>

🟢 GET — 데이터 가져오기  
🟢 POST — 데이터 생성  
🟢 PUT — 데이터 교체  
🟢 PATCH — 데이터 업데이트  
🟢 DELETE — 데이터 제거  
🟡 HEAD — 헤더만 가져오기  
🟡 OPTIONS — 지원되는 메서드 확인  
🟡 TRACE — 진단 요청  
🟡 CONNECT — 터널 연결 설정  


</details>

---

<!-- devtrack-draft-id: a675fb9b-e65f-48ff-a227-a31bac54d1d0 -->
<details>
<summary><strong>백엔드 엔지니어링은 단순히 API를 작성하는 것을 넘어선다.</strong></summary>

수백만 명의 사용자가 애플리케이션에 접근하기 시작할 때 데이터베이스가 어떻게 확장되는지 이해해야 한다.  

이 6가지 개념을 마스터하라:  

1. 리더-팔로워 복제  
2. 멀티 리더 복제  
3. 리더리스 복제  
4. 일관된 해싱 & 가상 노드  
5. 파티셔닝 & 샤딩  
6. 핫 파티션 & 리밸런싱  

또한 복제 지연, 크로스-샤드 쿼리, 분산 트랜잭션, 그리고 2PC에 대해서도 이해해야 한다.  

실전 챌린지: 샤드당 3개의 복제본으로 5억 명의 사용자를 처리할 수 있는 데이터베이스를 설계하라.  

<a href="../assets/drafts/27292838-1121-46d7-8014-21af1fa911e0.png"><img src="../assets/drafts/27292838-1121-46d7-8014-21af1fa911e0.png" alt="image.png" width="600"></a>

</details>

---

<!-- devtrack-draft-id: 8a3dceeb-79ab-490f-b27d-f9f70611b513 -->
<details>
<summary><strong>모든 개발자가 알아야 할 중요한 백엔드 엔지니어링 주제:</strong></summary>

- HTTP & HTTPS  
- DNS, TCP & TLS  
- REST API 설계  
- 인증 & 권한 부여  
- JWT, OAuth & 세션  
- SQL & NoSQL 데이터베이스  
- 인덱싱 & 쿼리 최적화  
- 트랜잭션 & ACID  
- Redis & 캐싱  
- 로드 밸런싱  
- 리버스 프록시 & API 게이트웨이  
- 속도 제한  
- 메시지 큐 (Kafka & RabbitMQ)  
- 마이크로서비스 아키텍처  
- 이벤트 기반 아키텍처  
- 분산 시스템  
- CAP 정리  
- 데이터베이스 복제 & 샤딩  
- Docker & Kubernetes  
- CI/CD 파이프라인  
- 로깅 & 모니터링  
- 분산 추적  
- 장애 내성 & 높은 가용성  
- 시스템 설계 & 확장성  

API를 만드는 법만 배우지 마세요. 실제 프로덕션 트래픽에서 시스템이 어떻게 작동하는지 배우세요.  

</details>

---

<!-- devtrack-draft-id: 7895f34f-de1e-4181-a885-cfc1986af452 -->
<details>
<summary><strong>모든 개발자가 이해해야 할 고급 백엔드 엔지니어링 개념:</strong></summary>

- 동시성 & 병렬성  
- 멀티스레딩 & 멀티프로세싱  
- 이벤트 루프 & 논블로킹 I/O  
- 비동기 프로그래밍  
- 메모리 관리 & 가비지 컬렉션  
- 연결 풀링  
- 데이터베이스 잠금 & 데드락  
- 낙관적 & 비관적 잠금  
- 멱등성 & 재시도 메커니즘  
- 서킷 브레이커 패턴  
- 벌크헤드 패턴  
- 백프레셔 & 속도 제어  
- WebSockets & 서버-전송 이벤트  
- 웹훅 & 이벤트 처리  
- 백그라운드 작업 & 작업 스케줄링  
- 데이터베이스 격리 수준  
- 캐시 무효화 전략  
- 일관된 해싱  
- 리더 선출 & 합의 알고리즘  
- 최종 일관성  
- 사가 패턴 & 분산 트랜잭션  
- 서비스 디스커버리  
- 제로-다운타임 배포  
- 블루-그린 & 카나리 배포  
- 인프라스트럭처 as 코드  
- 시크릿 관리  
- 성능 프로파일링 & 벤치마킹  

백엔드 코드를 작성하는 법만 배우지 마세요. 동시성, 장애, 성능 병목 현상, 그리고 프로덕션 시스템을 대규모로 안정적으로 유지하는 엔지니어링 결정들을 이해하세요.  

</details>

---

<!-- devtrack-draft-id: f38f735b-d28b-4883-9458-305484239536 -->
<details>
<summary><strong>2030년 개발자 스킬, 내 솔직한 생각:</strong></summary>

🔴 저렴해짐 (AI가 이미 잘함)  
• CRUD API 작성  
• 기본 SQL 쿼리  
• 디자인을 HTML/CSS로 구현  
• 보일러플레이트 단위 테스트  

🟠 여전히 필요하지만 변화 중  
• 코드 리뷰  
• 시스템 설계  
• 프로덕션 디버깅  
• 명확한 스펙 작성  

🟢 골드 레벨로 도약하기  

• 코드를 작성하기 전에 비즈니스 문제를 이해하기  
• 아무도 완전히 작성하지 않은 시스템 디버깅 (AI + 3명의 주니어 + 2년)  
• 데이터 품질과 평가: "AI가 옳은지 어떻게 알 수 있을까?"  
• 보안과 신뢰성  
• 비기술자들에게 트레이드오프 설명하기  

AI는 코드를 작성하는 것을 저렴하게 만듭니다.  
하지만 무엇을 만들어야 할지 아는 것은 비싸게 만듭니다.  

</details>

---

<!-- devtrack-draft-id: 85141cd2-95d1-45b2-80ba-3d2246cd2baf -->
<details>
<summary><strong>대부분의 API 백엔드는 Go와 SQLite만으로도 고병렬성을 충분히 견딜 수 있습니다. </strong></summary>

심지어 1G 메모리 작은 머신에 넣어도 전혀 문제가 없죠. PG나 Redis, Docker 같은 무거운 장비는 아예 필요 없습니다.  

실제 테스트해본 결과, 순수 Go와 임베디드 SQLite로 컴파일한 단일 실행 파일은 15MB 정도밖에 안 되고, 실행 시 상주 메모리도 15MB 수준입니다. 외부 미들웨어 하나 없이 설치하지 않아도, 1C1G 작은 머신 한 대가 3000개 이상의 병렬 장기 연결을 바로 버텨냅니다.  

전통적인 방법은 데이터베이스를 독립적으로 배포합니다. 심지어 같은 머신에 올려놓더라도, 프로그램이 데이터를 조회할 때마다 요청을 패키징해서 보내고 데이터베이스가 계산 끝나면 다시 받아오는 식이죠. 느리다고 불평하다가 Redis 한 층 더 씌우고, 캐시 일관성과 연결 풀 등의 골치 아픈 문제까지 싹 들여옵니다.  

SQLite는 Go 프로그램 안에 직접 내장되어 있어서, 라이브러리 조회가 로컬 메모리를 바로 읽는 것과 같습니다. 단일 쿼리조차 수십 마이크로초밖에 안 걸리고, 프론트엔드 페이지나 데이터베이스 스크립트까지 이 하나의 파일에 함께 빌드할 수 있어요. 서버에 던져놓고 바로 실행됩니다.  

SQLite의 병렬 쓰기 잠금 데드락을 피하는 핵심은 읽기와 쓰기를 독립된 두 연결로 분리하는 겁니다. 읽기는 병렬성을 풀어주고, 쓰기는 단일 라인으로 대기열을 만들어 서로 잠금을 뺏지 않게 합니다. 구성, 라우팅, 속도 제한, 잔액 사전 차감 같은 고빈도 작업은 Go 프로세스 메모리 안에서 직접 처리해서 하드디스크를 뚫지 않습니다.  

디스크에 저장해야 할 청구서나 로그는 메모리 큐에 넣어 15밀리초마다 모아서 한 번에 패키징해서 씁니다. 초당 수천에서 수만 건의 산발적 쓰기를 수십 번의 커밋으로 압축하니 하드디스크 부하가 아주 작아요.  

단일 머신 하드디스크가 고장 나서 데이터가 날아갈까 봐 걱정되시나요? 백그라운드에 가벼운 동기화 도구 Litestream을 걸어두면, 10초마다 증분 변화를 Cloudflare R2 객체 스토리지로 전송합니다. 한 달에 26만 번 미만의 쓰기는 무료 한도 안에 들어갑니다.  

머신이 고장 나더라도 새 1C1G 서버를 열고 한 줄 복구 명령어만 실행하면 5분 만에 똑같이 복구됩니다.  

만약 비즈니스가 이미 다중 머신 다중 활성, 여러 노드가 동시에 메인 라이브러리에 쓰기, 또는 초당 수천 번의 강제 동기 즉시 디스킹 쓰기, 혹은 단일 라이브러리 데이터가 수백 G로 쌓이고 전체 텍스트 검색이나 벡터 검색에 심하게 의존한다면, 최선의 관행은 여전히 클러스터를 올리고 독립 PostgreSQL에 Redis를 더하는 겁니다.  

하지만 대부분의 개인 제품, SaaS, 내부 시스템, API 서비스는 출시부터 안정적으로 돈을 벌 때까지 그 단계에 도달하지 않습니다.  

이 스키마를 바로 써보고 싶다면, 아래 프롬프트를 AI에게 던지기만 하세요. 그대로 따라 만들 수 있습니다.  

원시 Go + 정적 컴파일 SQLite를 사용해 단일 머신 고병렬 API 백엔드 뼈대를 설계하고 구현해주세요. 다음 아키텍처 요구사항을 엄격히 준수하세요:  

- 외부 미들웨어 제로, ORM 제로. Docker, PostgreSQL, Redis에 의존하지 말기. embed.FS로 프론트엔드 정적 리소스와 SQL 마이그레이션 스크립트를 단일 바이너리 파일에 패키징하고, systemd 배포 구성을 제공하세요.  
- 데이터베이스 계층에서 ReadDB와 WriteDB 두 개의 연결 풀을 명시적으로 분리: 하위 레벨에서 PRAGMA journal_mode = WAL, PRAGMA synchronous = NORMAL, PRAGMA mmap_size = 134217728, PRAGMA cache_size = -32000 활성화.  
- ReadDB 연결 문자열에 mode=ro&_query_only=on 강제 추가, 병렬 읽기를 위해 4~6개 연결 설정. WriteDB는 SetMaxOpenConns(1) 잠금 후 _txlock=immediate 설정, 동시에 Go 레벨에서 sync.Mutex로 쓰기를 직렬화해 SQLITE_BUSY 방지.  
- 핫 패스 메모리화: 구성 스냅샷, 라우팅 상태, 속도 제한 카운트, 사용자 잔액이나 할당량 사전 차감 등 고빈도 읽쓰기는 모두 Go 프로세스 메모리에 넣기. atomic과 계정별 세밀한 잠금으로 병렬 제어, 디스크 관통 안 함.  
- 비동기 그룹 커밋 디스킹: 용량 8192의 버퍼付き 채널로 요금 차감, 로그 등 쓰기 이벤트를 수신. 백그라운드 단일 쓰기 코루틴이 15ms마다 또는 64건 모이면 하나로 합쳐 SQLite 트랜잭션으로 배치 커밋. 우아한 종료 구현, 종료 전 Drain으로 큐 비우기 해서 데이터 손실 방지.  
- 재해 복구 구성: Litestream 설정 파일(10초마다 증분 동기화 Cloudflare R2로)과 원클릭 restore 복구 스크립트 생성. 애플리케이션 데이터베이스 초기화 시 PRAGMA wal_autocheckpoint = 0 명시 설정 필수, WAL 체크포인트 제어를 Litestream에 완전히 넘겨 증분 동기화 체인 단절 방지.  

매우 동의. 부하도 낮고 cpu 자원 소모도 적은데 괜히 쪼개고 복잡도 늘리고 그러는 것보단 낫다. 대충 하자는 것과는 다른 이야기임.  

</details>

---

<!-- devtrack-draft-id: e0b60256-abab-411c-85e6-63e49d2c94ee -->
<details>
<summary><strong>모든 소프트웨어 엔지니어가 알아야 할 백엔드 아키텍처 10가지</strong></summary>

1. 모놀리식 아키텍처  
    
    애플리케이션의 모든 구성 요소를 하나의 단위로 묶어 배포합니다.
    
    가장 적합한 경우: 스타트업, MVP, 소규모 애플리케이션.
    
    자료: https://microservices.io/patterns/monolithic.html
    
2. 모듈형 모놀리스  
    
    배포 가능한 단일 애플리케이션을 독립적이고 명확하게 정의된 비즈니스 모듈로 나눕니다.
    
    가장 적합한 경우: 분산 시스템의 복잡성 없이 성장하는 애플리케이션.
    
    자료: https://github.com/kgrzybek/modular-monolith-with-ddd
    
3. 마이크로서비스 아키텍처  
    
    비즈니스 역량을 중심으로 구성되며, 독립적이고 느슨하게 결합된 서비스들로 이루어집니다.
    
    가장 적합한 경우: 독립적인 확장과 배포가 필요한 대규모 플랫폼.
    
    자료: https://microservices.io/patterns/
    
4. 이벤트 기반 아키텍처  
    
    구성 요소가 이벤트를 생성하고 소비하며 비동기적으로 통신합니다.
    
    가장 적합한 경우: 실시간 처리, 알림, 분산 워크플로.
    
    자료: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven
    
5. 서버리스 아키텍처  
    
    애플리케이션 로직이 관리형 온디맨드 인프라에서 실행되며, 기반 서버를 직접 관리하지 않습니다.
    
    가장 적합한 경우: 변동성이 큰 워크로드, 자동화, 이벤트 처리.
    
    자료: https://serverlessland.com
    
6. 계층형 아키텍처  
    
    애플리케이션 로직을 프레젠테이션, 비즈니스, 데이터 접근, 영속성 계층으로 분리합니다.
    
    가장 적합한 경우: 전통적인 엔터프라이즈 애플리케이션.
    
    자료: https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier
    
7. 헥사고날 아키텍처  
    
    포트와 어댑터를 사용해 비즈니스 로직을 외부 의존성으로부터 분리합니다.
    
    가장 적합한 경우: 유지보수와 테스트가 용이하고 느슨하게 결합된 애플리케이션.
    
    자료: https://alistair.cockburn.us/hexagonal-architecture/
    
8. 클린 아키텍처  
    
    의존성이 안쪽을 향하도록 비즈니스 규칙을 중심으로 소프트웨어를 구성합니다.
    
    가장 적합한 경우: 복잡하고 장기적으로 운영되는 비즈니스 애플리케이션.
    
    자료: https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html
    
9. CQRS 아키텍처  
    
    서로 다른 모델을 사용해 읽기 작업과 쓰기 작업을 분리합니다.
    
    가장 적합한 경우: 읽기와 쓰기의 워크로드 비중이 비대칭인 시스템.
    
    자료: https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs
    
10. 이벤트 소싱  
    
    현재 상태만 저장하는 대신, 상태 변경을 불변의 이벤트 시퀀스로 저장합니다.
    
    가장 적합한 경우: 금융 시스템, 감사, 과거 상태 재구성.
    

추가 학습 자료:  

- 시스템 설계 입문서 - http://github.com/donnemartin/system-design-primer  
- Azure 아키텍처 센터 - http://learn.microsoft.com/en-us/azure/architecture/  
- AWS 빌더 라이브러리 - http://aws.amazon.com/builders-library/  
- 아키텍처 패턴 - http://martinfowler.com  
- 분산 시스템 - http://pdos.csail.mit.edu/6.824/  

좋은 엔지니어는 아키텍처 패턴을 알고 있습니다.  

훌륭한 엔지니어는 언제 사용하고, 언제 조합하고, 언제 피해야 하는지 알고 있습니다.  

과도하게 설계하지 마세요. 유행이 아닌 요구사항에 맞춰 구축하세요.  

</details>

---

<!-- devtrack-draft-id: ed8521f5-cd5c-4e12-a67e-d7a43a4cc582 -->
<details>
<summary><strong>학습 자료를 활용해 만들어 볼 백엔드 엔지니어링 프로젝트 10가지.</strong></summary>

기본적인 CRUD 애플리케이션 만드는 건 그만하세요. 진짜 엔지니어링을 배울 수 있는 시스템을 만들기 시작하세요.  

1. URL 단축기  
배울 내용: 해싱, Redis, 데이터베이스 인덱싱, 리다이렉션, 수평 확장.  
자료: http://github.com/donnemartin/system-design-primer  

2. 분산 속도 제한기  
배울 내용: 토큰 버킷, 슬라이딩 윈도우, Redis, 원자적 연산, Lua 스크립팅.  
자료: http://redis.io/learn  

3. 실시간 채팅 시스템  
배울 내용: WebSockets, 접속 상태 관리, Pub/Sub, 메시지 영속성, 전달 보장.  
자료: http://socket.io/docs/v4/  

4. 결제 처리 시스템  
배울 내용: 멱등성, 웹훅, 트랜잭션 관리, 대사, 장애 복구.  
자료: http://docs.stripe.com  

5. 분산 알림 서비스  
배울 내용: 메시지 큐, 이벤트 집계, 푸시 알림, 재시도, 아웃박스 패턴.  
자료: http://microservices.io/patterns/  

6. 직접 만드는 데이터베이스 엔진  
배울 내용: B-트리, LSM 트리, WAL, 버퍼 풀, 인덱싱, 스토리지 엔진.  
자료: http://cstack.github.io/db_tutorial/  

7. 분산 작업 스케줄러  
배울 내용: 워커 풀, 분산 락, 우선순위 큐, 스케줄링, 내결함성.  
자료: http://temporal.io  

8. API 게이트웨이  
배울 내용: 요청 라우팅, 인증, 속도 제한, 로드 밸런싱, 서킷 브레이커.  
자료: http://envoyproxy.io/docs/  

9. 직접 만드는 메시지 브로커  
배울 내용: TCP 소켓, 메시지 영속성, 확인 응답, Pub/Sub, 컨슈머 그룹.  
자료: http://kafka.apache.org/documentation/  

10. 컨테이너 런타임  
배울 내용: Linux 네임스페이스, cgroups, 프로세스 격리, 파일 시스템, OCI 명세.  
자료: http://github.com/opencontainers/runtime-spec  

이 프로젝트들을 단순히 만드는 데 그치지 마세요.  

→ 아키텍처 문서를 작성하세요.  
→ 처리량과 지연 시간을 벤치마크하세요.  
→ 운영 환경의 장애를 시뮬레이션하세요.  
→ 관측 가능성을 구현하세요.  
→ 엔지니어링 상의 트레이드오프를 문서화하세요.  
→ 모든 것을 GitHub에 공개하세요.  

</details>

---

<!-- devtrack-draft-id: 989dd216-8e7f-4166-a967-b7191b4a34b9 -->
<details>
<summary><strong>Spring Boot에 내장된 Tomcat을 바꿀 수 있나요?</strong></summary>

Jetty나 Undertow로 바꿀 수 있습니다. 차이는 못 느꼈습니다.  

"차이를 느끼지 못했다"는 게 사실 꽤 정상적인 일이에요. 대부분의 비즈니스 병목 현상은 데이터베이스와 다운스트림 호출에서 발생하고, Web 컨테이너에서는 발생하지 않거든요.  

어떻게 바꾸나:  

① spring-boot-starter-web 의존성에서 spring-boot-starter-tomcat을 exclude 처리하세요.  

② spring-boot-starter-jetty나 spring-boot-starter-undertow를 도입하세요. Spring Boot가 자동으로 새로운 컨테이너를 조립해줄 거예요.  

어떻게 선택하나:  

① Tomcat: 기본 옵션, 생태계가 가장 성숙하고 대부분의 시나리오에서 충분히 쓸모 있어요.  

② Jetty, Undertow: 더 가벼워서 메모리 사용량과 장기 연결 성능 비교에 자주 사용돼요. 버전 주의하세요. Spring Boot 4에서는 Undertow를 더 이상 지원하지 않으니, 바꾸기 전에 호환성부터 확인하세요.  

컨테이너를 바꾸기 전에, 먼저 파라미터를 조정하는 게 더 가치 있어요. 예를 들어 server.tomcat.threads.max(기본값 200), 연결 수, 타임아웃 등을 조정하고, 압축 테스트 데이터를 통해 말하세요.  

tomcat starter를 제외하고 jetty나 undertow starter를 도입하면 돼요. 하지만 컨테이너를 바꿀 때는 압축 테스트 데이터로 뒷받침해야 하고, 대부분의 경우 스레드 수와 타임아웃을 잘 조정하는 게 컨테이너를 바꾸는 것보다 더 큰 이득을 가져다줘요.  

</details>

---

<!-- devtrack-draft-id: 0aa7bde6-8430-407a-ac82-03ece743b38c -->
<details>
<summary><strong>CORS - 교차 출처 리소스 공유</strong></summary>

CORS는 브라우저가 한 출처에서 실행 중인 JavaScript가 다른 출처의 리소스에 접근하는 것을 허용할지 제어합니다.  

출처는 다음 세 가지로 구성됩니다:  

- 프로토콜 (HTTP/HTTPS)  
- 도메인 (호스트 이름)  
- 포트  

예를 들어:  

- http://localhost:3000  
- http://localhost:8080  

포트가 다르기 때문에 이들은 서로 다른 출처입니다.  

이제 React 애플리케이션이 다음과 같은 요청을 한다고 가정해 봅시다:  

```jsx
fetch("http://localhost:8080/api/users");
```

하지만 백엔드가 CORS를 통해 이 교차 출처 접근을 허용하지 않으면, 브라우저는 JavaScript가 응답에 접근하는 것을 차단합니다.  

다음과 같은 오류가 표시될 수 있습니다:  

'http://localhost:3000' 출처에서  
'http://localhost:8080/api/users'에 대한 fetch 접근이 CORS 정책에 의해 차단되었습니다.  

Spring Boot 백엔드에서 이를 어떻게 해결할까요?  
CORS를 구성할 수 있습니다:  

```jsx
@Configuration

public class CorsConfig {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            
@Override

            public void addCorsMappings(
                    CorsRegistry registry) {

                registry.addMapping("/api/**")
                    .allowedOrigins(
                        "http://localhost:3000")
                    .allowedMethods(
                        "GET", "POST", "PUT", "DELETE");
            }
        };
    }
}
```

여기서 allowedOrigins()는 http://localhost:3000에서 오는 요청을 허용하도록 Spring에 지시합니다.  

Spring은 CORS 응답 헤더를 처리하고 다음과 같은 헤더를 보냅니다:  

```jsx
Access-Control-Allow-Origin: http://localhost:3000
```

이제 브라우저는 이 헤더를 확인하고, 프론트엔드 출처가 허용된 것을 확인한 뒤 JavaScript가 응답에 접근하도록 허용합니다.  

CORS가 바로 이렇게 작동합니다!  

</details>

---

<!-- devtrack-draft-id: cd7e49e8-9c69-406b-9d24-7b3dcbbbb476 -->
<details>
<summary><strong>AI 코딩이 유행할수록, 백엔드 엔지니어링의 기초가 얼마나 과소평가되고 있는지 더 절실히 느낀다.</strong></summary>

많은 사람이 Claude Code나 Codex만 있으면 코드를 빠르게 생성할 수 있으니 전통적인 소프트웨어 엔지니어링을 깊이 배울 필요가 없다고 생각한다.  

하지만 에이전트, RAG, 기업용 AI 애플리케이션을 만들면서, 데모를 만드는 것과 실제로 쓸 수 있는 프로덕션급 시스템을 납품하는 것은 완전히 다른 일이라는 점을 점점 더 깨닫게 됐다.  

훌륭한 백엔드 엔지니어는 다음 열 가지 영역의 역량을 갖춰야 한다.  

- 백엔드 기초: HTTP, 클라이언트와 서버 아키텍처, 요청과 응답의 전체 생명주기를 이해한다.  
- 프로그래밍 언어: 다섯 가지 언어를 대충 배우는 대신 한 가지 언어를 깊이 마스터한다.  
- API 설계: REST, GraphQL, gRPC와 인터페이스 명세를 이해한다.  
- 데이터베이스: 인덱스, 트랜잭션, 데이터 모델링, 쿼리 최적화를 이해한다.  
- 보안 메커니즘: 인증, 권한 제어, OAuth, 데이터 암호화.  
- 시스템 설계: 서비스 분리, 로드 밸런싱, 확장성, 고가용성.  
- 캐싱과 성능: Redis, 캐시 일관성, 성능 병목 지점 파악.  
- 비동기 처리: 메시지 큐, 백그라운드 작업, 멱등성, 실패 시 재시도.  
- 테스트와 디버깅: 단위 테스트, 통합 테스트, 로그와 관측 가능성.  
- 배포와 운영: Docker, CI/CD, 클라우드 서비스, 프로덕션 환경 관리.  

이런 것들은 전통적으로 보이지만, 거의 모든 항목이 오늘날의 AI 엔지니어링에서 대응하는 활용 사례를 찾을 수 있다.  

예를 들어 기업용 에이전트를 구축한다고 하자.  

- 모델 호출이 타임아웃되면 어떻게 해야 할까?  
- 도구가 중복 실행되어 비즈니스 데이터가 중복 기록되면 어떻게 해야 할까?  
- 오래 실행되는 작업의 상태를 어떻게 저장하고 실행을 재개할까?  
- 여러 사용자가 동시에 모델을 호출할 때 동시성, 지연 시간, 비용을 어떻게 제어할까?  
- 서로 다른 사용자의 지식 베이스에서 권한을 어떻게 격리할까?  
- RAG 응답에 문제가 생겼을 때, 검색, 재순위화, 컨텍스트 구성, 모델 생성 중 어느 단계에서 문제가 생겼는지 어떻게 판단할까?  

이런 문제는 더 강력한 모델로 바꾸거나 더 긴 프롬프트를 쓴다고 해결되지 않는다.  

본질적으로 여전히 소프트웨어 엔지니어링의 문제다.  

AI 엔지니어나 FDE가 되고 싶은 사람에게 가장 효과적인 학습 경로는 새로운 에이전트 프레임워크를 계속 쫓는 것이 아니라, 백엔드 언어 하나를 정하고 API, 데이터베이스, 비동기 작업, 상태 관리, 시스템 배포부터 평가와 모니터링까지 실제 시스템을 온전히 구축하는 것이라고 생각한다.  

그런 다음 실제 비즈니스 요구와 장애가 밑바닥 원리를 이해하도록 자신을 몰아붙이게 하라.  

AI는 코드 작성의 진입 장벽을 낮출 수 있지만, 시스템의 복잡성을 자동으로 없애지는 않는다.  

코드 생성이 점점 더 저렴해질수록 아키텍처 판단, 장애 지점 파악, 기술적 트레이드오프, 엔지니어링 납품 역량은 오히려 더 중요해질 것이다.  

앞으로 진짜 경쟁력 있는 엔지니어는 코드를 가장 빨리 쓰는 사람이 아니라, 코드를 어떻게 써야 하는지, 왜 그렇게 써야 하는지, 그리고 시스템에 문제가 생겼을 때 어떻게 해결해야 하는지 가장 잘 아는 사람일 것이다.  

</details>

---

---

<!-- devtrack-draft-id: b72e481f-1784-4824-a820-1c3789e9c7e4 -->
<details>
<summary><strong>백엔드 엔지니어링의 90%는 이 10가지 개념을 마스터하는 데 달려 있습니다:</strong></summary>

1) 멱등성 + 재시도
네트워크는 실패합니다. 클라이언트가 POST를 재시도하면 멱등성 키, 중복 제거 테이블, 안전한 부수 효과가 필요합니다.

2) 실제 제약을 반영한 데이터 모델링
먼저 불변 조건(유니크, NOT NULL, FK)을 정하세요. 스키마 드리프트와 느슨한 제약은 조용한 데이터 손상으로 이어집니다.

3) 큐, 백프레셔, 부하 차단
비동기는 마법이 아닙니다. DB가 큐가 되기 전에 최대 처리 중 요청 수, 상한이 있는 큐, 타임아웃, 드롭 정책을 설정하세요.

4) 일관성과 가용성의 트레이드오프
읽기 후 쓰기 일관성이 필요한 때, 최종 일관성으로 충분한 때, 그리고 진실의 원천을 어디에 둘지 알아야 합니다.

5) 지연 시간 예산과 꼬리 지연 특성
p50은 거짓말을 합니다. 홉별 p95/p99를 추적하고, 무제한 팬아웃을 없애고, 배치 처리와 제한으로 N+1을 억제하세요.

6) 안전한 배포와 마이그레이션 규율
확장/축소, 필요 시 이중 읽기/쓰기, 기능 플래그, 빠른 롤백 경로는 자정 핫픽스보다 낫습니다.

7) 무엇이 아니라 왜인지를 답하는 관측 가능성
요청 ID가 있는 구조화 로그, RED/USE 메트릭, 그리고 10k줄의 노이즈가 아니라 느린 스팬을 보여주는 트레이스.

8) 프로덕션 도구로 디버깅하기
플레임 그래프, 스레드 덤프, 쿼리 플랜, 패킷 캡처를 읽는 법을 배우세요. 대부분의 장애는 잘못된 가정 하나에서 비롯됩니다.

9) 실제로 타격을 주는 보안 기본기
데이터 계층의 인가 검사, 시크릿 로테이션, 최소 권한, 메타데이터 엔드포인트 주변의 SSRF 보호.

10) 설계의 1급 입력으로서의 비용과 용량
커넥션 풀, TTL이 있는 캐싱, 이그레스 요금, 스토리지 성장 곡선. 느린 누수는 보통 비싼 누수입니다.

</details>

---

<!-- devtrack-draft-id: e4e74f9e-b212-42ac-950f-dc4500de53d2 -->
<details>
<summary><strong>더 나은 백엔드를 위한 마법의 단어들</strong></summary>

- **effect-ts:** 타입 안전 에러 처리, 구조적 동시성, 안전한 자원 관리를 제공하는 TypeScript 애플리케이션 프레임워크·라이브러리입니다.
- **감사 로그:** 시스템 내 주요 행위·접근·변경 이력을 추적 및 검증할 수 있도록 시간순으로 기록한 데이터입니다.
- **로컬 우선:** 네트워크 연결 여부와 무관하게 사용자 기기의 로컬 저장소를 기본 데이터 소스로 삼고 백그라운드에서 동기화하는 소프트웨어 아키텍처 방식입니다.
- **클라우드플레어:** 전 세계 엣지 네트워크 기반으로 CDN, 보안(WAF·DDoS 방어), DNS, 서버리스 컴퓨팅 및 스토리지 서비스를 제공하는 인프라 플랫폼입니다.
- **피처 플래그:** 코드 재배포 없이 설정 값 전환만으로 특정 기능의 노출 여부나 동작을 런타임에 제어하는 기법입니다.
- **관측 가능성:** 시스템이 외부로 방출하는 로그, 메트릭, 트레이스 데이터를 통해 내부 상태를 추론하고 원인을 분석할 수 있는 성질입니다.
- **컨텍스트 레이어:** 실행 주체, 요청 환경, 세션·도메인 상태 등 연산이나 모델 추론에 필요한 맥락 정보를 구조화해 전달·관리하는 계층입니다.
- **이벤트 소싱:** 현재 상태를 직접 덮어쓰는 대신 상태 변화를 유발한 불변 이벤트 시퀀스를 저장하고 이를 재생해 상태를 도출하는 패턴입니다.
- **인증 vs 인가:** 인증은 '누구인지 신원을 확인하는 과정'이고, 인가는 '확인된 신원이 어떤 자원에 접근·행위할 권한이 있는지 결정하는 과정'입니다.
- **듀러블 오브젝트:** Cloudflare 환경에서 전역적으로 고유한 단일 스레드 연산 인스턴스와 영속 스토리지를 결합해 상태 저장형 워크로드를 처리하는 컴포넌트입니다.
- **카오스 엔지니어링:** 시스템의 회복탄력성을 검증하기 위해 운영 환경 또는 유사 환경에 의도적으로 장애·지연 등의 변수를 주입해 실험하는 방법론입니다.
- **이상 탐지:** 정상 동작·분포 패턴에서 크게 벗어난 데이터 포인트, 시계열 추이, 행위 이상을 식별하는 기법입니다.
- **개인정보/비밀정보 마스킹:** 이름·주민등록번호·API 키·토큰 같은 민감 정보를 노출·저장·전송 전에 치환, 암호화, 익명화 또는 숨김 처리해 유출을 막는 기법입니다.
- **스키마 버전 관리:** 데이터 구조나 API 계약의 변경 이력을 버전으로 추적하고 하위 호환성 및 마이그레이션 규칙을 통제하는 방식입니다.
- **DB 쿼리 배치 처리:** 다수의 개별 데이터베이스 읽기·쓰기 연산을 묶어 왕복 횟수와 트랜잭션 오버헤드를 줄이는 실행 최적화 기법입니다.
- **명시적 상태 머신:** 유한한 상태 집합, 상태 간 전이 조건, 전이 시 수행할 액션을 규칙으로 고정해 예측 불가능한 상태 꼬임을 방지하는 모델링 방식입니다.
- **조합 가능한 기본 요소:** 명확한 단일 책임을 가지며 서로 결합해 더 큰 기능이나 워크플로를 구성할 수 있도록 설계된 최소 단위의 추상화·모듈입니다.
- **워크플로 오케스트레이션:** 여러 서비스·작업·에이전트 단계의 실행 순서, 분기, 재시도, 보상 트랜잭션, 상태를 중앙에서 조율·관리하는 방식입니다.
- **컨트롤 플레인 vs 데이터 플레인:** 컨트롤 플레인은 라우팅·정책·스케줄링·설정 등 '제어와 조율'을 담당하고, 데이터 플레인은 실제 트래픽·요청·데이터 패킷의 '전달과 처리'를 담당합니다.
- **I/O 바운드 vs 컴퓨트 바운드:** I/O 바운드는 디스크·네트워크·DB 대기 시간(I/O)이 성능 병목인 작업이고, 컴퓨트 바운드는 CPU·GPU 연산량(연산 처리 속도)이 성능 병목인 작업입니다.

</details>

---
<!-- devtrack-draft-id: 67f020a7-05f6-4b00-9758-4caf20f440c5 -->
<details>
<summary><strong>이 백엔드 프로젝트 10개를 만들 수 있다면  바로 채용됩니다.</strong></summary>

1. 분산 속도 제한기
구현: Redis + Lua로 토큰 버킷을 구현하고, 동시 요청 1만 건 상황에서 테스트합니다.  
→ 보여주는 것: 미들웨어만이 아니라 경쟁 상태도 이해한다는 점

2. LSM 트리 기반 키-값 저장소
구현: WAL, 메모리 테이블, SSTable, 컴팩션을 구현합니다. 쓰기 도중 프로세스를 죽여도 데이터가 손실되지 않아야 합니다.  
→ 보여주는 것: 데이터베이스가 디스크에서 무엇을 하는지 안다는 점

3. 처음부터 구현하는 Raft
구현: 네트워크 분할과 장애가 발생해도 정상 동작하는 리더 선출과 로그 복제를 구현합니다.  
→ 보여주는 것: 분산 상태를 논리적으로 추론할 수 있다는 점

4. 트랜잭션 아웃박스
구현: 장애가 발생해도 이벤트가 손실되거나 중복되지 않도록 Postgres → Kafka 연동을 구현합니다.  
→ 보여주는 것: 이중 쓰기 문제를 해결해 봤다는 점

5. Postgres 작업 큐
구현: 재시도, 백오프, 데드레터 큐가 포함된 SKIP LOCKED 큐를 구현합니다.  
→ 보여주는 것: 언제 Kafka가 필요 없는지 안다는 점

6. 무중단 마이그레이션
구현: 실제 트래픽이 흐르는 1억 행짜리 테이블의 컬럼 이름을 잠금 없이 변경합니다.  
→ 보여주는 것: 다운타임 없이 운영 환경을 변경할 수 있다는 점

7. 분산 추적
구현: 3개 서비스에 OpenTelemetry를 적용한 뒤, 추적 데이터만으로 일부러 심어 둔 N+1 문제를 찾아냅니다.  
→ 보여주는 것: console.log가 아니라 데이터로 디버깅한다는 점

8. 부하 테스트 및 용량 계획
구현: k6로 서비스가 버티지 못할 때까지 부하를 가하고, 지연 시간이 급격히 증가하는 지점을 찾아 플레임 그래프로 문제를 해결합니다.  
→ 보여주는 것: "이 서비스는 초당 3천 요청을 처리한다"는 주장을 입증할 수 있다는 점

9. 멀티 테넌트 인증
구현: OAuth2, 재사용 탐지가 포함된 리프레시 토큰 순환, Postgres 행 수준 보안을 구현합니다.  
→ 보여주는 것: 데이터 유출이 어디서 발생하는지 안다는 점

10. 카오스 테스트 프레임워크
구현: Toxiproxy로 장애를 주입하고, 타임아웃, 재시도, 서킷 브레이커를 추가합니다.  
→ 보여주는 것: 장애를 전제로 설계한다는 점

</details>

---
<!-- devtrack-draft-id: f171cb88-12f4-4811-a081-17e8f2dc1132 -->
<details>
<summary><strong>𝗕𝗮𝗰𝗸𝗲𝗻𝗱 일을 오래 할수록, 비즈니스나 기술이 바뀌어도 많은 문제가 반복된다는 걸 깨닫게 된다.</strong></summary>

다음은 계속해서 마주치게 될 몇 가지 패턴이다:

𝟭) 𝗖𝗮𝗰𝗵𝗶𝗻𝗴 -> 반복적인 조회나 계산을 피하기 위해 정보를 일시적으로 저장하는 것.

𝟮) 𝗜𝗱𝗲𝗺𝗽𝗼𝘁𝗲𝗻𝗰𝗶𝗮 -> 같은 구매 건에 대해 두 번 결제하는 것처럼, 같은 작업을 여러 번 실행해도 그 효과가 중복되지 않도록 하는 것.

𝟯) 𝗥𝗲𝘁𝗿𝘆 𝗰𝗼𝗻 𝗯𝗮𝗰𝗸𝗼𝗳𝗳 -> 일시적으로 실패한 작업을 재시도하되, 시도할 때마다 대기 시간을 늘리는 것.

𝟰) 𝗖𝗶𝗿𝗰𝘂𝗶𝘁 𝗕𝗿𝗲𝗮𝗸𝗲𝗿 -> 연쇄 장애를 막기 위해 오류가 발생하는 서비스에 대한 호출을 일시적으로 중단하는 것.

𝟱) 𝗥𝗮𝘁𝗲 𝗟𝗶𝗺𝗶𝘁𝗶𝗻𝗴 -> 클라이언트가 일정 시간 동안 보낼 수 있는 요청 수를 제한하는 것.

𝟲) 𝗠𝗲𝘀𝘀𝗮𝗴𝗲 𝗤𝘂𝗲𝘂𝗲𝘀 -> 원래 요청을 막지 않고 백그라운드에서 처리할 수 있도록 작업을 큐에 넣는 것.

𝟳) 𝗣𝘂𝗯/𝗦𝘂𝗯 -> 이벤트를 발행해 여러 서비스가 서로 독립적으로 그에 반응할 수 있도록 하는 것.

𝟴) 𝗧𝗿𝗮𝗻𝘀𝗮𝗰𝘁𝗶𝗼𝗻𝗮𝗹 𝗢𝘂𝘁𝗯𝗼𝘅 -> 이벤트가 유실되지 않도록 데이터베이스의 변경 사항과 그에 대응하는 이벤트를 같은 트랜잭션에 저장하는 것.

𝟵) 𝗗𝗲𝗮𝗱 𝗟𝗲𝘁𝘁𝗲𝗿 𝗤𝘂𝗲𝘂𝗲 -> 처리하지 못한 메시지를 따로 분리해 나중에 검토하거나 재시도할 수 있도록 하는 것.

𝟭𝟬) 𝗖𝗼𝗻𝗻𝗲𝗰𝘁𝗶𝗼𝗻 𝗣𝗼𝗼𝗹𝗶𝗻𝗴 -> 요청마다 새 연결을 여는 대신 데이터베이스 연결을 재사용하는 것.

이런 패턴을 공부하는 좋은 점은 왜 존재하는지, 어떤 문제를 해결하는지, 어떤 복잡성을 더하는지 점점 이해하게 된다는 것이다.

시스템 설계를 배우는 일의 상당 부분은 이 해결책들을 언제 도입하고, 언제는 아직 필요하지 않은지 판단하는 안목을 기르는 데 있다.

<a href="../assets/drafts/8b7ebfa3-c0de-4c18-834c-2adda06fc225.png"><img src="../assets/drafts/8b7ebfa3-c0de-4c18-834c-2adda06fc225.png" alt="clip-20261210-213134-789.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: b44fbd4b-172c-4330-b623-a532c0bc9a7b -->
<details>
<summary><strong>하찮은 HTTP status codes 이모티콘을 만들었습니다</strong></summary>

<details>
<summary>🖼️ 첨부 이미지 15장 보기</summary>

<a href="../assets/drafts/2e70f29e-243a-4b6b-8c27-0b12fbfdf32f.png"><img src="../assets/drafts/2e70f29e-243a-4b6b-8c27-0b12fbfdf32f.png" alt="clip-20261214-201921-289.png" width="600"></a>

<a href="../assets/drafts/349f6d7c-33d3-4777-926b-8d991eb35807.png"><img src="../assets/drafts/349f6d7c-33d3-4777-926b-8d991eb35807.png" alt="clip-20261214-201930-547.png" width="600"></a>

<a href="../assets/drafts/6bf94eb7-e9f8-4140-ab8f-7f6afd189244.png"><img src="../assets/drafts/6bf94eb7-e9f8-4140-ab8f-7f6afd189244.png" alt="clip-20261214-201956-500.png" width="600"></a>

<a href="../assets/drafts/21ce4be5-98ea-40f0-a5f0-dec5be1976ba.png"><img src="../assets/drafts/21ce4be5-98ea-40f0-a5f0-dec5be1976ba.png" alt="clip-20261214-202000-817.png" width="600"></a>

<a href="../assets/drafts/2090ccd1-cde9-43e1-a760-69c3d9627aa2.png"><img src="../assets/drafts/2090ccd1-cde9-43e1-a760-69c3d9627aa2.png" alt="clip-20261214-202010-139.png" width="600"></a>

<a href="../assets/drafts/4e8cf110-bd95-4bc6-b9b4-2c90d5b16940.png"><img src="../assets/drafts/4e8cf110-bd95-4bc6-b9b4-2c90d5b16940.png" alt="clip-20261214-202020-619.png" width="600"></a>

<a href="../assets/drafts/b0753f51-6022-41db-a134-e938df15d0ed.png"><img src="../assets/drafts/b0753f51-6022-41db-a134-e938df15d0ed.png" alt="clip-20261214-202025-583.png" width="600"></a>

<a href="../assets/drafts/f70814e4-382f-4b73-9a8c-390702b1cc77.png"><img src="../assets/drafts/f70814e4-382f-4b73-9a8c-390702b1cc77.png" alt="clip-20261214-202032-004.png" width="600"></a>

<a href="../assets/drafts/729ccb61-97df-45ad-8f6e-b478ea7bca84.png"><img src="../assets/drafts/729ccb61-97df-45ad-8f6e-b478ea7bca84.png" alt="clip-20261214-202038-694.png" width="600"></a>

<a href="../assets/drafts/73f11d92-1c11-43b6-9072-a1bd54fe56a6.png"><img src="../assets/drafts/73f11d92-1c11-43b6-9072-a1bd54fe56a6.png" alt="clip-20261214-202042-671.png" width="600"></a>

<a href="../assets/drafts/bea5772c-ce63-48bf-9695-3c695ccc2d4a.png"><img src="../assets/drafts/bea5772c-ce63-48bf-9695-3c695ccc2d4a.png" alt="clip-20261214-202048-001.png" width="600"></a>

<a href="../assets/drafts/c210155f-bda0-4bcb-a631-def9f0b81b17.png"><img src="../assets/drafts/c210155f-bda0-4bcb-a631-def9f0b81b17.png" alt="clip-20261214-202055-526.png" width="600"></a>

<a href="../assets/drafts/77b3cbcf-5ed9-40b1-803c-e210fd2d756e.png"><img src="../assets/drafts/77b3cbcf-5ed9-40b1-803c-e210fd2d756e.png" alt="clip-20261214-202059-988.png" width="600"></a>

<a href="../assets/drafts/c5d93f4a-92ae-412e-9349-405d0f7481ce.png"><img src="../assets/drafts/c5d93f4a-92ae-412e-9349-405d0f7481ce.png" alt="clip-20261214-202106-422.png" width="600"></a>

<a href="../assets/drafts/6a5a090a-a9fd-4570-81a0-4bf84ff35cd9.png"><img src="../assets/drafts/6a5a090a-a9fd-4570-81a0-4bf84ff35cd9.png" alt="clip-20261214-202111-794.png" width="600"></a>

</details>


</details>

---
<!-- devtrack-draft-id: 4ac2b13e-26ba-4d0d-a622-4a1185a15015 -->
<details>
<summary><strong>꼭 알아야 할 캐싱 전략 5가지:</strong></summary>

1. 𝐑𝐞𝐚𝐝 𝐓𝐡𝐫𝐨𝐮𝐠𝐡: 애플리케이션이 먼저 캐시를 확인합니다. 캐시 미스 시 캐시가 직접 DB에서 데이터를 가져와 저장한 뒤 애플리케이션에 반환합니다. CDN이나 소셜 피드처럼 읽기 비중이 높은 앱에 가장 적합합니다.

2. 𝐖𝐫𝐢𝐭𝐞 𝐓𝐡𝐫𝐨𝐮𝐠𝐡: 모든 쓰기가 캐시와 DB를 동시에 갱신합니다. 캐시가 항상 최신 상태를 유지하도록 보장합니다. 금융 앱이나 재고 관리 시스템처럼 강한 일관성이 필요한 시스템에 가장 적합합니다.

3. 𝐂𝐚𝐜𝐡𝐞 𝐀𝐬𝐢𝐝𝐞 (𝐋𝐚𝐳𝐲 𝐋𝐨𝐚𝐝𝐢𝐧𝐠): 앱이 먼저 캐시를 확인합니다. 캐시 미스 시 DB에서 데이터를 가져와 캐시를 명시적으로 갱신합니다. 데이터가 약간 오래되어도 괜찮은 읽기 중심 워크로드에 가장 적합합니다.

4. 𝐖𝐫𝐢𝐭𝐞 𝐀𝐫𝐨𝐮𝐧𝐝: 쓰기는 캐시를 거치지 않고 바로 DB로 전달됩니다. 캐시는 읽기 시에만 갱신됩니다. 쓰기가 많고 쓰자마자 바로 읽는 경우가 드문 시스템(예: 로깅, 분석)에 가장 적합합니다.

5. 𝐖𝐫𝐢𝐭𝐞 𝐁𝐚𝐜𝐤: 쓰기는 먼저 캐시에 반영되고, 나중에 비동기로 DB에 저장됩니다. 쓰기 지연 시간을 최소화하지만, 데이터 손실을 막으려면 신중하게 처리해야 합니다. 실시간 분석 카운터처럼 고성능이 요구되는 쓰기 중심 시스템에 가장 적합합니다.


<a href="../assets/drafts/d76afa76-6adb-44a1-99fd-aaae74002ce0.gif"><img src="../assets/drafts/d76afa76-6adb-44a1-99fd-aaae74002ce0.gif" alt="tweet_2132706840542863535.gif" width="480"></a>

</details>

---
<!-- devtrack-draft-id: 94970233-8de3-4dba-8839-4f09a45fd002 -->
<details>
<summary><strong>이 백엔드 엔지니어링 프로젝트 12개를 만들 수 있다면. 바로 채용입니다.</strong></summary>

프로젝트 1: 분산 사가 오케스트레이터  
구현: 보상 트랜잭션을 활용한 사가 패턴으로 서로 다른 3개의 마이크로서비스에서 발생하는 부분 실패를 우아하게 처리하는 다중 서비스 예약 시스템을 만드세요.

→ 입증: 분산 상태를 이해하고, 네트워크 분할이 불가피하게 발생해도 치명적인 데이터 손상을 막을 수 있다는 것을 보여줍니다

프로젝트 2: 쿼리 플랜 및 인덱싱 프로파일러  
구현: Postgres의 느린 쿼리 플랜을 분석하고, 순차 스캔을 식별하며, 커버링 인덱스를 구현하고, 정확한 쓰기 증폭을 측정하는 파이프라인을 만드세요.

→ 입증: ORM 추상화를 작성하는 법을 넘어, 디스크와 스토리지 엔진의 물리적 동작 원리를 이해한다는 것을 보여줍니다

프로젝트 3: 이벤트 소싱 주문 파이프라인  
구현: 데이터베이스가 불변 이벤트 로그의 구체화된 뷰에 불과한 Kafka 기반 시스템을 만드세요. 순서가 뒤바뀐 이벤트와 데드레터 큐도 우아하게 처리해야 합니다.

→ 입증: 긴밀하게 결합된 병목 지점을 분리하고, 비동기 스트림을 통해 무한히 확장 가능한 시스템을 구축할 수 있다는 것을 보여줍니다

프로젝트 4: 멀티플렉싱 gRPC 게이트웨이  
구현: 엄격한 Protobuf 스키마, 멀티플렉싱 gRPC 스트림, Redis의 분산 토큰 버킷 속도 제한기를 활용해 요청이 잦은 REST API를 대체하는 시스템을 만드세요.

→ 입증: 네트워크 전송 속도로 데이터를 이동하고, 과도한 트래픽으로부터 하위 서비스를 보호하는 방법을 안다는 것을 보여줍니다

프로젝트 5: 스탬피드 방지 캐시 계층  
구현: 분산 잠금을 사용해 느리고 요청이 많은 데이터베이스 쿼리에서 발생하는 캐시 스탬피드를 방지하는 다중 계층 캐싱 아키텍처(로컬 + 분산)를 만드세요.

→ 입증: 단순한 캐싱이 오래된 데이터와 교착 상태를 만든다는 것을 알고, 캐시 무효화의 물리적 동작 원리에 맞춰 설계할 수 있다는 것을 보여줍니다

프로젝트 6: 10만 RPS 비동기 워커 큐  
구현: DB 연결을 고갈시키거나 OOM 킬을 유발하지 않고도 대규모 동시성을 처리할 수 있도록 고도로 튜닝된 커넥션 풀러와 비동기 이벤트 루프를 구성하세요.

→ 입증: 백프레셔, 스레드 풀, 그리고 하드웨어 이벤트 루프의 정확한 한계를 이해한다는 것을 보여줍니다

프로젝트 7: 액티브-액티브 다중 리전 배포기  
구현: 자동 장애 조치와 무단 파드 트래픽을 차단하는 엄격한 eBPF 네트워크 정책을 갖춘 다중 리전 Kubernetes 클러스터를 배포하는 Terraform 및 Helm 차트를 만드세요.

→ 입증: 스스로 복구하고 커널 수준에서 제로 트러스트 네트워킹을 강제하는 인프라를 코드로 작성할 수 있다는 것을 보여줍니다

프로젝트 8: OpenTelemetry 마이크로서비스 메시  
구현: 분산 추적, p99 지연 시간 대시보드, SLO 오류 예산이 소진될 때만 호출하는 알림으로 5개 서비스 메시를 추적하는 관측 가능성 도구 세트를 만드세요.

→ 입증: 집계된 로그를 보고 추측하는 대신 12홉에 걸친 분산 요청의 정확한 병목 지점을 찾아낼 수 있다는 것을 보여줍니다

프로젝트 9: 제로 트러스트 인증 및 mTLS 브로커  
구현: 범위가 지정된 JWT를 발급하는 맞춤형 OAuth2 인가 서버를 구축하고, 이를 엄격한 mTLS 서비스 메시로 감싸며 Postgres에서 행 수준 보안을 직접 적용하세요.

→ 입증: 보안을 애플리케이션 계층의 사후 고려 사항이 아니라 네트워크와 데이터베이스의 기본 요소로 다룬다는 것을 보여줍니다

프로젝트 10: 무중단 마이그레이션 엔진  
구현: 테이블을 잠그거나 기존 앱 버전을 깨뜨리지 않고도 새로운 스키마 변경을 배포하고 안전하게 롤백할 수 있는 확장/축소 방식의 데이터베이스 마이그레이션 파이프라인을 만드세요.

→ 입증: 기업을 망가뜨리는 용납할 수 없는 다운타임을 유발하지 않으면서 운영 중인 고트래픽 데이터베이스를 변경하는 방법을 안다는 것을 보여줍니다

프로젝트 11: 샤딩 기반 FinOps 컴퓨팅 최적화기  
구현: 테넌트 ID를 기준으로 트래픽을 라우팅하는 논리적 샤딩 구현(예: Citus/Vitess)과 힙 덤프 프로파일링을 결합해 상태 비저장 워커를 스팟 인스턴스로 옮기세요.

→ 입증: 컴퓨팅을 단위 경제성 문제로 접근해 시스템을 확장하면서 클라우드 비용을 40% 절감할 수 있다는 것을 보여줍니다

프로젝트 12: 공개 아키텍처 해부 포트폴리오  
구현: Uber나 Discord 같은 기업이 특정 백엔드 기본 요소(예: 디스패처, 프레즌스 서버)를 어떻게 확장하는지 역공학으로 분석한 재현 가능한 벤치마크와 공개 RFC 3개를 작성하세요.

→ 입증: 장애를 전제로 설계할 수 있는 아키텍처적 판단력과 엔지니어링 팀을 이끌 수 있는 소통 능력을 갖췄다는 것을 보여줍니다

</details>

---
<!-- devtrack-draft-id: 7e633b45-ef2a-4724-a84b-a9f0a4badb73 -->
<details>
<summary><strong>엔지니어라면 제발 다음을 공부해 주세요:</strong></summary>

- 넷플릭스의 카오스 엔지니어링
- 구글의 SRE 책
- 스트라이프의 API 설계
- 클라우드플레어의 사후 분석 보고서
- 디스코드의 데이터베이스 마이그레이션
- 피그마의 포스트그레스 확장
- 쇼피파이의 모듈형 모놀리식 아키텍처
- 막대한 규모를 감당하는 왓츠앱의 소규모 팀
- 지루하지만 안정적인 제로다의 기술 스택
- 클라우드를 떠나는 37시그널스
- 제프 딘의 지연 시간 수치

2027년에 미친 듯이 뛰어난 엔지니어가 되려면 이 정도면 충분합니다.

</details>

---
<!-- devtrack-draft-id: a34c7ea1-5465-4553-a16b-5b49ac3afddd -->
<details>
<summary><strong>캐싱, 속도 제한, 게이트웨이 장애에 걸친 클라이언트 요청을 매핑하는 15개의 HTTP 응답 코드.</strong></summary>

"주문하기"에서 504 오류가 발생했다고 해서 주문이 실패한 것은 아닙니다.  
서버가 게이트웨이가 대기를 포기하기 전에 주문을 저장했을 수도 있습니다.  
따라서 두 번째 주문을 보내는 대신 동일한 멱등성 키를 사용하여 다시 시도하는 것이 좋습니다.



<a href="../assets/drafts/68a71a8e-52cd-4b78-b07f-b4e2139ce5fb.gif"><img src="../assets/drafts/68a71a8e-52cd-4b78-b07f-b4e2139ce5fb.gif" alt="tweet_2135366746437795862.gif" width="480"></a>

</details>

---
<!-- devtrack-draft-id: f9a55908-06fd-42db-b9ad-0b06cc1a6ab8 -->
<details>
<summary><strong>3,000달러짜리 부트캠프는 필요 없어. 필요한 건 실제 프로덕션 환경의 기초를 8주 동안 제대로 익히는 거야.</strong></summary>

- 아무도 실제 서비스에 안 쓰는 CRUD 데모 만드는 거 그만해
- 부하가 걸릴 때 PostgreSQL이 실제로 쿼리를 어떻게 실행하는지 배워
- HTTP, 인증, 요청 속도 제한, API 멱등성을 마스터해
- Redis 캐싱, 큐, 분산 락을 이해해
- 헬스 체크와 롤백이 있는 실제 서비스 하나를 컨테이너로 만들어 배포해
- 새벽 2시에 장애가 나도 디버깅할 수 있게 로그, 메트릭, 트레이스를 연결해
- 시니어 엔지니저처럼 지연 시간 예산과 장애 유형을 문서화해
- 그 프로덕션급 백엔드 하나를 채용 담당자 앞에 내놔

처음 다섯 가지를 하는 정확한 방법은 이거야 (100% 무료):

1. SQL 내부 동작과 쿼리 실행 계획을 마스터해
postgresqltutorial{.}com에 가.  
B-트리 인덱스, 복합 키 순서, 조인, EXPLAIN ANALYZE가 어떻게 작동하는지 배워. 로컬에 더미 행 500만 개를 넣고 4초 걸리는 쿼리를 12밀리초 걸리는 쿼리로 바꿔.

2. 실제 API와 백엔드 엔지니어링을 배워
developer{.}mozilla{.}org/en-US/docs/Web/HTTP와 owasp{.}org/API-Security에 가.  
튜토리얼 지옥은 피해. JWT/세션 인증, 커서 기반 페이지네이션, 멱등성 키, 적절한 HTTP 상태 코드를 갖춘 REST API 하나를 만들어.

3. Redis 캐싱과 백그라운드 작업을 추가해
redis{.}io/learn에 가.  
캐시 어사이드, TTL 지터, 슬라이딩 윈도우 기반 요청 속도 제한, 재시도와 데드레터 처리를 갖춘 비동기 워커 큐를 구현해.

4. 컨테이너와 무중단 배포의 기초로 배포해
docs{.}docker{.}com/get-started와 kubernetes{.}io/docs/tutorials에 가.  
깔끔한 멀티 스테이지 Dockerfile을 작성하고, 라이브니스/레디니스 프로브를 추가하고, 롤링 재시작을 테스트해서 배포할 때 실제 트래픽이 끊기지 않게 해.

5. 고장 나기 전에 모든 것을 계측해
opentelemetry{.}io/docs와 prometheus{.}io/docs에 가.  
대시보드에서 p95 지연 시간, 오류율, 느린 쿼리를 추적해. 부하 테스트로 네 서비스에 직접 장애를 일으켜 보고 병목을 고쳐.

2027년에는 대부분의 지원자가 AI에게 프롬프트를 줘서 React 페이지를 생성할 수 있어. 새벽 3시에 잠긴 데이터베이스 테이블을 디버깅할 수 있는 사람은 거의 없어.


</details>

---

<!-- devtrack-draft-id: bf75dbf7-a4a5-4339-8163-d72247bd7cbb -->
<details>
<summary><strong>백엔드 엔지니어라면 누구나 알아야 할 API 설계 핵심 개념 10가지</strong></summary>

1. API 버전 관리  
기존 클라이언트를 깨뜨리지 않으면서 API를 발전시키기. URI, 헤더, 미디어 타입 기반 버전 관리를 알아보세요.  

2. 멱등성  
요청이 재시도될 때 중복 결제, 주문, 트랜잭션이 발생하지 않도록 하기.  

3. 속도 제한  
토큰 버킷, 리키 버킷, 슬라이딩 윈도우 알고리즘을 사용해 과도한 트래픽으로부터 API를 보호하기.  

4. 페이지네이션  
대용량 데이터를 효율적으로 처리하기 위해 오프셋 기반, 커서 기반, 키셋 페이지네이션을 이해하기.  

5. 인증 및 권한 부여  
OAuth 2.0, OpenID Connect, JWT, RBAC, 리소스 수준 접근 제어를 알아보기.  

6. API 캐싱  
ETags, Cache-Control, 조건부 요청, 캐시 무효화, 분산 캐싱을 이해하기.  

7. 오류 처리  
적절한 HTTP 상태 코드, 표준화된 오류 응답, 상관관계 ID를 사용하기.  

8. 비동기 API 설계  
메시지 큐, 백그라운드 워커, 웹훅, 폴링을 사용해 오래 걸리는 작업을 처리하기.  

9. API 계약  
OpenAPI, 스키마 검증, 계약 테스트, 하위 호환성을 알아보기.  

10. API 통신 방식  
REST, GraphQL, gRPC, WebSockets, Server-Sent Events를 언제 사용해야 하는지 이해하기.  

</details>

---

<!-- devtrack-draft-id: b43bb949-fb81-41b8-897f-682256376eed -->
<details>
<summary><strong>GraphQL을 다시 도입할 때가 된 것 같아요.</strong></summary>

GraphQL은 엄청난 잠재력을 가지고 있어요. 클라이언트가 각자 원하는 대로 정확히 요청할 수 있게 쿼리를 구성할 수 있게 해주니까, 어떤 API 엔지니어도 모든 조합을 미리 만들 수 없을 정도예요.  

하지만 바로 그 때문에 GraphQL 서버를 유지보수하는 건 끔찍해요. GraphQL POC를 만드는 건 훌륭하게 작동했지만, 유지보수하고, 확장하고, 보안 감사를 하는 건 모두 지속적인 투쟁이었고, 그 노력만큼 가치가 없었어요.  

게다가, 인간들은 그렇게 많은 코드를 쓰지 않기 때문에, 페이스북이 아니라면 모든 사람을 위한 커스텀 쿼리의 이점은 그다지 관련이 없었어요.  

하지만 이제 코드는 싸구려고, 에이전트들은 아주 구체적인 데이터를 많이 요구해요.  

내부적으로 벤치마킹 해보고, 뭐가 맞는지 봐야겠어요.  

</details>

---

<!-- devtrack-draft-id: 04c353d0-7f70-4071-9a97-36eb29df3ebf -->
<details>
<summary><strong>자바 스프링 부트 개발자이신가요? 데이터베이스 엔티티를 REST API를 통해 직접 노출하지 마세요.</strong></summary>

엔티티를 REST API에서 직접 반환하면 비밀번호 해시, 내부 계정 플래그 및 기타 기밀 필드 같은 민감한 정보가 노출될 위험이 있습니다.

대신 응답 DTO(데이터 전송 객체)를 사용해 클라이언트가 의도한 정보만 받도록 하세요.

하지만 보안은 DTO의 유일한 장점이 아닙니다.

1. 무단 필드 수정 방지
    
    회원가입 API가 User 엔티티를 직접 받는다고 가정해 보세요. 악의적인 사용자가 다음과 같이 전송할 수 있습니다:
    
    ```
    {
        "email": "user@example.com",
        "password": "Password@123",
        "isAdmin": true,
        "enabled": true
    }
    ```
    
    이 필드들이 자동으로 저장되면 대량 할당(Mass Assignment)이라는 취약점을 통해 권한 상승으로 이어질 수 있습니다.
    
    대신 요청 DTO를 사용하세요:
    
    ```
    public record SignUpRequest(
        String firstName,
        String lastName,
        String email,
        String password
    ) {}
    ```
    
    관리자 권한과 계정 상태는 서버가 제어하도록 하세요.
    
2. 관심사 분리
    
    데이터베이스 구조가 API 구조를 좌우해서는 안 됩니다.
    
    DTO는 영속성 계층과 API 계약을 분리해 주어, 데이터베이스 엔티티를 수정하더라도 프론트엔드 애플리케이션이 반드시 깨지지는 않도록 합니다.
    
3. 요청 검증
    
    DTO를 사용하면 개별 작업에 특화된 검증 규칙을 정의할 수 있습니다.
    
    ```
    public record SignUpRequest(
        @NotBlank
        String firstName,
    
        @Email
        @NotBlank
        String email,
    
        @NotBlank
        @Size(min = 8, max = 16)
        String password
    ) {}
    ```
    
    컨트롤러에서 "@Valid"만 사용하면 검증이 실행됩니다.
    
4. 성능 최적화
    
    엔티티 전체와 그 관계를 직렬화하는 대신 필요한 필드만 전송하세요.
    
    페이로드가 작아집니다. 대역폭 사용이 줄어듭니다. 불필요한 직렬화가 감소합니다.
    

기억하세요:

엔티티는 애플리케이션이 데이터를 저장하는 방식을 정의합니다.

DTO는 애플리케이션이 데이터를 주고받는 방식을 정의합니다.

DTO는 불필요한 보일러플레이트가 아닙니다. 안전하고 확장 가능하며 유지보수가 쉬운 애플리케이션을 구축하기 위한 중요한 아키텍처 경계입니다.

</details>

---

<!-- devtrack-draft-id: 1cd2e995-7d0e-4694-84b0-4a71c26f4c43 -->
<details>
<summary><strong>엔지니어가 &quot;성능 개선에서 가장 먼저 확인하는 곳&quot; 5선</strong></summary>

- DB 쿼리」 → 대체로 여기
- N+1 문제」 → 흔함
- 캐시」 → 효과 큼
- 불필요한 처리」 → 의외로 많음
- 네트워크」 → 간과하기 쉬움

</details>

---

<!-- devtrack-draft-id: cab4872b-2d5a-4438-a8d4-a1d1fe190887 -->
<details>
<summary><strong>Laravel Rust가 "18배 더 빠르다"고 해서 다들 신나 하고 있다. 그런데 정작 코드베이스는 이래:</strong></summary>

- N+1 문제
- 인덱스 누락
- 컬럼 2개만 필요한데 전체 Eloquent 모델을 하이드레이션함
- 백그라운드 작업으로 넘기는 대신 요청 처리 중에 작업함
- 거대한 데이터셋에 get() 사용. 수천 개 행을 메모리에 로드함.
- DB 수준에서 집계하는 대신 메모리에서 카운트함
- 똑똑한 Redis 캐싱을 활용하지 않음
- Octane을 사용하지 않음

또 큰 문제는 대부분의 사람들이 프로덕션 환경에 배포할 때도 사실상 PHP/MySQL의 기본 설정을 그대로 유지한다는 점입니다.

간과하기 쉽지만 효과를 크게 볼 수 있는 몇 가지 예시:
1. OPCache 활성화 및 설정
2. InnoDB 버퍼 크기 늘리기
3. 애플리케이션과 DB를 같은 프라이빗 네트워크에 배치하기

</details>

---

<!-- devtrack-draft-id: 8b317f71-8d8f-4b87-b344-02e74d61aeaf -->
<details>
<summary><strong>장기적으로 유지 관리할 애플리케이션을 만들 때 Laravel 개발자들이 저지르는 실수 20가지를 소개합니다.</strong></summary>

이 실수들은 제가 직접 했던 것들이기도 하고, 규모가 다양한 실제 프로젝트에서 본 것들이기도 합니다.

1. 옵저버가 같은 행을 네 번이나 저장하게 둡니다.

2. 모델에 $with를 선언합니다.

3. 접근자 안에서 쿼리를 실행합니다.

4. Eloquent 반복문으로 리포트를 만듭니다.

5. 목록을 조회할 때마다 모든 컬럼을 선택합니다.

6. 테이블 전체를 불러온 뒤 PHP에서 필터링합니다.

7. 한 컨트롤러를 다른 컨트롤러에 주입합니다.

8. 유스케이스 안에서 Auth::user()를 호출합니다.

9. 생성자 주입 대신 app()을 사용합니다.

10. 비즈니스 규칙을 트레이트에 넣습니다.

11. 리소스 컨트롤러를 절대 분리하지 않습니다.

12. 기본 폴더 구조를 그대로 유지합니다.

13. MVC를 아키텍처로 취급합니다.

14. 요청 데이터를 모델에 일괄 할당합니다.

15. 요청 원본 값을 그대로 신뢰합니다.

16. 하나의 엔드포인트가 여러 가지 일을 하게 둡니다.

17. 생성과 수정에 같은 Form Request를 공유합니다.

18. 모든 것을 배열로 전달합니다.

19. Eloquent 모델을 여기저기 전달합니다.

20. 값 객체를 써야 할 곳에 원시 타입을 사용합니다.

</details>

---

<!-- devtrack-draft-id: a4769872-f4cd-494d-a845-fb69e165e640 -->
<details>
<summary><strong>모든 프로덕션 수준의 Java Spring Boot 프로젝트는 깔끔하고 유지보수가 용이한 폴더 구조를 따라야 합니다. </strong></summary>

```
📂 EVERY_PRODUCTION_PROJECT/
├── src/main/java/
│   ├── config/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── entity/
│   ├── dto/
│   ├── mapper/
│   ├── security/
│   ├── exception/
│   ├── validation/
│   └── util/
│
├── src/main/resources/
│   ├── application.yml
│   └── db/migration/
│
├── src/test/
│   ├── unit/
│   └── integration/
│
├── docker/
├── .github/workflows/
├── docs/
├── Dockerfile
├── docker-compose.yml
├── pom.xml
├── .gitignore
└── README.md
```
좋은 백엔드는 단순히 API를 작성하는 것만으로 완성되지 않습니다.

깔끔한 아키텍처, 보안, 테스트, 배포, 유지보수성까지 모두 갖춰야 합니다.

</details>

---

<!-- devtrack-draft-id: 0d5b935e-88da-4fde-ab27-4a41f586f8da -->
<details>
<summary><strong>🔐 Java의 Spring Security 필터 — 백엔드 개발자가 꼭 알아야 할 개념!</strong></summary>

요청이 컨트롤러에 도달하기 전에 Spring Boot가 API를 어떻게 보호하는지 궁금했던 적 있나요?

흐름은 다음과 같습니다:

1. HTTP 요청 도착
2. Security Filter Chain이 요청을 가로챔
3. JWT 필터가 토큰을 추출하고 검증
4. SecurityContextHolder가 인증 정보 저장
5. 권한 부여 단계에서 사용자 권한 확인
6. 요청이 컨트롤러에 도달 ✅

알아두어야 할 중요한 개념:

- FilterChainProxy
- SecurityFilterChain
- OncePerRequestFilter
- UsernamePasswordAuthenticationFilter
- SecurityContextHolder
- AuthorizationFilter

💡 기억하세요: 인증 = 당신은 누구인가요?  
권한 부여 = 무엇을 접근할 수 있나요?

</details>

---
<!-- devtrack-draft-id: e2bb9a66-649b-416d-bd90-e4968db6bf50 -->
<details>
<summary><strong>한 사람이 바이브 코딩하는 사람인지, 평범한 개발자인지, 아니면 일을 제대로 아는 사람인지 평가하려면 다음 질문들을 해 보세요.</strong></summary>

이 질문들에 제대로 답하지 못하고 얼버무린다면, 그 사람에게 개발자라고 해서 프롬프트 하나로 Three.js 게임을 만드는 게 전부가 아니야라고 말해 주세요.

1. 인증과 권한 부여의 차이는 무엇인가요?
2. 의존성 주입이란 무엇이며, 어떤 문제를 해결하려고 하나요?
3. 프로세스와 스레드의 차이는 무엇인가요? 어떤 자원을 공유하나요?
4. 동시성, 병렬성, 비동기 실행의 차이는 무엇인가요?
5. 캐시를 사용하면 어떤 문제를 해결하고, 어떤 새로운 문제를 만드나요?
6. 경쟁 상태와 교착 상태는 무엇인가요? 어떤 상황에서 발생하나요?
7. 데이터베이스 트랜잭션이란 무엇인가요? 여러 데이터베이스 작업을 하나의 트랜잭션 안에서 처리해야 하는 이유는 무엇인가요?
8. 메시지 큐는 어떤 문제를 해결하기 위해 사용되나요? 메시지가 두 번 처리되면 어떤 일이 생길 수 있나요?
9. 기술 부채란 무엇인가요? 빠르게 개발한 기능이 미래에 어떻게 더 높은 개발 비용으로 이어질 수 있나요?
10. 하위 호환성이란 무엇인가요? API나 데이터베이스 스키마를 변경할 때 왜 중요한가요?
11. 수직 확장과 수평 확장의 차이는 무엇인가요? 모든 애플리케이션을 수평으로 확장할 수 있나요?
12. 단위 테스트, 통합 테스트, 엔드투엔드 테스트의 차이는 무엇인가요?
13. 의존성 주입이란 무엇이며, 어떤 문제를 해결하려고 하나요?
14. 상태 유지형 애플리케이션과 무상태 애플리케이션의 차이는 무엇인가요? 이 차이가 확장성에 어떤 영향을 미치나요?

</details>

---
<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 9ed35fd9-e6e8-438b-87d6-1a1f476dddc2 -->
<details>
<summary><strong>주니어 개발자 시절, DELETE 대신 POST로 삭제 엔드포인트를 구현했다가 PR이 반려된 적이 있다</strong></summary>

웃긴 건 당시 내가 있던 이전 개발팀에서는 삭제 엔드포인트 대부분에 POST를 썼고, 그 이후로도 Slack 같은 회사들의 API 문서를 여러 개 봤는데 실제로 리소스 삭제에 POST를 쓰는 곳들이 있다는 거다

지금까지도 왜 일부 개발자들이 이 문제에 그렇게 엄격한지 이해가 안 된다

예전의 HTTP 프록시나 방화벽 중 GET과 POST만 통과시키는 게 많았던 영향이 크다고 생각한다. HTML 폼도 GET과 POST만 보낼 수 있었고, Google이 X-HTTP-Method-Override를 만든 것도 그걸 우회하기 위해서였다.

그리고 Slack은 REST가 아니라 RPC 스타일의 API라서, 애초에 전부 POST가 되는 건 자연스러운 일 같다. DELETE는 바디 처리가 정의되어 있지 않아 일괄 삭제나 조건부 삭제가 어렵다는 사정도 있다.

그렇다고 해도 팀이 REST 규약을 따르고 있다면, 거기에 맞추라는 말은 일관성 차원에서 타당하다고 생각한다.



</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../README.md)　|　[개발 · 설계 목차](../README.md#development)　|　[다음 · 프로그래밍 언어 →](../programming-languages/notes.md)
<!-- /devtrack-footer -->
