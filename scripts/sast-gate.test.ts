import { describe, expect, test } from "bun:test";
import { evaluate, fingerprint, normalizeRule, parseBaseline, parseReport, passed } from "./sast-gate";

const report = (results: unknown[], extra: Record<string, unknown> = {}) =>
  JSON.stringify({ results, errors: [], paths: { scanned: ["scripts/a.ts", "scripts/b.ts"] }, ...extra });

const hit = (severity: string, lines = "exec(cmd)") => ({
  check_id: "rule.x",
  path: "scripts/a.ts",
  start: { line: 3 },
  extra: { severity, lines },
});

describe("sast-gate", () => {
  test("clean report passes", () => {
    const s = evaluate(parseReport(report([])), []);
    expect(passed(s)).toBe(true);
    expect(s.scanned).toBe(2);
  });

  test("ERROR finding outside the baseline blocks", () => {
    const s = evaluate(parseReport(report([hit("ERROR")])), []);
    expect(s.blocking).toHaveLength(1);
    expect(passed(s)).toBe(false);
  });

  test("ERROR finding in the baseline does not block; whitespace changes keep the fingerprint", () => {
    const baseline = [{ rule: "rule.x", path: "scripts/a.ts", fingerprint: fingerprint("exec(cmd)") }];
    const s = evaluate(parseReport(report([hit("ERROR", "  exec(cmd)\n")])), baseline);
    expect(s.baselined).toHaveLength(1);
    expect(passed(s)).toBe(true);
  });

  test("baseline entry for another path does not match", () => {
    const baseline = [{ rule: "rule.x", path: "scripts/other.ts", fingerprint: fingerprint("exec(cmd)") }];
    expect(passed(evaluate(parseReport(report([hit("ERROR")])), baseline))).toBe(false);
  });

  test("WARNING and INFO are advisory only", () => {
    const s = evaluate(parseReport(report([hit("WARNING"), hit("INFO")])), []);
    expect(s.advisory).toHaveLength(2);
    expect(passed(s)).toBe(true);
  });

  test("engine error fails, warning-level error does not", () => {
    const errs = [{ level: "error", type: "Fatal", message: "boom\ndetail" }, { level: "warn", type: "Syntax", message: "x" }];
    const s = evaluate(parseReport(report([], { errors: errs })), []);
    expect(s.fatalErrors).toEqual(["Fatal: boom"]);
    expect(passed(s)).toBe(false);
  });

  test("zero scanned files fails", () => {
    const s = evaluate(parseReport(report([], { paths: { scanned: [] } })), []);
    expect(passed(s)).toBe(false);
  });

  test("malformed report and baseline are rejected", () => {
    expect(() => parseReport("{}")).toThrow();
    expect(() => parseBaseline("{}")).toThrow();
    expect(() => parseBaseline('[{"rule":"a"}]')).toThrow();
    expect(parseBaseline("[]")).toEqual([]);
  });

  test("rule ids are normalised independent of the temporary rules directory", () => {
    expect(normalizeRule("tmp.tmp.AbC123.rules.javascript.lang.security.audit.detect-non-literal-regexp")).toBe(
      "javascript.lang.security.audit.detect-non-literal-regexp",
    );
    expect(normalizeRule("home.x.og.rules.typescript.react.security.foo")).toBe("typescript.react.security.foo");
    expect(normalizeRule("github.opengrep.rules.awdesa-spawn-shell-true")).toBe("awdesa-spawn-shell-true");
    expect(normalizeRule("plain-id")).toBe("plain-id");
  });
});
