# AI review log - PR #3

- Tool: Claude (Anthropic), model Claude Opus 5.5 (`claude-opus-5-5`), in the Claude app
- Mode: read-only. Input = diff `main...fix/duration-feedback` at commit `810b763` + issues #1, #2.
  The AI did not push, approve or merge anything.
- Roles: security reviewer, performance reviewer, test reviewer.
- Every claim was checked by hand: by reading the line or by running code (`node -e ...`, `npm test`).

Status: **confirmed** = reproduced / seen in code, **unverified** = could not prove yet, **unsupported** = check showed the claim is wrong.

| # | Role | File:line | Finding | Severity | Check done | Status |
|---|---|---|---|---|---|---|
| S1 | Security | src/rules.js:21, src/app.js:24 | Message now contains user value `${dur}`. Could this be XSS? | - | `dur` passed `Number.isInteger`, so only digits. UI writes message with `textContent` (app.js:24), not innerHTML | unsupported (no risk) |
| S2 | Security | .gitignore | No secrets in diff; `.env`, keys, node_modules are ignored | info | `git check-ignore -v .env` -> ignored; diff has no tokens | confirmed |
| P1 | Performance | src/rules.js:17-21 | Template string on every call is a slowdown | low | 3 simple ifs, one string only on error path; overlap loop (O(n)) not changed | unsupported |
| P2 | Performance | src/rules.js | No extra work for valid requests | info | Valid path does same 3 comparisons as before | confirmed |
| T1 | Tests | tests/rules.test.js | No test for negative duration (-5) | low | run: -5 -> ERR_DURATION "at least 1 minute" (works, but not covered) | confirmed |
| T2 | Tests | tests/rules.test.js | No test for non-integer (90.5) - new message branch line 17-18 not covered | medium | run: 90.5 -> "Enter the duration in whole minutes (1-120)." Not covered by any test | confirmed |
| T3 | Tests | tests/rules.test.js:20 | T12 "120 min boundary" uses 16:00, right after Lab 15:00-16:00. Test checks two things at once (boundary + adjacency) | low | read code; if adjacency breaks, T12 fails for wrong reason | confirmed |
| T4 | Tests | src/rules.js:4-8 | Fictional bookings are on 2026-12-01, already past on real clock -> live UI can never show OVERLAP for them | medium | run with real clock: 2026-12-01T13:30 -> ERR_PAST. Tests pass only because `now` is fixed | confirmed (out of scope -> new issue) |
| T5 | Tests | src/rules.js:21 | Huge value prints as `1e+21 minutes` | low | run: 1e21 -> "Duration is too long: 1e+21 minutes" | confirmed, accepted (UI input is a normal number field) |
| T6 | Tests | src/rules.js | 121 + blocked room should say BLOCKED, not ERR_DURATION | - | old `main` also returns ERR_DURATION first (validation before blocked); ACs do not define order; behaviour unchanged | unsupported |

## Combined result
- 0 security problems, 0 performance problems.
- Test gaps T1, T2, T3 -> fixed in this PR (new tests T16, T17, T12 moved to free day).
- T4 -> separate issue (do not change booking data in this PR).
- T5 accepted, T6 rejected with evidence.
- AI review is advisory only. Merge needs human approval.
