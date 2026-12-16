# 通信を絞り込む

[English](../en/05-filters.md) · [한국어](../ko/05-filters.md) · [日本語](../ja/05-filters.md)

まず一覧を絞り込み、選択したレスポンスの中で値を探します。

## 1. 商品リクエストを絞り込む

**Requests** 横の欄に products と入力します。メソッドやステータスコードでも検索できます。**Version** はクライアント側の HTTP バージョンです。検査前のトンネルは Unknown です。

![商品リクエストを絞り込む](../images/filter.png)

## 2. アプリやホストを選ぶ

検索語を消し、**Apps → Safari** または **Domains** のホストを選びます。よく使う項目には星を付けます。別のアプリを探すときは **All traffic** に戻ります。プロセスが不明な場合は User-Agent が使われることがあります。

![アプリやホストを選ぶ](../images/apps.png)

## 3. レスポンス本文で絞り込む

**Advanced filters** でレスポンス本文と部分一致を選び、Ocean mug を入力して **Apply** を押します。AND は OR より先に評価されます。送受信それぞれの UTF-8 本文の先頭 1 MiB が検索対象です。

![レスポンス本文で絞り込む](../images/advanced.png)

## 4. パネル内を検索する

レスポンス本文を選び、macOS では **⌘F**、Windows・Linux では **Ctrl+F** を押します。price と入力し、矢印で一致箇所を移動します。検索欄を閉じると本文に戻ります。

![パネル内を検索する](../images/find.png)

---

[← リクエストとレスポンスを読む](04-inspect.md) · [ユーザーガイド](README.md) · [JSON の値を変更する →](06-rules.md)
