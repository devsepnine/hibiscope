# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope はデスクトップ向けの HTTP・HTTPS デバッグプロキシです。リクエストとレスポンスのヘッダーや本文を並べて確認し、内容を編集して再送できます。検査する権限のある通信だけを対象にしてください。

**[最新リリース · ダウンロードとリリースノート](https://github.com/devsepnine/hibiscope/releases)** · **[ウェブガイド](https://devsepnine.github.io/hibiscope/#/ja)**

**インストール · 推奨** · [macOS · Homebrew](#install-macos) · [Windows · Scoop](#install-windows) · [Linux](#install-linux)

**更新** · [Homebrew](#upgrade-homebrew) · [Scoop](#upgrade-scoop)

> **ベータ 5 の初回起動前に**、旧版に戻す可能性がある場合はアプリを終了し、**debug-rules.sqlite3** を安全な場所にコピーしてください。既存のルールがあれば初めて開くときに、なければ初回保存時に形式 3 に移行します。旧版では移行後のデータベースを開けません。

macOS `~/Library/Application Support/hibi-proxy/` · Windows `%LOCALAPPDATA%\hibi-proxy\` · Linux `$XDG_CONFIG_HOME/hibi-proxy/` 既定値 `~/.config/hibi-proxy/`

**[ユーザーガイド](docs/ja/README.md)** · [最初のリクエストを記録する](docs/ja/02-capture.md) · [HTTPS の本文を確認する](docs/ja/03-https.md) · [JSON の値を変更する](docs/ja/06-rules.md) · [再送と比較](docs/ja/08-replay.md) · [Mac にスマートフォンを接続する](docs/ja/10-mobile.md) · [AI クライアントを接続する](docs/ja/11-mcp.md) · [トラブルシューティング](docs/ja/13-trouble.md)

![送信と受信を見比べる](docs/images/overview.png)

<details>
<summary>操作例を見る · 商品検索から価格の変更と比較まで</summary>

![JSON の値を変更する](docs/images/walkthrough.gif)

</details>

英語の画面例は HibiScope 0.1.0-beta.4 と 0.1.0-beta.5 で架空の通信、端末の状態、アドレスを使って作成しました。自分で管理する検証サーバーを使い、認証情報と秘密鍵は共有しないでください。

## インストール

**推奨** · [macOS 13+ · Homebrew](#install-macos) · [Windows x64 · Scoop](#install-windows) · [Linux](#install-linux)

お使いの OS に合わせて、インストール方法を **1 つだけ** 選んでください。コマンドは 1 行ずつ貼り付けて Enter を押し、完了を待ちます。エラーが出たら次に進まないでください。

<a name="install-macos"></a>

### macOS · Apple Silicon と Intel

#### 推奨 · Homebrew でインストール

**Command + Space** を押し、**ターミナル** を検索して開きます。Homebrew がない場合は [公式手順](https://brew.sh/) に従って先にインストールします。

macOS 13 以降で Homebrew Cask を使うと、アプリケーションフォルダに HibiScope が追加され、システムプロキシ用のヘルパーが登録されます。インストールには管理者の承認が必要です。

**Beta 1 の Formula をお使いの場合**は、キャプチャを停止してアプリを終了し、`brew uninstall --formula hibiscope` を実行してから Cask をインストールしてください。

Homebrew が `devsepnine/brew` の HibiScope Cask を信頼するかどうか確認することがあります。提供元を信頼できる場合は、最初のコマンドを一度だけ実行して HibiScope Cask のみを信頼するように設定してください。続いて、2 番目のコマンドでインストールしてください。

```bash
brew trust --cask devsepnine/brew/hibiscope
brew install --cask devsepnine/brew/hibiscope
```

<a name="upgrade-homebrew"></a>

#### Homebrew · アップグレード

更新前にキャプチャを停止し、HibiScope を終了してください。 ターミナルで Homebrew のパッケージ情報を更新してから HibiScope Cask を更新します。

```bash
brew update
brew upgrade --cask hibiscope
```

<details>
<summary>Homebrew を使わずに .pkg でインストール</summary>

[最新リリース](https://github.com/devsepnine/hibiscope/releases)を開き、一番上のリリースの **Assets** を展開します。インストール用と検証用のファイルは同じリリースからダウンロードしてください。

1. 画面左上の **Apple メニュー → この Mac について** を開きます。macOS 13 以降であることを確認し、**チップ** または **プロセッサ** を探します。
2. **Apple M** の後に数字がある場合は `HibiScope-arm64.pkg`、**Intel** と表示される場合は `HibiScope-x86_64.pkg` をダウンロードします。
3. [ファイルを確認](#verify)してから **Finder → ダウンロード** で .pkg ファイルをダブルクリックします。画面に従ってアプリとシステムプロキシ用のヘルパーをインストールします。管理者の承認が必要です。

</details>

このベータ版には Developer ID 署名と Apple の公証がありません。開発元を確認できないと表示されたら、先に [Apple の案内](https://support.apple.com/ja-jp/102445) をお読みください。マルウェアやファイルの破損に関する警告が出たら実行しないでください。

**起動する** · **Command + Space** を押し、**HibiScope** を検索して Return を押します。**設定** でヘルパーの状態を確認します。単体の実行ファイル `hibi_scope-macos-universal` にヘルパーは含まれません。

<a name="install-windows"></a>

### Windows · x64

#### 推奨 · Scoop でインストール

**スタート → 設定 → システム → バージョン情報** の **システムの種類** で、64 ビット OS と x64 ベースのプロセッサであることを確認します。

スタートメニューで **PowerShell** を検索し、一般ユーザーとして開きます。Scoop がなければ [公式手順](https://scoop.sh/) に従ってインストールします。配布元の追加には Git が必要です。`git --version` でバージョンが表示されたら次のインストールコマンドは不要です。 PowerShell で `git` が見つからないと表示されたら、次のコマンドを実行します。

```powershell
scoop install git
```

HibiScope の配布元を `hibi` という名前で一度だけ登録します。`scoop bucket list` で `hibi` の URL が下記と同じならこのコマンドは不要です。異なる場合はインストールを中断し、配布元を確認してください。

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
```

次のコマンドでインストールして起動します。次回からはスタートメニューで **HibiScope** を検索して開けます。

```powershell
scoop install hibi/hibiscope
hibiscope
```

<a name="upgrade-scoop"></a>

#### Scoop · アップグレード

更新前にキャプチャを停止し、HibiScope を終了してください。 通常権限の PowerShell で Scoop とバケットを更新してから HibiScope を更新します。

```powershell
scoop update
scoop update hibiscope
```

<details>
<summary>Scoop を使わずに .exe をダウンロードして実行</summary>

[最新リリース](https://github.com/devsepnine/hibiscope/releases)を開き、一番上のリリースの **Assets** を展開します。インストール用と検証用のファイルは同じリリースからダウンロードしてください。

`hibi_scope-windows-x64.exe` をダウンロードし、[ファイルを確認](#verify)します。**エクスプローラー → ダウンロード** でファイルをダブルクリックすると起動します。次回もこのファイルを使うので削除しないでください。

</details>

このベータ版には Authenticode 署名がありません。SmartScreen の警告が出たら、ダウンロード元とファイルの検証結果を確認します。不安がある場合や Windows が脅威を検出した場合は実行しないでください。

<a name="install-linux"></a>

### Linux · x64

[最新リリース](https://github.com/devsepnine/hibiscope/releases)を開き、一番上のリリースの **Assets** を展開します。インストール用と検証用のファイルは同じリリースからダウンロードしてください。

**設定 → 情報** で OS とバージョンを確認します。**Ubuntu は .deb**、**Fedora は .rpm** をダウンロードします。[ファイルを確認](#verify)したら、ファイルのあるフォルダーの空白部分を右クリックし、**端末で開く** を選びます。お使いの OS に合うコマンドだけを実行してください。

| ディストリビューション | インストーラ | 単体の実行ファイル |
| --- | --- | --- |
| Ubuntu 24.04 | `.deb` · `hibiscope-ubuntu-24.04-x64.run` | `hibi_scope-ubuntu-24.04-x64` |
| Fedora 45 | `.rpm` · `hibiscope-fedora-45-x64.run` | `hibi_scope-fedora-45-x64` |

検証が完了してから、Ubuntu では `.deb` ファイルを `hibiscope.deb` に、Fedora では `.rpm` ファイルを `hibiscope.rpm` に変更します。

**Ubuntu 24.04**

```bash
sudo apt install ./hibiscope.deb
```

**Fedora 45**

```bash
sudo dnf install ./hibiscope.rpm
```

パスワードを求められたらログインパスワードを入力し、Enter を押します。入力中は何も表示されないことがあります。内容を確認してインストールを承認し、アプリメニューで **HibiScope** を検索して起動します。

<details>
<summary>その他の方法 · .run または単体の実行ファイル</summary>

.run ファイルを [検証](#verify)し、そのフォルダーで端末を開きます。お使いの OS に合う 2 行を **sudo を付けずに** 実行します。必要なときにインストーラーが管理者の承認を求めます。

**Ubuntu 24.04**

```bash
chmod u+x hibiscope-ubuntu-24.04-x64.run
./hibiscope-ubuntu-24.04-x64.run
```

**Fedora 45**

```bash
chmod u+x hibiscope-fedora-45-x64.run
./hibiscope-fedora-45-x64.run
```

インストールせずに使う場合は、名前を変更する前に [単体の実行ファイルを検証](#verify)します。保存先に移して名前を `hibi_scope` に変更し、そのフォルダーで次のコマンドを実行します。アプリメニューにも追加する場合はアプリを終了してから `./hibi_scope --install-desktop-entry` を実行します。

```bash
chmod u+x hibi_scope
./hibi_scope
```

</details>

## 最初のリクエストをキャプチャする

1. **キャプチャ開始**を選びます。既定のプロキシは `127.0.0.1:9900` です。システムプロキシモードでは OS のプロキシ設定が変わります。
2. システムプロキシを使うブラウザーで新しい接続を開きます。**リクエスト**一覧で行を選び、**リクエスト**と**レスポンス**を比較します。表示されない場合はブラウザーのプロキシ除外設定を確認してください。
3. 初期設定では HTTPS 接続は CONNECT トンネルとして表示されます。テスト対象の CONNECT 行で**レスポンス → このドメインだけを検査**を選びます。ローカル開発用 CA を信頼する前に、画面の説明を確認してください。ページを再読み込みするとヘッダーや本文が表示されます。証明書を固定するアプリでは接続に失敗することがあります。
4. すべての検査ルールを削除するには、キャプチャ中にまず **HTTPS 検査を停止** を選びます。**キャプチャ停止** で以前のプロキシ設定に戻ります。キャプチャだけを停止した場合は検査ルールが残ります。CA の信頼を解除する場合は、証明書ストアから開発用 CA を別途削除してください。

## 機密情報を含むルールの保存方法を選ぶ

password や accessToken などの項目名を検出すると確認画面が開きます。検査対象は名前だけなので値も確認してください。**Cancel** で編集に戻ります。**Use this session only** ではプロファイルの切り替え時や終了時に変更を破棄し、保存済みの元のルールを保持します。再起動後も残すには **Save anyway** を選びます。

ルールの URL、ファイルパス、Content-Type、JSON Pointer、置換値は暗号化されます。プロファイル名と有効状態は平文です。以前の JSON ファイルとバックアップは個別に保護してください。ルールの鍵と MCP トークンは macOS キーチェーン、Windows 資格情報マネージャー、Linux Secret Service に別々に保存します。ロックを解除してからアプリを開き直してください。**鍵を失うとデータベースだけでは復元できません。**

## AI クライアントを接続する

**Settings → AI (MCP) → Enable local MCP server** をオンにします。アプリ起動時は毎回オフです。接続時は読み取り専用です。**Allow all connected clients** をオンにすると、すべての接続クライアントがキャプチャを操作し、保存済みルールを編集できます。サーバーの再起動やトークンの再発行で読み取り専用に戻ります。 **127.0.0.1:9901**

旧 mcp.token ファイルを使っていたクライアントは再登録してください。**AI connection guide** でクライアントを選びます。 Claude Code ではプロジェクトフォルダで作業します。既存のローカル登録を置き換える場合だけ、先に **claude mcp remove --scope local hibiscope** を実行します。

**Copy registration command** でコピーしたコマンドを Bash または Zsh、Windows では PowerShell で実行します。コマンドにトークンは含まれません。端末に **HibiScope token** と表示されたら **Copy token** でコピーし、貼り付けて Enter を押します。入力内容は表示されません。

クライアント設定にはトークンが平文で残ります。クリップボード履歴を消去し、トークンを共有しないでください。クライアントを再起動し、**/mcp** で hibiscope を確認します。漏えい時は再発行して再登録してください。

## 更新とファイルの検証

更新前にキャプチャを停止し、HibiScope を終了してください。 [Homebrew](#upgrade-homebrew) · [Scoop](#upgrade-scoop)

macOS でパッケージを手動でインストールした場合は、新しいパッケージでアプリとヘルパーを一緒に更新してください。 Linux では新しいパッケージをインストールするか、単体の実行ファイルを置き換えます。アプリ内の更新確認は正式版のみが対象です。

<a name="verify"></a>

### ダウンロードしたファイルを確認する

ダウンロードしたファイルと同じリリースの **Assets** から検証用ファイルを入手します。以前のバージョンは [リリース一覧](https://github.com/devsepnine/hibiscope/releases) から選んでください。

[Minisign 公式サイト](https://jedisct1.github.io/minisign/) から OS に合うツールを入手してインストールします。Mac で Homebrew を使う場合は `brew install minisign` でインストールできます。[minisign.pub](minisign.pub) を開き、**Download raw file** で公開鍵を保存します。公開鍵、ダウンロードしたアプリ、該当する下記の 2 ファイルを元の名前のまま同じフォルダーに置きます。

Windows ではエクスプローラーのアドレスバーに `powershell` と入力して Enter を押します。Mac ではターミナルに `cd` と空白を 1 つ入力し、フォルダーをドラッグして Return を押します。Linux ではそのフォルダーで端末を開きます。

`minisign -v` でバージョンを確認します。Windows でコマンドが見つからない場合は、ダウンロードした圧縮ファイルから `minisign.exe` を取り出して検証対象と同じフォルダーに置きます。検証コマンドの先頭の `minisign` を `.\minisign.exe` に置き換えてください。

#### macOS のパッケージと各 OS の単体の実行ファイル

`hibiscope.json` · `hibiscope.json.minisig`

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
```

Minisign で署名が有効と確認できたら、ファイルに合うコマンドを 1 つ実行します。テキストエディターで `hibiscope.json` を開き、`assets` からファイル名を探します。横の SHA-256 値と結果の 64 文字を大文字と小文字を区別せずに照合します。署名を確認できない場合や値が異なる場合は実行しないでください。

| ファイル | コマンド |
| --- | --- |
| `HibiScope-arm64.pkg` | `shasum -a 256 HibiScope-arm64.pkg` |
| `HibiScope-x86_64.pkg` | `shasum -a 256 HibiScope-x86_64.pkg` |
| `hibi_scope-windows-x64.exe` | `(Get-FileHash -Algorithm SHA256 .\hibi_scope-windows-x64.exe).Hash` |
| `hibi_scope-macos-universal` | `shasum -a 256 hibi_scope-macos-universal` |
| `hibi_scope-ubuntu-24.04-x64` | `sha256sum hibi_scope-ubuntu-24.04-x64` |
| `hibi_scope-fedora-45-x64` | `sha256sum hibi_scope-fedora-45-x64` |

#### Linux · .deb, .rpm, .run

`linux-SHA256SUMS` · `linux-SHA256SUMS.minisig`

最初のコマンドで署名が有効と確認できた場合のみ、次のコマンドを実行します。ダウンロードしたファイル名の横に `OK` が表示された場合のみインストールしてください。

```bash
minisign -V -H -p minisign.pub -m linux-SHA256SUMS -x linux-SHA256SUMS.minisig
sha256sum --check --ignore-missing linux-SHA256SUMS
```

[サードパーティーに関する告知](THIRD-PARTY-NOTICES.txt) · [フォントライセンス](FONT-LICENSE.txt)
