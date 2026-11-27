// room availability rules, shared by UI and tests
const ROOM = { id: "B-204", name: "Room B-204 (fictional)" };

const BOOKINGS = Object.freeze([
  Object.freeze({ id: "bk1", title: "Algorithms lecture", start: "2026-12-01T09:00", end: "2026-12-01T10:30" }),
  Object.freeze({ id: "bk2", title: "Club meeting", start: "2026-12-01T12:00", end: "2026-12-01T13:00" }),
  Object.freeze({ id: "bk3", title: "Lab session", start: "2026-12-01T15:00", end: "2026-12-01T16:00" }),
]);

const MAX_MIN = 120;

function validate(input, now) {
  const start = new Date(input.start);
  const dur = Number(input.duration);
  if (!input.start || isNaN(start)) return { code: "ERR_INPUT", msg: "Please choose a start date and time." };
  if (start <= now) return { code: "ERR_PAST", msg: "Start time must be in the future." };
  if (!Number.isInteger(dur) || dur <= 0 || dur > MAX_MIN)
    return { code: "ERR_DURATION", msg: `Duration must be from 1 to ${MAX_MIN} minutes.` };
  return null;
}

function check(input, bookings = BOOKINGS, now = new Date()) {
  const err = validate(input, now);
  if (err) return { available: false, reason: err.code, message: err.msg };

  if (input.blocked) return { available: false, reason: "BLOCKED", message: "Room is blocked (maintenance). Try another room." };

  const s = new Date(input.start).getTime();
  const e = s + Number(input.duration) * 60000;
  // adjacent slots are fine: end == next start is not an overlap
  const hit = bookings.find(b => s < new Date(b.end).getTime() && e > new Date(b.start).getTime());
  if (hit) return { available: false, reason: "OVERLAP", message: `Unavailable: overlaps "${hit.title}" (${hit.start.slice(11)}-${hit.end.slice(11)}).` };

  return { available: true, reason: "OK", message: "Available. The room is free for this time." };
}

if (typeof module !== "undefined") module.exports = { ROOM, BOOKINGS, MAX_MIN, validate, check };
