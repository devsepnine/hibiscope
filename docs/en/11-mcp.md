# Connect an AI client

[English](../en/11-mcp.md) · [한국어](../ko/11-mcp.md) · [日本語](../ja/11-mcp.md)

Re-register clients that used the old mcp.token file. Choose your client in **AI connection guide**. Client settings store the token in plain text. Clear clipboard history and keep the token private. Restart the client and check for hibiscope in **/mcp**. If exposed, regenerate the token and register again.

## 1. Start the local server

> Turn on **Settings → AI (MCP) → Enable local MCP server**. The server starts disabled at each app launch. Access starts read-only. **Allow all connected clients** lets every connected client control capture and edit saved rules. Restarting the server or regenerating the token restores read-only access. **127.0.0.1:9901**

![Start the local server](../images/mcp.png)

## 2. Register Codex CLI

**Codex CLI** · Run the command from **Copy registration command** in Bash or Zsh, or PowerShell on Windows. The command contains no token. At the **HibiScope token** prompt, select **Copy token**, paste it into the terminal and press Enter. Input stays hidden.

![Register Codex CLI](../images/codex.png)

## 3. Register Claude Code and test

For Claude Code, work in the project folder. Only when replacing an existing local registration, first run **claude mcp remove --scope local hibiscope**. Run the command from **Copy registration command** in Bash or Zsh, or PowerShell on Windows. The command contains no token. At the **HibiScope token** prompt, select **Copy token**, paste it into the terminal and press Enter. Input stays hidden. Restart the client and check for hibiscope in **/mcp**.

![Register Claude Code and test](../images/claude.png)

---

[← Connect a phone to a Mac](10-mobile.md) · [User guide](README.md) · [Settings and profiles →](12-settings.md)
