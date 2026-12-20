# JSON Formatter

Chrome 탭에서 JSON을 읽을 때 사용하는 용어다. 영문 표기는 화면의 이름을 따른다.

## Language

**JSON response (JSON 응답)**:
서버가 JSON으로 명시하고 Chrome 탭에서 하나의 문서로 열린 유효한 JSON이다. 객체와 배열은 물론 문자열, 숫자, 참·거짓, null도 포함한다.
_Avoid_: API 페이지, JSON 파일

**Formatted (정리 보기)**:
들여쓰기와 색상으로 값의 종류와 중첩 구조를 구분하는 보기다.
_Avoid_: Pretty, Parsed

**Raw (원문 보기)**:
탭에 전달된 JSON 텍스트를 공백과 줄바꿈까지 유지해 보여 주는 보기다.
_Avoid_: Minified, Compact

**Fold (접기)**:
객체나 배열의 하위 항목을 화면에서 잠시 숨기는 동작이다. 데이터 자체는 그대로 남는다.
_Avoid_: 삭제, 필터링

**Copy (전체 복사)**:
선택한 보기의 형식으로 문서 전체를 복사하는 동작이다. 접은 항목도 포함한다.
_Avoid_: 보이는 부분 복사, 선택 복사
