# Inspect HTTPS

[English](../en/03-https.md) · [한국어](../ko/03-https.md) · [日本語](../ja/03-https.md)

Start with one host. Trusting a local CA changes what clients using that certificate store will accept.

## 1. Choose one domain

Select the test host’s **CONNECT** row, then **Response → Enable only this domain**. Check the hostname. Switching inspection modes can interrupt active connections.

![Choose one domain](../images/tunnel.png)

## 2. macOS · Review trust

> In **Setup guide → Inspect HTTPS**, review the public CA and the login keychain prompt before approving. If your client uses a separate trust store, check that too. Never distribute the signing private key.

![macOS · Review trust](../images/trust-mac.png)

## 3. Windows · Current user

Open the **Windows** tab of the in-app guide. Check the certificate and the current user’s trusted root store. Only trust the public CA you created for this test.

![Windows · Current user](../images/trust-win.png)

## 4. Linux · Check the client store

The **Linux** tab explains trust for your client. Use **Copy CA path** to locate the public certificate. Reconnect the browser after setup. The OS tabs shown here are HibiScope help screens.

![Linux · Check the client store](../images/trust-linux.png)

## 5. Verify and remove rules

Reload the page. Look for the method and path, then open **Response → Body**. Remove the test host in Settings or choose **Stop HTTPS inspection** during capture to clear inspection rules. Stopping capture alone keeps them. Remove the test CA separately from each trust store when finished.

![Verify and remove rules](../images/active-domains.png)

---

[← Capture the first request](02-capture.md) · [User guide](README.md) · [Read requests and responses →](04-inspect.md)
