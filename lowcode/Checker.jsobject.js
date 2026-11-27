// Appsmith JS Object "Checker" — paste into Queries/JS -> + New JS Object
export default {
  bookings: [
    { id: "bk1", title: "Algorithms lecture", start: "2026-12-01T09:00", end: "2026-12-01T10:30" },
    { id: "bk2", title: "Club meeting", start: "2026-12-01T12:00", end: "2026-12-01T13:00" },
    { id: "bk3", title: "Lab session", start: "2026-12-01T15:00", end: "2026-12-01T16:00" },
  ],

  run() {
    const start = new Date(StartPicker.selectedDate);
    const dur = Number(DurationInput.text);
    let res;
    if (!StartPicker.selectedDate || isNaN(start)) res = { ok: false, code: "ERR_INPUT", msg: "Please choose a start date and time." };
    else if (start <= new Date()) res = { ok: false, code: "ERR_PAST", msg: "Start time must be in the future." };
    else if (!Number.isInteger(dur) || dur <= 0 || dur > 120) res = { ok: false, code: "ERR_DURATION", msg: "Duration must be from 1 to 120 minutes." };
    else if (BlockedSwitch.isSwitchedOn) res = { ok: false, code: "BLOCKED", msg: "Room is blocked (maintenance)." };
    else {
      const s = start.getTime(), e = s + dur * 60000;
      const hit = this.bookings.find(b => s < new Date(b.end).getTime() && e > new Date(b.start).getTime());
      res = hit
        ? { ok: false, code: "OVERLAP", msg: "Unavailable: overlaps " + hit.title }
        : { ok: true, code: "OK", msg: "Available. The room is free for this time." };
    }
    storeValue("res", res, false);
    return res;
  },
};
