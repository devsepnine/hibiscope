# Mac에 모바일 기기 연결

[English](../en/10-mobile.md) · [한국어](../ko/10-mobile.md) · [日本語](../ja/10-mobile.md)

Mac과 테스트용 휴대폰을 신뢰할 수 있는 동일한 사설 IPv4 네트워크에 연결하세요. 아래 주소와 QR 코드, 인증서 지문은 예시입니다. HTTPS 검사가 필요할 때는 본인 Mac의 HibiScope에 표시된 QR 코드만 스캔하세요.

## 1. 모바일 연결 허용하기

캡처를 시작하고 **Settings → Proxy settings**에서 **Mobile devices**를 켭니다. 휴대폰 Wi-Fi 프록시를 수동으로 설정하고 Mac에 표시된 모바일 IP와 포트를 각각 입력하세요. 휴대폰에 127.0.0.1을 입력하면 안 됩니다.

![모바일 연결 허용하기](../images/mobile.png)

## 2. 승인 요청 보내기

휴대폰 브라우저에서 공개된 테스트 페이지를 여세요. Mac 창 상단에 승인 요청이 표시됩니다. 모바일 프록시는 공인 주소로만 연결됩니다.

![승인 요청 보내기](../images/mobile-pending.png)

## 3. 기기 IP 대조하기

> 요청 IP가 휴대폰 Wi-Fi IP와 같을 때만 45초 안에 **Allow IP**를 누르세요. 시간이 지났다면 페이지를 다시 열고, 모르는 기기는 차단하세요.

![기기 IP 대조하기](../images/approval.png)

## 4. 연결 확인 후 정리하기

**Allowed**를 확인합니다. HTTPS 본문이 필요할 때만 본인 Mac의 QR 코드를 사용하고 CA의 SHA-256 지문이 일치하는지 확인한 뒤 신뢰하세요. 종료할 때는 휴대폰 프록시를 원래대로 돌리고 테스트 CA를 삭제한 뒤 모바일 연결을 끄세요.

![연결 확인 후 정리하기](../images/allowed.png)

---

[← 지연과 오류 시뮬레이션](09-network.md) · [사용 설명서](README.md) · [AI 클라이언트 연결 →](11-mcp.md)
