# HibiScope

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md)

HibiScope is a desktop HTTP and HTTPS debugging proxy. Capture a request, inspect headers and bodies side by side, and replay it with edits. Use it only with traffic you are authorized to inspect.

**[Latest release · Downloads and release notes](https://github.com/devsepnine/hibiscope/releases)** · **[Web guide](https://devsepnine.github.io/hibiscope/#/en)**

**Install · Recommended** · [macOS · Homebrew](#install-macos) · [Windows · Scoop](#install-windows) · [Linux](#install-linux)

**Upgrade** · [Homebrew](#upgrade-homebrew) · [Scoop](#upgrade-scoop)

**[User guide](docs/en/README.md)** · [Capture the first request](docs/en/02-capture.md) · [Inspect HTTPS](docs/en/03-https.md) · [Change a JSON value](docs/en/06-rules.md) · [Replay and compare](docs/en/08-replay.md) · [Connect a phone to a Mac](docs/en/10-mobile.md) · [Connect an AI client](docs/en/11-mcp.md) · [Troubleshooting](docs/en/13-trouble.md)

![Read the workspace](docs/images/overview.png)

<details>
<summary>Watch the example · Find a product, edit the price and compare</summary>

![Change a JSON value](docs/images/walkthrough.gif)

</details>

Screenshots show HibiScope 0.1.0-beta.9 in English with the Light theme. Traffic, device states and addresses are simulated. Use a test server you control. Never share credentials or private keys.

## Installation

**Recommended** · [macOS 13+ · Homebrew](#install-macos) · [Windows x64 · Scoop](#install-windows) · [Linux](#install-linux)

Choose your operating system and follow **one** installation method. For commands, paste one line at a time, press Enter and wait for it to finish. Stop if you see an error.

<a name="install-macos"></a>

### macOS · Apple Silicon and Intel

#### Recommended · Install with Homebrew

Press **Command + Space**, type **Terminal** and press Return. If needed, [install Homebrew](https://brew.sh/) first.

On macOS 13 or later, the Homebrew Cask installs HibiScope in Applications and registers the system proxy helper. Approve the installation with an administrator account.

**Upgrading from the Beta 1 Formula?** Stop capture, quit HibiScope and run `brew uninstall --formula hibiscope` before installing the Cask.

Homebrew may ask you to trust the HibiScope Cask from the `devsepnine/brew` tap. If you trust this source, run the first command once to trust only this Cask. Then run the second command to install HibiScope.

```bash
brew trust --cask devsepnine/brew/hibiscope
brew install --cask devsepnine/brew/hibiscope
```

<a name="upgrade-homebrew"></a>

#### Homebrew · Upgrade

Stop capture and quit HibiScope. Check the cask version in Terminal.

```bash
brew update
brew info --cask hibiscope
```

Run the next command only if the cask version matches the version shown in the update notice. If they differ, get the .pkg for the advertised version from GitHub Releases.

```bash
brew upgrade --cask hibiscope
```

<details>
<summary>Without Homebrew · Download a .pkg file</summary>

Open the [latest release](https://github.com/devsepnine/hibiscope/releases) and expand **Assets** under the newest entry. Download all files from that same entry.

1. Open **Apple menu → About This Mac**. Check that you have macOS 13 or later, then look for **Chip** or **Processor**.
2. If you see **Apple M** followed by a number, download `HibiScope-arm64.pkg`. If you see **Intel**, download `HibiScope-x86_64.pkg`.
3. [Verify the file](#verify). In **Finder → Downloads**, double-click the .pkg file and follow the installer. An administrator must approve installation of the app and its system proxy helper.

</details>

This beta has no Developer ID signature or Apple notarization. If macOS cannot verify the developer, check the [Apple guidance](https://support.apple.com/en-us/102445) before proceeding. If macOS reports malware or damage, stop.

**Open the app** with **Command + Space**, search for **HibiScope** and press Return. Check the helper status in **Settings**. The standalone file `hibi_scope-macos-universal` omits the helper.

<a name="install-windows"></a>

### Windows · x64

#### Recommended · Install with Scoop

Open **Settings → System → About**. Under **System type**, look for a 64-bit operating system and an x64-based processor.

Search for **PowerShell** in Start and open it as a regular user. [Install Scoop](https://scoop.sh/) if needed. Adding a package source requires Git. If `git --version` shows a version, skip this installation command. If PowerShell says it cannot find `git`, run the command below.

```powershell
scoop install git
```

Register the HibiScope package source as `hibi` once. If `scoop bucket list` already lists this URL as `hibi`, skip this command. If the name points elsewhere, stop and check the source.

```powershell
scoop bucket add hibi https://github.com/devsepnine/scoop-bucket
```

Install and launch the app. Next time, search for **HibiScope** in Start.

```powershell
scoop install hibi/hibiscope
hibiscope
```

<a name="upgrade-scoop"></a>

#### Scoop · Upgrade

Stop capture and quit HibiScope before upgrading. In a non-admin PowerShell window, update Scoop and its buckets, then upgrade HibiScope.

```powershell
scoop update
scoop update hibiscope
```

<details>
<summary>Without Scoop · Download and run the .exe file</summary>

Open the [latest release](https://github.com/devsepnine/hibiscope/releases) and expand **Assets** under the newest entry. Download all files from that same entry.

Download `hibi_scope-windows-x64.exe` and [verify it](#verify). Open **File Explorer → Downloads** and double-click the file. It runs directly. Keep the file to open the app again.

</details>

This beta has no Authenticode signature. If SmartScreen warns you, check the download source and file verification results. If you are unsure or Windows detects a threat, do not run the file.

<a name="install-linux"></a>

### Linux · x64

Open the [latest release](https://github.com/devsepnine/hibiscope/releases) and expand **Assets** under the newest entry. Download all files from that same entry.

Check **Settings → About** for your distribution and version. Choose **.deb for Ubuntu** or **.rpm for Fedora**. [Verify the file](#verify), then right-click an empty area in its folder and choose **Open in Terminal**. Run only the command for your system.

| Distribution | Installers | Standalone executable |
| --- | --- | --- |
| Ubuntu 24.04 | `.deb` · `hibiscope-ubuntu-24.04-x64.run` | `hibi_scope-ubuntu-24.04-x64` |
| Fedora 45 | `.rpm` · `hibiscope-fedora-45-x64.run` | `hibi_scope-fedora-45-x64` |

After verification, rename the downloaded `.deb` file to `hibiscope.deb` or the `.rpm` file to `hibiscope.rpm`. Keep the original filename until verification is complete.

**Ubuntu 24.04**

```bash
sudo apt install ./hibiscope.deb
```

**Fedora 45**

```bash
sudo dnf install ./hibiscope.rpm
```

If prompted, type your password and press Enter. The terminal may show nothing as you type. Review the installation prompt and confirm. Search for **HibiScope** in the application menu.

<details>
<summary>Other options · .run or standalone executable</summary>

For a .run file, [verify it](#verify) and open a terminal in its folder. Run the two lines for your system **without sudo**. The installer requests permission when needed.

**Ubuntu 24.04**

```bash
chmod u+x hibiscope-ubuntu-24.04-x64.run
./hibiscope-ubuntu-24.04-x64.run
```

**Fedora 45**

```bash
chmod u+x hibiscope-fedora-45-x64.run
./hibiscope-fedora-45-x64.run
```

To run without installing, [verify the standalone file](#verify) before renaming it. Move it to a permanent folder, rename it to `hibi_scope` and run these commands there. To add it to your app menu, run `./hibi_scope --install-desktop-entry` after closing the app.

```bash
chmod u+x hibi_scope
./hibi_scope
```

</details>

## Capture your first request

1. Select the triangle in the upper right to **Start capture**. The default proxy is `127.0.0.1:9900`. System proxy mode changes the current proxy settings.
2. Open a new connection in a browser that uses the system proxy. Select a row under **Requests** to compare **Request** and **Response**. If a request is missing, check the browser’s proxy exceptions.
3. HTTPS initially appears as a CONNECT tunnel. For a test host, select its CONNECT row and choose **Response → Enable only this domain**. Review the prompt before trusting the local development CA. Reload the page to see headers and the body. Apps that pin certificates may reject inspection.
4. To clear all inspection rules, choose **Stop HTTPS inspection** while capture is active. Then select the red square to **Stop capture** to restore the previous proxy settings. Stopping capture alone preserves the rules. To withdraw trust, remove the development CA from your trust store separately.

## Choose how long to keep a sensitive rule

Field names like password or accessToken trigger a warning. Check values yourself because detection uses names only. **Cancel** returns to the editor. **Use this session only** discards changes when you switch profiles or quit, preserving the saved original. Choose **Save anyway** to keep changes after restart.

HibiScope encrypts rule URLs, file paths, Content-Type, JSON Pointers and replacement values. Profile names and enabled states remain readable. Protect backup files separately. The rule key and MCP token use separate entries in macOS Keychain, Windows Credential Manager or Linux Secret Service. If locked, unlock the store and reopen HibiScope. **Without the key, the database alone cannot restore rules.**

## Connect an AI client

Turn on **Settings → AI (MCP) → Enable local MCP server**. The server starts disabled at each app launch. Access starts read-only. **Allow all connected clients** lets every connected client control capture and edit saved rules. Restarting the server or regenerating the token restores read-only access. **127.0.0.1:9901**

**AI connection guide**. For Claude Code, work in the project folder. Only when replacing an existing local registration, first run **claude mcp remove --scope local hibiscope**.

Run the command from **Copy registration command** in Bash or Zsh, or PowerShell on Windows. The command contains no token. At the **HibiScope token** prompt, select **Copy token**, paste it into the terminal and press Enter. Input stays hidden.

Client settings store the token in plain text. Clear clipboard history and keep the token private. Restart the client and check for hibiscope in **/mcp**. If exposed, regenerate the token and register again.

## Updates and verification

Stop capture and quit HibiScope before upgrading. [Homebrew](#upgrade-homebrew) · [Scoop](#upgrade-scoop)

Open **Settings → Updates** to see your installed version. On a beta, **Check for updates** looks for newer signed betas and stable releases. Stable builds check only stable releases. Linux DEB and RPM packages skip in-app checks. Get the new package from GitHub Releases.

The macOS installer edition shows the new version and installation instructions. If you installed manually, download the .pkg for your Mac from GitHub Releases to update the app and helper together.

For a standalone executable, use **Update now**. Save any captures you need before restarting, as restarting clears the capture history.

<a name="verify"></a>

### Verify a download

Use the verification files from the same release as your download. If you downloaded an older version, open its entry in [Releases](https://github.com/devsepnine/hibiscope/releases).

Use [Minisign](https://jedisct1.github.io/minisign/) to check the publisher’s signature on the file list. Install it first if needed. On Mac with Homebrew use `brew install minisign`. Save [minisign.pub](minisign.pub) using **Download raw file**. Keep the key, your download and the two files for your case below in one folder with their original names.

In Windows File Explorer, type `powershell` in the folder’s address bar and press Enter. On Mac, open Terminal, type `cd` followed by a space, drag the folder into Terminal and press Return. On Linux, open a terminal in that folder.

Run `minisign -v` to check that the tool is available. If the command is missing on Windows, extract `minisign.exe` from the Windows archive into the same folder as your files and replace `minisign` with `.\minisign.exe` in the verification command.

#### macOS packages and standalone files for all systems

`hibiscope.json` · `hibiscope.json.minisig`

```bash
minisign -V -H -p minisign.pub -m hibiscope.json -x hibiscope.json.minisig
```

After Minisign confirms the signature, run the command for your file. Open `hibiscope.json` in a text editor and find the filename under `assets`. Compare all 64 characters of the SHA-256 value, ignoring letter case. If verification fails or the values differ, do not open the file.

| File | Command |
| --- | --- |
| `HibiScope-arm64.pkg` | `shasum -a 256 HibiScope-arm64.pkg` |
| `HibiScope-x86_64.pkg` | `shasum -a 256 HibiScope-x86_64.pkg` |
| `hibi_scope-windows-x64.exe` | `(Get-FileHash -Algorithm SHA256 .\hibi_scope-windows-x64.exe).Hash` |
| `hibi_scope-macos-universal` | `shasum -a 256 hibi_scope-macos-universal` |
| `hibi_scope-ubuntu-24.04-x64` | `sha256sum hibi_scope-ubuntu-24.04-x64` |
| `hibi_scope-fedora-45-x64` | `sha256sum hibi_scope-fedora-45-x64` |

#### Linux · .deb, .rpm, .run

`linux-SHA256SUMS` · `linux-SHA256SUMS.minisig`

Run the second command only if Minisign confirms the signature. Install only if your exact filename is followed by `OK`.

```bash
minisign -V -H -p minisign.pub -m linux-SHA256SUMS -x linux-SHA256SUMS.minisig
sha256sum --check --ignore-missing linux-SHA256SUMS
```

[Third-party notices](THIRD-PARTY-NOTICES.txt) · [Font license](FONT-LICENSE.txt)
