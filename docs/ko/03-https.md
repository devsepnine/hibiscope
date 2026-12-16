# HTTPS 본문 검사

[English](../en/03-https.md) · [한국어](../ko/03-https.md) · [日本語](../ja/03-https.md)

호스트 하나부터 시작하세요. 로컬 CA를 신뢰하면 같은 인증서 저장소를 쓰는 다른 앱에도 영향을 줍니다.

## 1. 검사할 도메인 선택하기

테스트 호스트의 **CONNECT** 행을 선택하고 **Response → Enable only this domain**을 누릅니다. 도메인을 확인하세요. 검사 모드를 바꾸면 기존 연결이 끊길 수 있습니다.

![검사할 도메인 선택하기](../images/tunnel.png)

## 2. macOS · 신뢰 범위 확인하기

> **Setup guide → Inspect HTTPS**에서 공개 CA와 로그인 키체인 승인 창을 확인한 후 진행하세요. 별도 인증서 저장소를 쓰는 클라이언트는 그 저장소도 확인합니다. 서명 개인 키는 공유하지 마세요.

![macOS · 신뢰 범위 확인하기](../images/trust-mac.png)

## 3. Windows · 현재 사용자 저장소

앱 안내에서 **Windows** 탭을 열고 인증서와 현재 사용자의 신뢰할 수 있는 루트 저장소를 확인하세요. 이번 테스트용으로 만든 공개 CA만 신뢰하세요.

![Windows · 현재 사용자 저장소](../images/trust-win.png)

## 4. Linux · 클라이언트 저장소 확인하기

**Linux** 탭에서 클라이언트 신뢰 설정을 읽고 **Copy CA path**로 공개 인증서 위치를 확인합니다. 설정 후 브라우저로 다시 연결하세요. 운영체제별 이미지는 HibiScope의 안내 탭입니다.

![Linux · 클라이언트 저장소 확인하기](../images/trust-linux.png)

## 5. 검사 결과 확인과 규칙 해제

새로고침 후 메서드와 경로가 보이면 **Response → Body**를 여세요. 설정에서 테스트 호스트를 제거하거나 캡처 중 **Stop HTTPS inspection**으로 검사 규칙을 지우세요. 캡처만 중지하면 규칙이 남습니다. 테스트 CA는 신뢰를 부여한 각 저장소에서 별도로 삭제하세요.

![검사 결과 확인과 규칙 해제](../images/active-domains.png)

---

[← 첫 요청 캡처](02-capture.md) · [사용 설명서](README.md) · [요청과 응답 읽기 →](04-inspect.md)
