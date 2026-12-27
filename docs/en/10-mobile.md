# Connect a phone to a Mac

[English](../en/10-mobile.md) · [한국어](../ko/10-mobile.md) · [日本語](../ja/10-mobile.md)

Connect your Mac and test phone to the same trusted private IPv4 network. The addresses, QR codes and certificate fingerprints below are examples. For HTTPS inspection, scan only the QR code shown in HibiScope on your own Mac.

## 1. Enable mobile access

Start capture. In **Settings → Proxy settings**, enable **Mobile devices**. Set the phone’s Wi-Fi proxy to Manual. Copy the mobile IP and port shown on your Mac. Do not use 127.0.0.1 on the phone.

![Enable mobile access](../images/mobile.png)

## 2. Request a connection

Open a public test page in the phone browser. Watch the top of the Mac window for a pending connection. Mobile proxying is limited to public destinations.

![Request a connection](../images/mobile-pending.png)

## 3. Check the device IP

> Compare the incoming address with the phone’s Wi-Fi IP. Select **Allow IP** within 45 seconds only if they match. If the prompt expires, reload the page. Block unknown devices.

![Check the device IP](../images/approval.png)

## 4. Verify access and disconnect

Look for **Allowed**. For HTTPS only, use the QR code on your own Mac and compare the CA’s SHA-256 fingerprint before trusting it. When done, restore the phone’s previous proxy, remove the test CA and turn off mobile access.

![Verify access and disconnect](../images/allowed.png)

---

[← Simulate latency and failures](09-network.md) · [User guide](README.md) · [Connect an AI client →](11-mcp.md)
