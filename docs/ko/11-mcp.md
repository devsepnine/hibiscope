# AI 클라이언트 연결

[English](../en/11-mcp.md) · [한국어](../ko/11-mcp.md) · [日本語](../ja/11-mcp.md)

Codex CLI나 Claude Code를 로컬 MCP 서버에 연결합니다. 첫 요청은 캡처 상태 조회로 시작하세요.

## 1. 로컬 서버 켜기

> **Settings → AI (MCP)**에서 **Enable local MCP server**를 켜세요. 서버 주소는 127.0.0.1:9901입니다. 요청 요약 조회, 캡처 제어, 저장된 규칙 변경이 가능하므로 신뢰하는 클라이언트에만 연결하세요.

![로컬 서버 켜기](../images/mcp.png)

## 2. Codex CLI 등록하기

**AI connection guide → Codex CLI**를 선택합니다. 서버가 준비되면 앱의 **Copy registration command**를 눌러 Bash·Zsh 또는 Windows PowerShell에서 한 번 실행하세요. 화면에는 가려져도 복사한 명령에는 실제 토큰이 있으니 채팅에 붙여 넣지 마세요.

![Codex CLI 등록하기](../images/codex.png)

## 3. Claude Code 등록과 연결 확인

Claude Code는 해당 탭에서 명령을 복사해 프로젝트 폴더에서 실행합니다. 두 클라이언트 모두 재시작하고 **/mcp**에서 hibiscope를 찾으세요. “HibiScope의 캡처 상태를 알려줘”라고 요청하세요. 앱을 다시 열면 서버를 다시 켜고, 토큰이 노출됐다면 재발급 후 재등록하세요.

![Claude Code 등록과 연결 확인](../images/claude.png)

---

[← Mac에 모바일 기기 연결](10-mobile.md) · [사용 설명서](README.md) · [설정과 프로필 관리 →](12-settings.md)
