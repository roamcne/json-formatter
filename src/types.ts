/** One visible line. Keys and values retain their original JSON spelling. */
export interface JsonLine {
  depth: number;
  key: string;
  value: string;
  comma: boolean;
  /** Number of direct children of an object or array. */
  count?: number;
  /** Index of the matching closing line for a non-empty container. */
  end?: number;
}
