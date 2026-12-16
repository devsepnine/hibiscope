# Pause traffic and return files

[English](../en/07-breakpoints.md) · [한국어](../ko/07-breakpoints.md) · [日本語](../ja/07-breakpoints.md)

Pause one matching exchange to check what goes in or out. Keep the client open while you edit.

## 1. Choose the stage

Select a captured row. Choose **Breakpoint** on the Request side to pause before sending, or on the Response side to pause before delivery to the client. You can also open **Rules → Add rule**.

![Choose the stage](../images/rules.png)

## 2. Match the full URL

Verify the query string and choose **Add rule**. Repeat the request once. A different query may miss the rule.

![Match the full URL](../images/request-break.png)

## 3. Prepare to edit text

For a response breakpoint, enable the UTF-8 body option to open the editor automatically for eligible uncompressed text. Check the URL before saving.

![Prepare to edit text](../images/response-break.png)

## 4. Resume within 60 seconds

> Choose the waiting item in **Rules → Paused traffic**. Enter X-Demo: yes to set a header or -X-Demo to remove it. Click **Resume** within 60 seconds. If the queue is empty as shown, repeat the exact request with the rule enabled.

![Resume within 60 seconds](../images/paused.png)

## 5. Serve a local file

Choose **Response → Map local**. Set a readable test file, status 200 and its media type. Add the rule and repeat the GET. A missing or unreadable file can cause a proxy 502. Disable the rule after testing.

![Serve a local file](../images/local.png)

---

[← Change a JSON value](06-rules.md) · [User guide](README.md) · [Replay and compare →](08-replay.md)
