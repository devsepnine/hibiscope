# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope는 데스크톱용 HTTP·HTTPS 디버깅 프록시입니다. 요청과 응답의 헤더와 본문을 나란히 살펴보고, 요청을 편집해 다시 보낼 수 있습니다. 검사 권한이 있는 트래픽에만 사용하세요.

**[0.1.0-beta.1 다운로드와 릴리스 노트](https://github.com/devsepnine/hibiscope/releases/tag/v0.1.0-beta.1)**

## 설치

### macOS · Apple Silicon and Intel

```bash
brew install devsepnine/brew/hibiscope
hibiscope
```

터미널에서 실행합니다. 이 버전은 관리자 권한으로 동작하는 헬퍼를 설치하지 않습니다. 프록시 설정을 변경할 때 macOS가 승인을 요청할 수 있습니다. 베타에는 Apple 공증과 Developer ID 서명이 없습니다.

### Windows · x64

이미 `hibi` 버킷을 사용하면 첫 명령을 건너뛰세요. 설치 후 시작 메뉴에서도 **HibiScope**를 열 수 있습니다. 실행 파일에는 Authenticode 서명이 없습니다.

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
scoop install hibi/hibiscope
hibiscope
```

### Linux · x64

- [Ubuntu 24.04](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.1/hibi_scope-ubuntu-24.04-x64)
- [Fedora 45](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.1/hibi_scope-fedora-45-x64)

배포판에 맞는 파일을 내려받아 계속 사용할 폴더로 옮기고 이름을 `hibi_scope`로 바꾸세요. 그 폴더에서 아래 명령을 실행합니다. 두 번째 명령은 현재 사용자의 앱 메뉴에 등록할 때만 필요합니다.

```bash
chmod u+x hibi_scope
./hibi_scope --install-desktop-entry
./hibi_scope
```

## 첫 요청 캡처하기

1. **캡처 시작**을 누릅니다. 기본 프록시 주소는 `127.0.0.1:9900`입니다. 시스템 프록시 모드에서는 운영체제의 프록시 설정이 바뀝니다.
2. 시스템 프록시를 사용하는 브라우저에서 새 연결을 엽니다. **요청** 목록에서 한 행을 선택해 **요청**과 **응답**을 비교하세요. 보이지 않으면 브라우저의 프록시 예외 목록을 확인하세요.
3. 처음에는 HTTPS 연결이 CONNECT 터널로 표시됩니다. 테스트할 호스트의 CONNECT 행을 선택하고 **응답 → 이 도메인만 검사**를 누릅니다. 로컬 개발 CA를 신뢰하기 전에 앱의 안내를 확인하세요. 페이지를 새로고침하면 헤더와 본문을 볼 수 있습니다. 인증서 고정을 사용하는 앱은 연결을 거부할 수 있습니다.
4. 모든 검사 규칙을 지우려면 캡처 중에 **HTTPS 검사 중지**를 먼저 누르세요. **캡처 중지**를 누르면 이전 프록시 설정이 복원됩니다. 캡처만 중지하면 검사 규칙은 유지됩니다. CA 신뢰를 해제하려면 인증서 저장소에서 개발 CA를 따로 제거하세요.

## AI 클라이언트 연결하기

**설정 → AI (MCP)**에서 **로컬 MCP 서버 켜기**를 선택하고 **AI 연결 가이드**를 엽니다. Codex CLI 또는 Claude Code를 선택한 뒤 **등록 명령 복사**를 누르세요. macOS와 Linux에서는 Bash나 Zsh, Windows에서는 PowerShell로 실행하세요. Claude Code는 사용할 프로젝트 폴더에서 명령을 실행하세요. 클라이언트를 다시 시작합니다. `/mcp`에서 연결을 확인한 뒤 “HibiScope의 캡처 상태를 알려줘”라고 요청하세요.

복사한 명령에는 재사용 가능한 토큰이 들어 있습니다. 토큰은 클라이언트 설정에 평문으로 저장됩니다. 명령을 채팅이나 공유 로그에 남기지 마세요. 연결한 클라이언트는 요청 요약을 읽고 캡처를 제어하며 디버그 규칙을 변경할 수 있습니다. 서버 주소는 `127.0.0.1:9901`이며 앱을 시작할 때마다 서버는 꺼져 있습니다. 서버를 다시 켜면 기존 등록을 사용할 수 있습니다. 토큰을 노출했다면 재발급하세요.

## 업데이트와 파일 확인

앱을 먼저 종료하세요. Homebrew는 `brew update && brew upgrade hibiscope`, Scoop은 `scoop update` 후 `scoop update hibiscope`를 실행합니다. Linux에서는 [릴리스 목록](https://github.com/devsepnine/hibiscope/releases)에서 새 파일을 받아 교체합니다. 앱 내 업데이트 확인은 정식 버전만 조회합니다.

직접 내려받을 때는 [minisign.pub](minisign.pub)로 매니페스트 서명을 검증한 뒤 실행 파일의 SHA-256을 `assets`의 해당 값과 비교하세요. Ubuntu에서 Minisign을 설치하고 파일을 모두 같은 폴더에 둔 예시입니다.

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
sha256sum hibi_scope-ubuntu-24.04-x64
```

[제3자 고지](THIRD-PARTY-NOTICES.txt) · [글꼴 라이선스](FONT-LICENSE.txt)
