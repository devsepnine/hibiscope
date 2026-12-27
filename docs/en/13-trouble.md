# Troubleshooting

[English](../en/13-trouble.md) · [한국어](../ko/13-trouble.md) · [日本語](../ja/13-trouble.md)

Start with the symptom. If another app cannot connect, stop capture first and verify that the previous proxy settings were restored.

## 1. No rows or no connection

Clear the filters and select **All traffic**. Check the browser’s proxy exceptions and the listening port. Try a new connection. If restoration is pending, close competing proxy tools and select **Retry restore**. Check your connection again before restarting capture.

![No rows or no connection](../images/trouble.png)

## 2. Only CONNECT or a certificate error

Check domain rules, trust and **HTTPS inspection exclusions**. Exclusions take priority. If a client rejects inspection, exclude that host and reconnect. Leave certificate pinning intact. A wildcard such as *.example.com does not cover example.com itself. HibiScope also uses system trust when validating a development server certificate. For an additional CA, stop capture, set **Settings → Upstream CA** to its PEM file and restart capture.

![Only CONNECT or a certificate error](../images/exclude.png)

## 3. An unexpected status

For a 404, compare the requested path and ID with the test data. For a proxy 502, check for an unreadable local file or an oversized replacement. For a 503 or 504, stop network simulation and retry before diagnosing the server.

![An unexpected status](../images/missing.png)

## 4. HTTP/3 traffic is missing

For a controlled HTTP/3 test, use **Settings → HTTP/3 (QUIC)**. Configure one HTTPS origin and point your test client at its UDP listener. Excluded hosts cannot use this listener. For ordinary browsing, return to the system proxy workflow.

![HTTP/3 traffic is missing](../images/http3.png)

---

[← Settings and profiles](12-settings.md) · [User guide](README.md)
