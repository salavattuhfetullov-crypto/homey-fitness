import { addDays, displayDate, nextTraining, scheduledDay } from "./calendar.js";

export const awards = [
  { goal: 10, name: "Первый рубеж", image: "assets/award-10.webp", width: 780, height: 524 },
  { goal: 30, name: "Уверенный темп", image: "assets/award-30.webp", width: 900, height: 504 },
  { goal: 100, name: "Сотня тренировок", image: "assets/award-100.webp", width: 940, height: 800 },
];

const levels = [
  { at: 0, name: "Старт" },
  { at: 5, name: "Осваиваюсь" },
  { at: 10, name: "В ритме" },
  { at: 30, name: "Уверенный" },
  { at: 100, name: "Продвинутый" },
];

const numberText = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
const dateStyle = { day: "numeric", month: "long", year: "numeric" };

function validDate(key) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const date = new Date(`${key}T12:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === key;
}

function trainingWindow(date) {
  while (scheduledDay(date) === null) date = addDays(date, -1);
  return date;
}

function streakStats(dates, today) {
  // Each Mon–Tue, Wed–Thu or Fri–Sun slot can sustain the streak once.
  const completed = [...new Set(dates.map(trainingWindow))];
  let last = null;
  let length = 0;
  let best = 0;
  for (const date of completed) {
    length = last && nextTraining(addDays(last, 1)).date === date ? length + 1 : 1;
    best = Math.max(best, length);
    last = date;
  }
  const open = trainingWindow(today);
  const current = last && (last === open || nextTraining(addDays(last, 1)).date === open) ? length : 0;
  return { current, best };
}

export function achievementStats({ days, entries, today, counts, recordFor }) {
  const dates = Object.keys(entries).filter((date) => date <= today && validDate(date)).sort();
  const trainingDates = [];
  const personalBests = new Map();

  for (const date of dates) {
    const records = entries[date]?.records;
    if (!records || typeof records !== "object") continue;
    for (const day of days) {
      if (counts(day, records).complete) trainingDates.push(date);
      for (const exercise of day.exercises) {
        const { sets, weight } = recordFor(day, exercise, records);
        if (!(weight > 0) || !sets.some(Boolean)) continue;
        const previous = personalBests.get(exercise.key);
        if (!previous || weight > previous.weight) {
          personalBests.set(exercise.key, { name: exercise.name, weight, date });
        }
      }
    }
  }

  const total = trainingDates.length;
  const levelIndex = levels.findLastIndex(({ at }) => at <= total);
  return {
    total,
    trainingDates,
    streak: streakStats(trainingDates, today),
    level: { ...levels[levelIndex], number: levelIndex + 1, next: levels[levelIndex + 1] },
    records: [...personalBests.values()].sort((a, b) => b.date.localeCompare(a.date) || b.weight - a.weight),
  };
}

const awardImage = (award) => `<img src="${award.image}" alt="" width="${award.width}" height="${award.height}" loading="lazy" decoding="async">`;

function awardCard(award, stats, icon, index) {
  const earned = stats.total >= award.goal;
  const progress = Math.min(stats.total, award.goal);
  return `<button type="button" class="award-card${earned ? " is-earned" : ""}" data-award="${award.goal}" data-reveal style="--reveal-order:${index}">
    <span class="award-art">${awardImage(award)}<span class="award-pin" aria-hidden="true">${icon(earned ? "check" : "award")}</span></span>
    <span class="award-copy">
      <strong>${award.name}</strong>
      <span>${award.goal} тренировок</span>
      <span class="award-track" aria-hidden="true"><i style="--share:${progress / award.goal * 100}%"></i></span>
      <span class="award-count">${earned ? "Получена" : `${progress} / ${award.goal}`}</span>
    </span>
  </button>`;
}

export function renderAchievementTeaser(stats, icon) {
  const next = awards.find(({ goal }) => goal > stats.total) ?? awards.at(-1);
  const complete = stats.total >= next.goal;
  return `<a class="achievement-teaser" href="#achievements" data-reveal>
    <span class="teaser-photo">${awardImage(next)}</span>
    <span class="teaser-copy"><strong>Достижения и награды</strong><span>${complete ? "Собрана вся коллекция" : `${next.name} <span class="teaser-count">· ${stats.total} / ${next.goal}</span>`}</span></span>
    <span class="teaser-icon" aria-hidden="true">${icon("award")}</span>
  </a>`;
}

export function renderAchievements(stats, icon) {
  const { level, streak } = stats;
  const progress = level.next ? (stats.total - level.at) / (level.next.at - level.at) : 1;
  const showRecord = (record) => `<li class="record-row">
    <span><strong>${record.name}</strong><time datetime="${record.date}">${displayDate(record.date, dateStyle)}</time></span>
    <b>${numberText.format(record.weight)} <small>кг</small></b>
  </li>`;

  return `<section class="achievement-intro page-intro" aria-labelledby="achievements-title">
    <h1 id="achievements-title">Достижения и награды</h1>
    <p>Завершено тренировок: <strong>${stats.total}</strong></p>
  </section>
  <div class="achievement-stats">
    <section class="achievement-stat streak-stat" data-reveal aria-labelledby="streak-title">
      <div class="achievement-stat-head"><h2 id="streak-title">Серия тренировок</h2>${icon("spark")}</div>
      <strong class="achievement-number">${streak.current}</strong>
      <span class="achievement-stat-note">Лучшая серия · ${streak.best}</span>
      <details class="streak-help"><summary>Как считается серия</summary><p>Одна завершённая тренировка в каждом блоке подряд. Блоки идут пн–вт, ср–чт и пт–вс. Пока текущий блок не закончился, серия сохраняется.</p></details>
    </section>
    <section class="achievement-stat level-stat" data-reveal style="--reveal-order:1" aria-labelledby="level-title">
      <div class="achievement-stat-head"><h2 id="level-title">Уровень подготовки</h2>${icon("progress")}</div>
      <div class="level-value"><strong class="achievement-number">${level.number}</strong><b>${level.name}</b></div>
      <span class="award-track" aria-hidden="true"><i style="--share:${progress * 100}%"></i></span>
      <span class="achievement-stat-note">${level.next ? `До уровня ${level.number + 1} · <span class="teaser-count">${level.next.at - stats.total} трен.</span>` : "Максимальный уровень"}</span>
      <small class="level-caption">Уровень растёт по числу завершённых тренировок.</small>
    </section>
  </div>
  <section class="award-section" aria-labelledby="award-title">
    <header class="section-head" data-reveal><h2 id="award-title">Коллекция наград</h2><span class="section-meta">${awards.filter(({ goal }) => stats.total >= goal).length} / ${awards.length}</span></header>
    <div class="award-grid">${awards.map((award, index) => awardCard(award, stats, icon, index)).join("")}</div>
  </section>
  <section class="records-section progress-card" data-reveal aria-labelledby="records-title">
    <h2 id="records-title">Личные рекорды</h2>
    ${stats.records.length
      ? `<ol class="record-list">${stats.records.slice(0, 4).map(showRecord).join("")}</ol>${stats.records.length > 4 ? `<details class="all-records"><summary>Все рекорды · ${stats.records.length}</summary><ol class="record-list" start="5">${stats.records.slice(4).map(showRecord).join("")}</ol></details>` : ""}`
      : `<p>Введи рабочий вес и отметь подход. Здесь появится лучший вес для каждого упражнения.</p><a class="button ghost compact" href="#plan">К плану тренировок</a>`}
  </section>`;
}

export function awardDetails(award, stats) {
  const earnedDate = stats.trainingDates[award.goal - 1];
  const left = award.goal - stats.total;
  return `<figure class="award-large">${awardImage(award)}</figure>
    <p>${earnedDate ? `Награда получена ${displayDate(earnedDate, dateStyle)}.` : `До награды осталось тренировок: ${left}.`}</p>`;
}
