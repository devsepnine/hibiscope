# AI クライアントを接続する

[English](../en/11-mcp.md) · [한국어](../ko/11-mcp.md) · [日本語](../ja/11-mcp.md)

Codex CLI または Claude Code をローカル MCP サーバーに接続します。最初はキャプチャ状態の確認だけを依頼します。

## 1. ローカルサーバーを起動する

> **Settings → AI (MCP)** で **Enable local MCP server** をオンにします。アドレスは 127.0.0.1:9901 です。概要の読み取り、キャプチャ操作、保存ルールの変更ができるため、信頼するクライアントだけを接続します。

![ローカルサーバーを起動する](../images/mcp.png)

## 2. Codex CLI を登録する

**AI connection guide → Codex CLI** を開きます。準備完了後、アプリの **Copy registration command** でコピーし、Bash・Zsh または Windows の PowerShell で一度実行します。画面で隠れていてもコピー内容には実際のトークンが含まれます。チャットに貼らないでください。

![Codex CLI を登録する](../images/codex.png)

## 3. Claude Code の登録と接続確認

Claude Code では該当タブのコマンドをプロジェクト内で実行します。どちらの場合もクライアントを再起動し **/mcp** で hibiscope を確認します。「HibiScope のキャプチャ状態を教えて」と依頼します。アプリ再起動後はサーバーを再度オンにし、漏えい時はトークンを再発行して登録し直します。

![Claude Code の登録と接続確認](../images/claude.png)

---

[← Mac にスマートフォンを接続する](10-mobile.md) · [ユーザーガイド](README.md) · [設定とプロファイル →](12-settings.md)
