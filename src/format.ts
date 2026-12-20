import { createScanner, ScanError, SyntaxKind } from "jsonc-parser";
import type { JsonLine } from "./types";

// Large documents stay in Chrome's native viewer. Each line costs several DOM nodes.
const MAX_CHARS = 16 * 1024 * 1024;
const MAX_LINES = 100_000;
const MAX_DEPTH = 512;

export function accepts(type: string): boolean {
  return /^(?:application\/json|[\w!#$%&'*+.^~-]+\/[\w!#$%&'*+.^~-]+\+json)$/i.test(type);
}

export function read(raw: string): JsonLine[] | null {
  if (raw.length > MAX_CHARS) return null;
  // Validate strict JSON before skipping whitespace and comments in the scanner.
  // Never serialize the parsed value: doing so can change keys and numbers.
  try {
    JSON.parse(raw);
  } catch {
    return null;
  }

  const scanner = createScanner(raw, true);
  const lines: JsonLine[] = [];
  const open: Array<JsonLine & { count: number }> = [];
  let key = "";
  let kind: SyntaxKind;
  while ((kind = scanner.scan()) !== SyntaxKind.EOF) {
    if (scanner.getTokenError() !== ScanError.None || kind === SyntaxKind.Unknown) return null;
    if (lines.length >= MAX_LINES) return null;
    if (kind === SyntaxKind.CommaToken) {
      const previous = lines.at(-1);
      if (!previous) return null;
      previous.comma = true;
      continue;
    }

    // Slice original text so escapes, duplicate keys and exact numeric tokens survive.
    const offset = scanner.getTokenOffset();
    const value = raw.slice(offset, offset + scanner.getTokenLength());
    if (kind === SyntaxKind.CloseBraceToken || kind === SyntaxKind.CloseBracketToken) {
      const start = open.pop();
      if (!start) return null;
      if (start.count === 0) {
        start.value += value;
      } else {
        start.end = lines.length;
        lines.push({ depth: open.length, key: "", value, comma: false });
      }
      continue;
    }

    const parent = open.at(-1);
    if (parent?.value === "{" && key === "") {
      if (kind !== SyntaxKind.StringLiteral || scanner.scan() !== SyntaxKind.ColonToken) return null;
      key = value;
      continue;
    }
    if (parent) parent.count++;
    const line = { depth: open.length, key, value, comma: false };
    key = "";
    if (kind === SyntaxKind.OpenBraceToken || kind === SyntaxKind.OpenBracketToken) {
      if (open.length >= MAX_DEPTH) return null;
      const branch = { ...line, count: 0 };
      lines.push(branch);
      open.push(branch);
    } else {
      lines.push(line);
    }
  }
  return lines;
}

export function print(lines: readonly JsonLine[]): string {
  return lines.map(({ depth, key, value, comma }) =>
    "  ".repeat(depth) + (key ? key + ": " : "") + value + (comma ? "," : "")
  ).join("\n");
}
