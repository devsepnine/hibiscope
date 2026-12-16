# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope는 데스크톱용 HTTP·HTTPS 디버깅 프록시입니다. 요청과 응답의 헤더와 본문을 나란히 살펴보고, 요청을 편집해 다시 보낼 수 있습니다. 검사 권한이 있는 트래픽에만 사용하세요.

**[최신 릴리스 · 다운로드와 릴리스 노트](https://github.com/devsepnine/hibiscope/releases)** · **[웹 사용 설명서](https://devsepnine.github.io/hibiscope/#/ko)**

**설치 · 권장** · [macOS · Homebrew](#install-macos) · [Windows · Scoop](#install-windows) · [Linux](#install-linux)

**업그레이드** · [Homebrew](#upgrade-homebrew) · [Scoop](#upgrade-scoop)

> **베타 5를 처음 실행하기 전에** 구버전으로 돌아갈 가능성이 있다면 앱을 종료하고 **debug-rules.sqlite3**를 안전한 곳에 복사하세요. 기존 규칙이 있으면 처음 열 때, 없으면 처음 저장할 때 DB가 형식 3으로 바뀝니다. 구버전에서는 변환된 DB를 열 수 없습니다.

macOS `~/Library/Application Support/hibi-proxy/` · Windows `%LOCALAPPDATA%\hibi-proxy\` · Linux `$XDG_CONFIG_HOME/hibi-proxy/` 기본값 `~/.config/hibi-proxy/`

**[사용 설명서](docs/ko/README.md)** · [첫 요청 캡처](docs/ko/02-capture.md) · [HTTPS 본문 검사](docs/ko/03-https.md) · [JSON 값 변경](docs/ko/06-rules.md) · [재전송과 비교](docs/ko/08-replay.md) · [Mac에 모바일 기기 연결](docs/ko/10-mobile.md) · [AI 클라이언트 연결](docs/ko/11-mcp.md) · [문제 해결](docs/ko/13-trouble.md)

![요청과 응답 나란히 보기](docs/images/overview.png)

<details>
<summary>화면으로 따라 하기 · 상품 검색부터 가격 변경과 비교까지</summary>

![JSON 값 변경](docs/images/walkthrough.gif)

</details>

영어 화면은 HibiScope 0.1.0-beta.4와 0.1.0-beta.5에서 예제 트래픽, 기기 상태와 가상 주소로 만들었습니다. 본인이 관리하는 테스트 서버를 사용하세요. 인증 정보와 개인 키를 공유하지 마세요.

## 설치

**권장** · [macOS 13+ · Homebrew](#install-macos) · [Windows x64 · Scoop](#install-windows) · [Linux](#install-linux)

사용 중인 운영체제에서 **한 가지 방법만** 선택하세요. 명령은 한 줄씩 복사해 붙여 넣고 Enter를 누르세요. 실행이 끝나면 다음 줄로 넘어가고, 오류가 나오면 멈추세요.

<a name="install-macos"></a>

### macOS · Apple Silicon 및 Intel

#### 권장 · Homebrew로 설치하기

**Command + Space**를 누르고 **터미널**을 검색해 여세요. Homebrew가 없다면 [공식 안내](https://brew.sh/)에 따라 먼저 설치하세요.

macOS 13 이상에서 Homebrew Cask를 설치하면 응용 프로그램 폴더에 HibiScope가 추가되고 시스템 프록시 헬퍼가 등록됩니다. 설치할 때 관리자 승인이 필요합니다.

**Beta 1 Formula 사용자**는 캡처를 중지하고 앱을 종료한 뒤 `brew uninstall --formula hibiscope`를 실행하세요. 그다음 아래 명령으로 Cask를 설치하세요.

Homebrew가 `devsepnine/brew` 저장소의 HibiScope Cask를 신뢰할지 물을 수 있습니다. 이 출처를 신뢰한다면 첫 번째 명령을 한 번만 실행해 HibiScope Cask만 신뢰하도록 설정하세요. 이어서 두 번째 명령으로 설치하세요.

```bash
brew trust --cask devsepnine/brew/hibiscope
brew install --cask devsepnine/brew/hibiscope
```

<a name="upgrade-homebrew"></a>

#### Homebrew · 업그레이드

업그레이드 전에 캡처를 중지하고 HibiScope를 완전히 종료하세요. 터미널에서 먼저 Homebrew의 패키지 정보를 갱신하고 HibiScope Cask를 업그레이드하세요.

```bash
brew update
brew upgrade --cask hibiscope
```

<details>
<summary>Homebrew 없이 .pkg 파일로 설치하기</summary>

[최신 릴리스](https://github.com/devsepnine/hibiscope/releases)에서 맨 위 릴리스의 **Assets**를 펼치세요. 설치 파일과 검증 파일은 모두 같은 릴리스에서 받으세요.

1. 화면 왼쪽 위 **Apple 메뉴 → 이 Mac에 관하여**를 여세요. macOS 13 이상인지 확인하고 **칩** 또는 **프로세서** 항목을 찾으세요.
2. **Apple M** 뒤에 숫자가 보이면 `HibiScope-arm64.pkg`를, **Intel**이 보이면 `HibiScope-x86_64.pkg`를 받으세요.
3. [파일을 확인](#verify)한 뒤 **Finder → 다운로드**에서 .pkg 파일을 두 번 클릭하세요. 화면 안내에 따라 앱과 시스템 프록시 설정을 돕는 헬퍼를 설치하려면 관리자 승인이 필요합니다.

</details>

이 베타는 Developer ID 서명과 Apple 공증을 받지 않았습니다. 개발자를 확인할 수 없다는 경고가 뜨면 [Apple 안내](https://support.apple.com/ko-kr/102445)를 먼저 읽으세요. 악성 소프트웨어나 파일 손상 경고가 뜨면 실행하지 마세요.

**실행하기** · **Command + Space**를 누르고 **HibiScope**를 검색한 뒤 Return을 누르세요. **설정**에서 헬퍼 설치 상태를 확인하세요. 단일 실행 파일 `hibi_scope-macos-universal`에는 헬퍼가 없습니다.

<a name="install-windows"></a>

### Windows · x64

#### 권장 · Scoop으로 설치하기

**시작 → 설정 → 시스템 → 정보**에서 **시스템 종류**를 확인하세요. 64비트 운영 체제와 x64 기반 프로세서가 표시되는 PC용입니다.

시작 메뉴에서 **PowerShell**을 검색해 일반 사용자로 여세요. Scoop이 없다면 [공식 안내](https://scoop.sh/)에 따라 설치하세요. 설치 파일을 찾을 저장소를 추가하려면 Git이 필요합니다. `git --version`을 입력해 버전이 나오면 아래 설치 명령은 건너뛰세요. PowerShell에서 `git`을 찾을 수 없다고 나오면 아래 명령을 실행하세요.

```powershell
scoop install git
```

HibiScope 배포 저장소를 `hibi`라는 이름으로 한 번만 등록하세요. `scoop bucket list`에서 `hibi` 주소가 아래와 같으면 이 명령을 건너뛰세요. 주소가 다르면 설치를 멈추고 출처를 확인하세요.

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
```

아래 명령으로 설치하고 실행하세요. 다음부터는 시작 메뉴에서 **HibiScope**를 검색해 여세요.

```powershell
scoop install hibi/hibiscope
hibiscope
```

<a name="upgrade-scoop"></a>

#### Scoop · 업그레이드

업그레이드 전에 캡처를 중지하고 HibiScope를 완전히 종료하세요. 일반 사용자 PowerShell에서 Scoop과 버킷을 갱신한 뒤 HibiScope를 업그레이드하세요.

```powershell
scoop update
scoop update hibiscope
```

<details>
<summary>Scoop 없이 .exe 파일로 실행하기</summary>

[최신 릴리스](https://github.com/devsepnine/hibiscope/releases)에서 맨 위 릴리스의 **Assets**를 펼치세요. 설치 파일과 검증 파일은 모두 같은 릴리스에서 받으세요.

`hibi_scope-windows-x64.exe` 파일을 받고 [파일을 확인](#verify)하세요. **파일 탐색기 → 다운로드**에서 파일을 두 번 클릭하면 바로 실행됩니다. 다음에도 이 파일로 실행하므로 지우지 마세요.

</details>

이 베타에는 Windows에서 게시자를 확인하는 Authenticode 서명이 없습니다. SmartScreen 경고가 뜨면 다운로드 출처와 파일 검증 결과를 확인하세요. 확신이 없거나 Windows가 위협을 감지했다면 실행하지 마세요.

<a name="install-linux"></a>

### Linux · x64

[최신 릴리스](https://github.com/devsepnine/hibiscope/releases)에서 맨 위 릴리스의 **Assets**를 펼치세요. 설치 파일과 검증 파일은 모두 같은 릴리스에서 받으세요.

**설정 → 정보**에서 운영체제와 버전을 확인하세요. **Ubuntu는 .deb**, **Fedora는 .rpm**을 받으세요. [파일을 확인](#verify)한 뒤 파일이 있는 폴더의 빈 곳을 마우스 오른쪽 버튼으로 클릭하고 **터미널에서 열기**를 선택하세요. 아래에서 내 운영체제에 맞는 명령 하나만 실행하세요.

| 배포판 | 설치 파일 | 단일 실행 파일 |
| --- | --- | --- |
| Ubuntu 24.04 | `.deb` · `hibiscope-ubuntu-24.04-x64.run` | `hibi_scope-ubuntu-24.04-x64` |
| Fedora 45 | `.rpm` · `hibiscope-fedora-45-x64.run` | `hibi_scope-fedora-45-x64` |

파일 검증을 마친 뒤에만 이름을 바꾸세요. Ubuntu에서는 받은 `.deb` 파일을 `hibiscope.deb`로, Fedora에서는 `.rpm` 파일을 `hibiscope.rpm`으로 바꾸세요.

**Ubuntu 24.04**

```bash
sudo apt install ./hibiscope.deb
```

**Fedora 45**

```bash
sudo dnf install ./hibiscope.rpm
```

암호를 묻는다면 로그인 암호를 입력하고 Enter를 누르세요. 입력하는 동안 화면에 아무것도 표시되지 않을 수 있습니다. 설치 내용을 확인하고 승인한 뒤 앱 메뉴에서 **HibiScope**를 검색해 실행하세요.

<details>
<summary>다른 방법으로 설치하기 · .run 또는 단일 실행 파일</summary>

.run 파일은 [검증](#verify) 후 해당 폴더에서 터미널을 여세요. 내 운영체제에 해당하는 두 줄을 **sudo 없이** 실행하세요. 설치 프로그램이 필요한 시점에 관리자 승인을 요청합니다.

**Ubuntu 24.04**

```bash
chmod u+x hibiscope-ubuntu-24.04-x64.run
./hibiscope-ubuntu-24.04-x64.run
```

**Fedora 45**

```bash
chmod u+x hibiscope-fedora-45-x64.run
./hibiscope-fedora-45-x64.run
```

설치 없이 실행하려면 이름을 바꾸기 전에 [단일 실행 파일을 확인](#verify)하세요. 계속 사용할 폴더로 옮겨 이름을 `hibi_scope`로 바꾼 뒤 그 폴더에서 아래 명령을 실행하세요. 앱 메뉴에도 추가하려면 앱을 종료한 후 `./hibi_scope --install-desktop-entry`를 실행하세요.

```bash
chmod u+x hibi_scope
./hibi_scope
```

</details>

## 첫 요청 캡처하기

1. **캡처 시작**을 누릅니다. 기본 프록시 주소는 `127.0.0.1:9900`입니다. 시스템 프록시 모드에서는 운영체제의 프록시 설정이 바뀝니다.
2. 시스템 프록시를 사용하는 브라우저에서 새 연결을 엽니다. **요청** 목록에서 한 행을 선택해 **요청**과 **응답**을 비교하세요. 보이지 않으면 브라우저의 프록시 예외 목록을 확인하세요.
3. 처음에는 HTTPS 연결이 CONNECT 터널로 표시됩니다. 테스트할 호스트의 CONNECT 행을 선택하고 **응답 → 이 도메인만 검사**를 누릅니다. 로컬 개발 CA를 신뢰하기 전에 앱의 안내를 확인하세요. 페이지를 새로고침하면 헤더와 본문을 볼 수 있습니다. 인증서 고정을 사용하는 앱은 연결을 거부할 수 있습니다.
4. 모든 검사 규칙을 지우려면 캡처 중에 **HTTPS 검사 중지**를 먼저 누르세요. **캡처 중지**를 누르면 이전 프록시 설정이 복원됩니다. 캡처만 중지하면 검사 규칙은 유지됩니다. CA 신뢰를 해제하려면 인증서 저장소에서 개발 CA를 따로 제거하세요.

## 민감한 값이 있는 규칙 저장하기

password나 accessToken 같은 필드명이 있으면 확인 창이 뜹니다. 이름만 검사하므로 값도 직접 확인하세요. **Cancel**은 편집기로 돌아갑니다. **Use this session only**를 선택하면 프로필을 바꾸거나 앱을 종료할 때 변경이 사라지고 저장된 원본은 유지됩니다. 다시 실행해도 남기려면 **Save anyway**를 선택하세요.

규칙의 URL, 파일 경로, Content-Type, JSON Pointer와 치환 값은 암호화됩니다. 프로필 이름과 사용 여부는 암호화되지 않습니다. 기존 JSON 파일과 백업은 따로 보호하세요. 규칙 키와 MCP 토큰은 macOS 키체인, Windows 자격 증명 관리자 또는 Linux Secret Service에 별도로 보관합니다. 저장소가 잠겨 있으면 잠금을 풀고 앱을 다시 여세요. **키를 잃으면 DB만으로는 규칙을 복구할 수 없습니다.**

## AI 클라이언트 연결하기

**Settings → AI (MCP) → Enable local MCP server**를 켜세요. 서버는 앱을 열 때마다 꺼져 있습니다. 켜면 읽기 전용으로 시작합니다. **Allow all connected clients**를 켜면 모든 연결 클라이언트가 캡처를 제어하고 저장된 규칙을 편집할 수 있습니다. 서버를 다시 켜거나 토큰을 재발급하면 읽기 전용으로 돌아갑니다. **127.0.0.1:9901**

기존 mcp.token 파일을 쓰던 클라이언트는 다시 등록하세요. **AI connection guide**에서 사용할 클라이언트를 선택하세요. Claude Code는 프로젝트 폴더에서 진행하세요. 기존 로컬 등록을 교체할 때만 먼저 **claude mcp remove --scope local hibiscope**를 실행하세요.

**Copy registration command**로 복사한 명령을 Bash나 Zsh에서 실행하세요. Windows에서는 PowerShell을 사용하세요. 명령에는 토큰이 없습니다. 터미널에 **HibiScope token**이 표시되면 **Copy token**을 눌러 붙여넣고 Enter를 누르세요. 입력값은 보이지 않습니다.

클라이언트 설정에는 토큰이 평문으로 남습니다. 클립보드 기록을 지우고 토큰을 공유하지 마세요. 클라이언트를 재시작하고 **/mcp**에서 hibiscope를 확인하세요. 토큰이 노출되면 재발급하고 다시 등록하세요.

## 업데이트와 파일 확인

업그레이드 전에 캡처를 중지하고 HibiScope를 완전히 종료하세요. [Homebrew](#upgrade-homebrew) · [Scoop](#upgrade-scoop)

macOS에서 패키지로 직접 설치했다면 새 패키지를 실행해 앱과 헬퍼를 함께 업데이트하세요. Linux에서는 새 패키지를 설치하거나 단일 실행 파일을 교체하세요. 앱 내 업데이트 확인은 정식 버전만 조회합니다.

<a name="verify"></a>

### 다운로드한 파일 확인하기

내려받은 파일과 같은 릴리스의 **Assets**에서 검증 파일을 받으세요. 이전 버전을 받았다면 [릴리스 목록](https://github.com/devsepnine/hibiscope/releases)에서 해당 버전을 찾으세요.

[Minisign 공식 사이트](https://jedisct1.github.io/minisign/)에서 운영체제에 맞는 도구를 받아 설치하세요. Mac에서 Homebrew를 쓴다면 `brew install minisign`으로 설치할 수 있습니다. [minisign.pub](minisign.pub)를 열고 **Download raw file** 버튼으로 공개키를 받으세요. 공개키와 설치할 파일, 아래에서 내 경우에 해당하는 두 파일을 이름을 바꾸지 않고 같은 폴더에 두세요.

Windows에서는 파일 탐색기의 주소 표시줄에 `powershell`을 입력하고 Enter를 누르세요. Mac에서는 터미널에 `cd`와 공백 하나를 입력하고 해당 폴더를 터미널로 끌어 놓은 뒤 Return을 누르세요. Linux에서는 해당 폴더에서 터미널을 여세요.

`minisign -v`로 버전이 표시되는지 확인하세요. Windows에서 명령을 찾을 수 없다면 받은 압축 파일에서 `minisign.exe`를 꺼내 확인할 파일과 같은 폴더에 넣으세요. 아래 검증 명령 맨 앞의 `minisign`을 `.\minisign.exe`로 바꿔 실행하세요.

#### macOS 설치 파일과 모든 운영체제의 단일 실행 파일

`hibiscope.json` · `hibiscope.json.minisig`

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
```

Minisign이 서명이 유효하다고 표시하면 파일에 맞는 명령 하나를 실행하세요. 메모장 같은 텍스트 편집기로 `hibiscope.json`을 열고 `assets`에서 파일 이름을 찾으세요. 옆의 SHA-256 값과 명령 결과 64자리가 대소문자를 제외하고 모두 같아야 합니다. 서명 확인에 실패하거나 값이 다르면 실행하지 마세요.

| 파일 | 명령 |
| --- | --- |
| `HibiScope-arm64.pkg` | `shasum -a 256 HibiScope-arm64.pkg` |
| `HibiScope-x86_64.pkg` | `shasum -a 256 HibiScope-x86_64.pkg` |
| `hibi_scope-windows-x64.exe` | `(Get-FileHash -Algorithm SHA256 .\hibi_scope-windows-x64.exe).Hash` |
| `hibi_scope-macos-universal` | `shasum -a 256 hibi_scope-macos-universal` |
| `hibi_scope-ubuntu-24.04-x64` | `sha256sum hibi_scope-ubuntu-24.04-x64` |
| `hibi_scope-fedora-45-x64` | `sha256sum hibi_scope-fedora-45-x64` |

#### Linux · .deb, .rpm, .run

`linux-SHA256SUMS` · `linux-SHA256SUMS.minisig`

첫 명령에서 서명이 유효하다고 확인된 경우에만 두 번째 명령을 실행하세요. 받은 파일 이름 옆에 `OK`가 표시될 때만 설치하세요.

```bash
minisign -V -H -p minisign.pub -m linux-SHA256SUMS -x linux-SHA256SUMS.minisig
sha256sum --check --ignore-missing linux-SHA256SUMS
```

[제3자 고지](THIRD-PARTY-NOTICES.txt) · [글꼴 라이선스](FONT-LICENSE.txt)
