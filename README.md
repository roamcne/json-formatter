# JSON Formatter

Chrome 탭에서 API 주소를 열면 JSON을 두 칸씩 들여쓰고 값의 종류에 따라 색을 입힙니다. 처음에는 모든 항목이 펼쳐집니다. 화면은 영어로 표시하며 Paper 테마는 시스템의 밝은 모드와 어두운 모드를 따릅니다. 아이보리 바탕에 검은 중괄호와 코랄색 점이 있는 아이콘으로 구분할 수 있습니다.

## 설치와 업데이트

Chrome에는 프로젝트의 **`dist/`** 폴더만 등록합니다. GitHub에서 복제하거나 **Download ZIP**으로 받은 경우, 먼저 [개발](#개발) 항목의 Node.js 버전을 확인하고 프로젝트 폴더에서 다음 명령을 실행합니다.

```sh
npm ci
npm run build
```

빌드가 끝나면 `dist/`에 `manifest.json`, `viewer.js`, `viewer.css`와 `icons/`가 함께 생성됩니다.

1. Chrome 120 이상에서 `chrome://extensions`를 열고 **Developer mode**를 켭니다.
2. 이전에 프로젝트 최상위 폴더를 등록했다면 해당 확장의 **Remove**를 눌러 기존 등록을 한 번 해제합니다. 프로젝트 파일은 그대로 둡니다.
3. **Load unpacked**로 `dist/`를 선택하고 열려 있는 JSON 탭을 새로고침합니다.

이미 `dist/`를 등록했다면 다시 등록할 필요가 없습니다. 이후에는 빌드가 끝날 때마다 확장 카드의 새로고침(↻)을 누른 뒤 JSON 탭을 새로고침합니다.

설치용 ZIP에는 `dist/`의 내용물만 담겨 있습니다. ZIP으로 설치할 때는 별도 `dist/` 폴더에 압축을 풀고 그 폴더를 등록합니다.

같은 확장을 두 번 등록하면 충돌할 수 있습니다. 등록한 폴더를 그대로 두고 [예제 JSON](https://jsonplaceholder.typicode.com/users/1)을 열어 상단에 **Formatted**와 **Raw**가 보이는지 확인합니다. [Chrome 공식 설치 안내](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## 사용법

| 화면에서 할 일 | 방법 |
| --- | --- |
| 구조 읽기 | **Formatted**에서 줄 번호 옆 화살표를 누르면 해당 객체나 배열을 접고 펼 수 있습니다. 화살표에 포커스가 있으면 Enter나 Space로도 작동합니다. |
| 한 번에 접거나 펼치기 | **Collapse all**과 **Expand all**을 사용합니다. 좁은 창에서는 화살표 아이콘으로 표시됩니다. |
| 원문 확인 | **Raw**를 누르면 Chrome이 받은 텍스트의 공백과 줄바꿈을 그대로 볼 수 있습니다. 정리 보기로 돌아가면 이전에 접은 상태가 유지됩니다. |
| 전체 복사 | **Copy**는 접은 부분까지 포함합니다. Formatted에서는 두 칸씩 들여쓴 JSON, Raw에서는 원문 전체를 복사합니다. 성공하면 **Copied**로 바뀝니다. |
| 검색 | Mac은 **⌘F**, Windows와 Linux는 **Ctrl+F**를 사용합니다. 접은 내용까지 찾으려면 **Expand all**을 먼저 누르거나 **Raw**로 전환합니다. |

정리할 때 문자열 내부 공백, 이스케이프 표기, 큰 정수, 지수 표기, 키 순서와 중복 키를 보존합니다.

![일부 항목을 접은 밝은 테마](docs/preview-light.png)

[어두운 테마 화면 보기](docs/preview-dark.png)

## 적용 범위와 권한

- HTTP·HTTPS로 직접 연 탭에서 `Content-Type`이 `application/json` 또는 `+json`으로 끝나는 JSON 응답에 적용됩니다. 예를 들어 `application/problem+json`으로 반환된 오류도 볼 수 있습니다.
- HTML, 일반 텍스트, 로컬 파일, iframe, 문법이 틀린 JSON에는 적용되지 않습니다. 주소가 `.json`으로 끝나도 응답 형식이 일반 텍스트이면 Chrome 화면을 유지합니다.
- 큰 응답으로 탭이 멈추는 것을 줄이기 위해 원문 길이(UTF-16 코드 단위 16,777,216개), 정리 후 줄 수(100,000줄), 중첩 깊이(512단계)에 상한을 뒀습니다. 하나라도 초과하면 Chrome 기본 화면에 원문 전체가 남습니다.
- 자동 실행을 위해 Chrome에서 HTTP·HTTPS 사이트 접근 권한이 표시됩니다. 확장 프로그램은 먼저 문서 형식을 검사한 뒤 JSON 문서에서만 본문을 읽습니다. 데이터는 탭 안에서 처리합니다. 자체 서버 요청, 외부 전송, 응답 저장, 사용량 수집, 클립보드 읽기 기능은 없습니다.
- 작동하지 않는 경우 확장 프로그램 세부정보에서 해당 사이트 접근이 허용되어 있는지 확인합니다. 동일한 탭을 수정하는 다른 JSON 뷰어가 있다면 하나만 켜고 새로고침합니다.

## 개발

Node.js 22.22.2 이상 22.x, 24.15 이상 24.x 또는 26 이상을 사용합니다. 프로젝트 최상위 폴더에서 다음 명령으로 의존성을 설치하고 테스트와 빌드를 실행합니다.

```sh
npm ci
npm test
npm run build
```

| 명령 | 용도 |
| --- | --- |
| `npm run dev` | Vite로 한 번 빌드한 뒤 변경을 감지해 다시 빌드합니다. 빌드가 끝나면 Chrome에서 확장과 JSON 탭을 새로고침합니다. |
| `npm run typecheck` | TypeScript로 소스, 테스트와 Vite 설정의 타입을 검사합니다. |
| `npm test` | Vitest로 JSON 처리와 jsdom 화면 테스트를 한 번 실행합니다. |
| `npm run test:watch` | 코드를 수정할 때 관련 테스트를 반복합니다. |
| `npm run build` | 타입 검사를 통과하면 배포용 파일을 생성합니다. |
| `npm run package` | 테스트, 타입 검사와 빌드 후 스토어용 ZIP을 `release/`에 생성합니다. |

### 어디를 수정할까요?

| 파일 | 역할 |
| --- | --- |
| `src/main.ts` | CSS를 가져오고 뷰어를 실행합니다. |
| `src/format.ts` · `src/types.ts` | JSON 문법과 문서 형식을 검사합니다. [jsonc-parser](https://github.com/microsoft/node-jsonc-parser)의 스캐너가 찾은 원문 구간으로 줄과 접기 범위를 만듭니다. |
| `src/viewer.ts` | 브라우저 DOM으로 화면을 만들고 접기, 보기 전환, 전체 복사를 처리합니다. |
| `src/viewer.css` | 색, 간격, 창 너비에 따른 배치와 테마를 정합니다. |
| `src/logo.svg` · `public/icons/` | Vite가 뷰어 스크립트에 로고를 포함합니다. Chrome 아이콘은 같은 그림을 16·32·48·128px로 내보낸 PNG입니다. |
| `public/manifest.json` | Manifest V3 실행 설정 원본입니다. |
| `tests/` | 포맷팅, 잘못된 입력, 큰 정수, 접기, 스크롤 위치와 복사 동작을 검사합니다. |
| `vite.config.ts` | Chrome용 콘텐츠 스크립트와 CSS의 출력 형식과 파일 이름을 정합니다. |

Vite가 앱 코드와 `jsonc-parser`를 `dist/viewer.js`에 묶고, `public/` 안의 파일을 `dist/`로 복사합니다. 확장 설정은 `public/manifest.json`에서 수정하세요. 빌드할 때마다 `dist/` 안의 파일은 다시 생성됩니다.

## Chrome 웹 스토어 배포 준비

1. `package.json`, `package-lock.json`의 루트 패키지와 `public/manifest.json`에서 버전을 맞춥니다.
2. `npm run package`를 실행합니다. `scripts/package.mjs`는 매니페스트와 참조 파일, 라이선스만 `release/json-formatter-<버전>.zip`에 담습니다.
3. ZIP을 빈 폴더에 풀어 별도 Chrome 프로필에서 [테스트 절차](store/test-instructions.txt)를 확인합니다.
4. [등록 자료](store/README.md)의 영문 문구, 이미지, 개인정보처리방침을 검토합니다. 스토어에는 위 명령이 만든 ZIP을 올립니다. 이 명령은 업로드하거나 심사를 요청하지 않습니다.

[스캐너 라이선스](public/jsonc-parser.LICENSE.md) · [용어집](GLOSSARY.md) · [원문 보존 결정](docs/adr/0001-preserve-json-text.md) · [자동 실행 범위 결정](docs/adr/0002-web-json-only.md)
