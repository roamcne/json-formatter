import { assert, test } from "vitest";
import { accepts, read, print } from "../src/format";

function validLines(raw: string) {
  const lines = read(raw);
  assert.isNotNull(lines);
  return lines;
}

test("only JSON MIME types, including structured suffixes", () => {
  for (const type of ["application/json", "APPLICATION/JSON", "application/ld+json",
    "application/problem+json", "application/vnd.example.api+json"]) {
    assert.equal(accepts(type), true, type);
  }
  for (const type of ["", "text/plain", "text/html", "text/json", "application/jsonp",
    "image/svg+xml", "application/x-ndjson", "application/json-seq", "not+json"]) {
    assert.equal(accepts(type), false, type);
  }
});

test("only whitespace outside tokens changes", () => {
  const input = String.raw` {"10" : 900719925474099312345, "2":-0, "2":1.2300e+05, "":1e400,
    "esc\u0061pe":"\u003c\/p\u003e", "a:b" : "str\\ing\"{[:]},", "한글":"🌱"} `;
  assert.equal(print(validLines(input)), String.raw`{
  "10": 900719925474099312345,
  "2": -0,
  "2": 1.2300e+05,
  "": 1e400,
  "esc\u0061pe": "\u003c\/p\u003e",
  "a:b": "str\\ing\"{[:]},",
  "한글": "🌱"
}`);
});

test("fold boundaries have exact matching ends, counts, and commas", () => {
  const lines = validLines('[{"a":[1,2],"b":[]}, {}, false]');
  assert.deepEqual(lines.flatMap(l => l.end === undefined ? [] :
    [[l.depth, l.end, l.count, lines[l.end]?.value, lines[l.end]?.comma]]), [
    [0, 10, 3, "]", false], [1, 7, 2, "}", true], [2, 5, 2, "]", true]
  ]);
  assert.equal(print(lines), JSON.stringify([{a:[1,2], b:[]}, {}, false], null, 2));
});

test("scalar values and empty containers are valid documents", () => {
  for (const root of ['""', '"string"', "true", "false", "null", "-0", "2.3e5", "[]", "{}"]) {
    const lines = validLines("\t" + root + " \r\n");
    assert.equal(lines.length, 1);
    assert.equal(lines[0]?.end, undefined);
    assert.equal(print(lines), root);
  }
});

test("malformed or incomplete documents are left to Chrome", () => {
  for (const invalid of [""," ","{", "[undefined]", "01", "NaN", '{"a":1,}', "// hi", "null\nnull",
    "{a:1}", '"\t"', "<xml/>", "[1,]", "[1.]", "/*comment*/{}"]) {
    assert.equal(read(invalid), null);
  }
});

test("JSONC extensions stay disabled while comment markers inside strings survive", () => {
  for (const input of ['{"id": 2 // note\n}', '[1, /* skip */ 2]', '{"x":1,}', '[1,]']) {
    assert.equal(read(input), null);
  }
  const valid = { "//": "https://example.test/", "/*key*/": "/* text */" };
  assert.equal(print(validLines(JSON.stringify(valid))), JSON.stringify(valid, null, 2));
});

test("scanner offsets preserve escaped and empty keys alongside string values", () => {
  const raw = String.raw`{"": ":", "😀\u003a"
    : {"": ["\u0022", "}", "x:y"]}, "": "\/"}`;
  const lines = validLines(raw);
  assert.equal(lines[0]?.count, 3);
  assert.equal(lines[2]?.count, 1);
  assert.equal(lines[3]?.count, 3);
  assert.equal(print(lines), String.raw`{
  "": ":",
  "😀\u003a": {
    "": [
      "\u0022",
      "}",
      "x:y"
    ]
  },
  "": "\/"
}`);
});

test("formatted data matches native indentation for ordinary values", () => {
  const values = [0, true, false, "", null, "a\\b\nc\t:", ["}", "[", {}], { "😃": -1.25 }];
  for (const value of values) {
    const obj = { "": value, "weird : [] \"": [values, value], tail: { value } };
    const expected = JSON.stringify(obj, null, 2);
    assert.equal(print(validLines(JSON.stringify(obj))), expected);
    assert.equal(print(validLines(expected)), expected);
  }
});

test("a deep response does not recurse or build an unbounded tree", () => {
  const deep = (n: number) => "[".repeat(n) + "1" + "]".repeat(n);
  assert.equal(validLines(deep(512)).length, 1025);
  assert.equal(read(deep(513)), null);
});

test("large documents fall back intact instead of being truncated", () => {
  const array = (n: number) => "[" + "1,".repeat(n - 1) + "1]";
  assert.equal(validLines(array(99_998)).length, 100_000);
  assert.equal(read(array(99_999)), null);
  assert.equal(read('"' + "a".repeat(16 * 1024 * 1024) + '"'), null);
});

test("a single long string and escapes do not exhaust the tokenizer stack", () => {
  const raw = JSON.stringify({ data: "a".repeat(10_000_000) + '"\\end' });
  assert.equal(print(validLines(raw)), JSON.stringify(JSON.parse(raw), null, 2));
});
