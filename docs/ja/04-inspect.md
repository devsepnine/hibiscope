# リクエストとレスポンスを読む

[English](../en/04-inspect.md) · [한국어](../ko/04-inspect.md) · [日本語](../ja/04-inspect.md)

商品取得の例で、クライアントが送った値とサーバーが返した値を区別します。

## 1. ステータスとヘッダーを確認する

GET の行を選び、左右で **Headers** を開きます。リクエストの Accept とレスポンスの Content-Type を比較します。**Duration** は経過時間、**Time (UTC)** は受信時刻です。

![ステータスとヘッダーを確認する](../images/headers.png)

## 2. URL パラメーターを確認する

/search?q=blue の行で **Request → Query** を開き、q が blue になっているか確認します。GET の本文が空でも URL に値が含まれることがあります。

![URL パラメーターを確認する](../images/query.png)

## 3. 送信した JSON を読む

カートへの POST で **Request → Body** を確認します。例では productId が 42、quantity が 2 です。レスポンスを調べる前に入力値を確認します。

![送信した JSON を読む](../images/post.png)

## 4. 商品の価格を探す

/products/42 に戻り **Response → Body** で Ocean mug と価格 24 を探します。パネルに表示できるのは本文ごとに最大 64 KiB です。省略表示がある場合は全文として扱わないでください。

![商品の価格を探す](../images/json.png)

## 5. 記録された内容を確認する

**Raw** で記録された内容を確認します。対応形式は **Headers → More views** で表示できます。デコードに失敗した場合は Content-Encoding と省略表示を確認します。

![記録された内容を確認する](../images/raw.png)

---

[← HTTPS の本文を確認する](03-https.md) · [ユーザーガイド](README.md) · [通信を絞り込む →](05-filters.md)
