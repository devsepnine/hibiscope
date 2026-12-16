# Change a JSON value

[English](../en/06-rules.md) · [한국어](../ko/06-rules.md) · [日本語](../ja/06-rules.md)

Change the displayed price from 24 to 19 for a test client. Keep the original request as a baseline before adding the rule. **Before launching beta 5 for the first time**, quit HibiScope and copy **debug-rules.sqlite3** to a secure location if you might downgrade. HibiScope converts existing rules to format 3 on first open, or on first save if there are no rules. Older versions cannot open the converted database.

## 1. Open the JSON tree

Select a complete, uncompressed JSON response. Open **Response → JSON Tree** and expand the product object. Use a small test response under 64 KiB.

![Open the JSON tree](../images/tree.png)

## 2. Identify the field

Search for price. Check that the current value is 24. Right-click the item and select **Replace JSON field**. Confirm that you selected the response side.

![Identify the field](../images/tree-search.png)

## 3. Enter a number

Check the exact URL and JSON Pointer **/price**. Enter **19** without quotes to keep the numeric type. Leave status and Content-Type unchanged and select **Add rule**. For sensitive fields, see step 7.

![Enter a number](../images/edit.png)

## 4. Repeat and verify

Repeat the same GET. Check **Response → Body** for 19. If it stays 24, check the active profile, URL, field path and compression. Disable the rule when finished. Rules survive a restart.

![Repeat and verify](../images/saved.png)

## 5. Replace the entire response

For a complete replacement use **Response → Edit response JSON**. Keep valid JSON and check status and Content-Type before saving. Disable conflicting rules for the same URL first.

![Replace the entire response](../images/replace.png)

## 6. Change an outgoing body

**Request → Edit request JSON** changes what reaches the server. Test only against a sandbox. For a basket POST, check productId and quantity before enabling the rule.

![Change an outgoing body](../images/request-json.png)

## 7. Choose how long to keep a sensitive rule

> Field names like password or accessToken trigger a warning. Check values yourself because detection uses names only. **Cancel** returns to the editor. **Use this session only** discards changes when you switch profiles or quit, preserving the saved original. Choose **Save anyway** to keep changes after restart.

![Choose how long to keep a sensitive rule](../images/sensitive.png)

---

[← Find the right traffic](05-filters.md) · [User guide](README.md) · [Pause traffic and return files →](07-breakpoints.md)
