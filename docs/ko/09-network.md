# 지연과 오류 시뮬레이션

[English](../en/09-network.md) · [한국어](../ko/09-network.md) · [日本語](../ja/09-network.md)

특정 URL 하나에만 지연과 오류를 적용해 로딩 화면과 오류 처리를 확인합니다.

## 1. 대상 URL 지정하기

상품 요청을 선택하고 **Rules → Network → Use selected URL**을 누릅니다. 쿼리까지 확인하세요. 새 URL에 적용하면 이전 대상이 교체됩니다.

![대상 URL 지정하기](../images/network.png)

## 2. 지연과 503 오류 테스트하기

지연만 시험할 때는 Delay에 1200 ms, Speed에 128 KiB/s를 넣고 HTTP는 비운 뒤 **Apply simulation**을 누릅니다. 오류를 시험하려면 화면처럼 503을 넣고 다시 적용합니다. 오류 응답은 프록시가 직접 반환합니다.

![지연과 503 오류 테스트하기](../images/slow.png)

## 3. 시간 초과 재현 후 해제하기

HTTP 오류 대신 **Force timeout**을 켜고 적용합니다. 지정한 지연 후 504가 반환되며 지연이 비었거나 0이면 30초가 걸립니다. **Stop simulation**을 누르고 다시 요청하세요. 프로필을 바꿔도 시뮬레이션은 유지됩니다.

![시간 초과 재현 후 해제하기](../images/timeout.png)

---

[← 재전송과 비교](08-replay.md) · [사용 설명서](README.md) · [Mac에 모바일 기기 연결 →](10-mobile.md)
