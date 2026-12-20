import { accepts, print, read } from "./format";
import logoSvg from "./logo.svg?raw";
import type { JsonLine } from "./types";

interface Branch {
  container: HTMLDivElement;
  toggle: HTMLButtonElement;
  open: boolean;
}

export function mountViewer(): void {
  if (!accepts(document.contentType)) return;
  const pre = document.querySelector<HTMLPreElement>("body > pre");
  if (!pre) return;
  const raw = pre.textContent;
  const lines = read(raw);
  if (lines) render(raw, lines);
}

function render(raw: string, lines: readonly JsonLine[]): void {
  const paths = {
    formatted: "M4 5h16M8 10h10M8 15h7M4 20h16",
    raw: "M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16",
    expand: "M7 8l5-5 5 5M7 16l5 5 5-5",
    collapse: "M7 3l5 5 5-5M7 21l5-5 5 5",
    copy: "M8 10a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2zM4.5 16A2 2 0 0 1 3 14V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1.5",
    check: "M4 12l5 5L20 6",
    error: "M6 6l12 12M18 6 6 18"
  };

  function element<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function icon(name: keyof typeof paths) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const path = document.createElementNS(ns, "path");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", paths[name]);
    svg.append(path);
    return svg;
  }

  function button(name: keyof typeof paths, label: string, onClick: () => void) {
    const el = element("button", name);
    el.append(icon(name), element("span", "label", label));
    el.setAttribute("aria-label", label);
    el.title = label;
    el.addEventListener("click", onClick);
    return el;
  }

  const header = element("header");
  const brand = element("div", "brand");
  // Use only the bundled SVG here. Some JSON endpoints block even data: images.
  const logo = new DOMParser().parseFromString(logoSvg, "image/svg+xml").documentElement;
  logo.classList.add("logo");
  logo.setAttribute("aria-hidden", "true");
  brand.append(logo, element("span", "name", "JSON Formatter"));

  const modes = element("div", "modes");
  modes.setAttribute("role", "group");
  modes.setAttribute("aria-label", "View");
  const formatted = button("formatted", "Formatted", () => setMode(false));
  const source = button("raw", "Raw", () => setMode(true));
  modes.append(formatted, source);

  const actions = element("div", "actions");
  const collapse = button("collapse", "Collapse all", () => setAll(false));
  const expand = button("expand", "Expand all", () => setAll(true));
  actions.append(collapse, expand);
  const copy = button("copy", "Copy", copyDocument);
  copy.title = "Copy entire document";
  const status = element("span", "sr-only");
  status.setAttribute("role", "status");
  header.append(brand, modes, actions, copy, status);

  const main = element("main");
  const tree = element("div", "tree");
  const original = element("pre", "original");
  original.textContent = raw;
  main.append(tree, original);

  const branches: Branch[] = [];
  let folded = 0;
  let isRaw = false;
  const positions = { raw: 0, formatted: 0 };
  let feedbackTimer: number | undefined;

  function setMode(next: boolean) {
    positions[isRaw ? "raw" : "formatted"] = main.scrollTop;
    isRaw = next;
    formatted.setAttribute("aria-pressed", String(!isRaw));
    source.setAttribute("aria-pressed", String(isRaw));
    tree.hidden = isRaw;
    original.hidden = !isRaw;
    actions.hidden = isRaw || !branches.length;
    main.scrollTop = positions[isRaw ? "raw" : "formatted"];
    resetCopy();
  }

  function syncActions() {
    collapse.disabled = folded === branches.length;
    expand.disabled = folded === 0;
  }

  function setOpen(branch: Branch, open: boolean) {
    if (open === branch.open) return;
    branch.open = open;
    branch.container.classList.toggle("folded", !open);
    branch.toggle.setAttribute("aria-expanded", String(open));
    folded += open ? -1 : 1;
  }

  function setAll(open: boolean) {
    for (const branch of branches) setOpen(branch, open);
    syncActions();
  }

  function scalarClass(value: string) {
    if (value.startsWith('"')) return "string";
    if (value === "true" || value === "false") return "boolean";
    if (value === "null") return "null";
    if (/^[\d-]/.test(value)) return "number";
    return "punctuation";
  }

  function addBranch(
    parent: HTMLElement,
    row: HTMLDivElement,
    code: HTMLSpanElement,
    line: JsonLine,
    close: JsonLine,
    index: number,
  ) {
    const container = element("div", "branch");
    const children = element("div", "children");
    const toggle = element("button", "toggle");
    const noun = line.value === "{" ? "key" : "item";
    const count = line.count + " " + noun + (line.count === 1 ? "" : "s");
    toggle.setAttribute("aria-label", "Line " + (index + 1) + ", " + count);
    toggle.setAttribute("aria-expanded", "true");
    toggle.title = "Toggle " + count;
    const branch = { container, toggle, open: true };
    branches.push(branch);
    toggle.addEventListener("click", () => {
      setOpen(branch, !branch.open);
      syncActions();
    });
    const tail = element("span", "tail");
    tail.append(element("span", "count", count), close.value + (close.comma ? "," : ""));
    code.append(tail);
    row.prepend(toggle);
    container.append(row, children);
    parent.append(container);
    return children;
  }

  function buildTree() {
    tree.style.setProperty("--digits", String(Math.max(2, String(lines.length).length)));
    const parents = [tree];
    lines.forEach((line, i) => {
      const row = element("div", "line");
      row.dataset.line = String(i + 1);
      const code = element("span", "code");
      if (line.depth) row.append(element("span", "indent", "  ".repeat(line.depth)));
      if (line.key) code.append(element("span", "key", line.key), ": ");
      code.append(element("span", scalarClass(line.value), line.value));
      if (line.comma) code.append(",");
      row.append(code);
      const parent = parents.at(-1) ?? tree;
      const close = line.end === undefined ? undefined : lines[line.end];
      if (close) {
        parents.push(addBranch(parent, row, code, line, close, i));
      } else {
        parent.append(row);
        if (line.value === "}" || line.value === "]") parents.pop();
      }
    });
  }

  // HTTP tabs may not expose the async Clipboard API. Keep the fallback
  // synchronous with the user's click and never read the clipboard.
  function copyFromEvent(text: string) {
    let written = false;
    function handle(event: ClipboardEvent) {
      if (!event.clipboardData) return;
      event.clipboardData.setData("text/plain", text);
      event.preventDefault();
      written = true;
    }
    document.addEventListener("copy", handle);
    try {
      return document.execCommand("copy") && written;
    } finally {
      document.removeEventListener("copy", handle);
    }
  }

  function resetCopy() {
    clearTimeout(feedbackTimer);
    status.textContent = "";
    copy.classList.remove("success", "failure");
    copy.replaceChildren(icon("copy"), element("span", "label", "Copy"));
  }

  async function copyDocument() {
    const text = isRaw ? raw : print(lines);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      try {
        ok = copyFromEvent(text);
      } catch {
        // The browser or the page policy can block both copy mechanisms.
      }
    }
    const label = ok ? "Copied" : "Failed";
    resetCopy();
    copy.classList.add(ok ? "success" : "failure");
    copy.replaceChildren(icon(ok ? "check" : "error"), element("span", "label", label));
    status.textContent = ok ? "Document copied" : "Copy failed";
    feedbackTimer = window.setTimeout(resetCopy, 1800);
  }

  buildTree();
  syncActions();
  setMode(false);
  document.documentElement.lang = "en";
  document.documentElement.setAttribute("data-json-formatter", "");
  document.body.replaceChildren(header, main);
}
