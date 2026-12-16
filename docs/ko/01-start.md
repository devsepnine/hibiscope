# 설치와 첫 실행

[English](../en/01-start.md) · [한국어](../ko/01-start.md) · [日本語](../ja/01-start.md)

**베타 5를 처음 실행하기 전에** 구버전으로 돌아갈 가능성이 있다면 앱을 종료하고 **debug-rules.sqlite3**를 안전한 곳에 복사하세요. 기존 규칙이 있으면 처음 열 때, 없으면 처음 저장할 때 DB가 형식 3으로 바뀝니다. 구버전에서는 변환된 DB를 열 수 없습니다. 운영체제에 맞는 설치 파일을 고른 뒤 캡처 버튼을 찾아봅니다. 예제는 영어 화면에 가상 쇼핑몰 데이터를 넣어 만들었습니다.

**[macOS · Homebrew · 권장](../../README.ko.md#install-macos)** · **[Windows · Scoop · 권장](../../README.ko.md#install-windows)** · [Linux](../../README.ko.md#install-linux) · [설치와 다운로드 검증](../../README.ko.md#verify)

## 1. 설정 가이드 열기

macOS 13 이상은 **Homebrew Cask**, Windows x64는 **Scoop**을 권장합니다. 설치한 도구로 다음 버전도 업데이트할 수 있습니다. Ubuntu 24.04와 Fedora 45 x64는 각각 .deb와 .rpm을 사용하세요. 위 링크에서 설치와 검증 방법을 확인한 뒤 앱을 열고 **Setup guide**를 누르세요.

![설정 가이드 열기](../images/guide.png)

## 2. 네 개의 탭 구분하기

**Requests**는 통신 내역, **Rules**는 요청 처리 규칙, **Settings**는 프록시와 화면 설정입니다. **Setup guide**는 언제든 다시 열 수 있습니다. 캡처 전에는 요청 목록이 비어 있어도 정상입니다.

![네 개의 탭 구분하기](../images/empty.png)

## 3. 수신 포트 확인하기

**Settings**의 **Listen port**는 다른 프로그램이 사용하지 않으면 9900으로 둡니다. 기본 주소는 127.0.0.1:9900입니다. 서명 관련 입력란은 비워 두면 필요할 때 로컬 CA가 생성됩니다.

![수신 포트 확인하기](../images/proxy.png)

---

[사용 설명서](README.md) · [첫 요청 캡처 →](02-capture.md)
