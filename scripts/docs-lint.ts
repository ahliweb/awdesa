#!/usr/bin/env bun
/**
 * docs-lint: enforces the repository document standard (DOC-01 .. DOC-12).
 *
 * No dependencies. Run from anywhere inside the repository:
 *   bun scripts/docs-lint.ts
 *
 * Output: one line per violation, `path:line RULE message`, then a summary.
 * Exit codes: 0 = pass, 1 = violations, 2 = usage or internal error.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import path from "node:path";

// ---------------------------------------------------------------------------
// Configuration (edit here, not in the rules)
// ---------------------------------------------------------------------------

/** Root-level files that must carry the Metadata and Changelog blocks. */
export const METADATA_ROOT_FILES: readonly string[] = [
  "README.md",
  "README.id.md",
  "CONTRIBUTING.md",
  "GOVERNANCE.md",
  "SECURITY.md",
  "SUPPORT.md",
];

/** Every Markdown file below this prefix is also a metadata file (and a DOC-09 target). */
export const DOCS_PREFIX = "docs/";

/**
 * Not checked for metadata: CHANGELOG.md (product changelog), AGENTS.md, ROADMAP.md,
 * LICENSE, CODE_OF_CONDUCT.md, COPYRIGHT.md, TRADEMARK.md, THIRD_PARTY_NOTICES.md,
 * .github/** and .claude/**. Of these, only the three below get link checks (DOC-10).
 */
export const LINK_ONLY_FILES: readonly string[] = ["ROADMAP.md", "CHANGELOG.md", "AGENTS.md"];

/** The file that must index every docs/**.md (DOC-09). */
export const INDEX_FILE = "README.md";

export const TIPE_VALUES: readonly string[] = ["tutorial", "panduan", "referensi", "penjelasan"];
export const MAX_CHANGESET_LENGTH = 300;

/** DOC-11 patterns. The label is printed instead of the matched text. */
export const LOCAL_PATH_PATTERNS: readonly { label: string; re: RegExp }[] = [
  { label: "home directory path (Linux)", re: /\/home\/[a-z]/ },
  { label: "home directory path (macOS)", re: /\/Users\/[A-Za-z]/ },
  { label: "home directory path (Windows)", re: /C:\\Users\\/ },
  { label: "file URL", re: /file:\/\// },
];

const MAX_FILE_BYTES = 5_000_000;

// ---------------------------------------------------------------------------
// Types and small helpers
// ---------------------------------------------------------------------------

export interface Violation {
  path: string;
  line: number; // 1-based
  rule: string;
  message: string;
}

const v = (p: string, line: number, rule: string, message: string): Violation => ({
  path: p,
  line,
  rule,
  message,
});

export function splitLines(text: string): string[] {
  return text.split(/\r?\n/);
}

export function isMetadataTarget(p: string): boolean {
  return METADATA_ROOT_FILES.includes(p) || isDocsFile(p);
}

export function isDocsFile(p: string): boolean {
  return p.startsWith(DOCS_PREFIX) && p.endsWith(".md");
}

export function isLinkTarget(p: string): boolean {
  return isMetadataTarget(p) || LINK_ONLY_FILES.includes(p);
}

/** True only for real calendar dates written as YYYY-MM-DD. */
export function isValidDate(s: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < 1 || mo < 1 || mo > 12 || d < 1) return false;
  const dt = new Date(Date.UTC(2000, mo - 1, d));
  dt.setUTCFullYear(y); // Date.UTC maps years 0..99 to 1900..1999, so set it explicitly
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

export const isValidVersion = (s: string): boolean => /^v\d+\.\d+\.\d+$/.test(s);

// ---------------------------------------------------------------------------
// Code fences
// ---------------------------------------------------------------------------

export interface FenceBlock {
  open: number; // 0-based index of the opening fence line
  close: number; // 0-based index of the closing fence line, -1 when unclosed
  info: string; // first word of the info string, lower-cased
}

export interface FenceScan {
  blocks: FenceBlock[];
  /** inCode[i] is true for fence lines and for every line between them. */
  inCode: boolean[];
}

export function scanFences(lines: string[]): FenceScan {
  const inCode = new Array<boolean>(lines.length).fill(false);
  const blocks: FenceBlock[] = [];
  let i = 0;
  while (i < lines.length) {
    const m = /^\s*(`{3,}|~{3,})\s*(.*)$/.exec(lines[i]!);
    const marker = m?.[1];
    const rest = m?.[2] ?? "";
    if (!marker || (marker[0] === "`" && rest.includes("`"))) {
      i++;
      continue;
    }
    let close = -1;
    for (let j = i + 1; j < lines.length; j++) {
      const c = /^\s*(`{3,}|~{3,})\s*$/.exec(lines[j]!);
      if (c && c[1]![0] === marker[0] && c[1]!.length >= marker.length) {
        close = j;
        break;
      }
    }
    const end = close === -1 ? lines.length - 1 : close;
    for (let k = i; k <= end; k++) inCode[k] = true;
    blocks.push({ open: i, close, info: (rest.trim().split(/\s+/)[0] ?? "").toLowerCase() });
    i = end + 1;
  }
  return { blocks, inCode };
}

