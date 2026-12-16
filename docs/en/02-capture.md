# Capture the first request

[English](../en/02-capture.md) · [한국어](../ko/02-capture.md) · [日本語](../ja/02-capture.md)

Use a test page you control. The .example addresses in these screenshots are illustrations. Use your own URL to follow along.

## 1. Start capture

> Select **Start capture**. This changes the system proxy and can affect other apps. Inspect only authorized traffic. When the button reads **Stop capture**, check the address beside it. The example port may differ from yours.

![Start capture](../images/started.png)

## 2. Open a new connection

Open your test page in a browser using the system proxy. A reused connection may be missing. Try a new connection, then check **Requests** for the hostname. HTTPS usually starts with a CONNECT row.

![Open a new connection](../images/connection.png)

## 3. Read the workspace

Select a row. **Request** is on the left and **Response** is on the right. Drag the dividers to resize the panels. The example shows an inspected HTTPS response. Follow the next chapter if you only see a tunnel. Drag the right edge of the **URL** column to see more of a long address. On macOS, drag just inside either side of the window to adjust its width.

![Read the workspace](../images/overview.png)

## 4. Stop and restore the proxy

Choose **Stop capture** and wait for the previous proxy settings to return. You can review the list while stopped. Clearing it, starting a new capture or quitting removes this session’s history.

![Stop and restore the proxy](../images/stopped.png)

---

[← Install and get oriented](01-start.md) · [User guide](README.md) · [Inspect HTTPS →](03-https.md)
