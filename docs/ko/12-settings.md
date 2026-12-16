# 설정과 프로필 관리

[English](../en/12-settings.md) · [한국어](../ko/12-settings.md) · [日本語](../ja/12-settings.md)

언어와 테마를 선택하고 버전을 확인한 다음 테스트별로 규칙을 나눠 관리합니다.

## 1. 언어와 테마 선택하기

**Settings → Appearance**에서 영어·한국어·일본어 또는 시스템 언어를 선택하세요. 테마는 Light, Dark, System 중에서 고릅니다. 이 설명서의 화면은 영어와 Dark 기준입니다.

![언어와 테마 선택하기](../images/settings.png)

## 2. 창을 닫을 때 동작 선택하기

**Hide to tray**를 선택하면 창을 닫아도 캡처가 계속될 수 있습니다. 트레이에서 **Show HibiScope**로 다시 여세요. macOS 메뉴 막대 아이콘 색은 시스템이 정합니다. 종료 전 **Stop capture**로 중지하세요.

![창을 닫을 때 동작 선택하기](../images/tray.png)

## 3. 새 버전 확인하기 · 업그레이드

**Settings → Updates**에서 설치 버전을 확인하세요. **Check for updates**는 정식판만 확인합니다. 베타는 Releases에서 확인하세요. 업그레이드 전에 캡처를 중지하고 HibiScope를 완전히 종료하세요.\
**macOS · Homebrew** · 터미널에서 먼저 Homebrew의 패키지 정보를 갱신하고 HibiScope Cask를 업그레이드하세요.
```bash
brew update
brew upgrade --cask hibiscope
```
**Windows · Scoop** · 일반 사용자 PowerShell에서 Scoop과 버킷을 갱신한 뒤 HibiScope를 업그레이드하세요.
```powershell
scoop update
scoop update hibiscope
```
직접 설치한 macOS 패키지는 새 .pkg로 앱과 헬퍼를 함께 갱신하세요.

![새 버전 확인하기](../images/updates.png)

## 4. 테스트용 프로필 만들기

**Rules → Profiles**에서 Checkout QA를 입력하고 **New empty profile**을 누르세요. 전환 전 편집 내용을 저장하거나 취소하세요. 규칙과 사용 상태는 프로필별로 저장되며 네트워크 시뮬레이션은 공유됩니다. 규칙의 URL, 파일 경로, Content-Type, JSON Pointer와 치환 값은 암호화됩니다. 프로필 이름과 사용 여부는 암호화되지 않습니다. 기존 JSON 파일과 백업은 따로 보호하세요. 규칙 키와 MCP 토큰은 macOS 키체인, Windows 자격 증명 관리자 또는 Linux Secret Service에 별도로 보관합니다. 저장소가 잠겨 있으면 잠금을 풀고 앱을 다시 여세요. **키를 잃으면 DB만으로는 규칙을 복구할 수 없습니다.**

![테스트용 프로필 만들기](../images/new-profile.png)

---

[← AI 클라이언트 연결](11-mcp.md) · [사용 설명서](README.md) · [문제 해결 →](13-trouble.md)
