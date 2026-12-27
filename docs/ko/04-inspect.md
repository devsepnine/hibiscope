# 요청과 응답 읽기

[English](../en/04-inspect.md) · [한국어](../ko/04-inspect.md) · [日本語](../ja/04-inspect.md)

상품 조회 요청을 예로 클라이언트가 보낸 값과 서버가 돌려준 값을 구분합니다.

## 1. 상태 코드와 헤더 확인하기

GET 행을 고르고 양쪽에서 **Headers**를 누릅니다. 요청의 Accept와 응답의 Content-Type을 비교하세요. **Duration**은 소요 시간이고 **Time (UTC)**는 수신 시각입니다.

![상태 코드와 헤더 확인하기](../images/headers.png)

## 2. URL 매개변수 확인하기

/search?q=blue 행에서 **Request → Query**를 여세요. q 값이 blue인지 확인하세요. GET은 본문이 비어 있어도 URL에 값이 있을 수 있습니다.

![URL 매개변수 확인하기](../images/query.png)

## 3. 전송한 JSON 확인하기

장바구니 POST에서 **Request → Body**를 확인하세요. 예시의 productId는 42, quantity는 2입니다. 응답을 조사하기 전에 입력값이 맞는지 먼저 확인합니다.

![전송한 JSON 확인하기](../images/post.png)

## 4. 상품 가격 찾기

/products/42로 돌아가 **Response → Body**에서 Ocean mug와 가격 24를 찾으세요. 패널은 본문별로 최대 64 KiB를 표시합니다. 잘림 표시가 있으면 전체 응답으로 판단하지 마세요.

![상품 가격 찾기](../images/json.png)

## 5. 캡처 원문 확인하기

캡처된 내용을 보려면 **Raw**를 선택합니다. 지원하는 형식은 **Headers → More views**로 볼 수 있습니다. 해석에 실패하면 Content-Encoding과 잘림 표시를 확인하세요.

![캡처 원문 확인하기](../images/raw.png)

---

[← HTTPS 본문 검사](03-https.md) · [사용 설명서](README.md) · [검색과 필터 →](05-filters.md)
