# JSON 값 변경

[English](../en/06-rules.md) · [한국어](../ko/06-rules.md) · [日本語](../ja/06-rules.md)

테스트 클라이언트가 받는 가격을 24에서 19로 바꿉니다. 규칙을 만들기 전에 원본 요청을 비교 기준으로 지정해 두세요.

## 1. JSON 트리 열기

압축되지 않고 온전히 캡처된 64 KiB 미만의 테스트 JSON 응답을 고르세요. **Response → JSON Tree**에서 상품 객체를 펼칩니다.

![JSON 트리 열기](../images/tree.png)

## 2. 바꿀 항목 찾기

price로 검색하고 현재 값이 24인지 확인합니다. 항목을 우클릭해 **Replace field**를 선택합니다. 응답 쪽 필드를 골랐는지 확인하세요.

![바꿀 항목 찾기](../images/tree-search.png)

## 3. 새 가격 입력하기

쿼리를 포함한 전체 URL과 JSON Pointer **/price**를 확인합니다. 숫자 형식을 유지하도록 따옴표 없이 **19**를 입력하세요. 상태 코드와 Content-Type은 그대로 두고 **Add rule**을 누릅니다. 민감한 필드가 있으면 7단계를 확인하세요.

![새 가격 입력하기](../images/edit.png)

## 4. 다시 요청하고 확인하기

같은 GET을 다시 보내 **Response → Body**에서 19를 확인합니다. 24 그대로라면 활성 프로필, URL, 필드 경로, 압축 여부를 확인하세요. 규칙은 재시작 후에도 남으므로 실습 후 끄세요.

![다시 요청하고 확인하기](../images/saved.png)

## 5. 응답 전체 바꾸기

전체 교체는 **Response → Edit JSON**에서 합니다. 유효한 JSON을 입력하고 저장 전 상태 코드와 Content-Type을 확인하세요. 같은 URL에 겹치는 규칙은 먼저 끕니다.

![응답 전체 바꾸기](../images/replace.png)

## 6. 서버로 보내는 본문 바꾸기

**Request → Edit JSON**은 서버가 받는 데이터를 바꿉니다. 격리된 테스트 서버에서만 실습하세요. 장바구니 POST의 productId와 quantity를 확인한 뒤 규칙을 켜세요.

![서버로 보내는 본문 바꾸기](../images/request-json.png)

## 7. 민감한 값이 있는 규칙 저장하기

> password나 accessToken 같은 필드명이 있으면 확인 창이 뜹니다. 이름만 검사하므로 값도 직접 확인하세요. **Cancel**은 편집기로 돌아갑니다. **Use this session only**를 선택하면 프로필을 바꾸거나 앱을 종료할 때 변경이 사라지고 저장된 원본은 유지됩니다. 다시 실행해도 남기려면 **Save anyway**를 선택하세요.

![민감한 값이 있는 규칙 저장하기](../images/sensitive.png)

## 8. 한 응답에서 변경 전후 검색하기

**Applied rules** 열에서 **Field**를 눌러 **Response → JSON Diff**를 여세요. 변경 전후 문서가 기록된 경우 macOS에서는 **⌘F**, Windows와 Linux에서는 **Ctrl+F**로 price를 검색합니다. 화살표로 **Original**의 24와 **Modified**의 19를 오갈 수 있습니다. 검색을 닫고 **Changes only**를 켜면 바뀐 줄만 남습니다. **Full JSON Diff**에서는 긴 문서도 아래로 계속 스크롤해 읽을 수 있습니다.

![한 응답에서 변경 전후 검색하기](../images/diff-search.png)

---

[← 검색과 필터](05-filters.md) · [사용 설명서](README.md) · [브레이크포인트와 로컬 파일 →](07-breakpoints.md)
