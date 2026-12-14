# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope is a desktop HTTP and HTTPS debugging proxy. Capture a request, inspect headers and bodies side by side, and replay it with edits. Use it only with traffic you are authorized to inspect.

**[0.1.0-beta.1 · Downloads and release notes](https://github.com/devsepnine/hibiscope/releases/tag/v0.1.0-beta.1)**

## Installation

### macOS · Apple Silicon and Intel

```bash
brew install devsepnine/brew/hibiscope
hibiscope
```

Run the command from Terminal. This standalone build does not install a privileged helper. macOS may ask for approval when changing proxy settings. This beta has no Apple notarization or Developer ID signature.

### Windows · x64

Skip the first command if you already use the `hibi` bucket. After installation you can also launch **HibiScope** from Start. The executable has no Authenticode signature.

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
scoop install hibi/hibiscope
hibiscope
```

### Linux · x64

- [Ubuntu 24.04](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.1/hibi_scope-ubuntu-24.04-x64)
- [Fedora 45](https://github.com/devsepnine/hibiscope/releases/download/v0.1.0-beta.1/hibi_scope-fedora-45-x64)

Download the file for your distribution. Move it to a permanent location, rename it to `hibi_scope`, then run these commands there. The middle command is optional and adds a desktop menu entry for your account.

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

Quit the app first. Use `brew update && brew upgrade hibiscope` or `scoop update` followed by `scoop update hibiscope`. For Linux, download the next build from [Releases](https://github.com/devsepnine/hibiscope/releases) and replace the file. The in-app updater checks stable releases only.

For manual downloads, verify the signed manifest with [minisign.pub](minisign.pub) and compare the downloaded file’s SHA-256 with its entry in `assets`. Example for Ubuntu with Minisign installed and all files in one directory.

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
sha256sum hibi_scope-ubuntu-24.04-x64
```

[Third-party notices](THIRD-PARTY-NOTICES.txt) · [Font license](FONT-LICENSE.txt)
