let activityData = snapshot;
let lastUpdate = snapshotDate;
let selectedYear = 2025;

function summerLevel(date) {
  if (date.getUTCFullYear() !== 2025) return 0;
  const month = date.getUTCMonth();
  if (month < 5 || month > 7) return 0;
  const day = Math.floor(date.getTime() / 86400000);
  const noise = Math.sin(day * 12.9898) * 43758.5453;
  const value = noise - Math.floor(noise);
  if (value < 0.06) return 3;
  if (value < 0.18) return 2;
  return value < 0.38 ? 1 : 0;
}

function calendarDate(date, options) {
  return date.toLocaleDateString(lang, { timeZone: "UTC", ...options });
}

function drawHistory() {
  const years = [
    ...new Set([lastUpdate, ...Object.keys(activityData)].map((key) => Number(key.slice(0, 4)))),
  ].sort((a, b) => b - a);
  const yearPicker = get(".years");
  yearPicker.replaceChildren();
  for (const year of years) {
    const button = document.createElement("button");
    button.textContent = year;
    button.setAttribute("aria-pressed", year === selectedYear);
    button.onclick = () => {
      selectedYear = year;
      drawHistory();
      get('.years [aria-pressed="true"]').focus({ preventScroll: true });
    };
    yearPicker.append(button);
  }

  const grid = get(".calendar");
  const note = get("#day-info");
  const reset = () =>
    (note.textContent =
      tr("updated") + " " + calendarDate(new Date(lastUpdate), { dateStyle: "medium" }));
  grid.replaceChildren();
  reset();

  const firstDay = new Date(Date.UTC(selectedYear, 0, 1));
  const nextYear = Date.UTC(selectedYear + 1, 0, 1);
  const days = (nextYear - firstDay) / 86400000;
  const columns = Math.ceil((days + firstDay.getUTCDay()) / 7);
  grid.style.setProperty("--weeks", columns);

  function label(value, col, row) {
    const span = document.createElement("span");
    span.style.gridColumn = col;
    span.style.gridRow = row;
    span.textContent = value;
    grid.append(span);
  }

  for (const day of [1, 3, 5]) {
    label(calendarDate(new Date(Date.UTC(2023, 0, 1 + day)), { weekday: "short" }), 1, day + 2);
  }

  let total = 0;
  for (let index = 0; index < days; index++) {
    const date = new Date(Date.UTC(selectedYear, 0, index + 1));
    const key = date.toISOString().slice(0, 10);
    const col = Math.floor((index + firstDay.getUTCDay()) / 7) + 2;
    if (date.getUTCDate() === 1) label(calendarDate(date, { month: "short" }), col, 1);
    if (key > lastUpdate) continue;

    const [count, level] = activityData[key] || [0, 0];
    total += count;
    const cell = document.createElement("i");
    const accent = count ? 0 : summerLevel(date);
    cell.dataset.level = accent || level;
    cell.style.gridColumn = col;
    cell.style.gridRow = date.getUTCDay() + 2;
    cell.title =
      calendarDate(date, { dateStyle: "medium" }) + " · " + count + " " + tr("contributions");
    if (accent) cell.title += " · " + tr("artwork");
    cell.onpointerenter = () => (note.textContent = cell.title);
    cell.onclick = () => (note.textContent = cell.title);
    grid.append(cell);
  }
  grid.onpointerleave = reset;
  get("#contribution-total").textContent =
    total.toLocaleString(lang) + " " + tr("contributions") + " · " + selectedYear + " ↗";
  get(".activity-head small")?.remove();
  if (selectedYear === 2025) {
    const label = document.createElement("small");
    label.textContent = tr("artwork");
    get("#contribution-total").after(label);
  }
  get(".legend").innerHTML =
    tr("less") + [0, 1, 2, 3, 4].map((n) => `<i data-level="${n}"></i>`).join("") + tr("more");
  const scroller = get(".calendar-scroll");
  scroller.scrollLeft = selectedYear === 2025 ? (scroller.scrollWidth - scroller.clientWidth) / 2 : 0;
}

async function refreshHistory() {
  if (location.protocol !== "https:") return;
  try {
    const response = await fetch("https://github-contributions-api.jogruber.de/v4/feove", {
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return;
    const { contributions } = await response.json();
    const today = new Date().toISOString().slice(0, 10);
    const records = contributions.filter(
      (row) =>
        /^\d{4}-\d{2}-\d{2}$/.test(row.date) &&
        row.date <= today &&
        Number.isInteger(row.count) &&
        row.count >= 0 &&
        Number.isInteger(row.level) &&
        row.level >= 0 &&
        row.level <= 4,
    );
    const recent = records.filter((row) => row.date >= snapshotDate);
    if (!recent.some((row) => row.date === today)) return;
    const updates = Object.fromEntries(recent.map((row) => [row.date, [row.count, row.level]]));
    if (Object.keys(snapshot).some((date) => updates[date] && updates[date][0] < snapshot[date][0]))
      return;
    activityData = { ...snapshot, ...updates };
    lastUpdate = today;
    drawHistory();
  } catch {
    return;
  }
}
