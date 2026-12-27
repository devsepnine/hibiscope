# 設定とプロファイル

[English](../en/12-settings.md) · [한국어](../ko/12-settings.md) · [日本語](../ja/12-settings.md)

言語とテーマを選び、バージョンを確認し、テストごとにルールを分けます。

## 1. 言語とテーマを選ぶ

**Settings → Appearance** で英語・韓国語・日本語またはシステム言語を選びます。テーマは Light、Dark、System から選べます。画像では英語と Light を使用しています。

![言語とテーマを選ぶ](../images/settings.png)

## 2. 閉じる操作を設定する

**Hide to tray** ではウィンドウを閉じてもキャプチャが続く場合があります。トレイの **Show HibiScope** で戻ります。macOS ではシステムがメニューバーの色を調整します。終了前に 赤い四角ボタン **Stop capture** を押します。

![閉じる操作を設定する](../images/tray.png)

## 3. 更新を確認する · アップグレード

**Settings → Updates** で現在のバージョンを確認します。ベータ版の **Check for updates** では署名済みの新しいベータ版と正式版を確認できます。正式版では正式リリースのみを確認します。Linux の DEB・RPM 版はアプリ内で更新を確認しないため、GitHub Releases から新しいパッケージを取得してください。\
**macOS · Homebrew** · 画像の 0.1.0-beta.10 は例です。更新が表示されたら、上の **Copy command** でバージョン確認コマンドをコピーし、ターミナルで実行します。
```bash
brew update && brew info --cask hibiscope
```
Cask のバージョンが更新通知と一致したら、下の **Copy command** で更新コマンドをコピーします。キャプチャを停止して HibiScope を終了してから実行します。異なる場合は GitHub Releases から通知されたバージョンの .pkg を取得してください。
```bash
brew upgrade --cask hibiscope
```
**Windows · Scoop** · 更新前にキャプチャを停止し、HibiScope を終了してください。 通常権限の PowerShell で Scoop とバケットを更新してから HibiScope を更新します。
```powershell
scoop update
scoop update hibiscope
```
macOS のインストーラー版では新しいバージョンとインストール方法が表示されます。手動でインストールした場合は GitHub Releases からお使いの Mac 用の .pkg を取得し、アプリとヘルパーを一緒に更新します。\
単体の実行ファイルは **Update now** で更新できます。再起動するとキャプチャ履歴が消えるため、必要な記録を先に保存してください。

![macOS インストーラー版でバージョン確認と更新のコマンドをコピーする](../images/updates.png)

## 4. 検証用プロファイルを作る

**Rules → Profiles** に Checkout QA と入力し **New empty profile** を押します。切り替え前に編集を保存またはキャンセルします。ルールと有効状態は個別に保存され、ネットワークシミュレーションは共通です。 ルールの URL、ファイルパス、Content-Type、JSON Pointer、置換値は暗号化されます。プロファイル名と有効状態は平文です。バックアップは個別に保護してください。ルールの鍵と MCP トークンは macOS キーチェーン、Windows 資格情報マネージャー、Linux Secret Service に別々に保存します。ロックを解除してからアプリを開き直してください。**鍵を失うとデータベースだけでは復元できません。**

![検証用プロファイルを作る](../images/new-profile.png)

---

[← AI クライアントを接続する](11-mcp.md) · [ユーザーガイド](README.md) · [トラブルシューティング →](13-trouble.md)
