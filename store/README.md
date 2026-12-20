# JSON Formatter · Chrome Web Store

## 업로드 준비

개발자 등록과 결제, 연락처 이메일 인증, 2단계 인증, 게시자 자격(Trader / Non-Trader) 신고를 계정에서 완료하세요. 게시자 자격은 계정 소유자가 활동에 맞게 판단합니다. [계정 설정](https://developer.chrome.com/docs/webstore/set-up-account) · [2단계 인증](https://developer.chrome.com/docs/webstore/program-policies/two-step-verification) · [게시자 자격](https://developer.chrome.com/docs/webstore/program-policies/trader-verification-faq)

1. 프로젝트 최상위 폴더에서 `npm ci`와 `npm run package`를 실행합니다.
2. [개발자 대시보드](https://chrome.google.com/webstore/devconsole)에서 처음에는 **Add new item**으로 `release/`에 생성된 ZIP 한 개를 업로드합니다. 이미 항목을 만든 경우 같은 항목을 열어 패키지를 관리하세요.
3. 이름과 요약은 [매니페스트](../public/manifest.json)에서 가져옵니다. 계정에서 제출 전 초안을 검토하세요. 이 저장소에는 심사를 요청하거나 게시하는 자동화가 없습니다.

## Store listing

| 항목 | 값 |
| --- | --- |
| Name | JSON Formatter |
| Category | Developer Tools |
| Language | English |
| Description | [영문 상세 설명](description.txt) |
| Store icon | [128×128 PNG](../public/icons/128.png) |
| Screenshots | [Formatted](screenshots/01-formatted.png) · [Dark mode](screenshots/02-dark-mode.png) · [Folding](screenshots/03-folding.png) · [Raw](screenshots/04-raw.png) |
| 이미지 설명 | [영문 대체 텍스트](asset-notes.txt) |
| Promo tiles (선택) | [Small](promos/small.png) · [Marquee](promos/marquee.png) |

## Privacy practices

- Single purpose — [단일 목적](purpose.txt)
- Host permission justification — [HTTP 및 HTTPS 자동 실행 사유](site-access.txt)
- Remote code — No, I am not using remote code. jsonc-parser는 스크립트에 포함됩니다.
- Privacy policy URL — 미게시. 현재 영문 HTML 초안만 로컬에 보관합니다. 심사 제출 전 공개 주소를 정하고 로그인 없이 열리는지 확인합니다.
- 대시보드에 표시되는 개발자 연락처 이메일을 지원 창구로 사용합니다. 연락처와 방침이 일치하는지 확인합니다.
- Data usage — 이 버전은 웹 JSON 본문을 탭에서만 처리합니다. 기기 외부로 수집하는 데이터 유형은 없습니다. 대시보드가 외부 수집을 묻는 경우 미수집 옵션이 있으면 사용합니다. 로컬 처리까지 묻는 경우 Website content에 해당하는 JSON 본문 처리를 밝힙니다.
- Certifications — 제3자 이전·판매, 목적 외 이용, 신용 평가와 관련된 각 확인 문구를 계정 소유자가 실제 동작과 비교한 뒤 확인합니다.

## Distribution 및 검토

Public, Free, 인앱 결제 없음. 지역은 기본값인 전체 지원 지역을 제안합니다. [테스트 안내](test-instructions.txt)는 계정 없이 재현할 수 있는 선택 입력 자료입니다. 스토어 미리보기와 개인정보처리방침의 익명 접근을 확인하세요. 심사 요청과 승인 후 게시 시점은 대시보드에서 별도로 결정합니다.

## 공식 안내

[스토어 등록](https://developer.chrome.com/docs/webstore/publish) · [이미지 규격](https://developer.chrome.com/docs/webstore/images) · [권한·개인정보](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) · [로컬 데이터 처리](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) · [공개 범위](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution) · [게시자 자격](https://developer.chrome.com/docs/webstore/program-policies/trader-verification-faq) · [개인정보 입력란 변경](https://developer.chrome.com/blog/cws-updates-dec-2026)
