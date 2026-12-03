// SAST gate for the OpenGrep report. Used by the `sast` job in .github/workflows/security.yml.
//
// Rule: the job fails when the scan had an engine error, scanned no file, or reported an ERROR-severity
// finding that is not in the baseline. WARNING/INFO findings are printed as advisory only.
//
// Usage:  bun scripts/sast-gate.ts <opengrep-report.json> <baseline.json>
// Output: one line per finding (`BLOCK|BASELINE|ADVISORY rule path:line`), then a summary. The matched
//         source text is never printed, only rule ids, paths and line numbers.
// Exit:   0 = pass, 1 = blocking finding or scan problem, 2 = usage or unreadable input.
//
// Baseline entries are `{ "rule": "...", "path": "...", "fingerprint": "..." }`, where fingerprint is the
// sha256 of the matched lines with whitespace collapsed. A change must never add a baseline entry to pass
// its own pull request; a baseline addition is a separate, reviewed decision.
//
// No dependencies; runs on Bun only.

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export type Finding = { rule: string; path: string; line: number; severity: string; fingerprint: string };
export type BaselineEntry = { rule: string; path: string; fingerprint: string };
export type Summary = {
  scanned: number;
  fatalErrors: string[];
  blocking: Finding[];
  baselined: Finding[];
  advisory: Finding[];
};

/**
 * OpenGrep prefixes a rule id with its config directory (dots for slashes), which differs per run because
 * the upstream rules live in a temporary directory. Reduce ids to a stable form so baseline entries match:
 * upstream rules keep their path from `javascript.` / `typescript.`, local rules keep their own id.
 */
export function normalizeRule(id: string): string {
  const upstream = /\.rules\.((?:javascript|typescript)\..+)$/.exec(id);
  if (upstream) return upstream[1];
  const local = /(?:^|\.)(awdesa-[A-Za-z0-9-]+)$/.exec(id);
  if (local) return local[1];
  return id;
}

export function fingerprint(lines: string): string {
  return createHash("sha256").update(lines.replace(/\s+/g, " ").trim()).digest("hex");
}

type RawResult = {
  check_id?: unknown;
  path?: unknown;
  start?: { line?: unknown };
  extra?: { severity?: unknown; lines?: unknown };
};
type RawError = { level?: unknown; type?: unknown; message?: unknown };
type RawReport = { results?: unknown; errors?: unknown; paths?: { scanned?: unknown } };

export function parseReport(text: string): { findings: Finding[]; fatalErrors: string[]; scanned: number } {
  const report = JSON.parse(text) as RawReport;
  if (!Array.isArray(report.results)) throw new Error("report has no results array");
  const findings = (report.results as RawResult[]).map((r) => ({
    rule: normalizeRule(String(r.check_id ?? "")),
    path: String(r.path ?? ""),
    line: Number(r.start?.line ?? 0),
    severity: String(r.extra?.severity ?? "").toUpperCase(),
    fingerprint: fingerprint(String(r.extra?.lines ?? "")),
  }));
  const errors = Array.isArray(report.errors) ? (report.errors as RawError[]) : [];
  const fatalErrors = errors
    .filter((e) => String(e.level ?? "").toLowerCase() === "error")
    .map((e) => `${String(e.type ?? "error")}: ${String(e.message ?? "").split("\n")[0]}`);
  const scanned = Array.isArray(report.paths?.scanned) ? (report.paths?.scanned as unknown[]).length : 0;
  return { findings, fatalErrors, scanned };
}

export function parseBaseline(text: string): BaselineEntry[] {
  const data = JSON.parse(text) as unknown;
  if (!Array.isArray(data)) throw new Error("baseline must be a JSON array");
  return data.map((e, i) => {
    const entry = e as Partial<BaselineEntry>;
    if (typeof entry.rule !== "string" || typeof entry.path !== "string" || typeof entry.fingerprint !== "string") {
      throw new Error(`baseline entry ${i} needs string rule, path and fingerprint`);
    }
    return { rule: entry.rule, path: entry.path, fingerprint: entry.fingerprint };
  });
}

export function evaluate(
  parsed: { findings: Finding[]; fatalErrors: string[]; scanned: number },
  baseline: BaselineEntry[],
): Summary {
  const known = new Set(baseline.map((b) => `${b.rule}\u0000${b.path}\u0000${b.fingerprint}`));
  const summary: Summary = { scanned: parsed.scanned, fatalErrors: parsed.fatalErrors, blocking: [], baselined: [], advisory: [] };
  for (const f of parsed.findings) {
    if (f.severity !== "ERROR") summary.advisory.push(f);
    else if (known.has(`${f.rule}\u0000${f.path}\u0000${f.fingerprint}`)) summary.baselined.push(f);
    else summary.blocking.push(f);
  }
  return summary;
}

export function passed(s: Summary): boolean {
  return s.fatalErrors.length === 0 && s.scanned > 0 && s.blocking.length === 0;
}

if (import.meta.main) {
  const [reportPath, baselinePath] = process.argv.slice(2);
  if (!reportPath || !baselinePath) {
    console.error("usage: bun scripts/sast-gate.ts <opengrep-report.json> <baseline.json>");
    process.exit(2);
  }
  let summary: Summary;
  try {
    summary = evaluate(parseReport(readFileSync(reportPath, "utf8")), parseBaseline(readFileSync(baselinePath, "utf8")));
  } catch (error) {
    console.error(`sast-gate: unreadable input: ${(error as Error).message}`);
    process.exit(2);
  }
  for (const f of summary.blocking) console.log(`BLOCK ${f.rule} ${f.path}:${f.line}`);
  for (const f of summary.baselined) console.log(`BASELINE ${f.rule} ${f.path}:${f.line}`);
  for (const f of summary.advisory) console.log(`ADVISORY ${f.severity} ${f.rule} ${f.path}:${f.line}`);
  for (const e of summary.fatalErrors) console.log(`ENGINE-ERROR ${e}`);
  if (summary.scanned === 0) console.log("NO-FILES opengrep scanned 0 files (scope or rules misconfigured)");
  console.log(
    `sast-gate: ${summary.scanned} files scanned, ${summary.blocking.length} blocking, ` +
      `${summary.baselined.length} baselined, ${summary.advisory.length} advisory, ${summary.fatalErrors.length} engine errors`,
  );
  process.exit(passed(summary) ? 0 : 1);
}
