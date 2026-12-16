# 設定とプロファイル

[English](../en/12-settings.md) · [한국어](../ko/12-settings.md) · [日本語](../ja/12-settings.md)

言語とテーマを選び、バージョンを確認し、テストごとにルールを分けます。

## 1. 言語とテーマを選ぶ

**Settings → Appearance** で英語・韓国語・日本語またはシステム言語を選びます。テーマは Light、Dark、System から選べます。画像では英語と Dark を使用しています。

![言語とテーマを選ぶ](../images/settings.png)

## 2. 閉じる操作を設定する

**Hide to tray** ではウィンドウを閉じてもキャプチャが続く場合があります。トレイの **Show HibiScope** で戻ります。macOS ではシステムがメニューバーの色を調整します。終了前に **Stop capture** を押します。

![閉じる操作を設定する](../images/tray.png)

## 3. 更新を確認する · アップグレード

**Settings → Updates** で現在のバージョンを確認します。**Check for updates** の対象は正式版のみです。ベータ版は Releases で確認してください。 更新前にキャプチャを停止し、HibiScope を終了してください。\
**macOS · Homebrew** · ターミナルで Homebrew のパッケージ情報を更新してから HibiScope Cask を更新します。
```bash
brew update
brew upgrade --cask hibiscope
```
**Windows · Scoop** · 通常権限の PowerShell で Scoop とバケットを更新してから HibiScope を更新します。
```powershell
scoop update
scoop update hibiscope
```
macOS に手動でインストールした場合は新しい .pkg でアプリとヘルパーを一緒に更新します。

![更新を確認する](../images/updates.png)

## 4. 検証用プロファイルを作る

**Rules → Profiles** に Checkout QA と入力し **New empty profile** を押します。切り替え前に編集を保存またはキャンセルします。ルールと有効状態は個別に保存され、ネットワークシミュレーションは共通です。 ルールの URL、ファイルパス、Content-Type、JSON Pointer、置換値は暗号化されます。プロファイル名と有効状態は平文です。以前の JSON ファイルとバックアップは個別に保護してください。ルールの鍵と MCP トークンは macOS キーチェーン、Windows 資格情報マネージャー、Linux Secret Service に別々に保存します。ロックを解除してからアプリを開き直してください。**鍵を失うとデータベースだけでは復元できません。**

![検証用プロファイルを作る](../images/new-profile.png)

---

[← AI クライアントを接続する](11-mcp.md) · [ユーザーガイド](README.md) · [トラブルシューティング →](13-trouble.md)
