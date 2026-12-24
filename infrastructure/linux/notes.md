<a name="devtrack-top"></a>

# 리눅스

<!-- devtrack-header -->
[전체 목차](../../README.md) › [인프라 · 운영 · 도구 목차](../../README.md#operations)　·　메모 **49**개　·　[최신 메모 ↓](#devtrack-latest)

[인프라 일반](../notes.md) · [클라우드](../cloud/notes.md) · [Kubernetes](../kubernetes/notes.md) · [Docker](../docker/notes.md) · **리눅스** · [데브옵스](../../devops/notes.md) · [CI/CD](../../devops/ci-cd/notes.md) · [데이터 엔지니어링](../../data-engineering/notes.md) · [오픈소스](../../open-source/notes.md)
<!-- /devtrack-header -->

속성: Infra


<details>
<summary><strong>orphaned file space</strong></summary>


리눅스 서버에서 df -h를 실행하면 디스크 사용량이 100%로 표시됩니다.  
하지만 du -sh /*를 실행하면 아무것도 100%에 도달하지 않습니다.

가장 가능성 있는 원인은 무엇일까요?

A. 루트 디렉토리의 숨겨진 파일  
B. 실행 중인 프로세스에 의해 여전히 열려 있는 삭제된 파일  
C. 디스크가 고장 났습니다  
D. 스왑이 가득 찼습니다

프로세스가 삭제 후에도 파일 디스크립터를 열린 상태로 유지하므로 공간이 해제되지 않습니다.

du는 파일 시스템 트리에 더 이상 없기 때문에 이를 볼 수 없습니다.

"lsof | grep deleted"로 확인하세요.


</details>

---


<details>
<summary><strong>디스크가 가득 찼습니다. 실행할 상위 3개 명령어</strong></summary>


- df -h → 디스크 잔여 공간 확인 (파일시스템 수준)
- du -sh *  → 디스크를 채우는 것 확인 (폴더 수준)
- du -sh * | sort -rh | head -10  → 가장 큰 상위 10개 항목


</details>

---


<details>
<summary><strong>리눅스를 10단계로 마스터하기</strong></summary>


1. 리눅스란 무엇인가 → 커널, 배포판, 쉘
2. 파일 시스템 → 디렉토리, 경로, 권한
3. 핵심 명령어 → ls, cd, cp, mv, rm
4. 파일 보기 → cat, less, head, tail
5. 검색 & 필터 → grep, find, 파이프
6. 권한 → chmod, chown, 사용자
7. 프로세스 → ps, top, kill, systemctl
8. 네트워킹 → ping, curl, netstat, ssh
9. 패키지 관리 → apt, yum, dnf
10. 쉘 스크립팅 → 작업 자동화


</details>

---


<details>
<summary><strong>빠른 리눅스 팁</strong></summary>


- 터미널을 실수로 닫았나요? 이전 세션 출력을 복구하세요. 세션이 /home/ravi/session.log에 저장되었습니다
    
    ```
    script ~/session.log
    # 이제 모든 것이 기록됩니다
    exit
    ```
    
- 프로세스가 멈췄을 때, 이를 종료하고 싶지 않다면 strace를 사용해 실시간으로 어떤 시스템 콜에서 막혔는지 정확히 확인하세요.
    
    ```
    strace -p <PID> -e trace=read,write,open
    ```
    
    프로덕션 디버깅에서 많이 사용됩니다 - 코드 변경 없음, 재시작 불필요. 파일 디스크립터, 네트워크 호출, 차단된 I/O를 실시간으로 보여줍니다.
    
    리눅스 서버에서 프로세스 멈췄을 때 원인도 모르고 일단 재시작부터 갈기는 게 얼마나 위험한 도박인지 아는 사람들은 strace부터 켬. 코드 수정 없이 실시간 syscall 흐름만 훑어도 네트워크 병목인지 파일 락인지 바로 견적 나오는 판임. 막연한 추측 대신 커널 레벨에서 찍히는 팩트로 패는 게 진짜 고수들의 디버깅 방식임.
    
- 상태 필터를 사용한 ss는 프로덕션 서버의 연결 문제를 진단할 때 netstat보다 훨씬 강력합니다.
    
    ```
    ss -tnp state established '( dport = :443 or sport = :443 )'
    ```
    
    활성 HTTPS 연결만 프로세스 이름과 함께 표시합니다. 연결 누수나 예상치 못한 트래픽 급증을 추적할 때 유용합니다.
    
- 대부분의 사람들은 디렉토리 구조를 시각화하기 위해 tree를 사용합니다. 많은 사람들이 모르는 것은, 이것이 파일 권한, 소유자, 그룹, 그리고 크기도 표시할 수 있다는 점입니다.\
    
    ```bash
    $ tree -pugh -L 3
    ```
    
    각 옵션이 의미하는 바는 다음과 같습니다:
    
    ```bash
    p - 파일 권한
    -u - 소유자
    -g - 그룹
    -h - 사람이 읽기 쉬운 크기
    -L - 디렉토리 트리의 깊이 제한
    ```
    
    이것은 파일 권한 감사, 액세스 문제 해결, 또는 프로젝트의 디렉토리 구조 문서화 시 특히 유용합니다.
    


</details>

---


<details>
<summary><strong>리눅스 배포판이 당신에 대해 말해주는 것</strong></summary>


- 우분투: (당신 아빠가 PC에 다운로드했음)
- 민트: (당신은 윈도우를 좋아함)
- 칼리: (당신은 자신이 해커라고 생각함)
- 스팀OS: (당신은 모두에게 아치 쓰는 거 알지 btw라고 말함)
- 아치: (당신은 아치 쓰는 거 알지 btw)
- 젠투: (당신은 특별하다고 느껴지는 걸 좋아함)
- 페도라: (당신은 서버 관리자임)


</details>

---


<details>
<summary><strong>명령어 팁</strong></summary>


디스크 사용량 확인 - df -h

큰 폴더 찾기 - du -sh /* 2>/dev/null

최상위 공간 점유 항목 - du -ah / | sort -rh | head -20

로그 정리 - /var/log

삭제되었지만 열려 있는 파일 확인 - lsof | grep deleted


</details>

---


<details>
<summary><strong>만약 &quot;free -h&quot;를 실행해본 적이 있다면,</strong></summary>


그 출력 결과가 많은 사람들을 혼란스럽게 한다는 걸 알 거예요

```
                 total    used    free   buff/cache  available
Mem:          15Gi    8.2Gi   512Mi    6.3Gi      6.8Gi
Swap:          2Gi    100Mi   1.9Gi
```

각 열이 의미하는 것 👇

total     → 설치된 물리적 RAM  
used      → 프로세스에 의해 실제로 사용 중인 메모리  
free      → 완전히 사용되지 않음 (보통 작음, Linux가 전부 사용함)  
buff/cache → 커널이 디스크 캐싱에 사용 (재사용 가능!)  
available  → 새로운 프로세스에 실제로 사용 가능한 메모리

중요한 숫자 🟩

available 지표, free가 아님.

Linux는 여유 RAM을 디스크 캐시로 사용합니다 (모든 걸 더 빠르게 만듦).  
그 메모리는 필요 시 즉시 앱에 반환됩니다.  
건강한 Linux 시스템에서 'free'는 의도적으로 낮게 유지됩니다.

언제 걱정할지🫤

available < 500MB  → 실제로 메모리가 부족함  
OOM killer 이벤트  → dmesg | grep -i 'oom' 확인

free가 낮다고 당황하지 마세요.  
available을 주시하세요. 그게 진짜 숫자입니다. 🔖


</details>

---


<details>
<summary><strong>DevOps에서 5년 이상 일한 후, 가장 유용하다고 생각하는 명령어들:</strong></summary>


grep -r 'text' ./     → 파일에서 무언가를 찾기  
curl -I <url>         → 서비스가 실행 중인지 확인  
kubectl describe      → 이게 왜 고장 났는지  
terraform plan        → 이게 무엇을 변경할지  
git log --oneline     → 최근에 무슨 일이 있었는지  
tail -f <logfile>     → 지금 무슨 일이 일어나고 있는지


</details>

---


<details>
<summary><strong>실제 프로덕션 작업에서 실제로 등장하는 명령어들</strong></summary>


🔎찾아내기:

find / -name 'config.yml' 2>/dev/null  
→ 시스템 어디서든 이름으로 파일 찾기

grep -r 'ERROR' /var/log/ --include='*.log'  
→ 모든 로그 파일에서 텍스트 재귀적으로 검색

lsof -i :8080  
→ 8080 포트를 사용 중인 프로세스는?

🤔리소스를 사용하는 걸 이해하기:

htop  
→ top의 더 나은 버전. CPU, 메모리, 프로세스별.

iotop  
→ 지금 디스크를 두들기는 프로세스는?

nethogs  
→ 가장 많은 네트워크 대역폭을 사용하는 프로세스는?

du -sh /* 2>/dev/null | sort -rh | head -15  
→ 루트에서 상위 15개 디스크 사용자

🛜네트워크 디버깅:

ss -tlnp  
→ 모든 리스닝 포트 + 소유 프로세스

curl -v [https://myservice.internal/health](https://myservice.internal/health)  
→ 헤더와 타이밍 포함 전체 HTTP 요청

dig +trace .  
→ 루트에서 권한 있는 서버까지 전체 DNS 해석 경로

tcpdump -i eth0 port 443 -w /tmp/cap.pcap  
→ Wireshark용 HTTPS 트래픽 파일로 캡처

💟한눈에 보는 시스템 상태:

uptime  
→ 1, 5, 15분 동안의 로드 평균

vmstat 1 5  
→ 1초마다 5회 CPU, 메모리, I/O 통계

dmesg -T | grep -i error  
→ 타임스탬프 포함 커널 오류

journalctl -p err -b  
→ 마지막 부팅 이후 모든 오류

🦺긴급 상황에서 구해주는 것들:

kill -9 $(lsof -t -i:8080)  
→ 8080 포트를 사용 중인 모든 것 종료

nohup ./script.sh &  
→ 백그라운드에서 스크립트 실행, SSH 연결 끊김에도 생존

watch -n 5 'df -h | grep -v tmpfs'  
→ 5초마다 디스크 사용량 새로고침

tail -f /var/log/app.log | grep --line-buffered ERROR  
→ 라이브 로그에서 오류 라인만 스트리밍

🪄마법처럼 보이지만 그렇지 않은 원라이너들:

- 폴더 아카이브 + 압축
    - tar -czf backup.tar.gz /etc/nginx/
- 추출
    - tar -xzf backup.tar.gz
- 지난 24시간 내 수정된 파일 찾기
    - find /var/log -mtime -1 -type f
- 모든 로그 파일의 라인 수 세기
    - wc -l /var/log/*.log | sort -rn


</details>

---


<details>
<summary><strong>CLI 도구 개발자들이 사랑하는 도구들</strong></summary>


⚡ htop – 시스템 모니터링  
⚡ bat – 더 나은 cat 명령어  
⚡ fzf – 퍼지 검색 도구  
⚡ ripgrep – 초고속 검색  
⚡ tldr – 간소화된 매뉴얼 페이지  
⚡ lazygit – 터미널용 Git UI  
⚡ zoxide – 더 똑똑한 cd 명령어  
⚡ exa – ls의 현대적 대체 도구


</details>

---


<details>
<summary><strong>빠른 Linux 팁 🐧</strong></summary>


1. Linux에 처음이고 포트 80을 점유하고 있는 게 뭔지 모르겠나요? 이 한 가지 명령어만으로 모든 걸 알려줍니다. 어떤 프로세스인지, 어떤 PID인지, 전부요: ss는 netstat보다 빠르고 모든 현대적인 배포판에 미리 설치되어 있습니다.  
`$ sudo ss -tulnp | grep :80`
    
    <a href="../../assets/linux/image-071.png"><img src="../../assets/linux/image-071.png" alt="image.png" width="600"></a>
    
2. 명령어의 출력을 실시간으로 모니터링하고 싶었지만 루프를 작성하지 않고 싶으신 적 있나요?watch는 2초마다 자동으로 해줍니다:  
`watch df -h`  
`Every 2.0s: df -h`
    
    ```
    Filesystem      Size  Used Avail Use%
    /dev/sda1        50G   28G   22G  56%
    /dev/sdb1       200G  102G   98G  51%
    ```
    
3. 여러 터미널 세션을 실행하고 싶지만 여러 창을 열 필요는 없나요? tmux가 답이며, 한 번 사용하기 시작하면 다시는 돌아갈 수 없을 거예요.
    
    ```
    $ tmux new -s myserver
    [detached from session myserver]
    ```
    
    ```
    $ tmux ls
    myserver: 1 windows (created Tue Apr 15)
    ```
    
    ```
    $ tmux attach -t myserver
    ```
    
    터미널을 패널로 나누고, 분리하고, 다시 연결하세요.
    


</details>

---


<details>
<summary><strong>리눅스에서 파일 디스크립터</strong></summary>


1. 모든 것이 파일이다 - 소켓, 파이프, 장치, 실제 파일. 하나의 추상화, 동일한 커널 인터페이스.
2. FD는 단지 숫자일 뿐이다 - 커널이 실제 상태를 유지한다. 프로세스는 이에 대한 참조를 가지고 있다.
3. 열린(open) 상태가 사용 중(in use)을 의미하지 않는다 - 누출된 FD는 열린 상태로 남아 아무것도 읽지 않더라도 한도에 포함된다.
4. fork는 파일이 아닌 참조를 복사한다 - fork 후 부모와 자식 프로세스는 동일한 기본 파일 설명을 공유한다.
5. 닫기는 당신의 몫이다 - 커널은 프로세스가 종료되거나 close()를 호출할 때까지 정리하지 않는다.
6. 한도는 프로세스별로 적용되며 전역이 아니다 - 하나의 폭주 프로세스가 자신의 한도를 소진해도 다른 프로세스에 영향을 주지 않는다.

<a href="../../assets/linux/image-072.png"><img src="../../assets/linux/image-072.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>느린 데이터베이스 디버깅</strong></summary>


그가 서버에 로그인했습니다.  
그가 df -h를 실행했습니다.  
그건 30% 여유 공간을 보여줬습니다.  
그는 어깨를 으쓱하며 저장 공간이 문제가 아니라고 말했습니다.

나는 그에게 inode를 무시하는 게 즐거운지, 아니면 작은 파일을 싫어하는지 물었습니다.

그는 당황한 표정으로 df -h가 표준이라고 말했습니다.  
나는 그에게 df -h는 공간을 보여줄 뿐 inode는 아니라고 말했습니다. 수백만 개의 빈 임시 파일이 inode를 소진시킬 수 있는데 공간은 괜찮아 보일 수 있죠. 그는 그 차이를 알지 못할 겁니다.

나는 그에게 df -i를 보여줬습니다.  
그건 100% inode 사용량을 보여줬습니다.  
나는 그에게 df -h 때문에 우리가 유령 같은 공간 문제를 찾느라 45분을 낭비했다고 말했습니다.

나는 공간과 inode 둘 다에 알림을 보내는 cron 스크립트를 작성하고 그에게 팀에게 그걸 설명하게 했습니다.


</details>

---


<details>
<summary><strong>명령어 모음</strong></summary>


- unshare
    
    리눅스에서, 도커나 어떤 컨테이너 런타임도 없이, 고유한 프로세스 트리, 마운트 뷰, 호스트네임, 네트워크 등에서 프로그램을 격리된 환경에서 실행할 수 있습니다.
    
    커널이 직접 처리합니다.
    
    그것을 unshare라고 부릅니다. 보이는 프로세스는 몇 개뿐입니다. 시스템의 나머지 부분은 숨겨집니다.
    
    <a href="../../assets/linux/image-073.png"><img src="../../assets/linux/image-073.png" alt="image.png" width="600"></a>
    
- 초보자가 알아야 할 10가지 Linux 명령어
    1. pwd → 현재 디렉토리
    2. ls → 파일 목록 표시
    3. cd → 디렉토리 변경
    4. mkdir → 폴더 생성
    5. touch → 파일 생성
    6. cat → 파일 내용 보기
    7. cp → 파일 복사
    8. mv → 파일 이동/이름 변경
    9. rm → 파일 삭제
    10. grep → 텍스트 검색


</details>

---


<details>
<summary><strong>Bash 스크립팅 기초</strong></summary>


<a href="../../assets/linux/image-074.png"><img src="../../assets/linux/image-074.png" alt="image.png" width="600"></a>

스크립트 실행 기본 명령어: `bash script.sh`

### 1. Shebang Line (셔뱅 라인)

스크립트를 실행할 인터프리터를 지정합니다.

```jsx
#!/bin/bash
```

### 2. Variables (변수)

변수를 선언하고 값을 할당합니다.

```jsx
username="Jay"
filename=$3
```

### 3. User Input (사용자 입력)

사용자로부터 입력을 받아 변수에 저장합니다.

```jsx
read -p "Enter your username: " user
echo "Username: $user"
```

### 4. Conditional if Statement (if 조건문)

조건에 따라 다른 코드를 실행합니다. `$EUID`를 통해 루트 사용자 여부를 확인합니다.

```jsx
if [ "$EUID" -ne 0 ]; then
    echo "You are not running this script as the root user."
else
    echo "You are running this script as the root user."
fi
```

### 5. For Loop (For 반복문)

지정된 범위(`{1..5}`) 내에서 반복 실행합니다.

```jsx
echo "Counting to 5:"
for i in {1..5}; do
    echo "$i"
done
```

### 6. Functions (함수)

재사용 가능한 코드 블록을 정의하고 호출합니다.

```jsx
function greet() {
    echo "Hello, $1!"
}
greet "Alice"
```

### 7. Conditional Case Statement (Case 조건문)

변수의 값에 따라 여러 분기 중 하나를 실행합니다.

```jsx
echo "Enter a number between 1 and 2: "
read num
case $num in
    1) echo "You chose one." ;;
    2) echo "You chose two." ;;
    *) echo "Invalid choice." ;;
esac
```

### 8. File Operations (파일 작업)

파일의 존재 여부 및 디렉터리 여부를 확인합니다.

```jsx
if [ -e "$filename" ] && [ -d "$filename" ]; then
    echo "File exists and is a directory."
else
    echo "File does not exist or is not a directory."
fi
```

### 9. Command Line Arguments (명령줄 인수)

스크립트 실행 시 전달된 인수(`$1`, `$2` 등)를 참조합니다.

```jsx
echo "First argument: $1"
echo "Second argument: $2"
```

### 10. Exit Status Codes (종료 상태 코드)

직전 명령어의 성공/실패 여부를 나타내는 종료 코드(`$?`)를 확인합니다.

```jsx
cat nonexistent-file.txt 2> /dev/null
echo "Exit status: $?"
```

### 11. Indexed Arrays (인덱스 배열)

숫자 인덱스를 사용하는 배열을 선언하고 접근합니다.

```jsx
fruits=("Apple" "Orange" "Banana")
echo "Fruits: ${fruits[0]}"
```

### 12. Associative Arrays (연관 배열)

문자열 키를 사용하는 배열을 선언(`declare -A`)하고 접근합니다.

```jsx
declare -A capitals
capitals[USA]="Washington D.C."
capitals[France]="Paris"
echo "Capital of France: ${capitals[France]}"
```

### 13. Command Substitution (명령어 치환)

명령어의 실행 결과를 변수에 저장합니다.

```jsx
current_date=$(date)
echo "Today's date is: $current_date"
```

### 14. Command Line Redirections (명령줄 리다이렉션)

표준 출력 및 표준 에러를 파일이나 `/dev/null`로 보냅니다.

```jsx
echo "This is a sample text." > example.txt
find / -name hello.txt &> /dev/null
```

### 15. Arithmetic Operations (산술 연산)

`expr` 명령어를 사용하여 수학 연산을 수행합니다.

```jsx
result=$( expr 15 - 2 )
echo $result
```

### 16. Parameter Expansion (매개변수 확장)

변수 값을 조작하여 문자열의 일부(여기서는 파일명)를 추출합니다.

```jsx
SRC="/path/to/foo.cpp"
BASEPATH=${SRC##*/}
echo $BASEPATH
```

### 17. Process Signal Handling (프로세스 시그널 처리)

`trap` 명령어를 사용하여 특정 시그널(예: `SIGTERM`) 수신 시 수행할 동작을 정의합니다.

```jsx
trap 'echo "Received SIGTERM signal. Cleaning up..."; exit' SIGTERM
```

### 18. Comments (주석)

단일 줄 주석 및 여러 줄 주석을 작성합니다.

```jsx
# This is a single line comment

