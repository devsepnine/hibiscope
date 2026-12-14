# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope はデスクトップ向けの HTTP・HTTPS デバッグプロキシです。リクエストとレスポンスのヘッダーや本文を並べて確認し、内容を編集して再送できます。検査する権限のある通信だけを対象にしてください。

**[0.1.0-beta.1 のダウンロードとリリースノート](https://github.com/devsepnine/hibiscope/releases/tag/v0.1.0-beta.1)**

## インストール

### macOS · Apple Silicon と Intel

```bash
brew install devsepnine/brew/hibiscope
hibiscope
```

ターミナルで実行します。この版では管理者権限で動作するヘルパーをインストールしません。プロキシ設定の変更時に macOS が承認を求めることがあります。ベータ版は Apple の公証と Developer ID による署名を受けていません。

### Windows · x64

すでに `hibi` バケットを使っている場合は、最初のコマンドを省略してください。インストール後はスタートメニューからも **HibiScope** を起動できます。実行ファイルに Authenticode 署名はありません。

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
scoop install hibi/hibiscope
hibiscope
```

### Linux · x64

- [Ubuntu 24.04](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.1/hibi_scope-ubuntu-24.04-x64)
- [Fedora 45](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.1/hibi_scope-fedora-45-x64)

ディストリビューションに合うファイルをダウンロードし、使い続けるフォルダーに移動して `hibi_scope` に名前を変更します。そのフォルダーで以下を実行してください。2 番目のコマンドは自分のアプリメニューに登録する場合のみ必要です。

```bash
chmod u+x hibi_scope
./hibi_scope --install-desktop-entry
./hibi_scope
```

## 最初のリクエストをキャプチャする

1. **キャプチャ開始**を選びます。既定のプロキシは `127.0.0.1:9900` です。システムプロキシモードでは OS のプロキシ設定が変わります。
2. システムプロキシを使うブラウザーで新しい接続を開きます。**リクエスト**一覧で行を選び、**リクエスト**と**レスポンス**を比較します。表示されない場合はブラウザーのプロキシ除外設定を確認してください。
3. 初期設定では HTTPS 接続は CONNECT トンネルとして表示されます。テスト対象の CONNECT 行で**レスポンス → このドメインだけを検査**を選びます。ローカル開発用 CA を信頼する前に、画面の説明を確認してください。ページを再読み込みするとヘッダーや本文が表示されます。証明書を固定するアプリでは接続に失敗することがあります。
4. すべての検査ルールを削除するには、キャプチャ中にまず **HTTPS 検査を停止** を選びます。**キャプチャ停止** で以前のプロキシ設定に戻ります。キャプチャだけを停止した場合は検査ルールが残ります。CA の信頼を解除する場合は、証明書ストアから開発用 CA を別途削除してください。

## AI クライアントを接続する

**設定 → AI (MCP)** で**ローカル MCP サーバーを有効化**し、**AI 接続ガイド**を開きます。Codex CLI または Claude Code を選び、**登録コマンドをコピー**します。macOS と Linux では Bash または Zsh、Windows では PowerShell で実行してください。Claude Code の場合は、対象プロジェクトのフォルダーで実行します。クライアントを再起動してください。`/mcp` で接続を確認し、「HibiScope のキャプチャ状態を教えて」と依頼します。

コピーしたコマンドには再利用可能なトークンが含まれます。トークンはクライアント設定に平文で保存されます。コマンドをチャットや共有ログに残さないでください。接続したクライアントはリクエストの概要を読み取り、キャプチャを操作し、デバッグルールを変更できます。サーバーのアドレスは `127.0.0.1:9901` です。アプリ起動時は毎回無効ですが、再度有効にすると登録済みの設定を使えます。トークンが漏れた場合は再発行してください。

## 更新とファイルの検証

アプリを終了してから、Homebrew では `brew update && brew upgrade hibiscope`、Scoop では `scoop update` に続けて `scoop update hibiscope` を実行します。Linux では[リリース一覧](https://github.com/devsepnine/hibiscope/releases)から新しいファイルを入手して置き換えます。アプリ内の更新確認は正式版のみが対象です。

手動でダウンロードする場合は [minisign.pub](minisign.pub) でマニフェストの署名を検証し、実行ファイルの SHA-256 を `assets` の該当する値と照合します。以下は Ubuntu に Minisign をインストールし、ファイルをすべて同じフォルダーに置いた例です。

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
sha256sum hibi_scope-ubuntu-24.04-x64
```

[サードパーティーに関する告知](THIRD-PARTY-NOTICES.txt) · [フォントライセンス](FONT-LICENSE.txt)
