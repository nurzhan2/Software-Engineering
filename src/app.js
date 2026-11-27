const form = document.getElementById("form");
const out = document.getElementById("result");
const list = document.getElementById("bookings");

list.innerHTML = "";
BOOKINGS.forEach(b => {
  const li = document.createElement("li");
  li.textContent = `${b.start.replace("T", " ")} – ${b.end.slice(11)}  ${b.title}`;
  list.appendChild(li);
});

form.addEventListener("submit", ev => {
  ev.preventDefault();
  const res = check({
    start: form.start.value,
    duration: form.duration.value === "" ? NaN : Number(form.duration.value),
    blocked: form.blocked.checked,
  });
  out.className = "result " + (res.available ? "ok" : res.reason.startsWith("ERR") ? "err" : "no");
  out.textContent = ""; // textContent only, no innerHTML -> no XSS
  const h = document.createElement("strong");
  h.textContent = res.available ? "Available" : res.reason.startsWith("ERR") ? "Input error" : "Unavailable";
  const p = document.createElement("p");
  p.textContent = res.message;
  const c = document.createElement("small");
  c.textContent = "reason: " + res.reason;
  out.append(h, p, c);
});
