# JSON の値を変更する

[English](../en/06-rules.md) · [한국어](../ko/06-rules.md) · [日本語](../ja/06-rules.md)

テスト用クライアントに返す価格を 24 から 19 に変更します。ルールを作る前に元のリクエストを比較元に指定します。

## 1. JSON ツリーを開く

圧縮されていない、完全に記録された 64 KiB 未満のテスト用 JSON を選びます。**Response → JSON Tree** で商品オブジェクトを展開します。

![JSON ツリーを開く](../images/tree.png)

## 2. 変更する項目を探す

price を検索し、現在値が 24 か確認します。項目を右クリックして **Replace field** を選びます。レスポンス側の項目か確認してください。

![変更する項目を探す](../images/tree-search.png)

## 3. 数値を入力する

クエリを含む URL と JSON Pointer **/price** を確認します。数値のままにするため引用符なしで **19** と入力します。ステータスと Content-Type は変更せず **Add rule** を押します。 機密項目がある場合は手順 7 を確認してください。

![数値を入力する](../images/edit.png)

## 4. 再度リクエストして確認する

同じ GET をもう一度送り、**Response → Body** で 19 を確認します。24 のままならプロファイル、URL、パス、圧縮の有無を確認します。再起動後も残るため、終了時にルールを無効にします。

![再度リクエストして確認する](../images/saved.png)

## 5. レスポンス全体を置き換える

全体を置換するには **Response → Edit JSON** を開きます。正しい JSON を入力し、保存前にステータスと Content-Type を確認します。同じ URL の競合ルールは先に無効にします。

![レスポンス全体を置き換える](../images/replace.png)

## 6. 送信する本文を変更する

**Request → Edit JSON** はサーバーが受け取るデータを変えます。検証環境だけで試してください。カートの POST では productId と quantity を確認してから有効にします。

![送信する本文を変更する](../images/request-json.png)

## 7. 機密情報を含むルールの保存方法を選ぶ

> password や accessToken などの項目名を検出すると確認画面が開きます。検査対象は名前だけなので値も確認してください。**Cancel** で編集に戻ります。**Use this session only** ではプロファイルの切り替え時や終了時に変更を破棄し、保存済みの元のルールを保持します。再起動後も残すには **Save anyway** を選びます。

![機密情報を含むルールの保存方法を選ぶ](../images/sensitive.png)

## 8. 1 件の応答で変更前後を検索する

**Applied rules** 列の **Field** を押して **Response → JSON Diff** を開きます。変更前後の文書が記録されていれば、macOS は **⌘F**、Windows と Linux は **Ctrl+F** で price を検索します。矢印で **Original** の 24 と **Modified** の 19 を行き来できます。検索を閉じて **Changes only** をオンにすると変更行だけが残ります。**Full JSON Diff** では長い文書も続けてスクロールできます。

![1 件の応答で変更前後を検索する](../images/diff-search.png)

---

[← 通信を絞り込む](05-filters.md) · [ユーザーガイド](README.md) · [通信の一時停止とファイル応答 →](07-breakpoints.md)
