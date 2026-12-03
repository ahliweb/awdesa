// DCO sign-off check (https://developercertificate.org/). Used by .github/workflows/dco.yml.
//
// Rule: every non-merge commit in a range carries a trailer line
//   Signed-off-by: Name <email>
// whose email equals the commit author email (case-insensitive).
//
// Usage:  bun scripts/dco-check.ts <base>..<head>
// Output: one line per failing commit, `SHORTSHA reason`, then a summary. Only SHAs and reasons are
//         printed, never names, emails or message text.
// Exit:   0 = all signed off, 1 = at least one commit fails, 2 = usage or git error.
//
// No dependencies; runs on Bun only.

export type CommitInfo = {
  sha: string;
  authorName: string;
  authorEmail: string;
  message: string;
};

export type Verdict = { ok: true } | { ok: false; reason: string };

const SIGNOFF = /^signed-off-by:[ \t]+(.+?)[ \t]+<([^<>\s]+)>[ \t]*$/i;

/** Parse trailer lines `Signed-off-by: Name <email>` from a commit message (subject line excluded). */
export function parseSignoffs(message: string): { name: string; email: string }[] {
  const lines = message.replace(/\r\n?/g, "\n").split("\n").slice(1);
  const found: { name: string; email: string }[] = [];
  for (const line of lines) {
    const m = SIGNOFF.exec(line);
    if (m) found.push({ name: m[1].trim(), email: m[2] });
  }
  return found;
}

/** Pure decision for one commit. */
export function checkCommit(c: Pick<CommitInfo, "authorEmail" | "message">): Verdict {
  const signoffs = parseSignoffs(c.message);
  if (signoffs.length === 0) return { ok: false, reason: "missing Signed-off-by trailer" };
  const author = c.authorEmail.trim().toLowerCase();
  if (author === "") return { ok: false, reason: "commit has no author email" };
  if (signoffs.some((s) => s.email.toLowerCase() === author)) return { ok: true };
  return { ok: false, reason: "Signed-off-by email does not match the commit author email" };
}

const SEP_FIELD = "\x1f";
const SEP_RECORD = "\x1e";
export const LOG_FORMAT = `%H${SEP_FIELD}%an${SEP_FIELD}%ae${SEP_FIELD}%B${SEP_RECORD}`;

/** Parse the output of `git log --format=LOG_FORMAT`. */
export function parseLog(out: string): CommitInfo[] {
  const commits: CommitInfo[] = [];
  for (const rec of out.split(SEP_RECORD)) {
    const text = rec.replace(/^\n+/, "");
    if (text.trim() === "") continue;
    const [sha, authorName, authorEmail, ...rest] = text.split(SEP_FIELD);
    if (!sha || rest.length === 0) throw new Error("unexpected git log output");
    commits.push({ sha, authorName, authorEmail, message: rest.join(SEP_FIELD) });
  }
  return commits;
}

/** Evaluate commits; returns one output line per failing commit. */
export function evaluate(commits: CommitInfo[]): string[] {
  const failures: string[] = [];
  for (const c of commits) {
    const v = checkCommit(c);
    if (!v.ok) failures.push(`${c.sha.slice(0, 7)} ${v.reason}`);
  }
  return failures;
}

// A revision range `a..b`; refuses anything that could be read as a git option.
const RANGE = /^[A-Za-z0-9_][A-Za-z0-9_./~^@{}-]*\.\.[A-Za-z0-9_][A-Za-z0-9_./~^@{}-]*$/;

export function isValidRange(range: string): boolean {
  return RANGE.test(range) && !range.includes("...");
}

export function main(argv: string[]): number {
  if (argv.length !== 1 || !isValidRange(argv[0])) {
    console.error("usage: bun scripts/dco-check.ts <base>..<head>");
    return 2;
  }
  const r = Bun.spawnSync(["git", "log", "--no-merges", `--format=${LOG_FORMAT}`, argv[0], "--"], {
    stdout: "pipe",
    stderr: "pipe",
  });
  if (r.exitCode !== 0) {
    console.error(`git log failed (exit ${r.exitCode}): ${r.stderr.toString().trim()}`);
    return 2;
  }
  const commits = parseLog(r.stdout.toString());
  const failures = evaluate(commits);
  for (const f of failures) console.log(f);
  console.log(
    failures.length === 0
      ? `dco: OK, ${commits.length} commit(s) signed off`
      : `dco: FAIL, ${failures.length} of ${commits.length} commit(s) not signed off correctly`,
  );
  return failures.length === 0 ? 0 : 1;
}

if (import.meta.main) {
  try {
    process.exit(main(process.argv.slice(2)));
  } catch (e) {
    console.error(`dco-check internal error: ${(e as Error).message}`);
    process.exit(2);
  }
}
