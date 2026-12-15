# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope is a desktop HTTP and HTTPS debugging proxy. Capture a request, inspect headers and bodies side by side, and replay it with edits. Use it only with traffic you are authorized to inspect.

**[0.1.0-beta.2 · Downloads and release notes](https://github.com/devsepnine/hibiscope/releases/tag/v0.1.0-beta.2)**

## Installation

### macOS · Apple Silicon and Intel

If you don’t have Homebrew, follow the [Homebrew installation instructions](https://brew.sh/) in Terminal. You can also skip the commands and install the `.pkg` below.

On macOS 13 or later, the Homebrew Cask installs HibiScope in Applications and registers the system proxy helper. Approve the installation with an administrator account.

**Upgrading from the Beta 1 Formula?** Stop capture, quit HibiScope and run `brew uninstall --formula hibiscope` before installing the Cask.

```bash
brew install --cask devsepnine/brew/hibiscope
```

For a manual installation, choose the package for your Mac. [Apple Silicon](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/HibiScope-arm64.pkg) · [Intel](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/HibiScope-x86_64.pkg)

Open **HibiScope** from Spotlight and check the helper status in **Settings**. The standalone `hibi_scope-macos-universal` executable does not include the helper. The beta has no Developer ID signature or Apple notarization.

### Windows · x64

If you don’t have Scoop, open PowerShell as a regular user and follow the [Scoop installation instructions](https://scoop.sh/). You can also skip the commands and download the `.exe` below.

Skip the first command if you already use the `hibi` bucket. After installation you can also launch **HibiScope** from Start. The executable has no Authenticode signature.

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
scoop install hibi/hibiscope
hibiscope
```

You can also download the [Windows executable](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibi_scope-windows-x64.exe) directly.

### Linux · x64

Choose one installer for your distribution to add **HibiScope** to the application menu. Verify the download before installing it.

| Distribution | Installers | Standalone executable |
| --- | --- | --- |
| Ubuntu 24.04 | [.deb](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope_0.1.0-beta.2-1_ubuntu24.04_amd64.deb) · [.run](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope-ubuntu-24.04-x64.run) | [hibi_scope-ubuntu-24.04-x64](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibi_scope-ubuntu-24.04-x64) |
| Fedora 45 | [.rpm](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope-0.1.0.beta.2-1.fc45.x86_64.rpm) · [.run](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope-fedora-45-x64.run) | [hibi_scope-fedora-45-x64](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibi_scope-fedora-45-x64) |

For a `.run` installer, grant execute permission with `chmod u+x` and run it as your regular user. Verify standalone files before renaming them.

For a portable installation, download the standalone executable. Move it to a permanent location, rename it to `hibi_scope`, then run these commands there. The middle command is optional and adds a desktop menu entry for your account.

```bash
chmod u+x hibi_scope
./hibi_scope --install-desktop-entry
./hibi_scope
```

## Capture your first request

1. Select **Start capture**. The default proxy is `127.0.0.1:9900`. System proxy mode changes the current proxy settings.
2. Open a new connection in a browser that uses the system proxy. Select a row under **Requests** to compare **Request** and **Response**. If a request is missing, check the browser’s proxy exceptions.
3. HTTPS initially appears as a CONNECT tunnel. For a test host, select its CONNECT row and choose **Response → Enable only this domain**. Review the prompt before trusting the local development CA. Reload the page to see headers and the body. Apps that pin certificates may reject inspection.
4. To clear all inspection rules, choose **Stop HTTPS inspection** while capture is active. Then choose **Stop capture** to restore the previous proxy settings. Stopping capture alone preserves the rules. To withdraw trust, remove the development CA from your trust store separately.

## Connect an AI client

In **Settings → AI (MCP)**, enable the local MCP server and open **AI connection guide**. Choose Codex CLI or Claude Code, then **Copy registration command**. Use Bash or Zsh on macOS and Linux, or PowerShell on Windows. For Claude Code, run the command in your project folder. Restart the client and check `/mcp`. Ask the client to report the HibiScope capture status.

The copied command contains a reusable token. Client settings store it in plain text. Keep the command out of chats and shared logs. A connected client can read request summaries, control capture and change debug rules. The server uses `127.0.0.1:9901` and starts disabled each time you launch HibiScope. Reuse the registration after enabling it again. Rotate the token if exposed.

## Updates and verification

Stop capture and quit before upgrading. For the Homebrew Cask, run `brew update && brew upgrade --cask hibiscope`. For Scoop, run `scoop update` and then `scoop update hibiscope`. If you installed a macOS package manually, run the new package to update the app and helper together. On Linux, install the new package or replace the portable file. The in-app updater checks stable releases only.

For standalone executables and macOS installers, download [`hibiscope.json`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope.json) and [`hibiscope.json.minisig`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/hibiscope.json.minisig) from the same release. Verify the signature with [minisign.pub](minisign.pub), then compare the file’s SHA-256 with its entry in `assets`. This example uses the Ubuntu executable.

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
sha256sum hibi_scope-ubuntu-24.04-x64
```

For `.deb`, `.rpm` and `.run` files, download [`linux-SHA256SUMS`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/linux-SHA256SUMS) and [`linux-SHA256SUMS.minisig`](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.2/linux-SHA256SUMS.minisig) from the same release. Run both commands in the download directory and check that your file is listed as `OK`.

```bash
minisign -V -H -p minisign.pub -m linux-SHA256SUMS -x linux-SHA256SUMS.minisig
sha256sum --check --ignore-missing linux-SHA256SUMS
```

[Third-party notices](THIRD-PARTY-NOTICES.txt) · [Font license](FONT-LICENSE.txt)