function findHeading(lines: string[], inCode: boolean[], re: RegExp): number {
  for (let i = 0; i < lines.length; i++) if (!inCode[i] && re.test(lines[i]!)) return i;
  return -1;
}

/** Lines [start+1, end) of a `## ` section, outside fences; end is the next `## ` heading or EOF. */
function sectionRange(lines: string[], inCode: boolean[], start: number): [number, number] {
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (!inCode[i] && /^##\s+\S/.test(lines[i]!)) {
      end = i;
      break;
    }
  }
  return [start + 1, end];
}

// ---------------------------------------------------------------------------
// DOC-01 .. DOC-08: metadata and changelog
// ---------------------------------------------------------------------------

export function lintMetadata(file: string, text: string): Violation[] {
  const out: Violation[] = [];
  const lines = splitLines(text);
  const { inCode } = scanFences(lines);

  // Metadata block
  let metaVersion: string | undefined;
  const mh = findHeading(lines, inCode, /^##\s+Metadata\s*$/);
  if (mh === -1) {
    out.push(v(file, 1, "DOC-01", "missing '## Metadata' heading"));
  } else {
    const [from, to] = sectionRange(lines, inCode, mh);
    const field = (name: string): { line: number; raw: string } | undefined => {
      for (let i = from; i < to; i++) {
        if (inCode[i]) continue;
        const m = new RegExp(`^-\\s+${name}:\\s*(.*?)\\s*$`).exec(lines[i]!);
        if (m) return { line: i + 1, raw: m[1]! };
      }
      return undefined;
    };
    const ticked = (raw: string): string | undefined => /^`(.*)`$/.exec(raw)?.[1];

    const ver = field("Version");
    if (!ver) out.push(v(file, mh + 1, "DOC-02", "missing '- Version: `vX.Y.Z`' in Metadata"));
    else {
      const val = ticked(ver.raw);
      if (val !== undefined && isValidVersion(val)) metaVersion = val;
      else out.push(v(file, ver.line, "DOC-02", "Version must be written as `vX.Y.Z` (backticks, numeric)"));
    }

    const upd = field("Last updated");
    if (!upd) out.push(v(file, mh + 1, "DOC-03", "missing '- Last updated: `YYYY-MM-DD`' in Metadata"));
    else {
      const val = ticked(upd.raw);
      if (val === undefined || !isValidDate(val))
        out.push(v(file, upd.line, "DOC-03", "Last updated must be a valid calendar date `YYYY-MM-DD` in backticks"));
    }

    const chg = field("Changeset");
    if (!chg) out.push(v(file, mh + 1, "DOC-04", "missing '- Changeset: `...`' in Metadata"));
    else {
      const val = ticked(chg.raw);
      if (val === undefined || val.trim() === "")
        out.push(v(file, chg.line, "DOC-04", "Changeset must be a non-empty value in backticks"));
      else if (Array.from(val).length > MAX_CHANGESET_LENGTH)
        out.push(
          v(file, chg.line, "DOC-04", `Changeset is ${Array.from(val).length} characters (max ${MAX_CHANGESET_LENGTH})`),
        );
    }

    const tipe = field("Tipe");
    if (tipe) {
      const val = ticked(tipe.raw);
      if (val === undefined || !TIPE_VALUES.includes(val))
        out.push(v(file, tipe.line, "DOC-08", `Tipe must be one of ${TIPE_VALUES.join(", ")} (in backticks)`));
    }
  }

  // Changelog block
  const ch = findHeading(lines, inCode, /^##\s+Changelog\s*$/);
  if (ch === -1) {
    out.push(v(file, 1, "DOC-05", "missing '## Changelog' heading outside code fences"));
    return out;
  }
  const [from, to] = sectionRange(lines, inCode, ch);
  const entries: { line: number; version: string }[] = [];
  for (let i = from; i < to; i++) {
    if (inCode[i] || !/^###\s/.test(lines[i]!)) continue;
    const m = /^###\s+(\S+)\s+-\s+(\S+)\s*$/.exec(lines[i]!);
    const date = m?.[1];
    const version = m?.[2];
    if (!date || !version || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !isValidVersion(version)) {
      out.push(v(file, i + 1, "DOC-06", "changelog entry must be '### YYYY-MM-DD - vX.Y.Z'"));
      continue;
    }
    if (!isValidDate(date)) out.push(v(file, i + 1, "DOC-06", `changelog entry date '${date}' is not a valid calendar date`));
    entries.push({ line: i + 1, version });
  }
  const firstHeading = (() => {
    for (let i = from; i < to; i++) if (!inCode[i] && /^###\s/.test(lines[i]!)) return i;
    return -1;
  })();
  if (firstHeading === -1) out.push(v(file, ch + 1, "DOC-06", "changelog has no '### YYYY-MM-DD - vX.Y.Z' entries"));
  else {
    const first = entries.find((e) => e.line === firstHeading + 1);
    if (first && metaVersion && first.version !== metaVersion)
      out.push(
        v(file, first.line, "DOC-07", `first changelog entry ${first.version} does not match Metadata Version ${metaVersion}`),
      );
  }
  return out;
}

// ---------------------------------------------------------------------------
// DOC-10: relative links
// ---------------------------------------------------------------------------

export interface Link {
  line: number; // 1-based
  target: string;
}

const stripInlineCode = (line: string): string => line.replace(/(`+)(.+?)\1/g, (s) => " ".repeat(s.length));

/** Inline `](target)` links and `[ref]: target` definitions, outside code fences and inline code. */
export function extractLinks(text: string): Link[] {
  const lines = splitLines(text);
  const { inCode } = scanFences(lines);
  const links: Link[] = [];
  lines.forEach((raw, i) => {
    if (inCode[i]) return;
    const line = stripInlineCode(raw);
    for (const m of line.matchAll(/\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/g))
      links.push({ line: i + 1, target: m[1]! });
    const def = /^\s{0,3}\[[^\]]+\]:\s*(<[^>]+>|\S+)/.exec(line);
    if (def) links.push({ line: i + 1, target: def[1]! });
  });
  return links;
}

export type Resolved =
  | { kind: "skip" }
  | { kind: "escape" }
  | { kind: "path"; path: string }; // repo-relative POSIX path, "" is the repository root

export function resolveLink(fromFile: string, rawTarget: string): Resolved {
  let t = rawTarget.trim();
  if (t.startsWith("<") && t.endsWith(">")) t = t.slice(1, -1).trim();
  if (t === "" || t.startsWith("#") || t.startsWith("//") || /^[A-Za-z][A-Za-z0-9+.-]*:/.test(t)) return { kind: "skip" };
  t = t.replace(/[#?].*$/, "");
  if (t === "") return { kind: "skip" };
  try {
    t = decodeURIComponent(t);
  } catch {
    // keep the raw text: it will simply fail to resolve
  }
  const joined = t.startsWith("/") ? t.slice(1) : path.posix.join(path.posix.dirname(fromFile), t);
  let n = path.posix.normalize(joined);
  if (n === ".." || n.startsWith("../")) return { kind: "escape" };
  if (n === ".") n = "";
  n = n.replace(/\/+$/, "");
  return { kind: "path", path: n };
}

/** Tracked files plus all their ancestor directories (a link to a directory is valid on GitHub). */
export function buildExistingSet(files: Iterable<string>): Set<string> {
  const set = new Set<string>([""]);
  for (const f of files) {
    set.add(f);
    let d = path.posix.dirname(f);
    while (d !== "." && d !== "/" && !set.has(d)) {
      set.add(d);
      d = path.posix.dirname(d);
    }
  }
  return set;
}

export function lintLinks(file: string, text: string, existing: Set<string>): Violation[] {
  const out: Violation[] = [];
  for (const l of extractLinks(text)) {
    const r = resolveLink(file, l.target);
    if (r.kind === "skip") continue;
    if (r.kind === "escape") out.push(v(file, l.line, "DOC-10", `link '${l.target}' escapes the repository`));
    else if (!existing.has(r.path)) out.push(v(file, l.line, "DOC-10", `link '${l.target}' does not resolve to an existing file`));
  }
  return out;
}

// ---------------------------------------------------------------------------
// DOC-09: README index
// ---------------------------------------------------------------------------

export function lintIndex(docsFiles: string[], indexText: string | undefined, indexFile = INDEX_FILE): Violation[] {
  if (docsFiles.length === 0) return [];
  if (indexText === undefined) return [v(indexFile, 1, "DOC-09", `${indexFile} not found, cannot verify the docs index`)];
  const linked = new Set<string>();
  for (const l of extractLinks(indexText)) {
    const r = resolveLink(indexFile, l.target);
    if (r.kind === "path") linked.add(r.path);
  }
  return docsFiles
    .filter((f) => !linked.has(f))
    .map((f) => v(f, 1, "DOC-09", `not linked from ${indexFile}`));
}

// ---------------------------------------------------------------------------
// DOC-11: local paths and machine identifiers
// ---------------------------------------------------------------------------

export function lintLocalPaths(file: string, text: string): Violation[] {
  const out: Violation[] = [];
  splitLines(text).forEach((line, i) => {
    const hit = LOCAL_PATH_PATTERNS.find((p) => p.re.test(line));
    if (hit) out.push(v(file, i + 1, "DOC-11", `local absolute path or machine identifier: ${hit.label}`));
  });
  return out;
}

// ---------------------------------------------------------------------------
// DOC-12: Mermaid diagrams need a summary sentence
// ---------------------------------------------------------------------------

const NOT_PROSE = /^(#|[-*+]\s|\d+[.)]\s|\||`{3,}|~{3,})/;

export function lintMermaid(file: string, text: string): Violation[] {
  const out: Violation[] = [];
  const lines = splitLines(text);
  for (const b of scanFences(lines).blocks) {
    if (b.info !== "mermaid") continue;
    if (b.close === -1) {
      out.push(v(file, b.open + 1, "DOC-12", "unclosed mermaid code fence"));
      continue;
    }
    let j = b.close + 1;
    while (j < lines.length && lines[j]!.trim() === "") j++;
    const next = j < lines.length ? lines[j]!.trim() : "";
    if (next === "" || NOT_PROSE.test(next))
      out.push(v(file, b.open + 1, "DOC-12", "mermaid diagram must be followed by a prose summary line"));
  }
  return out;
}

// ---------------------------------------------------------------------------
// Whole-repository lint (pure: takes file contents)
// ---------------------------------------------------------------------------

/**
 * @param texts text contents by repo-relative POSIX path (binary files omitted)
 * @param allPaths every tracked path, including binary files (defaults to the keys of `texts`)
 */
export function lintRepo(texts: Map<string, string>, allPaths: string[] = [...texts.keys()]): Violation[] {
  const existing = buildExistingSet(allPaths);
  const out: Violation[] = [];
  for (const [p, text] of texts) {
    out.push(...lintLocalPaths(p, text)); // DOC-11: every tracked text file
    if (isMetadataTarget(p)) out.push(...lintMetadata(p, text));
    if (isLinkTarget(p)) out.push(...lintLinks(p, text, existing));
    if (isMetadataTarget(p)) out.push(...lintMermaid(p, text));
  }
  out.push(
    ...lintIndex(
      allPaths.filter(isDocsFile).sort(),
      texts.get(INDEX_FILE),
    ),
  );
  return sortViolations(out);
}

export function sortViolations(vs: Violation[]): Violation[] {
  return [...vs].sort(
    (a, b) => a.path.localeCompare(b.path) || a.line - b.line || a.rule.localeCompare(b.rule) || a.message.localeCompare(b.message),
  );
}

export function formatViolation(x: Violation): string {
  return `${x.path}:${x.line} ${x.rule} ${x.message}`;
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function git(args: string[], cwd?: string): string {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

/** Tracked files, plus untracked non-ignored ones so a local run works before `git add`. */
function listFiles(root: string): string[] {
  const names = new Set<string>();
  for (const args of [["ls-files", "-z"], ["ls-files", "-z", "--others", "--exclude-standard"]])
    for (const f of git(args, root).split("\0")) if (f) names.add(f);
  return [...names].filter((f) => {
    try {
      return statSync(path.join(root, f)).isFile();
    } catch {
      return false; // deleted in the working tree
    }
  });
}

function loadTexts(root: string, files: string[]): Map<string, string> {
  const texts = new Map<string, string>();
  for (const f of files) {
    const buf = readFileSync(path.join(root, f));
    if (buf.length > MAX_FILE_BYTES || buf.subarray(0, 8000).includes(0)) continue; // binary or huge
    texts.set(f, buf.toString("utf8"));
  }
  return texts;
}

export function main(argv: string[]): number {
  if (argv.length > 0) {
    const help = argv.length === 1 && (argv[0] === "--help" || argv[0] === "-h");
    (help ? console.log : console.error)("usage: bun scripts/docs-lint.ts   (no options; checks the repository containing the cwd)");
    return help ? 0 : 2;
  }
  let root: string;
  try {
    root = git(["rev-parse", "--show-toplevel"]).trim();
  } catch {
    console.error("docs-lint: not inside a git repository");
    return 2;
  }
  const files = listFiles(root);
  const violations = lintRepo(loadTexts(root, files), files);
  for (const x of violations) console.log(formatViolation(x));
  if (violations.length > 0) {
    const n = new Set(violations.map((x) => x.path)).size;
    console.log(`docs-lint: ${violations.length} violation(s) in ${n} file(s)`);
    return 1;
  }
  console.log(`docs-lint: OK (${files.length} tracked files scanned, 0 violations)`);
  return 0;
}

if (import.meta.main) {
  try {
    process.exit(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`docs-lint: internal error: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(2);
  }
}
