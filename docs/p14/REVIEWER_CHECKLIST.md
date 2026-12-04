# Checklist for the human reviewer (PR #3)

Reviewer = teammate, not the author.

1. Read issues #1 and #2 (acceptance criteria).
2. Read the diff: `src/rules.js` (lines 17-21) and `tests/rules.test.js`.
3. Pull the branch and run tests:
   ```
   git fetch origin
   git checkout fix/duration-feedback
   npm test
   ```
   Expected: `18/18 passed`.
4. Open `src/index.html`, date 2026-12-15 13:30, duration 121 -> "Duration is too long: 121 minutes. Maximum is 120 minutes."
5. Check: booking logic not changed, `BOOKINGS` not changed, no secrets, no unrelated files.
6. Leave at least 2 real comments or questions in "Files changed".
7. Submit review: Approve / Request changes / Comment, with a reason.

Only after approval + green tests the PR can be merged.
