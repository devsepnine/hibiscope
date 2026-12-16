# Settings and profiles

[English](../en/12-settings.md) · [한국어](../ko/12-settings.md) · [日本語](../ja/12-settings.md)

Choose the interface language and theme, check your version and keep test rules separate.

## 1. Set your workspace

Go to **Settings → Appearance**. Select English, 한국어 or 日本語, or use System. Choose Light, Dark or System for the theme. The screenshots use English and Dark.

![Set your workspace](../images/settings.png)

## 2. Decide what closing does

With **Hide to tray**, closing the window can leave capture running. Choose **Show HibiScope** from the tray to return. On macOS the system tints the menu bar symbol. Use **Stop capture** before quitting.

![Decide what closing does](../images/tray.png)

## 3. Check for a newer version · Upgrade

Check your version in **Settings → Updates**. **Check for updates** covers stable releases only. See Releases for betas. Stop capture and quit HibiScope before upgrading.\
**macOS · Homebrew** · In Terminal, refresh Homebrew’s package information, then upgrade the HibiScope cask.
```bash
brew update
brew upgrade --cask hibiscope
```
**Windows · Scoop** · In a non-admin PowerShell window, update Scoop and its buckets, then upgrade HibiScope.
```powershell
scoop update
scoop update hibiscope
```
For a manual macOS installation, run the new .pkg to update both the app and helper.

![Check for a newer version](../images/updates.png)

## 4. Separate test scenarios

Open **Rules → Profiles**, enter Checkout QA and select **New empty profile**. Save or cancel pending edits before switching. Rules and enabled states persist per profile. Network simulation is shared. HibiScope encrypts rule URLs, file paths, Content-Type, JSON Pointers and replacement values. Profile names and enabled states remain readable. Protect old JSON files and backups separately. The rule key and MCP token use separate entries in macOS Keychain, Windows Credential Manager or Linux Secret Service. If locked, unlock the store and reopen HibiScope. **Without the key, the database alone cannot restore rules.**

![Separate test scenarios](../images/new-profile.png)

---

[← Connect an AI client](11-mcp.md) · [User guide](README.md) · [Troubleshooting →](13-trouble.md)
