# Background-agent task (hypothetical) - Issue #2

This is a plan only. No background agent was run. The same work was done by hand in PR #3.

## Task text for the agent

> Repository: `nurzhan2/Software-Engineering`. Issue #2: add a regression test for a 121-minute request.
> Work on a new branch `agent/test-121-min` from `main`. Do not touch `main`.
> Add test cases to `tests/rules.test.js` for duration 0, 120 and 121 minutes. For 121 check reason `ERR_DURATION`
> and that the message contains `121` and `120`. Also retest overlap, blocked room and adjacent interval.
> Use only the fictional bookings that already exist. Do not change `src/` or booking data.
> Run `npm test`. Return: the diff, full test output, and a draft pull request linked to #2.
> If a test fails, stop and report. Do not "fix" the app code.

## Boundaries

| Item | Allowed | Forbidden |
|---|---|---|
| Files | read: whole repo; write: `tests/rules.test.js` only | `src/`, `lowcode/`, `.github/`, `README.md`, any data |
| Commands | `git` (branch, add, commit, push to own branch), `node`, `npm test` | `npm install` of new packages, `curl`/network calls, `git push` to `main`, force push |
| Runtime | isolated cloud sandbox, Node 18+, no internet except GitHub | user PC, production, other repos |
| Time / size | max 15 min, max ~50 changed lines | big refactors |
| Secrets | none given to the agent | `.env`, tokens, deploy keys, production URLs |
| Output | branch + diff + test log + draft PR | merge, deploy, closing issues, changing settings |

## What the agent must return
1. Branch name and commit IDs
2. `git diff main...agent/test-121-min`
3. Full `npm test` output (pass/fail count)
4. Draft PR text: problem, changed files, test evidence, risks

## Human approval gate
1. A teammate reads the diff and the test log (not only the agent summary).
2. Reviewer runs `npm test` locally and sees the same result.
3. Checklist: only test file changed, no secrets, no unrelated edits, new test fails on old code / passes on fixed code.
4. Teammate approves in GitHub. The agent cannot approve its own PR.
5. Merge by a human only after approval and green tests.

## Rollback
- Before merge: close the PR and delete branch `agent/test-121-min`. `main` is not changed.
- After merge: `git revert <merge-commit>` in a new PR, review it, merge. No force push, no history rewrite.
- Record what went wrong in the issue.
