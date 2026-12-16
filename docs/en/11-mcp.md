# Connect an AI client

[English](../en/11-mcp.md) · [한국어](../ko/11-mcp.md) · [日本語](../ja/11-mcp.md)

Connect Codex CLI or Claude Code to the local MCP server. Begin with a read-only request for the capture status.

## 1. Start the local server

> In **Settings → AI (MCP)** turn on **Enable local MCP server**. It listens on 127.0.0.1:9901. A connected client can read summaries, control capture and change saved rules. Only connect trusted clients.

![Start the local server](../images/mcp.png)

## 2. Register Codex CLI

Open **AI connection guide → Codex CLI**. When the server is ready use **Copy registration command** in the app. Run it once in Bash or Zsh, or PowerShell on Windows. The screen masks the token, but the clipboard contains the real value. Never paste it into a chat.

![Register Codex CLI](../images/codex.png)

## 3. Register Claude Code and test

For Claude Code, select its tab and run the copied command in your project directory. For either client, restart it and look for hibiscope in **/mcp**. Ask “What is the current HibiScope capture status?” Re-enable the server after restarting HibiScope. If the token leaks, regenerate it and register again.

![Register Claude Code and test](../images/claude.png)

---

[← Connect a phone to a Mac](10-mobile.md) · [User guide](README.md) · [Settings and profiles →](12-settings.md)
