// Appsmith JSObject1 — as deployed in "Smart Campus Low-code"
// widgets: Input1 (start, "YYYY-MM-DD HH:mm"), Input2 (duration), Switch1 (blocked),
// Button1 onClick -> JSObject1.run(), Text1 shows appsmith.store.res, Text1Copy lists bookings
export default {
bookings: [
{ id: "bk1", title: "Algorithms lecture", start: "2026-12-01T09:00", end: "2026-12-01T10:30" },
{ id: "bk2", title: "Club meeting", start: "2026-12-01T12:00", end: "2026-12-01T13:00" },
{ id: "bk3", title: "Lab session", start: "2026-12-01T15:00", end: "2026-12-01T16:00" }
],
run() {
const raw = (Input1.text || "").trim().replace(" ", "T");
const start = new Date(raw);
const dur = Number(Input2.text);
let res;
if (!raw || isNaN(start)) res = { ok: false, code: "ERR_INPUT", msg: "Please enter start as YYYY-MM-DD HH:mm." };
else if (start <= new Date()) res = { ok: false, code: "ERR_PAST", msg: "Start time must be in the future." };
else if (!Number.isInteger(dur) || dur <= 0 || dur > 120) res = { ok: false, code: "ERR_DURATION", msg: "Duration must be from 1 to 120 minutes." };
else if (Switch1.isSwitchedOn) res = { ok: false, code: "BLOCKED", msg: "Room is blocked (maintenance)." };
else {
const s = start.getTime(), e = s + dur * 60000;
const hit = this.bookings.find(b => s < new Date(b.end).getTime() && e > new Date(b.start).getTime());
res = hit ? { ok: false, code: "OVERLAP", msg: "Unavailable: overlaps " + hit.title } : { ok: true, code: "OK", msg: "Available. The room is free for this time." };
}
storeValue("res", res, false);
return res;
}
}
