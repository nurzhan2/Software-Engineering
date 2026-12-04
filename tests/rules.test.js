const { BOOKINGS, check } = require("../src/rules.js");

const now = new Date("2026-11-27T16:00");
const before = JSON.stringify(BOOKINGS);
const free = "2026-12-01T13:30";

// [id, name, input, reason, optional regex the message must match]
const cases = [
  ["T1", "valid free interval", { start: free, duration: 60, blocked: false }, "OK"],
  ["T2", "overlap with booking", { start: "2026-12-01T10:00", duration: 60, blocked: false }, "OVERLAP"],
  ["T3", "blocked room", { start: free, duration: 60, blocked: true }, "BLOCKED"],
  ["T4", "duration = 0", { start: free, duration: 0, blocked: false }, "ERR_DURATION"],
  ["T5", "duration = 121", { start: free, duration: 121, blocked: false }, "ERR_DURATION"],
  ["T6", "past start time", { start: "2026-11-20T10:00", duration: 30, blocked: false }, "ERR_PAST"],
  ["T7", "adjacent 10:30-11:30", { start: "2026-12-01T10:30", duration: 60, blocked: false }, "OK"],
  // regression for issue #1 / #2
  ["T9", "121 min names value+max", { start: free, duration: 121, blocked: false }, "ERR_DURATION", /too long: 121 minutes.*1 to 120/],
  ["T10", "0 min says minimum 1", { start: free, duration: 0, blocked: false }, "ERR_DURATION", /at least 1 minute/],
  ["T11", "90 min normal request", { start: free, duration: 90, blocked: false }, "OK"],
  ["T12", "120 min boundary (free day)", { start: "2026-12-15T09:00", duration: 120, blocked: false }, "OK"],
  ["T13", "121 + blocked -> duration", { start: free, duration: 121, blocked: true }, "ERR_DURATION", /too long: 121/],
  ["T14", "overlap retest 11:59-12:30", { start: "2026-12-01T11:59", duration: 31, blocked: false }, "OVERLAP"],
  ["T15", "adjacent before 11:00-12:00", { start: "2026-12-01T11:00", duration: 60, blocked: false }, "OK"],
  ["T16", "negative -5 min", { start: free, duration: -5, blocked: false }, "ERR_DURATION", /at least 1 minute/],
  ["T17", "not whole 90.5 min", { start: free, duration: 90.5, blocked: false }, "ERR_DURATION", /whole number of minutes from 1 to 120/],
  ["T18", "adjacent after 16:00-17:00", { start: "2026-12-01T16:00", duration: 60, blocked: false }, "OK"],
  ["T19", "MAX_SAFE_INTEGER min", { start: free, duration: Number.MAX_SAFE_INTEGER, blocked: false }, "ERR_DURATION", /too long/],
  ["T20", "huge 1e21 min", { start: free, duration: 1e21, blocked: false }, "ERR_DURATION", /too long/],
];

let pass = 0;
const total = cases.length + 1;
for (const [id, name, input, want, re] of cases) {
  const got = check(input, BOOKINGS, now);
  const ok = got.reason === want && (!re || re.test(got.message));
  pass += ok;
  console.log(`${ok ? "PASS" : "FAIL"}  ${id.padEnd(3)}  ${name.padEnd(28)} expected=${want.padEnd(12)} got=${got.reason.padEnd(12)} "${got.message}"`);
}
const same = JSON.stringify(BOOKINGS) === before;
pass += same;
console.log(`${same ? "PASS" : "FAIL"}  T8   bookings unchanged           expected=unchanged    got=${same ? "unchanged" : "CHANGED"}`);
console.log(`\n${pass}/${total} passed`);
process.exit(pass === total ? 0 : 1);
