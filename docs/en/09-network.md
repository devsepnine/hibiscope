# Simulate latency and failures

[English](../en/09-network.md) · [한국어](../ko/09-network.md) · [日本語](../ja/09-network.md)

Test a loading indicator, service error or timeout for one URL without slowing down all your traffic.

## 1. Target one URL

Select the product request, then open **Rules → Network → Use selected URL**. Check the full URL including the query. Applying another target replaces the current one.

![Target one URL](../images/network.png)

## 2. Try a delay, then a 503

For latency alone, set Delay to 1200 ms, Speed to 128 KiB/s and leave HTTP blank. Select **Apply simulation**. For an error test, enter 503 as pictured and apply again. The simulated error is returned locally.

![Try a delay, then a 503](../images/slow.png)

## 3. Trigger a timeout and reset

Choose **Force timeout** instead of an HTTP error and apply. The proxy returns 504 after the delay, or after 30 seconds if Delay is blank or zero. Choose **Stop simulation** and retry. Switching profiles keeps the simulation active.

![Trigger a timeout and reset](../images/timeout.png)

---

[← Replay and compare](08-replay.md) · [User guide](README.md) · [Connect a phone to a Mac →](10-mobile.md)
