# Install and get oriented

[English](../en/01-start.md) · [한국어](../ko/01-start.md) · [日本語](../ja/01-start.md)

**Before launching beta 5 for the first time**, quit HibiScope and copy **debug-rules.sqlite3** to a secure location if you might downgrade. HibiScope converts existing rules to format 3 on first open, or on first save if there are no rules. Older versions cannot open the converted database. Choose the package for your OS, then find the capture controls. The examples use fictional store data in the English interface.

[macOS](../../README.md#install-macos) · [Windows](../../README.md#install-windows) · [Linux](../../README.md#install-linux) · [Install and verify your download](../../README.md#verify)

## 1. Open the setup guide

On macOS 13 or later, install the Homebrew Cask or choose the .pkg for Apple Silicon or Intel. On Windows x64 use Scoop. On Ubuntu 24.04 or Fedora 45 x64 choose .deb or .rpm respectively. Follow the installation link above for commands and verification. Open HibiScope and select **Setup guide**.

![Open the setup guide](../images/guide.png)

## 2. Find the four tabs

**Requests** shows traffic. **Rules** changes how requests are handled. **Settings** controls the proxy and appearance. Reopen **Setup guide** at any time. An empty request list before capture is normal.

![Find the four tabs](../images/empty.png)

## 3. Check the listening port

Under **Settings**, leave **Listen port** at 9900 unless another service uses it. The default local address is 127.0.0.1:9900. Leave the signing fields empty to let HibiScope create a local CA when needed.

![Check the listening port](../images/proxy.png)

---

[User guide](README.md) · [Capture the first request →](02-capture.md)
