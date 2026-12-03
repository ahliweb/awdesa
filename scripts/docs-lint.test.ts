import { describe, expect, test } from "bun:test";
import {
  buildExistingSet,
  extractLinks,
  isValidDate,
  isValidVersion,
  lintIndex,
  lintLinks,
  lintLocalPaths,
  lintMermaid,
  lintMetadata,
  lintRepo,
  resolveLink,
  scanFences,
  splitLines,
} from "./docs-lint";

const rules = (vs: { rule: string }[]): string[] => vs.map((x) => x.rule);

const GOOD = [
  "# Title",
  "",
  "## Metadata",
  "",
  "- Version: `v1.2.3`",
  "- Last updated: `2026-12-03`",
  "- Changeset: `Initial text.`",
  "- Tipe: `referensi`",
  "",
  "## Body",
  "",
  "Text.",
  "",
  "## Changelog",
  "",
  "### 2026-12-03 - v1.2.3",
  "",
  "- first",
  "",
  "### 2026-11-01 - v1.0.0",
  "",
  "- older",
  "",
].join("\n");

// Strings that look like local paths are assembled at run time so this file itself passes DOC-11.
const HOME = "/ho" + "me/";
const USERS = "/Us" + "ers/";
const WIN = "C:" + "\\" + "Users" + "\\";
const FILE_URL = "file" + ":" + "//";

describe("isValidDate", () => {
  test("accepts real dates", () => {
    expect(isValidDate("2026-12-03")).toBe(true);
    expect(isValidDate("2024-02-29")).toBe(true);
  });
  test("rejects impossible or malformed dates", () => {
    for (const s of ["2026-02-30", "2025-02-29", "2026-13-01", "2026-00-10", "2026-12-00", "2026-1-1", "26-12-03", "2026-12-03x", ""])
      expect(isValidDate(s)).toBe(false);
  });
});

describe("isValidVersion", () => {
  test("requires v and three numeric parts", () => {
    expect(isValidVersion("v0.1.0")).toBe(true);
    for (const s of ["0.1.0", "v1.0", "v1.0.0-rc1", "v1.a.0", "V1.0.0"]) expect(isValidVersion(s)).toBe(false);
  });
});

describe("scanFences", () => {
  test("marks fence lines and contents, honours longer closing fences and tildes", () => {
    const lines = splitLines(["a", "```ts", "b", "```", "c", "~~~~", "d", "~~~", "e", "~~~~", "f"].join("\n"));
    const { inCode, blocks } = scanFences(lines);
    expect(inCode).toEqual([false, true, true, true, false, true, true, true, true, true, false]);
    expect(blocks.map((b) => [b.open, b.close, b.info])).toEqual([
      [1, 3, "ts"],
      [5, 9, ""],
    ]);
  });
  test("an unclosed fence runs to the end of the file", () => {
    const { inCode, blocks } = scanFences(["a", "```mermaid", "x"]);
    expect(inCode).toEqual([false, true, true]);
    expect(blocks[0]).toEqual({ open: 1, close: -1, info: "mermaid" });
  });
});

