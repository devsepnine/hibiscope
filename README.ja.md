# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope はデスクトップ向けの HTTP・HTTPS デバッグプロキシです。リクエストとレスポンスのヘッダーや本文を並べて確認し、内容を編集して再送できます。検査する権限のある通信だけを対象にしてください。

**[0.1.0-beta.2 · ダウンロードとリリースノート](https://github.com/devsepnine/hibiscope/releases/tag/v0.1.0-beta.2)**

## インストール

### macOS · Apple Silicon と Intel

Homebrew がない場合は、ターミナルで [Homebrew の公式手順](https://brew.sh/)に従ってインストールしてください。Homebrew を使わない場合は、コマンドを省略して下の `.pkg` を使ってください。

macOS 13 以降で Homebrew Cask を使うと、アプリケーションフォルダに HibiScope が追加され、システムプロキシ用のヘルパーが登録されます。インストールには管理者の承認が必要です。

**Beta 1 の Formula をお使いの場合**は、キャプチャを停止してアプリを終了し、`brew uninstall --formula hibiscope` を実行してから Cask をインストールしてください。

```bash
brew install --cask devsepnine/brew/hibiscope
```

手動でインストールする場合は、Mac に合ったパッケージを選んでください。 [Apple Silicon](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/HibiScope-arm64.pkg) · [Intel](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/HibiScope-x86_64.pkg)

Spotlight で **HibiScope** を検索して起動し、**設定**でヘルパーの状態を確認してください。単体の実行ファイル `hibi_scope-macos-universal` にはヘルパーが含まれません。ベータ版は Developer ID による署名と Apple の公証を受けていません。

### Windows · x64

Scoop がない場合は、一般ユーザー権限で PowerShell を開き、[Scoop の公式手順](https://scoop.sh/)に従ってインストールしてください。Scoop を使わない場合は、コマンドを省略して下の `.exe` をダウンロードしてください。

すでに `hibi` バケットを使っている場合は、最初のコマンドを省略してください。インストール後はスタートメニューからも **HibiScope** を起動できます。実行ファイルに Authenticode 署名はありません。

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
scoop install hibi/hibiscope
hibiscope
```

[Windows 用の実行ファイル](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibi_scope-windows-x64.exe)を直接ダウンロードすることもできます。

### Linux · x64

アプリケーションメニューから **HibiScope** を起動するには、ディストリビューションに合ったインストーラを一つ選びます。インストールの前にファイルを検証してください。

| ディストリビューション | インストーラ | 単体の実行ファイル |
| --- | --- | --- |
| Ubuntu 24.04 | [.deb](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope_0.1.0-beta.2-1_ubuntu24.04_amd64.deb) · [.run](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope-ubuntu-24.04-x64.run) | [hibi_scope-ubuntu-24.04-x64](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibi_scope-ubuntu-24.04-x64) |
| Fedora 45 | [.rpm](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope-0.1.0.beta.2-1.fc45.x86_64.rpm) · [.run](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope-fedora-45-x64.run) | [hibi_scope-fedora-45-x64](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibi_scope-fedora-45-x64) |

`.run` を使う場合は `chmod u+x` で実行権限を付け、一般ユーザーとして実行してください。単体の実行ファイルは名前を変更する前に検証してください。

インストールせずに使う場合は、単体の実行ファイルをダウンロードし、使い続けるフォルダーに移動して `hibi_scope` に名前を変更します。そのフォルダーで以下を実行してください。2 番目のコマンドは自分のアプリメニューに登録する場合のみ必要です。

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

更新前にキャプチャを停止し、アプリを終了してください。Homebrew Cask では `brew update && brew upgrade --cask hibiscope`、Scoop では `scoop update` に続けて `scoop update hibiscope` を実行します。macOS でパッケージを手動でインストールした場合は、新しいパッケージでアプリとヘルパーを一緒に更新してください。 Linux では新しいパッケージをインストールするか、単体の実行ファイルを置き換えます。アプリ内の更新確認は正式版のみが対象です。

単体の実行ファイルと macOS インストーラには、同じリリースの [`hibiscope.json`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope.json) と [`hibiscope.json.minisig`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope.json.minisig) を使います。[minisign.pub](minisign.pub) で署名を検証し、ファイルの SHA-256 を `assets` の該当する値と照合してください。以下は Ubuntu 用の実行ファイルの例です。

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
sha256sum hibi_scope-ubuntu-24.04-x64
```

`.deb`、`.rpm`、`.run` の場合は、同じリリースの [`linux-SHA256SUMS`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/linux-SHA256SUMS) と [`linux-SHA256SUMS.minisig`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/linux-SHA256SUMS.minisig) をダウンロードしてください。ダウンロード先で次のコマンドを実行し、対象ファイルに `OK` と表示されることを確認します。

```bash
minisign -V -H -p minisign.pub -m linux-SHA256SUMS -x linux-SHA256SUMS.minisig
sha256sum --check --ignore-missing linux-SHA256SUMS
```

[サードパーティーに関する告知](THIRD-PARTY-NOTICES.txt) · [フォントライセンス](FONT-LICENSE.txt)
