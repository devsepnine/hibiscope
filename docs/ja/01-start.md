# インストールと初回起動

[English](../en/01-start.md) · [한국어](../ko/01-start.md) · [日本語](../ja/01-start.md)

**ベータ 5 の初回起動前に**、旧版に戻す可能性がある場合はアプリを終了し、**debug-rules.sqlite3** を安全な場所にコピーしてください。既存のルールがあれば初めて開くときに、なければ初回保存時に形式 3 に移行します。旧版では移行後のデータベースを開けません。 OS に合うパッケージを選び、キャプチャの操作を確認します。画面例は英語表示で、架空のショップのデータを使っています。

**[macOS · Homebrew · 推奨](../../README.ja.md#install-macos)** · **[Windows · Scoop · 推奨](../../README.ja.md#install-windows)** · [Linux](../../README.ja.md#install-linux) · [インストールとダウンロードの検証](../../README.ja.md#verify)

## 1. セットアップガイドを開く

macOS 13 以降では **Homebrew Cask**、Windows x64 では **Scoop** を推奨します。次回の更新にも同じツールを使えます。Ubuntu 24.04 x64 では .deb、Fedora 45 x64 では .rpm を使います。上のリンクでインストールと検証の手順を確認し、アプリで **Setup guide** を開きます。

![セットアップガイドを開く](../images/guide.png)

## 2. 4 つのタブを確認する

**Requests** で通信を確認し、**Rules** で処理を変更します。**Settings** にはプロキシと外観の設定があります。**Setup guide** はいつでも開けます。開始前は一覧が空でも正常です。

![4 つのタブを確認する](../images/empty.png)

## 3. 待ち受けポートを確認する

**Settings** の **Listen port** は、他のアプリと競合しない限り 9900 のままにします。既定値は 127.0.0.1:9900 です。署名欄を空にすると、必要なときにローカル CA が作成されます。

![待ち受けポートを確認する](../images/proxy.png)

---

[ユーザーガイド](README.md) · [最初のリクエストを記録する →](02-capture.md)
