// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { mountViewer } from "../src/viewer";

const raw = ' \r\n{"name":"<b>Lee</b>","data":{"id":9007199254740993,"id":-0}}\t';
const formatted = [
  "{",
  '  "name": "<b>Lee</b>",',
  '  "data": {',
  '    "id": 9007199254740993,',
  '    "id": -0',
  "  }",
  "}",
].join("\n");

function mount(text = raw, type = "application/json") {
  vi.spyOn(document, "contentType", "get").mockReturnValue(type);
  const pre = document.createElement("pre");
  pre.textContent = text;
  document.body.replaceChildren(pre);
  mountViewer();
  return pre;
}

function find(selector: string): HTMLElement {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) throw new Error("Missing " + selector);
  return el;
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  Reflect.deleteProperty(navigator, "clipboard");
  document.documentElement.removeAttribute("data-json-formatter");
  document.documentElement.removeAttribute("lang");
  document.body.replaceChildren();
});

test.each([
  ["text/html", raw],
  ["text/plain", raw],
  ["application/json", "{invalid}"],
  ["application/json", '{"a":1,}'],
])("leaves the original document intact for %s (%#)", (type, text) => {
  const pre = mount(text, type);
  expect(document.body.firstElementChild).toBe(pre);
  expect(document.documentElement.hasAttribute("data-json-formatter")).toBe(false);
});

test("shows the JSON Formatter name and the inline Paper logo without image requests", () => {
  mount();
  expect(find(".brand .name").textContent).toBe("JSON Formatter");
  const logo = document.querySelector<SVGSVGElement>(".brand svg.logo");
  expect(logo?.getAttribute("aria-hidden")).toBe("true");
  expect(logo?.querySelector("circle")?.getAttribute("fill")).toBe("#FA4934");
  expect(document.querySelector(".brand img, .brand image")).toBeNull();
});

test("renders +json as inert text with the original spelling and expanded branches", () => {
  mount(raw, "application/problem+json");
  expect(document.querySelector("b")).toBeNull();
  expect(find(".string").textContent).toBe('"<b>Lee</b>"');
  expect(find(".number").textContent).toBe("9007199254740993");
  expect(find(".original").textContent).toBe(raw);
  expect(find(".original").hidden).toBe(true);
  expect(document.querySelectorAll('[aria-expanded="true"]')).toHaveLength(2);
  expect(find(".expand").matches(":disabled")).toBe(true);
});

test("switching views preserves individual folds and scroll positions", () => {
  mount();
  const toggle = find('[data-line="3"] .toggle');
  toggle.click();
  find("main").scrollTop = 120;
  find(".raw").click();
  expect(find(".tree").hidden).toBe(true);
  expect(find(".actions").hidden).toBe(true);
  expect(find("main").scrollTop).toBe(0);
  find(".formatted").click();
  expect(find("main").scrollTop).toBe(120);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  find(".collapse").click();
  expect(document.querySelectorAll(".folded")).toHaveLength(2);
  find(".expand").click();
  expect(document.querySelectorAll(".folded")).toHaveLength(0);
});

test("copy includes folded content and follows the selected view", async () => {
  vi.useFakeTimers();
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  mount();
  find(".collapse").click();
  find(".copy").click();
  await vi.advanceTimersByTimeAsync(0);
  expect(writeText).toHaveBeenLastCalledWith(formatted);
  expect(find(".copy").textContent).toBe("Copied");
  find(".raw").click();
  find(".copy").click();
  await vi.advanceTimersByTimeAsync(0);
  expect(writeText).toHaveBeenLastCalledWith(raw);
  await vi.advanceTimersByTimeAsync(1800);
  expect(find(".copy").textContent).toBe("Copy");
});

test("empty containers and scalar values do not expose fold buttons", () => {
  for (const value of ["[]", "{}", "null", "true", '"hello"']) {
    mount(value);
    expect(find(".code").textContent).toBe(value);
    expect(find(".actions").hidden).toBe(true);
    expect(document.querySelector(".toggle")).toBeNull();
  }
});
