# AI クライアントを接続する

[English](../en/11-mcp.md) · [한국어](../ko/11-mcp.md) · [日本語](../ja/11-mcp.md)

旧 mcp.token ファイルを使っていたクライアントは再登録してください。**AI connection guide** でクライアントを選びます。 クライアント設定にはトークンが平文で残ります。クリップボード履歴を消去し、トークンを共有しないでください。クライアントを再起動し、**/mcp** で hibiscope を確認します。漏えい時は再発行して再登録してください。

## 1. ローカルサーバーを起動する

> **Settings → AI (MCP) → Enable local MCP server** をオンにします。アプリ起動時は毎回オフです。接続時は読み取り専用です。**Allow all connected clients** をオンにすると、すべての接続クライアントがキャプチャを操作し、保存済みルールを編集できます。サーバーの再起動やトークンの再発行で読み取り専用に戻ります。 **127.0.0.1:9901**

![ローカルサーバーを起動する](../images/mcp.png)

## 2. Codex CLI を登録する

**Codex CLI** · **Copy registration command** でコピーしたコマンドを Bash または Zsh、Windows では PowerShell で実行します。コマンドにトークンは含まれません。端末に **HibiScope token** と表示されたら **Copy token** でコピーし、貼り付けて Enter を押します。入力内容は表示されません。

![Codex CLI を登録する](../images/codex.png)

## 3. Claude Code の登録と接続確認

Claude Code ではプロジェクトフォルダで作業します。既存のローカル登録を置き換える場合だけ、先に **claude mcp remove --scope local hibiscope** を実行します。 **Copy registration command** でコピーしたコマンドを Bash または Zsh、Windows では PowerShell で実行します。コマンドにトークンは含まれません。端末に **HibiScope token** と表示されたら **Copy token** でコピーし、貼り付けて Enter を押します。入力内容は表示されません。 再起動後に **/mcp** で hibiscope を確認します。

![Claude Code の登録と接続確認](../images/claude.png)

---

[← Mac にスマートフォンを接続する](10-mobile.md) · [ユーザーガイド](README.md) · [設定とプロファイル →](12-settings.md)
