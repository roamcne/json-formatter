# 탭에 이미 열린 웹 JSON 응답만 읽는다

[매니페스트](../../public/manifest.json)는 사용자가 어떤 API 주소를 열어도 뷰어가 자동으로 작동하도록 HTTP·HTTPS 사이트 접근을 요청한다. 주소 패턴만으로는 응답 형식을 구별할 수 없다. 예를 들어 `/users/1`이 JSON을 반환할 수도 있고, `/users.json`이 로그인 화면을 반환할 수도 있다.

[mountViewer](../../src/viewer.ts)는 최상위 문서의 `document.contentType`이 `application/json`이거나 `+json`으로 끝나는 미디어 유형일 때만 Chrome의 `body > pre`에서 텍스트를 읽는다. 같은 주소를 다시 요청하면 일회성 응답이 달라질 수 있기 때문이다.

원문 요소가 없거나 문법 검사 또는 [크기 제한](../../src/format.ts)을 통과하지 못하면 화면을 그대로 둔다. 이 동작을 바꿀 때는 [뷰어 테스트](../../tests/viewer.test.ts), [권한 요청 사유](../../store/site-access.txt), [개인정보처리방침](../privacy.html)을 함께 확인한다.
