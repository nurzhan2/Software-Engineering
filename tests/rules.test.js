const { BOOKINGS, check } = require("../src/rules.js");

const now = new Date("2026-11-27T16:00");
const before = JSON.stringify(BOOKINGS);

const cases = [
  ["T1", "valid free interval", { start: "2026-12-01T13:30", duration: 60, blocked: false }, "OK"],
  ["T2", "overlap with booking", { start: "2026-12-01T10:00", duration: 60, blocked: false }, "OVERLAP"],
  ["T3", "blocked room", { start: "2026-12-01T13:30", duration: 60, blocked: true }, "BLOCKED"],
  ["T4", "duration = 0", { start: "2026-12-01T13:30", duration: 0, blocked: false }, "ERR_DURATION"],
  ["T5", "duration = 121", { start: "2026-12-01T13:30", duration: 121, blocked: false }, "ERR_DURATION"],
  ["T6", "past start time", { start: "2026-11-20T10:00", duration: 30, blocked: false }, "ERR_PAST"],
  ["T7", "adjacent 10:30-11:30", { start: "2026-12-01T10:30", duration: 60, blocked: false }, "OK"],
];

let pass = 0;
for (const [id, name, input, want] of cases) {
  const got = check(input, BOOKINGS, now);
  const ok = got.reason === want;
  pass += ok;
  console.log(`${ok ? "PASS" : "FAIL"}  ${id}  ${name.padEnd(24)} expected=${want.padEnd(12)} got=${got.reason}  "${got.message}"`);
}
const same = JSON.stringify(BOOKINGS) === before;
pass += same;
console.log(`${same ? "PASS" : "FAIL"}  T8  bookings unchanged      expected=unchanged    got=${same ? "unchanged" : "CHANGED"}`);
console.log(`\n${pass}/8 passed`);
process.exit(pass === 8 ? 0 : 1);
