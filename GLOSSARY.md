# JSON Formatter 용어

[사용 방법](README.md#read-and-copy-json)에 나오는 영문 버튼 이름과 한국어 표현을 정리했다.

| 화면 또는 문서의 표현 | 뜻 |
| --- | --- |
| JSON response (JSON 응답) | HTTP·HTTPS 탭에서 서버가 JSON으로 표시한 응답이다. 객체와 배열 외에 문자열, 숫자, 참·거짓, `null`도 유효한 JSON 값이다. |
| Formatted (정리 보기) | 두 칸씩 들여쓰고 줄 번호와 색상으로 구조를 보여 준다. 처음에는 모두 펼쳐져 있다. |
| Raw (원문 보기) | Chrome이 탭에 표시한 JSON 텍스트의 공백과 줄바꿈을 유지한다. |
| Fold (접기) | 비어 있지 않은 객체나 배열의 하위 항목을 숨긴다. 접힌 곳에는 바로 아래의 키 또는 항목 개수가 표시된다. |
| Collapse all / Expand all (모두 접기 / 모두 펼치기) | 문서 전체의 접힘 상태를 한 번에 바꾼다. |
| Copy (전체 복사) | 현재 보기의 형식으로 문서 전체를 복사한다. 접힌 값도 포함된다. |

예를 들어 [샘플 응답](https://jsonplaceholder.typicode.com/users/1)에서 `address`를 접으면 화면에 **5 keys**가 표시된다. **Copy**를 누르면 `address` 안의 `street`와 `geo`도 복사된다. **Raw**로 전환했다가 돌아오면 `address`는 계속 접혀 있다.

문서에서는 화면에 표시되는 **Formatted**와 **Raw**를 그대로 쓴다. **Raw**에는 서버가 보낸 들여쓰기가 남을 수 있으므로 ‘압축 보기’라고 부르면 오해가 생긴다.
