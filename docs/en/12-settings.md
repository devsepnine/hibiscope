# Settings and profiles

[English](../en/12-settings.md) · [한국어](../ko/12-settings.md) · [日本語](../ja/12-settings.md)

Choose the interface language and theme, check your version and keep test rules separate.

## 1. Set your workspace

Go to **Settings → Appearance**. Select English, 한국어 or 日本語, or use System. Choose Light, Dark or System for the theme. The screenshots use English and the Light theme.

![Set your workspace](../images/settings.png)

## 2. Decide what closing does

With **Hide to tray**, closing the window can leave capture running. Choose **Show HibiScope** from the tray to return. On macOS the system tints the menu bar symbol. Select the red square to stop capture before quitting.

![Decide what closing does](../images/tray.png)

## 3. Check for a newer version · Upgrade

Open **Settings → Updates** to see your installed version. On a beta, **Check for updates** looks for newer signed betas and stable releases. Stable builds check only stable releases. Linux DEB and RPM packages skip in-app checks. Get the new package from GitHub Releases.\
**macOS · Homebrew** · Version 0.1.0-beta.10 is an example. When an update appears, use the upper **Copy command** button to copy the version check and run it in Terminal.
```bash
brew update && brew info --cask hibiscope
```
If the cask version matches the update notice, use the lower **Copy command** button to copy the upgrade command. Stop capture and quit HibiScope before running it. If the versions differ, get the .pkg for the advertised version from GitHub Releases.
```bash
brew upgrade --cask hibiscope
```
**Windows · Scoop** · Stop capture and quit HibiScope before upgrading. In a non-admin PowerShell window, update Scoop and its buckets, then upgrade HibiScope.
```powershell
scoop update
scoop update hibiscope
```
The macOS installer edition shows the new version and installation instructions. If you installed manually, download the .pkg for your Mac from GitHub Releases to update the app and helper together.\
For a standalone executable, use **Update now**. Save any captures you need before restarting, as restarting clears the capture history.

![Copy the version check and upgrade commands in the macOS installer edition](../images/updates.png)

## 4. Separate test scenarios

Open **Rules → Profiles**, enter Checkout QA and select **New empty profile**. Save or cancel pending edits before switching. Rules and enabled states persist per profile. Network simulation is shared. HibiScope encrypts rule URLs, file paths, Content-Type, JSON Pointers and replacement values. Profile names and enabled states remain readable. Protect backup files separately. The rule key and MCP token use separate entries in macOS Keychain, Windows Credential Manager or Linux Secret Service. If locked, unlock the store and reopen HibiScope. **Without the key, the database alone cannot restore rules.**

![Separate test scenarios](../images/new-profile.png)

---

[← Connect an AI client](11-mcp.md) · [User guide](README.md) · [Troubleshooting →](13-trouble.md)
