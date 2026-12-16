# AI 클라이언트 연결

[English](../en/11-mcp.md) · [한국어](../ko/11-mcp.md) · [日本語](../ja/11-mcp.md)

기존 mcp.token 파일을 쓰던 클라이언트는 다시 등록하세요. **AI connection guide**에서 사용할 클라이언트를 선택하세요. 클라이언트 설정에는 토큰이 평문으로 남습니다. 클립보드 기록을 지우고 토큰을 공유하지 마세요. 클라이언트를 재시작하고 **/mcp**에서 hibiscope를 확인하세요. 토큰이 노출되면 재발급하고 다시 등록하세요.

## 1. 로컬 서버 켜기

> **Settings → AI (MCP) → Enable local MCP server**를 켜세요. 서버는 앱을 열 때마다 꺼져 있습니다. 켜면 읽기 전용으로 시작합니다. **Allow all connected clients**를 켜면 모든 연결 클라이언트가 캡처를 제어하고 저장된 규칙을 편집할 수 있습니다. 서버를 다시 켜거나 토큰을 재발급하면 읽기 전용으로 돌아갑니다. **127.0.0.1:9901**

![로컬 서버 켜기](../images/mcp.png)

## 2. Codex CLI 등록하기

**Codex CLI** · **Copy registration command**로 복사한 명령을 Bash나 Zsh에서 실행하세요. Windows에서는 PowerShell을 사용하세요. 명령에는 토큰이 없습니다. 터미널에 **HibiScope token**이 표시되면 **Copy token**을 눌러 붙여넣고 Enter를 누르세요. 입력값은 보이지 않습니다.

![Codex CLI 등록하기](../images/codex.png)

## 3. Claude Code 등록과 연결 확인

Claude Code는 프로젝트 폴더에서 진행하세요. 기존 로컬 등록을 교체할 때만 먼저 **claude mcp remove --scope local hibiscope**를 실행하세요. **Copy registration command**로 복사한 명령을 Bash나 Zsh에서 실행하세요. Windows에서는 PowerShell을 사용하세요. 명령에는 토큰이 없습니다. 터미널에 **HibiScope token**이 표시되면 **Copy token**을 눌러 붙여넣고 Enter를 누르세요. 입력값은 보이지 않습니다. 클라이언트를 재시작하고 **/mcp**에서 hibiscope를 확인하세요.

![Claude Code 등록과 연결 확인](../images/claude.png)

---

[← Mac에 모바일 기기 연결](10-mobile.md) · [사용 설명서](README.md) · [설정과 프로필 관리 →](12-settings.md)
