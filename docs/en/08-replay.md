# Replay and compare

[English](../en/08-replay.md) · [한국어](../ko/08-replay.md) · [日本語](../ja/08-replay.md)

Compare two captured transactions, or edit a copy of a request and send it again.

## 1. Pin the original

Right-click the original row or open **••• → Set as baseline**. Choose the row with price 24. Keep it pinned while testing the change.

![Pin the original](../images/pin.png)

## 2. Compare two rows

Repeat the request after applying the rule. Open **Compare with** on the new row. Read the original on the left and the new result on the right, including headers, status and elapsed time.

![Compare two rows](../images/compare.png)

## 3. Show only differences

Turn on **Changes only**. Look for price moving from 24 to 19. Request identifiers can also change. Check warnings if either preview is incomplete.

![Show only differences](../images/changes.png)

## 4. Open an editable copy

While capture is active, choose **Replay** from the row menu. Review the URL, headers and body. Masked credentials and automatically managed headers may be absent.

![Open an editable copy](../images/replay.png)

## 5. Send a safe test

> On your own test server, try adding ?currency=EUR to a read-only GET. Check whether rules and simulation should apply before choosing **Send request**. Replay sends real traffic. Repeating a POST can duplicate an order.

![Send a safe test](../images/edited-replay.png)

---

[← Pause traffic and return files](07-breakpoints.md) · [User guide](README.md) · [Simulate latency and failures →](09-network.md)
