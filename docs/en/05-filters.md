# Find the right traffic

[English](../en/05-filters.md) · [한국어](../ko/05-filters.md) · [日本語](../ja/05-filters.md)

Narrow the request list first. Search within the selected response when you need one value.

## 1. Filter the list

Type products into the filter beside **Requests**. Try a method or status code instead. Use **Version** for client-side HTTP versions. Before inspection a tunnel’s version is unknown. Use the down arrow beside the request count to jump to the latest request. **Reset columns** restores column widths. The trash button **Clear** removes the entire history, including hidden rows. To clear just the search, empty the filter box.

![Filter the list](../images/filter.png)

## 2. Isolate an app or host

Clear the search text. Choose **Apps → Safari** or a host under **Domains**. Star frequent entries. Return to **All traffic** before looking for another app. A name may come from User-Agent if process lookup fails.

![Isolate an app or host](../images/apps.png)

## 3. Match response bodies

Open **Advanced filters**. Choose response body, select Contains, enter Ocean mug and click **Apply**. AND groups are evaluated before OR. Body filters search the first 1 MiB of UTF-8 text per side.

![Match response bodies](../images/advanced.png)

## 4. Search inside a panel

Focus the response text. Press **⌘F** on macOS or **Ctrl+F** on Windows and Linux. Enter price and use the arrows to jump between matches. Close the search bar to return to the body.

![Search inside a panel](../images/find.png)

---

[← Read requests and responses](04-inspect.md) · [User guide](README.md) · [Change a JSON value →](06-rules.md)
