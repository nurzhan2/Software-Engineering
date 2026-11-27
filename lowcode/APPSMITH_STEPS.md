# Low-code track — Appsmith (free cloud plan)

1. app.appsmith.com -> New app "Smart Campus Low-code".
2. Drag widgets:
   - DatePicker  -> name `StartPicker`, Date format with time (YYYY-MM-DD HH:mm), "Time precision: minute"
   - Input (Number) -> name `DurationInput`, label "Duration (min)"
   - Switch -> name `BlockedSwitch`, label "Room is blocked"
   - Button -> label "Check availability", onClick: `{{Checker.run()}}`
   - Text -> name `ResultText`, text: `{{appsmith.store.res ? (appsmith.store.res.ok ? "Available" : "Unavailable / error") + " — " + appsmith.store.res.msg + " [" + appsmith.store.res.code + "]" : "Press the button"}}`
   - Table -> Table data: `{{Checker.bookings}}` (read-only, no edit columns)
3. Queries/JS -> New JS Object -> rename `Checker` -> paste Checker.jsobject.js.
4. Deploy -> Share -> "Make application public" -> copy link for the report.
5. Run T1–T8 with the same inputs as the code-based table; screenshot each result.

Note: T6 uses the real clock (no injected "now"), T8 = check the table did not change after all runs.