:' this a multiline
comment'
```


</details>

---


<details>
<summary><strong>인프라 엔지니어가 알아야 할 Linux 파일 시스템 계층</strong></summary>


/ → 루트 디렉토리. 모든 것이 여기서 시작됩니다  
/bin → 필수 사용자 명령어 (ls, cp, mv)  
/sbin → 시스템 관리자 명령어 (fdisk, ifconfig)  
/etc → 설정 파일 (nginx.conf, sshd_config)  
/var → 가변 데이터 (로그, 메일, 스풀, 데이터베이스)  
/var/log → 시스템 및 애플리케이션 로그  
/home → 사용자 홈 디렉토리  
/root → 루트 사용자의 홈 (/)과 다릅니다  
/tmp → 임시 파일 (재부팅 시 삭제됨)  
/usr → 사용자 프로그램 및 라이브러리  
/opt → 선택적 타사 소프트웨어  
/dev → 장치 파일 (디스크, 터미널)  
/proc → 실행 중인 프로세스에 대한 가상 파일 시스템  
/sys → 커널 및 하드웨어 정보  
/boot → 부트로더 및 커널 파일  
/mnt → 임시 마운트 지점  
/media → 이동식 미디어 (USB, CD)  
/lib → /bin 및 /sbin용 공유 라이브러리

<a href="../../assets/linux/image-075.png"><img src="../../assets/linux/image-075.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>리눅스 로그 파싱 명령어</strong></summary>


### 1. 검색 및 패턴 매칭 (Search & Pattern Matching)

특정 패턴이나 정규 표현식을 사용하여 텍스트를 찾는 도구들입니다.

| **명령어** | **설명** |
| --- | --- |
| **grep** | 정규 표현식을 사용하여 텍스트를 검색하고 일치하는 라인을 출력합니다. |
| **ripgrep** | 현재 디렉토리를 재귀적으로 검색하는 라인 중심 검색 도구로, 속도가 매우 빠릅니다. |
| **ag (The Silver Searcher)** | 속도에 최적화된 코드 검색 도구로, 프로그래머들 사이에서 인기가 높습니다. |
| **pt (The Platinum Searcher)** | 속도와 효율성에 중점을 둔 코드 검색 도구로, ag나 ripgrep과 유사합니다. |
| **ack** | 개발자 친화적인 검색 도구로, 특정 코드 파일 형식을 인식하며 기본적으로 버전 관리 디렉토리를 무시합니다. |
| **ugrep** | 재귀 검색, 정규 표현식 패턴, 유니코드를 지원하는 풍부한 기능의 검색 도구입니다. |
| **agrep** | "Approximate grep"의 약자로, 텍스트 내에서 유사하거나 오타가 있는 단어를 찾는 근사치 매칭을 지원합니다. |
| **ngrep** | 네트워크 패킷 분석 도구로, 네트워크 트래픽에서 정규 표현식 패턴을 검색하고 필터링합니다. |

### 2. 텍스트 변환 및 조작 (Text Transformation & Manipulation)

텍스트의 내용을 수정, 변환 또는 특정 부분만 추출하는 도구들입니다.

| **명령어** | **설명** |
| --- | --- |
| **sed** | 강력한 스트림 에디터로, 정규 표현식을 기반으로 텍스트 검색, 교체, 삽입, 삭제 등의 작업을 수행합니다. |
| **awk** | 데이터 조작, 텍스트 추출 및 보고서 생성에 사용되는 다목적 텍스트 처리 도구입니다. |
| **tr** | "Translate"의 약자로, 텍스트 스트림에서 문자를 변환, 삭제 또는 압축하는 데 사용됩니다. |
| **cut** | 파일이나 데이터 스트림의 각 라인에서 특정 섹션(필드나 열)을 추출합니다. |
| **rev** | 데이터 스트림이나 텍스트 파일의 각 라인에 있는 문자 순서를 반대로 뒤집습니다. |
| **nl** | 텍스트 파일이나 데이터 스트림의 각 라인에 줄 번호를 추가합니다. |

### 3. 출력 및 조회 (Output & Viewing)

데이터를 화면에 출력하거나 형식을 지정하여 보여주는 도구들입니다.

| **명령어** | **설명** |
| --- | --- |
| **cat** | "Concatenate"의 약자로, 하나 이상의 파일 내용을 표시하거나 여러 파일을 하나로 합칩니다. |
| **tac** | `cat`의 역순으로, 파일의 내용을 마지막 줄부터 거꾸로 출력합니다. |
| **head** | 파일의 처음 몇 줄(기본 10줄)을 표시합니다. |
| **tail** | 파일의 마지막 몇 줄을 표시하며, 실시간 로그 모니터링에 자주 사용됩니다. |
| **less/more** | 터미널 화면을 넘어가는 긴 텍스트 파일을 한 번에 한 화면씩 끊어서 볼 수 있게 해주는 페이저 프로그램입니다. |
| **echo** | 텍스트나 변수를 표준 출력(주로 터미널)으로 출력합니다. |
| **printf** | 데이터를 특정 형식(너비, 정밀도, 정렬 등)에 맞춰 포맷팅하여 출력합니다. |
| **watch** | 지정된 명령어를 정기적인 간격(기본 2초)으로 반복 실행하여 결과를 실시간으로 보여줍니다. |
| **ccze** | 로그 파일을 색상화하여 가독성을 높여주는 도구입니다. |

### 4. 데이터 정리 및 분석 (Sorting & Analysis)

데이터를 정렬하거나 중복을 제거하고 통계를 내는 도구들입니다.

| **명령어** | **설명** |
| --- | --- |
| **sort** | 텍스트 파일의 라인을 오름차순 또는 내림차순으로 정렬합니다. |
| **uniq** | 정렬된 파일이나 스트림에서 중복된 라인을 제거합니다. 보통 `sort`와 함께 사용됩니다. |
| **wc** | 텍스트 파일이나 스트림 내의 줄 수, 단어 수, 문자 수를 계산합니다. |

### 5. 파일 비교 및 병합 (Comparison & Merging)

두 개 이상의 파일을 비교하거나 합치는 도구들입니다.

| **명령어** | **설명** |
| --- | --- |
| **diff** | 두 텍스트 파일의 내용을 비교하여 차이점을 출력합니다. |
| **vimdiff** | Vim 에디터 내에서 두 개 이상의 파일을 시각적으로 비교하고 병합할 수 있도록 실행합니다. |
| **comm** | 정렬된 두 파일을 비교하여 각 파일에만 있는 라인과 공통된 라인을 출력합니다. |
| **paste** | 여러 파일이나 데이터 스트림의 라인을 나란히 병합합니다. |

### 6. 특수 포맷 처리 (Specialized Formats)

JSON이나 CSV와 같은 구조화된 데이터를 처리하는 도구들입니다.

| **명령어** | **설명** |
| --- | --- |
| **jq** | 커맨드라인용 JSON 처리기로, JSON 데이터를 쿼리, 조작 및 포맷팅하는 데 필수적입니다. |
| **csvcut** | CSV 파일에서 특정 열을 선택하거나 작업하기 위한 유틸리티입니다. |


</details>

---


<details>
<summary><strong>인프라 엔지니어가 매일 실행하는 리눅스 명령어들</strong></summary>


서버 터졌을 때 원인도 모르고 우왕좌왕하는 초보 엔지니어라면 당장 터미널 켜고 쳐봐야 할 12가지 필수 리눅스 명령어 세트임. uptime부터 dmesg까지 서버 내부의 디스크, 메모리, 포트 상태를 웹 UI 없이 날것 그대로 빠르게 진단할 때 유용함. 복잡한 모니터링 툴이 안 먹히는 최악의 장애 순간을 대비해 무조건 저장해두고 손에 익혀야 할 기본 스펙임

uptime → 서버가 얼마나 오래 실행되었는지  
df -h → 디스크 공간 사용량  
free -h → 메모리 사용량  
top / htop → 실시간 프로세스 및 리소스 보기  
ss -tlnp → 리스닝 포트 및 프로세스  
journalctl -u <service> -f → 실시간 서비스 로그  
systemctl status <service> → 서비스 상태  
systemctl --failed → 한 번에 모든 실패한 서비스  
ip a → 네트워크 인터페이스 및 IP  
ip r → 라우팅 테이블  
dmesg | tail → 최근 커널 메시지  
last → 최근 로그인 기록


</details>

---


<details>
<summary><strong>인프라 개념: systemd</strong></summary>


리눅스 서버가 부팅될 때, 커널을 시작하고, 파일 시스템을 마운트하고, 네트워킹을 활성화하고, 서비스를 실행하며, 종료를 처리해야 하는 무언가가 필요합니다. 그 무언가가 바로 systemd, PID 1, 거의 모든 현대 리눅스 배포판의 init 시스템입니다.

systemd가 관리하는 모든 것은 유닛입니다. 가장 일반적인 유형:  
→ .service - 데몬 (nginx, sshd, docker)  
→ .timer - 예약된 작업 (현대적인 cron 대안)  
→ .socket - 네트워크 또는 IPC 소켓  
→ .mount - 파일 시스템 마운트

매일 사용할 명령어들:

- systemctl status nginx - 실행 중인가?
- systemctl restart nginx - 재시작하기
- systemctl enable nginx - 부팅 시 시작하기
- journalctl -u nginx -f - 로그 추적하기

systemd를 이해하면 리눅스 서버가 실제로 어떻게 작동하는지 이해하게 됩니다.

<a href="../../assets/linux/image-076.png"><img src="../../assets/linux/image-076.png" alt="image.png" width="600"></a>

요즘 인공지능이 코드 다 짜주니까 서버 아키텍처나 운영체제 기초는 몰라도 된다는 착각이 팽배해지는 듯.. 인프라 장애는 에이전트가 대신 밤새워 고쳐주지 않고 결국 터미널 켜서 systemctl 뒤지는 노가다로 귀결됨. 도커나 쿠버네티스 뒤에 숨어서 리눅스 기초 건너뛴 백엔드 개발자들이 장애 대응할 때 꺼내봐야 하는 인프라 핵심 요약임.


</details>

---


<details>
<summary><strong>Linux RAM 요구 사항이 정말 터무니없어 🤯</strong></summary>


- 🟠 Ubuntu - 6 GB
- 🎮 SteamOS - 4 GB
- 🚀 Pop!_OS - 4 GB
- 🔵 Fedora - 2 GB
- 🎩 Red Hat Enterprise Linux - 2 GB
- 🦎 openSUSE - 2 GB
- 🍃 Linux Mint - 2 GB
- 🪟 Zorin OS - 2 GB
- 🛡️ Kali Linux - 2 GB
- 🏔️ Manjaro - 2 GB
- 🏔️ Rocky Linux - 2 GB
- 🎯 CentOS Stream - 2 GB
- 🕊️ Lubuntu - 1 GB
- 📦 Debian - 512 MB
- 🐧 Arch Linux - 512 MB
- 🪶 Puppy Linux - 256 MB
- 💿 Tiny Core Linux - 64 MB

Linux는 감자부터 워크스테이션까지 모든 것에서 실행될 수 있어.


</details>

---


<details>
<summary><strong>🔑 chmod vs chown</strong></summary>


1. chmod = 권한 변경 파일을 읽기, 쓰기, 실행할 수 있는 사용자를 제어합니다.
    
    chmod 755 [http://script.sh](http://script.sh/)
    
    - > 소유자: rwx | 그룹: r-x | 기타: r-x
2. chown = 소유권 변경 파일이나 디렉토리의 실제 소유자를 변경합니다.
    
    chown ubuntu:developers [http://deploy.sh](http://deploy.sh/)
    
    - > 소유자 = ubuntu | 그룹 = developers

간단한 비유:  
→ chown = 집을 소유한 사람 🏠  
→ chmod = 키를 받는 사람 & 집 안에서 할 수 있는 일 🔑


</details>

---


<details>
<summary><strong>⚠️ 커리어를 끝장낼 수 있는 7가지 Linux 명령어</strong></summary>


1️⃣ rm -rf / --no-preserve-root  
→ 시스템의 모든 파일을 삭제합니다. 확인 절차 없음. 되돌리기 불가능.

2️⃣ :(){ :|:& };:  
→ 포크 폭탄. 커널이 다른 것을 스케줄할 수 없을 때까지 프로세스를 생성합니다.

3️⃣ dd if=/dev/zero of=/dev/sda  
→ 디스크를 바이트 단위로 0으로 덮어씁니다. Ctrl+C를 누르기 전에 데이터가 사라집니다.

4️⃣ dd if=/dev/urandom of=/dev/mem  
→ RAM에 직접 쓰레기 데이터를 씁니다. 커널은 이로부터 복구되지 않습니다.

5️⃣ wipefs -a /dev/sda  
→ 파티션 테이블을 파괴합니다. 데이터는 여전히 남아 있지만 — OS는 그것을 찾을 방법을 모릅니다.

6️⃣ while :; do mkdir ; done  
→ 디스크 공간이 남아 있어도 inode가 소진될 때까지 파일 시스템을 디렉토리로 가득 채웁니다.

7️⃣ echo c > /proc/sysrq-trigger  
→ 즉시 커널 패닉을 강제합니다. 경고 없음, 로그도 작성되지 않음.

이 모든 명령어가 실제 프로덕션 사고로 이어진 적이 있습니다.


</details>

---


<details>
<summary><strong>리눅스 데스크톱만 1주일 동안 써본 후기:</strong></summary>


카카오톡 불편하지만 잘 돌아감  
한글 입력 문제 전혀 없음  
지문 인식 잘 됨  
윈도우 11 램 사용량 절반  
32기가 기준 20을 넘기지 않는 중  
PowerShell 말고 zsh, bash 쓸 수 있음

그냥 쓰면 됩니다. 궁금하셨던 분들은 듀얼 부팅해 보세요. 재밌습니다.


</details>

---


<details>
<summary><strong>리눅스 커널 정리 /with MINZKN</strong></summary>


[리눅스 커널 정리 /with MINZKN](https://www.minzkn.com/linuxkernel/index.html)


</details>

---


<details>
<summary><strong>두 개의 파일을 가지고 있고, 이를 나란히 비교하고 싶다면.</strong></summary>


```
sdiff file1 file2
```

예를 들어:

```
sdiff old.txt new.txt
```

이 명령은 두 파일을 나란히 표시하고 차이점을 강조합니다.

또한 다음도 시도해 볼 수 있습니다:

```
sdiff config_old.txt config_new.txt
sdiff users_old.txt users_new.txt
sdiff list1.txt list2.txt
```

설정 파일, 목록 또는 문서 변경 사항을 비교하는 데 완벽합니다.

<a href="../../assets/linux/image-077.png"><img src="../../assets/linux/image-077.png" alt="image.png" width="600"></a>


</details>

---


<details>
<summary><strong>터미널에서 파일 찾느라 cd → ls → cd .. → ls 무한 반복하는 사람?</strong></summary>


GitHub 2.2만 Star `Superfile`은

터미널 안에 듀얼 패널 파일 관리기를 넣어주는 툴임. 

왼쪽엔 원본 폴더, 오른쪽엔 목적지 폴더 띄워두고

복사·이동·이름 변경·검색·일괄 처리까지 키보드로 끝낼 수 있음.

Vim 키바인딩도 지원해서

터미널 오래 쓴 사람은 거의 바로 적응할 듯.

미리보기, 테마, 플러그인까지 있고

Go 기반 단일 바이너리라 가볍게 설치 가능.

macOS·Linux는 한 줄 설치, Windows도 winget·Scoop 지원.

하루 종일 터미널에 사는 사람이라면

파일 찾는 스트레스부터 줄여보셈. 

[https://github.com/yorukot/superfile](https://github.com/yorukot/superfile)


</details>

---


<details>
<summary><strong>리눅스에서 차이가 나는 건 아는 명령어의 수가 아니야.</strong></summary>


장애 발생 시 df -h→free -m→journalctl→ss -tlnp 순으로 확인할 수 있는지 여부야.

디스크, 메모리, 로그, 네트워크 순으로 하나씩 확인하기만 해도 원인의 8할은 좁힐 수 있어.

암기보다 순서.

이 4가지만 메모해두길 바래.


</details>

---


<details>
<summary><strong>이 Linux 명령어들이 지난 13년간의 IT 경력에서 가장 큰 도움을 주었습니다</strong></summary>


일상적인 것들:

- ps aux | grep {process} - 그 교활한 프로세스 찾기
- lsof -i :{port} - 누가 그 포트를 점유하고 있는가?
- df -h - 고전적인 "공간이 부족해요" 확인기
- netstat -tulpn - 네트워크 연결 탐정
- kubectl get pods | grep -i error - K8s 문제 찾기

로그 관련 명령어:

- tail -f /var/log/* - 실시간 로그 감시자
- journalctl -fu service-name - SystemD 로그 추적자
- grep -r "error" . - 오류 사냥꾼
- zcat access.log.gz | grep "500" - 압축 로그 닌자
- less +F - 더 나은 tail 명령어

컨테이너 CLI:

- docker ps --format '{{.Names}} {{.Status}}' - 깔끔한 상태 확인
- docker stats --no-stream - 빠른 자원 확인
- crictl logs {container} - 원시 컨테이너 이야기
- docker exec -it - 컨테이너 백도어
- podman top - 컨테이너 내부 프로세스 엿보기

시스템 탐정들:

- htop - 시스템 자원 이야기꾼
- iostat -xz 1 - 디스크 성능 시인
- free -h - 메모리 미스터리 해결사
- vmstat 1 - 시스템 활력 징후
- dmesg -T | tail - 커널의 최근 소문

네트워크 관련:

- curl -v - HTTP 대화 디버거
- dig +short - 빠른 DNS 조회
- ss -tunlp - 소켓 통계 간소화
- iptables -L - 방화벽 규칙 읽기
- traceroute - 경로 찾기

파일 및 기타:

- find . -name "*.yaml" -type f - YAML 사냥꾼
- rsync -avz - 더 나은 파일 복사기
- tar -xvf - 압축 해제기 (네, 우리 모두 이걸 구글링하죠)
- ln -s - 심링크 마법사
- chmod +x - 실행 가능하게 만들기

성능:

- strace -p {pid} - 시스템 호출 스파이
- tcpdump -i any - 네트워크 패킷 스니퍼
- sar -n DEV 1 - 네트워크 통계 감시
- uptime - 부하 평균 한눈에
- top -c - 고전적인 프로세스 뷰어

Git 필수:

- git log --oneline - 역사 간소화
- git reset --hard HEAD^ - "앗" 지우개
- git stash - 작업 숨기기
- git diff --cached - 스테이징된 것 확인
- git blame - "누가 이걸 했어?" 해결사

빠른 수정:

- sudo !! - 마지막 명령어를 sudo로 실행
- ctrl+r - 명령어 히스토리 검색
- history | grep - 명령어 타임머신
- alias - 명령어 단축키 제작기
- watch - 명령어 반복자
</details>

---

<!-- devtrack-draft-id: 00920d3a-238e-47e6-a6e1-0a9d62ed7955 -->
<details>
<summary><strong>Strata 1.0이 출시되었습니다.</strong></summary>

리눅스 최고의 파일 관리자, 완전 오픈 소스.

45일, 775 커밋, 38 기여자, ~300K 줄의 Rust.

https://stratafiles.io/

</details>

---

<!-- devtrack-draft-id: 7e874299-6d32-4ffe-ad3d-eee9f0b5ae47 -->
<details>
<summary><strong>진짜 Linux를 써본 사람이라면, 지금 많은 AI Agent 튜토리얼을 보면서 마음이 꽤 복잡할 거예요.</strong></summary>

왜냐하면 알게 되니까, AI는 2026년 거라는 거죠.

많은 소위 Agent 인프라가 대충 1996년 거라는 거예요.

Agent한테 사용자 따로 만들어주면, 그걸 '신원 격리'라고 해요.

chmod 한 번 해주면, '최소 권한'이라고 해요.

디렉토리 하나 나누면, '워크스페이스 샌드박스'라고 해요.

sudo 제한하면, '보안 경계'라고 해요.

systemd 데몬 프로세스라고, 'Agent 런타임'이라고 해요.

cron으로 타이밍 잡아서 돌리면, '자율 스케줄러'라고 해요.

journalctl로 로그 보면, '관찰 가능성'이라고 해요.

SSH로 원격 접속하면, '휴먼 인 더 루프'라고 해요.

Docker로 한 겹 씌우면, '보안 실행 환경'이라고 해요.

프로세스 죽으면 자동으로 다시 띄우면, '셀프 힐링'이라고 해요.

몇 개 스크립트 서로 호출하는 거만으로, 벌써 '멀티 에이전트 아키텍처' 그림 그리기 시작해요.

Redis 하나 더 끼얹으면, 다음 날 바로 펀딩 받을 기세예요.

가끔 이런 아키텍처 다이어그램 보면, 진짜 많이 배우는 기분이에요.

원래 내가 서버 관리할 때 매일 Agent 인프라 짜고 있었는데, 그땐 아무도 이 용어가 돈이 된다고 말 안 해줬어요.

Linux가 진짜 편한 점이 바로 여기예요.

Agent를 전혀 믿을 필요가 없어요.

그냥 평범한 사용자 하나 주고.

홈 디렉토리 하나 주고.

읽어야 할 건 읽기 권한 주고.

써야 할 건 쓰기 권한 주고.

건드릴 거 없으면 쳐다보지도 못하게 하고.

CPU, 메모리, 프로세스, 포트, 파일, 네트워크, 다 관리할 수 있어요.

장기적으로 돌리려면 systemd.

임시로 돌리려면 tmux.

타이밍 맞춰 돌리려면 cron.

격리하려면 컨테이너.

그래도 불안하면 VM.

최고로 불안하면 그냥 인터넷 끊어요.

그래서 많은 Linux 베테랑 유저들이 Agent 놀 때 적응이 엄청 빨라요.

남들은 아직 AI가 명령 실행하는 걸 어떻게 우아하게 관리할지 연구 중인데.

Linux 유저들은 반나절 쳐다보고.

아.

이게 그냥 좀 믿음직하지 못한 평범한 사용자 하나 추가된 거잖아.

<a href="../../assets/drafts/06c04bdc-4f6c-4164-af4d-19d3ecd183e6.jpg"><img src="../../assets/drafts/06c04bdc-4f6c-4164-af4d-19d3ecd183e6.jpg" alt="HRIQoEbbwAEuTiX.jpg" width="600"></a>

</details>

---

<!-- devtrack-draft-id: c27f0a6a-e17f-48f2-bfa1-053503f0a21e -->
<details>
<summary><strong>새로운 버전인 Linux Mint 27 "Adrien"은 Ubuntu 26.04 LTS 기반으로 크리스마스에 출시될 예정입니다.</strong></summary>

https://itsfoss.com/news/linux-mint-27-announced/

</details>

---

<!-- devtrack-draft-id: a43ce766-a29f-4040-ac17-837ac996d5ce -->
<details>
<summary><strong>Linux용 악성코드 스캐너</strong></summary>

- 다단계 위협 탐지(MD5, SHA-256, HEX, YARA, 통계 분석), ClamAV 통합, 실시간 inotify 모니터링, 격리/치료/복원 작업, 다중 채널 알림(이메일, Slack, Telegram, Discord) 기능을 제공합니다.

https://github.com/rfxn/linux-malware-detect

</details>

---

<!-- devtrack-draft-id: 0a54d67c-e0f2-42be-bcbb-9a1e4c24090e -->
<details>
<summary><strong>Ubuntu는 수십 년 된 GNU 핵심 유틸리티를 Rust로 공식 대체했습니다.</strong></summary>

cp, mv, rm 같은 일상적인 명령어도 이제 기본적으로 Rust 기반 구현을 사용합니다.

Ubuntu 26.10 “Stonking Stingray”가 출시되었으며, GNU Coreutils의 Rust 기반 대안인 uutils로의 마이그레이션을 완료했습니다.

여전히 동일한 명령어를 입력합니다. 변경된 것은 파일을 처리하는 하부 소프트웨어입니다.

이 전환은 점진적으로 이루어졌습니다. Ubuntu는 뛰어난 문제들이 해결되는 동안 cp, mv, rm을 보류했습니다.

이번 릴리스가 전환을 완료합니다.

또한 GNOME 51, 새로운 RISC-V 데스크톱 이미지, 그리고 확장된 하드웨어 기반 디스크 암호화 지원을 가져옵니다.

</details>

---

<!-- devtrack-draft-id: 7f1cb57b-d45d-43d0-a456-07ef0fb6269e -->
<details>
<summary><strong>누구나 이렇게 말합니다. “리눅스는 안전하고, 바이러스가 리눅스를 표적으로 삼는 경우는 드물다.”</strong></summary>

하지만 실제로 왜 그런 걸까요?  

진짜 이유를 아는 사람은 거의 없습니다:  

1. 설계상 엄격한 사용자 권한 체계  
    
    리눅스에서 일반 사용자는 기본적으로 루트 권한을 갖지 않습니다.  
    
    악성코드는 권한 상승 없이는 시스템 수준 파일을 수정할 수 없으며, 권한 상승에는 보통 인증이 필요합니다.  
    
2. 신뢰할 수 있는 저장소에서 소프트웨어 제공  
    
    리눅스 사용자는 아무 실행 파일을 다운로드하는 대신, 암호학적 패키지 검증이 적용된 공식 저장소에서 소프트웨어를 설치할 수 있습니다.  
    
    이는 악성 소프트웨어를 설치할 위험을 줄여 줍니다.  
    
3. 오픈소스는 더 많은 사람이 코드를 살펴본다는 뜻  
    
    리눅스는 오픈소스입니다.  
    
    전 세계 개발자들이 코드를 검사하고, 감사하고, 개선할 수 있습니다. 취약점은 빠르게 발견되고 패치될 수 있습니다.  
    
4. 파편화된 생태계  
    
    리눅스에는 우분투, 페도라, 아치를 비롯해 수백 개의 배포판이 있습니다.  
    
    한 환경을 위해 설계된 악성코드는 수정 없이는 다른 환경에서 작동하지 않을 수 있습니다.  
    
5. 내장된 보안 기능  
    
    리눅스는 다음과 같은 보호 기능을 지원합니다:  
    
    - SELinux / AppArmor  
    - 주소 공간 레이아웃 무작위화(ASLR)  
    - 메모리 보호 메커니즘  
    
    이러한 기능은 악성코드가 실행되더라도 할 수 있는 일을 제한하는 데 도움이 됩니다.  
    
6. 데스크톱 사용자를 표적으로 삼을 유인이 낮음  
    
    리눅스는 서버 환경에서 지배적이지만, 데스크톱 시장 점유율은 훨씬 작습니다.  
    
    공격자들은 잠재적 피해자가 더 많은 플랫폼을 표적으로 삼는 경우가 많습니다.  
    
7. 빈번한 보안 업데이트  
    
    리눅스 배포판은 정기적으로 보안 패치를 출시하여, 알려진 취약점이 패치되지 않은 상태로 남아 있는 시간을 줄이는 데 도움이 됩니다.  
    
8. 더 많은 제어와 가시성  
    
    리눅스는 사용자가 프로세스, 권한, 서비스, 시스템 활동을 검사할 수 있는 강력한 도구를 제공합니다.  
    
    이는 의심스러운 행동을 조사하기 쉽게 만들 수 있습니다.  
    

결론:  

리눅스는 바이러스에 안전하지 않습니다. 어떤 운영체제도 안전하지 않습니다.  

하지만 리눅스의 권한 모델, 보안 기능, 소프트웨어 생태계, 오픈소스 개발은 리눅스를 보안 측면에서 강력한 플랫폼으로 만듭니다.  

</details>

---

<!-- devtrack-draft-id: 72461b2a-6dc6-42f1-9138-577664bfdcc9 -->
<details>
<summary><strong>리눅스 파일 관리 명령어.</strong></summary>

- `touch file.txt` → 파일 생성  
- `mkdir folder` → 디렉토리 생성  
- `mkdir -p a/b/c` → 중첩된 디렉토리 생성  
- `cp file.txt backup.txt` → 파일 복사  
- `mv file.txt folder/` → 파일 이동  
- `rm file.txt` → 파일 삭제  
- `rm -r folder/` → 디렉토리 삭제  
- `cat file.txt` → 파일 내용 표시  
- `less file.txt` → 파일을 페이지 단위로 읽기  
- `head -n 10 file.txt` → 처음 10줄 표시  
- `tail -f app.log` → 로그 업데이트 추적  

</details>

---

<!-- devtrack-draft-id: fcdccc0b-1379-401b-8632-789deed32162 -->
<details>
<summary><strong>리눅스는 단순하다  </strong></summary>

- 모든 것이 파일이다  
- 모든 것이 프로세스로 실행된다  
- 모든 것이 흔적을 남긴다  
- 모든 것이 하나의 부모로부터 시작된다  
- 모든 것이 소유자를 가진다  
- 모든 것이 스트림이다  
- 모든 것이 일반 텍스트로 구성된다  
- 모든 것이 네트워크를 통해 소통한다  
- 모든 것이 작은 도구들로 만들어진다  
- 모든 것이 문서화되어 있다  

이미 그렇지 않다면, 이제 가서 리눅스와 사랑에 빠져라  

</details>

---

<!-- devtrack-draft-id: 9abcec07-da65-451a-95ff-c426b40cc4c8 -->
<details>
<summary><strong>리눅스에서 서비스가 시작되지 않을 때, 먼저 무엇을 확인할까?  </strong></summary>

```
systemctl status 서비스명
```
이렇게 하면 서비스의 상태나 오류의 개요를 확인할 수 있습니다.  
더 자세히 알아보고 싶다면,  
```
journalctl -u 서비스명  
```
으로 관련 로그를 확인하세요.  

중요한 것은, 오류가 발생했다고 해서 바로 설정을 변경하지 않는 것입니다.  
우선 로그를 읽고 원인을 좁혀보세요.  
리눅스 공부에서도 의식하고 싶은 포인트입니다.  

</details>

---

<!-- devtrack-draft-id: 9cc76479-3be2-459e-898b-dc0d2da1a6d4 -->
<details>
<summary><strong>Linux 명령어 위험도 순위</strong></summary>


🟢 ls -la - 안전함  
🟢 df -h - 안전함  
🟢 ps aux - 안전함  
🟢 tail -f app.log - 안전함  
🟢 journalctl -u nginx - 안전함  

🟡 chmod -R 755 . - 주의하세요  
🟡 chown -R www-data . - 주의하세요  
🟡 mv * ../old - 주의하세요  
🟡 kill -9 <pid> - 주의하세요  
🟡 sed -i 's/a/b/g' *.conf - 주의하세요  

🔥 rm -rf * (잘못된 폴더) - 위험함  
🔥 crontab -r - 위험함  
🔥 iptables -F over SSH - 위험함  
🔥 pkill -9 postgres - 위험함  
🔥 userdel -r - 위험함  

💀 rm -rf / --no-preserve-root - 프로덕션 킬러  
💀 dd if=/dev/zero of=/dev/sda - 프로덕션 킬러  
💀 chmod -R 777 / - 프로덕션 킬러  
💀 mkfs.ext4 /dev/sda1 - 프로덕션 킬러  
💀 mv /etc /etc.bak - 프로덕션 킬러  

</details>

---

<!-- devtrack-draft-id: 6f2cba2f-ded0-4323-94e8-fba80f91ea5d -->
<details>
<summary><strong>Linux는 할리우드가 가진 모든 것을 가지고 있습니다.</strong></summary>

- 좀비: 부모 프로세스가 종료 상태를 수거하지 않은 완료된 프로세스.  
    - `ps -eo pid,ppid,stat,cmd | grep ' Z'`  
- 유령: 프로세스가 열고 있어서 여전히 디스크를 먹어치우는 삭제된 파일.  
    - `lsof +L1`  
- 고아: 부모가 죽은 자식 프로세스. PID 1이 그들을 입양합니다.  
    - `pstree -p`  
- 데몬: 무언가 잘못될 때까지 조용히 실행되는 백그라운드 서비스.  
    - `systemctl list-units --type=service`  
- 킬러: OOM 킬러는 메모리가 부족할 때 프로세스를 골라 종료합니다.  
    - `journalctl -k | grep -i "killed process"`  
- 폭탄: 포크 폭탄은 기계가 죽을 때까지 자신을 복사하는 프로세스입니다.  
    - `ulimit -u`가 당신의 방어 수단입니다  
- 잠자는 자: `kill -9`로도 깨울 수 없는 D 상태의 프로세스  
- 클론과 변신자: `fork`는 프로세스를 복사하고, `exec`는 그 복사본을 다른 프로그램으로 바꿉니다. 당신이 입력하는 모든 명령어가 그렇게 태어납니다  
- 스파이: strace는 프로세스와 커널 간의 모든 대화를 엿듣습니다.  
    - `strace -p <PID>`  
- 죄수: cgroups는 프로세스를 고정된 CPU와 메모리 제한 안에 가둡니다.  
    - `systemd-cgtop`  
- 평행 우주: 네임스페이스는 각 프로세스에 고유한 PID, 네트워크, 마운트를 부여합니다.  
    - `lsns`  
- 경비원: 방화벽은 누가 들어오고 누가 차단되는지 결정합니다.  
    - `nft list ruleset`  
- 환상: `/proc`의 파일들은 실제가 아닙니다. 커널이 당신이 읽는 순간 그걸 만들어 냅니다.  
    - `ls -l /proc/cpuinfo`는 크기 0을 보여주지만, 내용이 있습니다  
- 블랙홀: `/dev/null`에 쓰여진 것은 절대 돌아오지 않습니다  
- 시간 여행자: Linux 시간은 1970-01-01부터 시작합니다.  
    - `date -d@0`  
- 탐정: 로그는 아무도 기억하지 않을 때도 무슨 일이 일어났는지 기억합니다.  
    - `journalctl -u <service>`  
- 부모와 자식: 모든 프로세스는 하나의 부모를 가지고 있으며, 가족 트리는 `PID 1`까지 거슬러 올라갑니다  

할리우드는 단지 영화를 만들었을 뿐입니다. Linux는 거의 모든 디지털 것을 실행해 왔습니다  

</details>

---

<!-- devtrack-draft-id: d094cc55-0b21-4ee2-98e4-f5fc5dd1884c -->
<details>
<summary><strong>리눅스 사용자: 주니어 대 시니어</strong></summary>

👶 주니어:  

- 우분투를 안다.  
- sudo를 안다.  
- apt install을 안다.  
- cd와 ls를 안다.  
- chmod를 안다.  

🧠 시니어:  

- 토큰화를 이해한다.  
- 임베딩을 이해한다.  
- 벡터 데이터베이스를 이해한다.  
- 모델 평가를 이해한다.  
- 환각 현상을 이해한다.  
- 파인튜닝을 이해한다.  
- 추론 비용을 이해한다.  

💀 단순한 SQL 쿼리가 AI 에이전트보다 나은 때를 안다  

</details>

---

<!-- devtrack-draft-id: 8beedbf8-e8cb-4532-a143-59a071179625 -->
<details>
<summary><strong>모든 개발자가 알아야 할 터미널 명령어</strong></summary>

💻 pwd → 지금 어디에 있나요?  
📂 ls → 파일 목록 보기  
🚪 cd → 디렉터리 이동  
📁 mkdir → 폴더 만들기  
📄 touch → 파일 만들기  
📋 cp → 복사  
🚚 mv → 이동/이름 변경  
🗑️ rm → 삭제  
🔎 grep → 텍스트 검색  
👀 cat → 파일 보기  
🧹 clear → 터미널 지우기  
📜 history → 명령어 기록  
⚙️ which → 실행 파일 찾기  
🌐 curl → 요청 보내기  
❓ man → 매뉴얼 읽기  

</details>

---

<!-- devtrack-draft-id: f975899f-9480-41ad-82c2-4c5acf123bf0 -->
<details>
<summary><strong>의외로 알려지지 않은 리눅스의 꿀팁.</strong></summary>

sudo를 깜빡 잊고 권한 오류가 뜨면  

`sudo !!`만 입력하면 돼요.  

바로 직전 명령어에 sudo를 붙여서 그대로 다시 실행해 줍니다.  

긴 명령어를 다시 입력할 필요가 없어요.  

</details>

---
<!-- devtrack-draft-id: 7184e69f-b337-4cd3-9c0f-daee1250ff5e -->
<details>
<summary><strong>업무에서 가장 많이 사용하는 Linux + 조합은 무엇인가요?</strong></summary>

Linux + Bash → 셸 자동화  
Linux + SSH → 원격 접속  
Linux + cron → 작업 스케줄링  
Linux + systemd → 서비스 관리  
Linux + NGINX → 웹 서비스  
Linux + Ansible → 구성 관리  
Linux + cgroups → 컨테이너 격리  
Linux + Docker → 컨테이너화  
Linux + Kubernetes → 오케스트레이션  
Linux + KVM → 가상화  
Linux + eBPF → 커널 수준 관측성  
Linux + Prometheus → 모니터링  
Linux + Slurm → HPC 작업 스케줄링  
Linux + CUDA → GPU 컴퓨팅  
Linux + NCCL → 다중 GPU 통신  
Linux + vLLM → LLM 서빙  
Linux + NVIDIA Dynamo → 분산 추론

커널은 같다. 워크로드는 더 커졌다.  
조합이 다르면 → 역량도 다르다.

Linux는 변하지 않았다.  
그 위에서 돌아가는 것들이 변했다.

Bash 스크립트부터 GPU 클러스터까지 ~  
시스템 엔지니어링은 여전히 인프라의 핵심 역량이다.


</details>

---
<!-- devtrack-draft-id: 1c8d0edc-5259-45f9-9ac5-85d094b9e936 -->
<details>
<summary><strong>이번 주말에도 Linux 튜토리얼을 보는 대신, 이런 것들을 해 보세요:</strong></summary>

1. 삭제됐지만 아직 열려 있는 로그 파일을 복구하세요.
2. 어떤 프로세스가 포트를 점유하고 있는지 찾으세요.
3. systemd 서비스를 만들고 관리하세요.
4. 메모리 누수를 조사하세요.
5. SSH 키 인증을 설정하세요.
6. 예약된 cron 작업이 실패한 이유를 찾으세요.
7. DNS 해석 실패를 디버깅하세요.

이런 문제들이 실제로 직장에서 마주하게 될 문제들입니다.

</details>

---
<!-- devtrack-draft-id: e1a256fd-26ec-4bab-bb3e-a00d611e946e -->
<details>
<summary><strong>많은 사람이 RAG를 언급하면 가장 먼저 떠올리는 것은 Embedding + Vector Database + LLM이다.</strong></summary>

하지만 실제로 RAG는 벡터 검색에 그치지 않는다.

이 그림은 꼭 이해해 둘 만한 세 가지 아키텍처를 보여준다. Classic RAG, Graph RAG, Agentic RAG다.

이들이 해결하는 문제는 같은 층위의 문제가 아니다.

이 세 가지 아키텍처를 제대로 이해하면, RAG가 왜 단순한 지식 검색에서 더 복잡한 지식 추론과 자율 검색 시스템으로 점차 발전하고 있는지 이해할 수 있다.

가장 기본적인 Classic RAG부터 보자.

작동 흐름은 아주 단순하다. User Query → Embedding → Vector Database → Top-K Retrieval → LLM → Answer.

먼저 사용자의 질문을 벡터로 변환한 뒤, 벡터 데이터베이스에서 의미적으로 유사한 문서 조각을 찾고, 가장 관련 있는 Top-K 내용을 꺼낸다. 마지막으로 이 내용들과 원래 질문을 함께 LLM에 넘겨, 모델이 검색된 정보를 바탕으로 답을 생성하게 한다.

예를 들어 보자. 기업 지식 베이스에 이렇게 묻는다. 회사의 연차 제도는 무엇인가요?

그러면 시스템은 직원 안내서에서 관련 내용을 검색하고, 해당 텍스트를 모델에 넘겨 답하게 한다.

가장 큰 장점은 단순하고, 성숙하며, 비용이 상대적으로 통제 가능하다는 점이다. FAQ, 기업 지식 베이스, 문서 질의응답 같은 시나리오에 적합하다.

하지만 분명한 한계도 있다. 벡터 검색은 의미적으로 유사한 내용을 찾는 데는 뛰어나지만, 서로 다른 정보 사이의 복잡한 관계를 이해하는 데는 반드시 뛰어나지는 않다.

예를 들어 이렇게 묻는다고 하자. A사가 보유한 제품과 B사가 지난해 인수한 그 회사는 어떤 연관이 있나요?

이때 비슷한 텍스트 몇 단락을 찾는 것만으로는 부족할 수 있다. 엔티티 사이의 관계를 이해해야 하고, 여러 문서를 넘나들며 연결해야 할 수도 있다.

여기서 두 번째가 등장한다. Graph RAG다.

Graph RAG의 핵심은 단순히 유사한 텍스트를 찾는 것이 아니라, 지식을 하나의 그래프로 조직하는 것이다.

문서에서 인물, 회사, 제품, 조직, 사건 같은 엔티티를 추출한 뒤, 이 엔티티 사이의 관계를 식별해 Knowledge Graph(지식 그래프)를 구축한다.

예를 들어 이런 식이다. A사 → 인수 → B사

B사 → 보유 → C 제품

C 제품 → 경쟁 상대 → D 제품

이 정보는 더 이상 서로 다른 문서에 흩어진 글자가 아니라, 연결하고 조회하고 분석할 수 있는 구조화된 지식이 된다.

사용자가 질문을 하면 시스템은 엔티티와 관계를 따라 관련 정보를 찾고, Graph Context를 LLM에 제공한다.

그래서 Graph RAG는 기업 관계 분석, 산업 체인 연구, 금융 분석, 복잡한 지식 질의응답처럼 엔티티를 넘나드는 연결이 필요한 시나리오에 특히 적합하다.

물론 Graph RAG에도 비용이 따른다.

지식 그래프에는 엔티티 추출, 관계 식별, 그래프 구축과 갱신 유지보수가 필요하다. 데이터 품질이 낮거나 엔티티 관계 추출이 틀리면 최종 결과에도 영향을 준다.

세 번째, 그리고 내가 가장 주목할 만하다고 생각하는 것은 Agentic RAG다.

앞의 두 가지와 가장 큰 차이는 이것이다. 더 이상 고정된 절차대로 검색하는 데 그치지 않고, Agent가 질문에 따라 어떻게 검색할지, 어디로 검색할지, 그리고 다시 검색이 필요한지를 결정하게 한다.

흐름을 보자. User Query → Reasoning Agent → Tools → Evaluate Results → Retrieve Again（if needed）→ Answer.

여기서 Agent는 질문에 따라 서로 다른 데이터 소스와 도구를 호출할 수 있다.

Vector Database: 관련 문서를 검색한다.  
Graph Database: 엔티티 사이의 관계를 찾는다.  
SQL / APIs: 구조화된 데이터와 외부 업무 시스템을 조회한다.

더 중요한 것은 현재 검색 결과가 충분한지 평가할 수 있다는 점이다.

정보가 불완전하면 검색 전략을 다시 세우고 증거를 계속 찾는다. 충분한 정보를 얻으면 최종 답을 구성한다.

더 현실적인 예를 들어 보자.

기업 Agent에게 이렇게 질문한다고 가정하자. 올해 우리 특정 제품의 화동 지역 매출이 왜 떨어졌나요?

일반적인 RAG는 보고서에서 관련 내용만 찾을 수 있다.

Graph RAG는 제품, 지역, 채널, 경쟁사, 마케팅 활동을 한 단계 더 연결할 수 있다.

반면 Agentic RAG는 이 질문을 여러 하위 과제로 나눌 수 있다.

먼저 SQL로 판매 데이터를 조회하고, 이어서 RAG로 내부 경영 보고서를 검색한 뒤, Graph Database로 제품, 채널, 시장 사이의 관계를 분석하고, 필요하면 외부 API를 호출해 시장 정보를 가져온다.

마지막으로 증거를 모아 어떤 요인이 매출 하락을 일으켰을지 판단한다.

이것은 더 이상 전통적인 의미의 지식 질의응답이 아니라, 검색 경로를 스스로 계획하고, 서로 다른 데이터 소스를 호출하고, 정보를 반복해서 검증할 수 있는 시스템이다.

이 세 가지 아키텍처를 함께 보면 아주 흥미로운 변화를 발견할 수 있다.

Classic RAG가 해결하는 것은 이것이다. 관련 정보는 어디서 찾을 것인가?

Graph RAG가 해결하는 것은 이것이다. 서로 다른 정보 사이에는 어떤 관계가 있는가?

Agentic RAG가 해결하는 것은 이것이다. 복잡한 문제에 직면했을 때, 나는 정보를 어떻게 찾고, 조합하고, 검증해야 하는가?

하지만 여기서 쉽게 놓치는 문제가 있다. Agentic RAG가 반드시 Graph RAG보다 좋은 것은 아니고, 모든 프로젝트에 멀티 에이전트가 필요한 것도 아니다.

단순한 기업 FAQ라면 Classic RAG만으로도 충분할 수 있다.

수많은 엔티티 사이의 복잡한 관계를 이해해야 한다면 Graph RAG가 더 가치 있다.

여러 데이터 소스, 다단계 조회, 도구 호출, 결과 검증이 필요한 작업이라면 Agentic RAG가 비로소 장점을 드러낼 수 있다.

아키텍처가 더 복잡하다고 시스템이 더 좋은 것은 아니다.

검색 정확도, 데이터 품질, 응답 지연, 토큰 비용, 관측 가능성, 유지보수 난이도도 고려해야 한다.

나는 이제 점점 더 이렇게 느낀다. RAG를 배우는 데 가장 중요한 것은 얼마나 많은 프레임워크를 외우느냐도, 얼마나 많은 Vector Database를 호출할 줄 아느냐도 아니다.

진짜 업무 문제에 어떤 검색 전략이 필요한지를 이해하는 것이다.

Embedding, Chunking, Vector Search부터 Reranking, Graph Retrieval, 그리고 Agent Planning과 Evaluation까지.

이것들은 따로 떨어진 기술 용어가 아니라, 신뢰할 수 있는 AI 시스템을 만들 때 조합해 쓸 수 있는 서로 다른 능력이다.

앞으로 진정으로 가치 있는 AI 엔지니어는 RAG를 어떻게 구축하는지만 아는 사람이 아니라, 서로 다른 업무 문제에 직면했을 때 왜 이 아키텍처를 선택하는지, 그리고 그것이 실제로 효과 있음을 어떻게 증명할지를 아는 사람이다.

이것이 바로 AI 도구를 쓸 줄 아는 단계에서, AI 시스템 엔지니어링을 진정으로 이해하는 단계로 넘어가는 차이다.

<a href="../../assets/drafts/e883643c-ea8f-4316-a0c2-8ce7d66b02bc.png"><img src="../../assets/drafts/e883643c-ea8f-4316-a0c2-8ce7d66b02bc.png" alt="clip-20261216-184816-960.png" width="600"></a>

</details>

---
<!-- devtrack-draft-id: cb86fd86-d68d-4224-99d8-c998b63111ce -->
<details>
<summary><strong>리눅스에는 아주 기발한 설계가 하나 있다고 생각합니다.</strong></summary>

작성한 프로그램이 임시 파일을 만들어야 하는데, 프로그램이 예기치 않게 종료되면서 임시 파일을 삭제하지 못한 채 남을까 봐 걱정된다면 어떻게 해야 할까요?

아주 간단합니다. 파일을 만들고 연 뒤 즉시 삭제하고, 그다음에도 이미 삭제된 파일에 데이터를 계속 쓰면 됩니다.

리눅스에서 unlink는 파일 이름과 inode 사이의 연결만 끊기 때문입니다. 프로그램이 해당 파일 디스크립터를 계속 가지고 있는 한, 그 파일을 정상적으로 읽고 쓸 수 있습니다.

프로그램이 종료되면, 예기치 않게 종료되더라도 운영체제가 파일 디스크립터를 자동으로 닫습니다. 파일의 하드 링크 수가 0이 되고 더 이상 어떤 프로세스에서도 참조하지 않으면, 그 파일이 차지하는 디스크 공간이 회수됩니다.

그래서 서버에서 수십 GB짜리 로그 파일을 분명히 삭제했는데도 디스크의 사용 가능한 공간이 전혀 늘지 않는 경우가 있는 겁니다.

</details>

---
<!-- devtrack-draft-id: 1223fd83-b45f-46cc-86f2-42f1a8e8cee3 -->
<details>
<summary><strong>여러분은 업무에서 Linux + 어떤 조합을 가장 많이 사용하나요?</strong></summary>

- Linux + iptables → 방화벽
- Linux + SSH 키 → 안전한 원격 접속
- Linux + auditd → 감사 로깅
- Linux + SELinux → 강제 접근 제어
- Linux + fail2ban → 무차별 대입 공격 방어
- Linux + tcpdump → 패킷 캡처
- Linux + Nmap → 네트워크 탐색
- Linux + Burp Suite → 웹 애플리케이션 테스트
- Linux + Metasploit → 익스플로잇 테스트
- Linux + Suricata → 침입 탐지
- Linux + Wazuh → 보안 모니터링
- Linux + osquery → 엔드포인트 가시성
- Linux + Falco → 런타임 위협 탐지
- Linux + Trivy → 취약점 스캔
- Linux + Vault → 비밀 정보 관리
- Linux + YARA → 악성코드 탐색
- Linux + Volatility → 메모리 포렌식
- Linux + Ghidra → 리버스 엔지니어링

같은 커널. 다른 사고방식.  
조합이 다르면 → 보안 역할도 달라진다.

Linux는 변하지 않았다.  
Linux를 지키는 방식(그리고 공격하는 방식)이 달라진 것이다.

방화벽 규칙부터 포렌식 조사까지 ~  
Linux는 여전히 사이버 보안의 핵심 역량이다.

</details>

---
<!-- devtrack-draft-id: d8240c42-bb97-43af-a896-101edc3a4d53 -->
<details>
<summary><strong>요즘은 리눅스 설치하면 입력기 문제보다 일단 AI에이전트부터 찾게 되는데 </strong></summary>

걍 에이전트에 시키면 됨

시스템 분석 시키고 한국어 입력기 설치해달라고 하고

짜증나게 여기서는 설정을 어떻게 하고 입력기를 어떻게 올리고 할 필요가 없음

근데 그 짜증나는 설정이 뭔지 알아야함

</details>

---
<a name="devtrack-latest"></a>

<!-- devtrack-draft-id: 91ce02d6-af3c-4122-8b64-8e20290c4c88 -->
<details>
<summary><strong>모든 사이버 보안 초보자가 알아야 할 리눅스 명령어 10가지:</strong></summary>

- `ss` : 네트워크 소켓
- `ps` : 프로세스
- `top` : 시스템 활동
- `ip` : 네트워킹
- `dig` : DNS
- `grep` : 로그 검색
- `find` : 파일 찾기
- `lsof` : 열린 파일
- `tcpdump` : 패킷
- `last` : 로그인 기록

</details>

---

<!-- devtrack-footer -->
[↑ 맨 위로](#devtrack-top)　|　[전체 목차](../../README.md)　|　[인프라 · 운영 · 도구 목차](../../README.md#operations)　|　[← 이전 · Docker](../docker/notes.md)　|　[다음 · 데브옵스 →](../../devops/notes.md)
<!-- /devtrack-footer -->
