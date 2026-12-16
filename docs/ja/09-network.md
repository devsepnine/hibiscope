# 遅延と障害のシミュレーション

[English](../en/09-network.md) · [한국어](../ko/09-network.md) · [日本語](../ja/09-network.md)

特定の URL だけを対象に、読み込み表示やエラー処理を確認します。

## 1. 対象 URL を指定する

商品リクエストを選び **Rules → Network → Use selected URL** を押します。クエリも確認します。新しい URL を適用すると前の対象が置き換わります。

![対象 URL を指定する](../images/network.png)

## 2. 遅延と 503 を試す

遅延と速度を試すには Delay に 1200 ms、Speed に 128 KiB/s を指定し、HTTP は空のまま **Apply simulation** を押します。次に画面のように 503 を入力して再適用すると、プロキシがエラーを返します。

![遅延と 503 を試す](../images/slow.png)

## 3. タイムアウトを再現して解除する

HTTP エラーの代わりに **Force timeout** を選んで適用します。指定した遅延後、空欄または 0 なら 30 秒後に 504 が返ります。**Stop simulation** を押して再試行します。プロファイルを切り替えても解除されません。

![タイムアウトを再現して解除する](../images/timeout.png)

---

[← 再送と比較](08-replay.md) · [ユーザーガイド](README.md) · [Mac にスマートフォンを接続する →](10-mobile.md)