describe("lintMetadata", () => {
  test("a conforming document has no violations", () => {
    expect(lintMetadata("docs/x.md", GOOD)).toEqual([]);
  });
  test("DOC-01: missing Metadata heading, and a heading inside a fence does not count", () => {
    expect(rules(lintMetadata("a.md", "# T\n\n## Changelog\n\n### 2026-12-03 - v1.0.0\n"))).toEqual(["DOC-01"]);
    const fenced = GOOD.replace("## Metadata", "```\n## Metadata\n```");
    expect(rules(lintMetadata("a.md", fenced))).toContain("DOC-01");
  });
  test("DOC-02: bad or missing version", () => {
    expect(rules(lintMetadata("a.md", GOOD.replace("`v1.2.3`\n", "`1.2.3`\n")))).toContain("DOC-02");
    expect(rules(lintMetadata("a.md", GOOD.replace("- Version: `v1.2.3`\n", "")))).toContain("DOC-02");
    expect(rules(lintMetadata("a.md", GOOD.replace("- Version: `v1.2.3`", "- Version: v1.2.3")))).toContain("DOC-02");
  });
  test("DOC-03: invalid calendar date and missing field", () => {
    expect(rules(lintMetadata("a.md", GOOD.replace("`2026-12-03`", "`2026-02-30`")))).toContain("DOC-03");
    expect(rules(lintMetadata("a.md", GOOD.replace("- Last updated: `2026-12-03`\n", "")))).toContain("DOC-03");
  });
  test("DOC-04: Changeset missing, empty or longer than 300 characters", () => {
    expect(rules(lintMetadata("a.md", GOOD.replace("- Changeset: `Initial text.`\n", "")))).toContain("DOC-04");
    expect(rules(lintMetadata("a.md", GOOD.replace("`Initial text.`", "``")))).toContain("DOC-04");
    expect(rules(lintMetadata("a.md", GOOD.replace("Initial text.", "x".repeat(301))))).toContain("DOC-04");
    expect(rules(lintMetadata("a.md", GOOD.replace("Initial text.", "x".repeat(300))))).toEqual([]);
  });
  test("DOC-05: missing Changelog heading outside fences", () => {
    const noChangelog = GOOD.slice(0, GOOD.indexOf("## Changelog"));
    expect(rules(lintMetadata("a.md", noChangelog))).toEqual(["DOC-05"]);
    expect(rules(lintMetadata("a.md", noChangelog + "```\n## Changelog\n### 2026-12-03 - v1.2.3\n```\n"))).toEqual(["DOC-05"]);
  });
  test("DOC-06: malformed entry heading, invalid date, no entries", () => {
    expect(rules(lintMetadata("a.md", GOOD.replace("### 2026-11-01 - v1.0.0", "### 1 Nov 2026 - v1.0.0")))).toEqual(["DOC-06"]);
    expect(rules(lintMetadata("a.md", GOOD.replace("### 2026-11-01 - v1.0.0", "### 2026-11-31 - v1.0.0")))).toEqual(["DOC-06"]);
    expect(rules(lintMetadata("a.md", GOOD.replace("### 2026-11-01 - v1.0.0", "### 2026-11-01 - 1.0.0")))).toEqual(["DOC-06"]);
    const empty = GOOD.slice(0, GOOD.indexOf("### 2026-12-03")) + "No entries yet.\n";
    expect(rules(lintMetadata("a.md", empty))).toEqual(["DOC-06"]);
  });
  test("DOC-07: first entry must equal the Metadata version (later entries may differ)", () => {
    const bad = lintMetadata("a.md", GOOD.replace("### 2026-12-03 - v1.2.3", "### 2026-12-03 - v1.2.4"));
    expect(rules(bad)).toEqual(["DOC-07"]);
    expect(bad[0]!.line).toBe(16);
  });
  test("DOC-08: Tipe is optional but restricted", () => {
    expect(rules(lintMetadata("a.md", GOOD.replace("- Tipe: `referensi`\n", "")))).toEqual([]);
    expect(rules(lintMetadata("a.md", GOOD.replace("`referensi`", "`howto`")))).toEqual(["DOC-08"]);
    for (const t of ["tutorial", "panduan", "referensi", "penjelasan"])
      expect(lintMetadata("a.md", GOOD.replace("`referensi`", `\`${t}\``))).toEqual([]);
  });
  test("fields outside the Metadata section are ignored", () => {
    const moved = GOOD.replace("- Version: `v1.2.3`\n", "").replace("## Body", "## Body\n\n- Version: `v1.2.3`");
    expect(rules(lintMetadata("a.md", moved))).toContain("DOC-02");
  });
  test("CRLF line endings are handled", () => {
    expect(lintMetadata("a.md", GOOD.replace(/\n/g, "\r\n"))).toEqual([]);
  });
});

describe("links", () => {
  test("extractLinks skips code fences and inline code, keeps line numbers", () => {
    const text = ["[a](one.md)", "`[b](two.md)`", "```", "[c](three.md)", "```", "see [d](four.md#x \"t\") and ![i](img.png)", "[ref]: five.md"].join("\n");
    expect(extractLinks(text)).toEqual([
      { line: 1, target: "one.md" },
      { line: 6, target: "four.md#x" },
      { line: 6, target: "img.png" },
      { line: 7, target: "five.md" },
    ]);
  });
  test("resolveLink ignores external, anchor-only and mailto targets", () => {
    for (const t of ["https://example.org/a", "http://example.org", "mailto:a@example.org", "#anchor", "//cdn.example.org/x", ""])
      expect(resolveLink("docs/a.md", t)).toEqual({ kind: "skip" });
  });
  test("resolveLink resolves relative to the source file and strips anchors and queries", () => {
    expect(resolveLink("docs/adr/0001.md", "../architecture/api.md#top")).toEqual({ kind: "path", path: "docs/architecture/api.md" });
    expect(resolveLink("README.md", "./docs/status.md?x=1")).toEqual({ kind: "path", path: "docs/status.md" });
    expect(resolveLink("docs/a.md", "/LICENSE")).toEqual({ kind: "path", path: "LICENSE" });
    expect(resolveLink("docs/a.md", "<my%20file.md>")).toEqual({ kind: "path", path: "docs/my file.md" });
    expect(resolveLink("docs/a.md", "adr/")).toEqual({ kind: "path", path: "docs/adr" });
    expect(resolveLink("docs/a.md", "../../outside.md")).toEqual({ kind: "escape" });
  });
  test("lintLinks flags only broken relative links (DOC-10)", () => {
    const existing = buildExistingSet(["README.md", "docs/a.md", "docs/adr/0001.md"]);
    const text = ["[ok](a.md)", "[dir](adr)", "[ok2](adr/0001.md#h)", "[bad](missing.md)", "[ext](https://example.org/x.md)", "[out](../../x.md)"].join("\n");
    const out = lintLinks("docs/b.md", text, existing);
    expect(out.map((x) => [x.line, x.rule])).toEqual([
      [4, "DOC-10"],
      [6, "DOC-10"],
    ]);
  });
});

