const numberText = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
const changeText = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2, signDisplay: "exceptZero" });
const shortDate = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[character]));
const recordsText = (count) => `${count} ${count % 10 >= 2 && count % 10 <= 4 && !(count % 100 >= 12 && count % 100 <= 14) ? "записи" : "записей"}`;

function dateStamp(key) {
  if (typeof key !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const stamp = Date.parse(`${key}T12:00:00Z`);
  return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === key ? stamp : null;
}

/** A series belongs to a specific exercise in one programmed day. */
export function weightSeries(days, entries, today) {
  if (dateStamp(today) === null) return [];
  const dates = Object.keys(entries ?? {}).filter((date) => date <= today && dateStamp(date) !== null).sort();
  return days.flatMap((day) => day.exercises.flatMap((exercise) => {
    const key = `${day.id}-${exercise.key}`;
    const points = dates.flatMap((date) => {
      const weight = entries[date]?.records?.[key]?.weight;
      return typeof weight === "number" && Number.isFinite(weight) && weight >= 0 ? [{ date, weight }] : [];
    }).slice(-8);
    return points.length < 2 ? [] : [{
      key,
      label: exercise.name,
      dayLabel: `День ${day.code ?? String(day.id).padStart(2, "0")} · ${day.title}`,
      points,
    }];
  })).sort((first, second) => second.points.at(-1).date.localeCompare(first.points.at(-1).date));
}

function sparkline(series) {
  const points = series.points;
  const firstDate = dateStamp(points[0].date);
  const lastDate = dateStamp(points.at(-1).date);
  const minWeight = Math.min(...points.map((point) => point.weight));
  const maxWeight = Math.max(...points.map((point) => point.weight));
  // Normalize before adding visual padding so all finite numeric weights remain safe.
  const scale = Math.max(maxWeight, 1);
  const low = minWeight / scale;
  const high = maxWeight / scale;
  const padding = Math.max((high - low) * .16, .04);
  const span = high - low + padding * 2;
  const x = (date) => 78 + (dateStamp(date) - firstDate) / (lastDate - firstDate) * 538;
  const y = (weight) => 22 + (high + padding - weight / scale) / span * 118;
  const coordinate = (value) => value.toFixed(2);
  const path = points.map((point, index) => `${index ? "L" : "M"}${coordinate(x(point.date))} ${coordinate(y(point.weight))}`).join(" ");
  const area = `${path} L616 146 L78 146 Z`;
  const gridWeights = minWeight === maxWeight ? [minWeight] : [maxWeight, minWeight];
  const description = `${series.dayLabel}. ${recordsText(points.length)} с ${fullDate.format(firstDate)} по ${fullDate.format(lastDate)}. `
    + `Первый рабочий вес ${numberText.format(points[0].weight)} кг, последний ${numberText.format(points.at(-1).weight)} кг.`;
  return `<svg class="weight-sparkline" viewBox="0 0 640 180" role="img" aria-labelledby="weight-chart-title weight-chart-description" focusable="false">
    <title id="weight-chart-title">Рабочий вес: ${escapeHTML(series.label)}</title>
    <desc id="weight-chart-description">${escapeHTML(description)}</desc>
    <defs><linearGradient id="weight-trend-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffaad5" stop-opacity=".2"/><stop offset="1" stop-color="#ffaad5" stop-opacity="0"/></linearGradient></defs>
    ${gridWeights.map((weight) => `<path class="chart-grid" d="M78 ${coordinate(y(weight))}H616" fill="none" stroke="currentColor" stroke-opacity=".14"/>
      <text class="chart-axis-label" x="66" y="${coordinate(y(weight) + 4)}" text-anchor="end" fill="#c5adba" font-size="12">${escapeHTML(numberText.format(weight))}</text>`).join("")}
    <path class="chart-area" d="${area}" fill="url(#weight-trend-fill)"/>
    <path class="chart-line" d="${path}" fill="none" stroke="#ffaad5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    ${points.map((point) => `<circle class="chart-dot" cx="${coordinate(x(point.date))}" cy="${coordinate(y(point.weight))}" r="4.5" fill="#ffaad5" stroke="#160e14" stroke-width="2"><title>${escapeHTML(fullDate.format(dateStamp(point.date)))} — ${escapeHTML(numberText.format(point.weight))} кг</title></circle>`).join("")}
    <text class="chart-date-label" x="78" y="171" fill="#c5adba" font-size="12">${escapeHTML(shortDate.format(firstDate))}</text>
    <text class="chart-date-label" x="616" y="171" text-anchor="end" fill="#c5adba" font-size="12">${escapeHTML(shortDate.format(lastDate))}</text>
  </svg>`;
}

export function renderWeightTrends(series, selectedKey) {
  if (!series.length) {
    return `<section class="progress-card weight-trends weight-chart-empty" id="weight-chart" aria-labelledby="weight-trends-title">
      <span class="eyebrow">Рабочие веса</span><h2 id="weight-trends-title">Сначала — две записи</h2>
      <p>Запиши вес одного упражнения в два разных дня. Здесь появится график, чтобы сравнивать свои занятия.</p>
      <a class="button ghost compact" href="#plan">Выбрать тренировку</a>
    </section>`;
  }
  const selected = series.find(({ key }) => key === selectedKey) ?? series[0];
  const points = selected.points;
  const last = points.at(-1);
  const difference = last.weight - points[0].weight;
  return `<section class="progress-card weight-trends" id="weight-chart" aria-labelledby="weight-trends-title">
    <header class="trend-heading">
      <div><span class="eyebrow">Рабочие веса</span><h2 id="weight-trends-title">Динамика рабочего веса</h2></div>
      <label class="trend-picker" for="trend-exercise"><span>Упражнение</span><select id="trend-exercise" name="trend-exercise">${series.map((item) => `<option value="${escapeHTML(item.key)}"${item.key === selected.key ? " selected" : ""}>${escapeHTML(item.label)} · ${escapeHTML(item.dayLabel)}</option>`).join("")}</select></label>
    </header>
    <article class="trend-card">
      <h3>${escapeHTML(selected.label)}</h3><p class="trend-day">${escapeHTML(selected.dayLabel)}</p>
      <div class="trend-values">
        <div><span>Последний вес</span><strong>${escapeHTML(numberText.format(last.weight))} <small>кг</small></strong></div>
        <div><span>За ${recordsText(points.length)}</span><strong>${escapeHTML(changeText.format(difference))} <small>кг</small></strong></div>
      </div>
      ${sparkline(selected)}
      <details class="trend-records"><summary>Записи для графика</summary><ul>${points.map((point) => `<li><time datetime="${point.date}">${escapeHTML(fullDate.format(dateStamp(point.date)))}</time><strong>${escapeHTML(numberText.format(point.weight))} кг</strong></li>`).join("")}</ul></details>
    </article>
  </section>`;
}
