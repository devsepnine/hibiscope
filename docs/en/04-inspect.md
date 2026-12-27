# Read requests and responses

[English](../en/04-inspect.md) · [한국어](../ko/04-inspect.md) · [日本語](../ja/04-inspect.md)

Use the product request to separate what the client sent from what the server returned.

## 1. Check status and headers

Select a GET row and choose **Headers** on both sides. Compare the request’s Accept with the response’s Content-Type. **Duration** measures elapsed time and **Time (UTC)** marks receipt.

![Check status and headers](../images/headers.png)

## 2. Check URL parameters

For /search?q=blue, open **Request → Query**. Verify that q is blue. A GET can carry a query even with an empty body.

![Check URL parameters](../images/query.png)

## 3. Read the submitted JSON

On the basket POST, open **Request → Body**. In this example productId is 42 and quantity is 2. Check those inputs before investigating the response.

![Read the submitted JSON](../images/post.png)

## 4. Locate the price

Return to /products/42 and open **Response → Body**. Find Ocean mug and price 24. The panel shows up to 64 KiB per body. Treat a truncated preview as incomplete.

![Locate the price](../images/json.png)

## 5. See the captured bytes

Choose **Raw** to check the captured representation. Use **Headers → More views** for supported formats. If decoding fails, check Content-Encoding and the truncation indicator.

![See the captured bytes](../images/raw.png)

---

[← Inspect HTTPS](03-https.md) · [User guide](README.md) · [Find the right traffic →](05-filters.md)
