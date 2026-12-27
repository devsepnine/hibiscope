# 검색과 필터

[English](../en/05-filters.md) · [한국어](../ko/05-filters.md) · [日本語](../ja/05-filters.md)

먼저 요청 목록을 좁힌 다음 선택한 응답 안에서 원하는 값을 찾습니다.

## 1. 목록에서 상품 요청 찾기

**Requests** 옆 필터에 products를 입력하세요. 메서드나 상태 코드로도 찾을 수 있습니다. **Version**은 클라이언트와 프록시 사이의 HTTP 버전입니다. 검사 전 터널은 Unknown으로 표시됩니다. 목록 위에서 요청 수 옆의 아래쪽 화살표를 누르면 최신 요청으로 돌아갑니다. 그 옆의 **Reset columns**는 열 너비를 초기화합니다. 휴지통 **Clear**는 필터와 관계없이 모든 기록을 지우므로 검색어만 지우려면 입력란을 비우세요.

![목록에서 상품 요청 찾기](../images/filter.png)

## 2. 앱이나 호스트로 좁히기

검색어를 지우고 **Apps → Safari** 또는 **Domains**의 호스트를 선택하세요. 자주 보는 항목은 별표로 저장합니다. 다른 앱을 찾기 전에는 **All traffic**으로 돌아가세요. 프로세스를 식별하지 못하면 User-Agent가 표시될 수 있습니다.

![앱이나 호스트로 좁히기](../images/apps.png)

## 3. 응답 본문 조건 추가하기

**Advanced filters**를 열고 응답 본문과 포함 조건을 선택한 뒤 Ocean mug를 입력하고 **Apply**를 누르세요. AND가 OR보다 먼저 적용됩니다. 요청과 응답에서 각각 UTF-8 본문 첫 1 MiB를 검색합니다.

![응답 본문 조건 추가하기](../images/advanced.png)

## 4. 패널 안에서 찾기

응답 본문에 초점을 두고 macOS에서 **⌘F**, Windows·Linux에서 **Ctrl+F**를 누릅니다. price를 입력한 뒤 화살표로 일치 항목을 이동하세요. 검색창을 닫으면 본문으로 돌아갑니다.

![패널 안에서 찾기](../images/find.png)

---

[← 요청과 응답 읽기](04-inspect.md) · [사용 설명서](README.md) · [JSON 값 변경 →](06-rules.md)
