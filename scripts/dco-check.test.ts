import { describe, expect, test } from "bun:test";
import { checkCommit, evaluate, isValidRange, LOG_FORMAT, parseLog, parseSignoffs } from "./dco-check";

const msg = (...lines: string[]): string => lines.join("\n");
const ok = (authorEmail: string, message: string): boolean => checkCommit({ authorEmail, message }).ok;

describe("parseSignoffs", () => {
  test("reads a trailer", () => {
    expect(parseSignoffs(msg("feat: x", "", "Signed-off-by: A B <a@x.org>"))).toEqual([{ name: "A B", email: "a@x.org" }]);
  });
  test("ignores the subject line", () => {
    expect(parseSignoffs("Signed-off-by: A <a@x.org>")).toEqual([]);
  });
  test("handles CRLF and trailing spaces", () => {
    expect(parseSignoffs("s\r\n\r\nSigned-off-by: A <a@x.org>  \r\n")).toHaveLength(1);
  });
  test("rejects malformed trailers", () => {
    expect(parseSignoffs(msg("s", "", "Signed-off-by: <a@x.org>"))).toEqual([]);
    expect(parseSignoffs(msg("s", "", "Signed-off-by: A a@x.org"))).toEqual([]);
    expect(parseSignoffs(msg("s", "", "Signed-off-by: A <>"))).toEqual([]);
    expect(parseSignoffs(msg("s", "", "  Signed-off-by: A <a@x.org>"))).toEqual([]);
  });
});

describe("checkCommit", () => {
  test("passes when the sign-off email equals the author email", () => {
    expect(ok("a@x.org", msg("s", "", "Signed-off-by: A <a@x.org>"))).toBe(true);
  });
  test("compares emails case-insensitively", () => {
    expect(ok("A@X.org", msg("s", "", "Signed-off-by: A <a@x.ORG>"))).toBe(true);
  });
  test("the sign-off name may differ from the author name", () => {
    expect(ok("a@x.org", msg("s", "", "Signed-off-by: Someone Else <a@x.org>"))).toBe(true);
  });
  test("fails without a trailer", () => {
    const v = checkCommit({ authorEmail: "a@x.org", message: "s\n\nbody" });
    expect(v).toEqual({ ok: false, reason: "missing Signed-off-by trailer" });
  });
  test("fails when only another person signed off", () => {
    const v = checkCommit({ authorEmail: "a@x.org", message: msg("s", "", "Signed-off-by: B <b@x.org>") });
    expect(v.ok).toBe(false);
  });
  test("passes when one of several sign-offs matches", () => {
    expect(ok("a@x.org", msg("s", "", "Signed-off-by: B <b@x.org>", "Signed-off-by: A <a@x.org>"))).toBe(true);
  });
  test("a Co-authored-by line is not a sign-off", () => {
    expect(ok("a@x.org", msg("s", "", "Co-Authored-By: A <a@x.org>"))).toBe(false);
  });
  test("fails on an empty author email", () => {
    expect(ok("", msg("s", "", "Signed-off-by: A <a@x.org>"))).toBe(false);
  });
});

describe("parseLog and evaluate", () => {
  const rec = (sha: string, email: string, message: string): string => `${sha}\x1fN\x1f${email}\x1f${message}\x1e\n`;
  test("lists only failing commits, by short SHA", () => {
    const out =
      rec("a".repeat(40), "a@x.org", "s\n\nSigned-off-by: A <a@x.org>\n") +
      rec("b".repeat(40), "b@x.org", "s\n\nno trailer\n");
    const commits = parseLog(out);
    expect(commits).toHaveLength(2);
    expect(evaluate(commits)).toEqual(["bbbbbbb missing Signed-off-by trailer"]);
  });
  test("empty log is an empty list", () => {
    expect(parseLog("")).toEqual([]);
  });
  test("garbage output throws", () => {
    expect(() => parseLog("garbage\x1e")).toThrow();
  });
  test("format string uses the separators the parser expects", () => {
    expect(LOG_FORMAT).toContain("%H");
    expect(LOG_FORMAT.endsWith("\x1e")).toBe(true);
  });
});

describe("isValidRange", () => {
  test("accepts sha ranges and refs", () => {
    expect(isValidRange(`${"a".repeat(40)}..${"b".repeat(40)}`)).toBe(true);
    expect(isValidRange("origin/main~5..origin/main")).toBe(true);
  });
  test("rejects options, three-dot and malformed input", () => {
    expect(isValidRange("--all")).toBe(false);
    expect(isValidRange("--output=x..y")).toBe(false);
    expect(isValidRange("a...b")).toBe(false);
    expect(isValidRange("a")).toBe(false);
    expect(isValidRange("a..b; rm -rf")).toBe(false);
    expect(isValidRange("")).toBe(false);
  });
});
