# 설정과 프로필 관리

[English](../en/12-settings.md) · [한국어](../ko/12-settings.md) · [日本語](../ja/12-settings.md)

언어와 테마를 선택하고 버전을 확인한 다음 테스트별로 규칙을 나눠 관리합니다.

## 1. 언어와 테마 선택하기

**Settings → Appearance**에서 영어·한국어·일본어 또는 시스템 언어를 선택하세요. 테마는 Light, Dark, System 중에서 고릅니다. 이 설명서의 화면은 영어와 Light 테마 기준입니다.

![언어와 테마 선택하기](../images/settings.png)

## 2. 창을 닫을 때 동작 선택하기

**Hide to tray**를 선택하면 창을 닫아도 캡처가 계속될 수 있습니다. 트레이에서 **Show HibiScope**로 다시 여세요. macOS 메뉴 막대 아이콘 색은 시스템이 정합니다. 종료 전 빨간 사각형 버튼 **Stop capture**를 누르세요.

![창을 닫을 때 동작 선택하기](../images/tray.png)

## 3. 새 버전 확인하기 · 업그레이드

**Settings → Updates**에서 설치 버전을 확인하세요. 베타판은 **Check for updates**로 서명된 새 베타와 정식판을 확인합니다. 정식판은 정식 릴리스만 확인합니다. Linux DEB·RPM 설치판은 앱에서 조회하지 않으므로 GitHub Releases에서 새 패키지를 받으세요.\
**macOS · Homebrew** · 그림의 0.1.0-beta.10은 예시입니다. 새 버전이 표시되면 위쪽 **Copy command**를 눌러 버전 확인 명령을 복사하고 터미널에서 실행하세요.
```bash
brew update && brew info --cask hibiscope
```
Cask 버전이 앱에서 안내한 버전과 일치하면 아래쪽 **Copy command**로 업그레이드 명령을 복사하세요. 캡처를 중지하고 HibiScope를 종료한 뒤 실행하세요. 버전이 다르면 GitHub Releases에서 안내된 버전의 .pkg를 받으세요.
```bash
brew upgrade --cask hibiscope
```
**Windows · Scoop** · 업그레이드 전에 캡처를 중지하고 HibiScope를 완전히 종료하세요. 일반 사용자 PowerShell에서 Scoop과 버킷을 갱신한 뒤 HibiScope를 업그레이드하세요.
```powershell
scoop update
scoop update hibiscope
```
macOS 설치판은 새 버전과 설치 방법을 안내합니다. 직접 설치했다면 GitHub Releases에서 Mac에 맞는 .pkg를 받아 앱과 헬퍼를 함께 업데이트하세요.\
단일 실행 파일은 **Update now**로 업데이트할 수 있습니다. 앱이 다시 시작되면 캡처 기록이 사라지므로 필요한 기록을 먼저 저장하세요.

![macOS 설치판의 버전 확인 및 업그레이드 명령 복사](../images/updates.png)

## 4. 테스트용 프로필 만들기

**Rules → Profiles**에서 Checkout QA를 입력하고 **New empty profile**을 누르세요. 전환 전 편집 내용을 저장하거나 취소하세요. 규칙과 사용 상태는 프로필별로 저장되며 네트워크 시뮬레이션은 공유됩니다. 규칙의 URL, 파일 경로, Content-Type, JSON Pointer와 치환 값은 암호화됩니다. 프로필 이름과 사용 여부는 암호화되지 않습니다. 백업 파일은 따로 보호하세요. 규칙 키와 MCP 토큰은 macOS 키체인, Windows 자격 증명 관리자 또는 Linux Secret Service에 별도로 보관합니다. 저장소가 잠겨 있으면 잠금을 풀고 앱을 다시 여세요. **키를 잃으면 DB만으로는 규칙을 복구할 수 없습니다.**

![테스트용 프로필 만들기](../images/new-profile.png)

---

[← AI 클라이언트 연결](11-mcp.md) · [사용 설명서](README.md) · [문제 해결 →](13-trouble.md)