describe("lintIndex (DOC-09)", () => {
  test("every docs file must be linked from README.md", () => {
    const readme = "[a](docs/a.md)\n[b](./docs/sub/b.md#x)\n";
    const out = lintIndex(["docs/a.md", "docs/sub/b.md", "docs/c.md"], readme);
    expect(out.map((x) => [x.path, x.rule])).toEqual([["docs/c.md", "DOC-09"]]);
  });
  test("a link only inside a code fence does not count; missing README is reported", () => {
    expect(lintIndex(["docs/a.md"], "```\n[a](docs/a.md)\n```\n")).toHaveLength(1);
    expect(rules(lintIndex(["docs/a.md"], undefined))).toEqual(["DOC-09"]);
    expect(lintIndex([], undefined)).toEqual([]);
  });
});

describe("lintLocalPaths (DOC-11)", () => {
  test("flags each machine-specific pattern with the right line", () => {
    const text = ["clean", `a ${HOME}alice/x`, `b ${USERS}Bob/x`, `c ${WIN}Carol`, `d ${FILE_URL}tmp/x`].join("\n");
    expect(lintLocalPaths("a.md", text).map((x) => x.line)).toEqual([2, 3, 4, 5]);
  });
  test("placeholders and unrelated text are fine, and the matched text is not echoed", () => {
    expect(lintLocalPaths("a.md", `${HOME}<user>/x and ${USERS}<name> and https://example.org/`)).toEqual([]);
    const [hit] = lintLocalPaths("a.md", `${HOME}alice/secret`);
    expect(hit!.message).not.toContain("alice");
  });
});

describe("lintMermaid (DOC-12)", () => {
  const diagram = "```mermaid\nflowchart LR\n  A --> B\n```\n";
  test("prose after the closing fence passes, blank lines are skipped", () => {
    expect(lintMermaid("a.md", `${diagram}\nA leads to B.\n`)).toEqual([]);
  });
  test("heading, list, table, fence, end of file and blank-only tail fail", () => {
    for (const after of ["\n## Next\n", "\n- item\n", "\n* item\n", "\n1. item\n", "\n| a | b |\n", "\n```ts\nx\n```\n", "", "\n\n\n"])
      expect(rules(lintMermaid("a.md", diagram + after))).toEqual(["DOC-12"]);
  });
  test("reports the opening line; non-mermaid fences are ignored; unclosed fence fails", () => {
    const out = lintMermaid("a.md", `intro\n\n${diagram}\n## H\n`);
    expect(out[0]!.line).toBe(3);
    expect(lintMermaid("a.md", "```ts\nx\n```\n## H\n")).toEqual([]);
    expect(rules(lintMermaid("a.md", "```mermaid\nflowchart LR\n"))).toEqual(["DOC-12"]);
  });
  test("two diagrams are checked independently", () => {
    const text = `${diagram}\nSummary one.\n\n${diagram}\n- bad\n`;
    expect(lintMermaid("a.md", text).map((x) => x.line)).toEqual([8]);
  });
});

describe("lintRepo", () => {
  const files = new Map<string, string>([
    ["README.md", GOOD + "\n[a](docs/a.md)\n"],
    ["docs/a.md", GOOD],
    ["docs/b.md", GOOD],
    ["CHANGELOG.md", "# Changelog\n\n[x](docs/a.md) [y](nope.md)\n"],
    ["AGENTS.md", "No metadata needed here.\n"],
    [".github/PULL_REQUEST_TEMPLATE.md", "no metadata, links unchecked [x](missing.md)\n"],
    ["notes.txt", `see ${HOME}alice/x\n`],
  ]);
  test("applies each rule to the right file set", () => {
    const out = lintRepo(files, [...files.keys(), "logo.png"]);
    expect(out.map((x) => `${x.path}:${x.rule}`)).toEqual([
      "CHANGELOG.md:DOC-10",
      "docs/b.md:DOC-09",
      "notes.txt:DOC-11",
    ]);
  });
  test("binary files count for link targets but are never scanned", () => {
    const m = new Map<string, string>([
      ["README.md", GOOD + "\n![logo](logo.png)\n"],
    ]);
    expect(lintRepo(m, ["README.md", "logo.png"])).toEqual([]);
    expect(rules(lintRepo(m, ["README.md"]))).toEqual(["DOC-10"]);
  });
});
