import { weightSeries, renderWeightTrends } from "./charts.js?v=homey-3";
import { achievementStats, awards, awardDetails, renderAchievements, renderAchievementTeaser } from "./achievements.js?v=homey-5";
import { inset, requestFrame, invalidate, zoneAt, pinRoute, releaseRoute } from "./route.js?v=coast-2";

import { days } from "./plan.js";
import { dateKey, scheduledDay, nextTraining, displayDate, weekDates } from "./calendar.js";
import { coreExercises } from "./core.js";

const $ = (selector, root = document) => root.querySelector(selector);
const app = $("#app");
const guide = $("#guide");
const journalKey = "kamila-fitness-journal-v2";
const legacyKey = "dark-ruby-journal-v1";
const timerKey = "kamila-fitness-timer-v2";
const presets = [60, 90, 120, 180];
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const urlFor = (day) => `#workout-${day.id}`;
const numericText = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
const dateText = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long" });

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    $("#announcement").textContent = "Браузер не сохранил данные. Записи доступны до закрытия страницы.";
    return false;
  }
}

let today = dateKey();
const stored = read(journalKey);
let journal = { entries: stored?.entries ?? {} };
const legacy = read(legacyKey);
const emptyEntry = { records: {}, core: {} };
const entryFor = (key = today) => journal.entries[key] ?? emptyEntry;

function updateEntry(change) {
  const latest = read(journalKey);
  if (latest?.entries) journal = latest;
  const entry = journal.entries[today] ?? { records: {}, core: {} };
  journal.entries[today] = entry;
  change(entry);
  return write(journalKey, journal);
}

const savedTimer = read(timerKey);
const timer = (savedTimer?.date === today || Number.isFinite(savedTimer?.deadline) && savedTimer.deadline > Date.now()) && presets.includes(savedTimer.seconds)
  ? { seconds: savedTimer.seconds, deadline: savedTimer.deadline, paused: savedTimer.paused }
  : { seconds: 90, deadline: null, paused: null };
timer.workoutId = trainingForTimer(savedTimer?.workoutId);
function trainingForTimer(id) { return days.some((day) => day.id === id) ? id : 1; }
const saveTimer = () => write(timerKey, { ...timer, date: today });

const exerciseKey = (day, exercise) => `${day.id}-${exercise.key}`;
const recordFor = (day, exercise, records = entryFor().records) => {
  const record = records[exerciseKey(day, exercise)];
  return {
    sets: Array.from({ length: exercise.sets }, (_, i) => Boolean(record?.sets?.[i])),
    weight: typeof record?.weight === "number" && Number.isFinite(record.weight) ? record.weight : null,
  };
};

function counts(day, records = entryFor().records) {
  let done = 0;
  let total = 0;
  for (const exercise of day.exercises) {
    done += recordFor(day, exercise, records).sets.filter(Boolean).length;
    total += exercise.sets;
  }
  return { done, total, complete: done === total };
}

const trainingFor = (id) => days.find((day) => day.id === id);
const exerciseCount = (day) => `${day.exercises.length} ${day.exercises.length === 4 ? "упражнения" : "упражнений"}`;
const suggested = () => trainingFor(nextTraining(today).day);
const hasRecords = (records) => Object.values(records).some(({ sets, weight }) => sets?.some(Boolean) || Number.isFinite(weight));
const completedOn = (key) => days.filter((day) => counts(day, entryFor(key).records).complete).length;
const completedThisWeek = () => weekDates(today).reduce((total, key) => total + completedOn(key), 0);
const progressTrack = (done, total) => `<div class="linear-track" aria-hidden="true"><span style="width:${done / total * 100}%"></span></div>`;
const achievementSummary = () => achievementStats({ days, entries: journal.entries, today, counts, recordFor });

function updateRail() {
  const completed = completedThisWeek();
  $("#rail-score").textContent = `${completed} / ${days.length}`;
  $(".header-week").setAttribute("aria-label", `Прогресс за неделю. Выполнено тренировок: ${completed} из ${days.length}`);
  $("#rail-track").querySelectorAll("i").forEach((segment, i) => {
    segment.classList.toggle("filled", i < completed);
  });
}

const guides = {
  warmup: {
    title: "Разминка перед тренировкой",
    content: `<ol>
      <li><strong>5–7 минут лёгкого движения.</strong> Пройдись, сядь на велотренажёр или включи дорожку в комфортном темпе.</li>
      <li><strong>Подготовь нужные суставы.</strong> Перед днём ног сделай несколько приседаний без веса. Перед тренировкой верха мягко разомни плечи и лопатки.</li>
      <li><strong>Сделай 2–3 лёгких подводящих подхода</strong> к первому упражнению. Увеличивай вес постепенно, сохраняя запас сил. Подводящие подходы не входят в счётчик.</li>
    </ol>`,
  },
  tips: {
    title: "Как работать с планом",
    content: `<p><strong>Ритм.</strong> Попробуй понедельник, среду и пятницу или три других удобных дня. Между тренировками ног оставляй время на восстановление.</p>
    <p><strong>Рабочий вес.</strong> Начни с веса, с которым сохраняешь технику и чувствуешь запас в 2–3 повтора. Когда уверенно достигаешь верхней границы повторений во всех подходах, попробуй прибавить самый маленький доступный шаг.</p>
    <p><strong>Отдых.</strong> Для моста, жима ногами и тяг ориентир — 2–3 минуты. В более лёгких упражнениях обычно хватает 60–90 секунд. Можно отдыхать дольше, если дыхание ещё не восстановилось.</p>
    <p class="guide-reference"><a href="https://pubmed.ncbi.nlm.nih.gov/41843416/" target="_blank" rel="noopener noreferrer">Рекомендации ACSM по силовым тренировкам</a>.</p>`,
  },
};

function guideButton(key, symbol, label, description) {
  return `<button type="button" class="guide-card" data-reveal data-guide="${key}">
    <span class="guide-icon">${icon(symbol)}</span>
    <span class="guide-copy"><strong>${label}</strong><span>${description}</span></span>
  </button>`;
}

function showGuide(title, content, label) {
  $("#guide-title").textContent = title;
  $("#guide-content").innerHTML = content;
  $("#guide-label").textContent = label;
  guide.showModal();
}

function weekStrip() {
  return `<ol class="week-strip" aria-label="Текущая неделя">${weekDates(today).map((key) => {
    const done = completedOn(key);
    const scheduled = scheduledDay(key);
    const status = done ? "Тренировка выполнена" : scheduled ? "Запланирована тренировка" : "День отдыха";
    return `<li class="week-day${key === today ? " is-today" : ""}${scheduled ? " is-training" : ""}${done ? " is-complete" : ""}"${key === today ? ' aria-current="date"' : ""} aria-label="${displayDate(key)}. ${status}">
      <small>${displayDate(key, { weekday: "short" })}</small><span>${Number(key.slice(-2))}</span><i aria-hidden="true"></i>
    </li>`;
  }).join("")}</ol>`;
}


function renderToday() {
  const scheduled = trainingFor(scheduledDay(today));
  const pending = days.find((day) => {
    const progress = counts(day);
    return progress.done && !progress.complete;
  });
  const session = pending ?? scheduled ?? days.find((day) => counts(day).complete);
  const progress = session && counts(session);
  const done = progress?.complete;
  const next = nextTraining(today);
  const label = !session ? "К плану тренировок" : done ? "Открыть дневник" : progress.done ? "Продолжить" : "Начать тренировку";
  return `<section class="training-poster" aria-labelledby="today-title" data-motion-root>
      <div class="poster-copy">
        <time datetime="${today}" class="poster-label">${icon("calendar")} ${displayDate(today,{weekday:"long", day:"numeric",month:"long"}).replace(/^./, c=>c.toUpperCase())}</time>
        <h1 id="today-title">${session ? session.title : "День отдыха"}</h1>
        <p>${done ? "Все подходы на сегодня записаны." : session ? `День ${session.code} &nbsp;·&nbsp; ${exerciseCount(session)} &nbsp;·&nbsp; ${progress.total} подходов` : `Дальше «${suggested().title}» · ${displayDate(next.date)}`}</p>
        <a class="button primary poster-start" href="${done ? "#progress" : session ? urlFor(session) : "#plan"}">${label} ${icon("right")}</a>
      </div>
    </section>`;
}

function renderWeek(id="plan") {
  return `<section class="week-panel" aria-labelledby="week-title-${id}" data-reveal>
      <div class="week-heading"><h2 id="week-title-${id}">Твоя неделя</h2><span>${icon("calendar")} ${displayDate(today,{month:"long",year:"numeric"}).replace(" г.", "")}</span></div>
      ${weekStrip()}
    </section>`;
}

function renderPlan() {
  return `<div class="overview-details">
  <section aria-labelledby="plan-title">
    <header class="section-head" data-reveal>
      <h2 id="plan-title">План тренировок</h2>
      <span class="section-meta">3 дня в неделю</span>
    </header>
    <div class="day-grid" id="plan-days">
      ${days.map((day, index) => {
        const progress = counts(day);
        const status = `${exerciseCount(day)} · ${progress.total} подходов`;
        const progressRing = progress.done ? ` data-progress style="--day-progress:${100 * progress.done / progress.total}%"` : "";
        return `<div class="day-window"><div class="day-sheet">
          <a href="${urlFor(day)}" class="day-card day-${day.code}" aria-expanded="false" data-reveal style="--reveal-order:${index}">
            <span class="day-code" aria-label="День ${day.code}">${day.code}</span>
            <span class="day-weekday">${day.weekday} · ${status}</span>
            <div class="day-copy"><h3>${day.title}</h3><p>${day.description}</p>${progress.done ? `<p class="day-state">${progress.complete ? "Тренировка выполнена" : `Отмечено ${progress.done} из ${progress.total}`}</p>` : ""}</div>
            <span class="day-action"><span>Открыть тренировку</span><span class="day-open" aria-hidden="true"${progressRing}>${icon(progress.complete ? "check" : "play")}</span></span>
          </a>
        </div></div>`;
      }).join("")}
    </div>
  </section>
  <aside class="guide-grid" aria-labelledby="guide-heading">
    <header class="section-head" data-reveal><h2 id="guide-heading">Перед залом</h2></header>
    ${guideButton("warmup", "spark", "Разминка", "Подготовься к первому рабочему подходу")}
    ${guideButton("tips", "book", "Рабочий вес и отдых", "Как повышать нагрузку и восстанавливаться")}
  </aside></div>`;
}

function nextRoom(id, title) {
  return `<a class="step-link" href="#${id}"><span>${title}</span>${icon("right")}</a>`;
}

function renderJourney() {
  return `
    <div id="overview" class="journey-stop" data-room="overview" tabindex="-1">${renderToday()}<a href="#plan" class="go-down" aria-label="К плану тренировок">${icon("chevron")}</a></div>
    <section id="plan" class="journey-stop journey-plan" data-room="plan" aria-labelledby="plan-title" tabindex="-1">
      ${renderPlan()}
      ${renderWeek()}<div class="journey-week">${renderAchievementTeaser(achievementSummary(), icon)}</div>${nextRoom("core","Кор")}
    </section>
    <section id="core" class="journey-stop" data-room="core" aria-label="Упражнения на кор" tabindex="-1">${renderCore()}${nextRoom("progress","Дневник")}</section>
    <section id="progress" class="journey-stop" data-room="progress" aria-label="Дневник" tabindex="-1">${renderProgress()}</section>
    <section id="achievements" class="journey-stop" data-room="achievements" aria-label="Достижения" tabindex="-1">
      ${journalNav("achievements")}${renderWeek("awards")}${renderAchievements(achievementSummary(), icon)}${nextRoom("overview","К обзору")}
    </section>`;
}

function renderExercise(day, exercise, index) {
  const current = recordFor(day, exercise);
  const key = exerciseKey(day, exercise);
  const previousDate = Object.keys(journal.entries).filter((date) => date < today).sort().reverse()
    .find((date) => recordFor(day, exercise, entryFor(date).records).weight !== null);
  const previousWeight = previousDate
    ? recordFor(day, exercise, entryFor(previousDate).records).weight
    : recordFor(day, exercise, legacy?.records ?? {}).weight;
  const done = current.sets.every(Boolean);
  return `<li class="exercise${done ? " complete" : ""}" data-exercise="${index}" data-reveal style="--reveal-order:${index % 3}">
    <div class="exercise-head">
      <span class="exercise-num">${String(index + 1).padStart(2, "0")}</span>
      <h3 id="exercise-${key}">${exercise.name}</h3>
      <span class="rep-chip">${exercise.sets} × ${exercise.reps}</span>
    </div>
    <div class="exercise-controls">
      <fieldset class="sets" aria-labelledby="sets-${key} exercise-${key}">
        <legend id="sets-${key}">Подходы</legend>
        ${current.sets.map((marked, i) => `<button type="button" class="set-button" data-set="${i}" aria-pressed="${marked}" aria-label="Подход ${i + 1}">${marked ? icon("check") : i + 1}</button>`).join("")}
      </fieldset>
      <label class="weight">
        <span id="weight-${key}">Вес, кг</span>
        <input aria-labelledby="weight-${key} exercise-${key}" class="weight-input" type="text" inputmode="decimal" enterkeyhint="done" autocomplete="off" spellcheck="false" aria-describedby="previous-${key}" maxlength="7" placeholder="${previousWeight === null ? "—" : numericText.format(previousWeight)}" value="${current.weight === null ? "" : numericText.format(current.weight)}">
      </label>
    </div>
    <div class="exercise-footer">
      <p class="previous-weight" id="previous-${key}">${previousWeight === null ? "Предыдущих записей пока нет" : `Последний вес${previousDate ? ` · ${displayDate(previousDate, { day: "numeric", month: "long" })}` : ""}<strong>${numericText.format(previousWeight)} кг</strong>`}</p>
      <button type="button" class="button ghost compact exercise-rest" data-rest="${exercise.rest}" aria-label="Начать отдых после упражнения «${exercise.name}», ${exercise.rest} секунд">${icon("clock")} Отдых ${Math.floor(exercise.rest / 60)}:${String(exercise.rest % 60).padStart(2, "0")}</button>
    </div>
    <details class="technique">
      <summary>Техника упражнения ${icon("chevron")}</summary>
      <ul>${exercise.cues.map((cue) => `<li>${cue}</li>`).join("")}</ul>
    </details>
  </li>`;
}

function renderTimer() {
  return `<section class="timer-card" id="rest" tabindex="-1" aria-labelledby="rest-title">
    <div class="timer-header"><span class="guide-icon">${icon("clock")}</span><div><span class="eyebrow">Между подходами</span><h2 id="rest-title">Таймер отдыха</h2></div></div>
    <div class="timer-display"><strong id="timer-clock" role="timer" aria-live="off">01:30</strong><span>МИН : СЕК</span></div>
    ${progressTrack(0, 1)}
    <div class="timer-presets" role="group" aria-label="Время отдыха">${presets.map((seconds) => `<button type="button" data-preset="${seconds}" aria-pressed="${seconds === timer.seconds}">${seconds} с</button>`).join("")}</div>
    <div class="timer-actions">
      <button type="button" class="button primary" data-timer-toggle>${icon("play")}<span>Старт</span></button>
      <button type="button" class="button ghost" data-timer-reset aria-label="Сбросить таймер">${icon("reset")}</button>
    </div>
    <p class="timer-status" id="timer-status">Выбери время отдыха.</p>
  </section>`;
}

function workoutProgress(day) {
  const { done, total, complete } = counts(day);
  return `<span class="eyebrow">Сегодня · ${displayDate(today, { day: "numeric", month: "long" })}</span><h3>${complete ? "Тренировка завершена" : `${done} из ${total} подходов`}</h3>
    ${progressTrack(done, total)}
    <p>${complete ? "Подходы записаны в журнал." : "Отмечай рабочие подходы по мере выполнения."}</p>
    ${complete ? '<a class="button ghost" href="#progress">Открыть дневник</a>' : ""}`;
}

function sessionProgress(day) {
  const { done, total, complete } = counts(day);
  return `<div class="workout-status-copy"><span class="eyebrow">Выполнение</span><strong>${done} из ${total} подходов</strong></div>
    ${progressTrack(done, total)}<span class="session-remaining">${complete ? "Всё выполнено" : `Осталось ${total - done}`}</span>`;
}

function completionBanner(day, award) {
  const { complete, total } = counts(day);
  return complete ? `<section class="completion-banner${award ? " award-unlocked" : ""}" role="status">
    <span class="completion-emblem">${icon(award ? "award" : "check")}</span>
    <div><span class="eyebrow">Тренировка завершена</span><h2>${award ? `Награда «${award.name}»` : `Все ${total} подходов отмечены`}</h2><p>${award ? `${award.goal} тренировок в дневнике.` : "Дай себе время восстановиться."}</p></div>
    <a class="button primary" href="${award ? "#achievements" : "#progress"}">${award ? "Смотреть награду" : "Смотреть результат"}</a>
  </section>` : "";
}

function replaceProgress(container, html) {
  const previous = $(".linear-track span", container)?.style.width;
  container.innerHTML = html;
  const bar = $(".linear-track span", container);
  if (!bar || !previous || !motionActive()) return;
  const next = bar.style.width;
  bar.style.width = previous;
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = next; }));
}

function renderWorkout(day) {
  return `<div class="drawer-head"><strong>${day.code} · ${day.title}</strong><button class="close-day" data-collapse type="button" aria-label="Закрыть тренировку">${icon("close")}</button></div>
  <div class="drawer-body">
  <section class="workout-hero day-${day.code}" data-motion-root>
    <div class="workout-heading"><p class="heading-description">${day.description}</p></div>
    <div class="workout-stamp" aria-hidden="true">${day.code}</div>
  </section>
  <section class="workout-status" id="session-progress" aria-label="Прогресс тренировки">${sessionProgress(day)}</section>
  <div id="completion-state">${completionBanner(day)}</div>
  <div class="workout-grid">
    <section class="exercise-panel" aria-labelledby="exercise-title">
      <header class="section-head"><div><span class="eyebrow">Рабочие подходы</span><h2 id="exercise-title">Упражнения</h2></div>
        <button class="button ghost compact" type="button" data-guide="warmup">${icon("spark")} Разминка</button></header>
      <ol class="exercise-list">${day.exercises.map((exercise, index) => renderExercise(day, exercise, index)).join("")}</ol>
    </section>
    <aside class="workout-aside">${renderTimer()}
      <section class="progress-card" id="workout-progress" aria-label="Подходы этой тренировки">${workoutProgress(day)}</section>
      <p class="progress-card workout-description">${day.description}</p>${nextRoom("core","Кор")}${nextRoom("progress","Дневник")}
    </aside>
  </div></div>`;
}

function recordsTable(records) {
  const entries = days.flatMap((day) => day.exercises.flatMap((exercise) => {
    const { weight, sets } = recordFor(day, exercise, records);
    const marked = sets.filter(Boolean).length;
    return weight === null && !marked ? [] : [{ day, exercise, weight, marked }];
  }));
  return entries.length ? `<table class="log-table"><thead><tr><th scope="col">Упражнение</th><th scope="col">Подходы</th><th scope="col">Вес, кг</th></tr></thead>
    <tbody>${entries.map(({ day, exercise, weight, marked }) => `<tr><td><small>День ${day.code}</small>${exercise.name}</td><td>${marked} / ${exercise.sets}</td><td>${weight === null ? "—" : numericText.format(weight)}</td></tr>`).join("")}</tbody></table>`
    : `<p class="empty">Записей пока нет. Отметь подход или введи рабочий вес во время тренировки.</p>`;
}

const coreCount = (key = today) => coreExercises.filter(({ key: exerciseKey }) => entryFor(key).core[exerciseKey]).length;
const activityDates = () => Object.keys(journal.entries).filter((key) => hasRecords(entryFor(key).records) || coreCount(key)).sort().reverse();

function renderCore() {
  return `<section class="page-intro core-intro">
    <h1>Упражнения на кор</h1>
    <time datetime="${today}">${icon("calendar")} ${displayDate(today,{day:"numeric",month:"long"})}</time>
  </section>
  <div class="core-rail"><div class="core-grid">${coreExercises.map((exercise, i) => {
    const marked = Boolean(entryFor().core[exercise.key]);
    return `<article class="core-card" data-reveal style="--reveal-order:${i}">
      <div class="core-text"><span class="core-number">0${i + 1}</span>
      <span class="core-dose">${exercise.dose}</span>
      <h2>${exercise.name}</h2>
      <ul>${exercise.cues.map((cue) => `<li>${cue}</li>`).join("")}</ul>
      <button class="button ghost core-check" type="button" data-core="${exercise.key}" aria-pressed="${marked}" aria-label="Отметить упражнение: ${exercise.name}">${icon("check")} <span>${marked ? "Выполнено" : "Отметить"}</span></button></div>
    </article>`;
  }).join("")}</div></div>
  <aside class="progress-card core-note" data-reveal>
    <p>Начни с одного круга 1–2 раза в неделю. Если техника остаётся уверенной, можно добавить второй. Спокойно дыши и отдыхай между упражнениями столько, сколько нужно.</p>
    <span class="eyebrow">Что дают упражнения</span>
    <h2>Сильный и устойчивый корпус</h2>
    <p>Этот блок тренирует мышцы живота и контроль корпуса. Упражнения на пресс сами по себе не убирают жир в области живота. <a href="https://pubmed.ncbi.nlm.nih.gov/21804427/" target="_blank" rel="noopener noreferrer">Исследование</a>.</p>
  </aside>`;
}

function renderHistory() {
  const earlier = activityDates().filter((key) => key !== today);
  const oldCycles = Array.isArray(legacy?.history) ? legacy.history : [];
  const oldRecords = legacy?.records ?? {};
  return `<section class="progress-card history" data-reveal>
    <span class="eyebrow">История тренировок</span><h2>Журнал по датам</h2>
    ${earlier.length ? earlier.map((key) => {
      const records = entryFor(key).records;
      const done = days.reduce((sum, day) => sum + counts(day, records).done, 0);
      return `<details class="journal-entry" data-log-date="${key}"><summary>${displayDate(key, { day: "numeric", month: "long", year: "numeric" })}
        <span class="journal-meta">Подходы: ${done}${coreCount(key) ? ` · Кор: ${coreCount(key)} / ${coreExercises.length}` : ""} ${icon("chevron")}</span></summary>
        ${hasRecords(records) ? recordsTable(records) : ""}</details>`;
    }).join("") : `<p class="empty">Здесь появятся записи за предыдущие дни.</p>`}
    ${hasRecords(oldRecords) ? `<details class="journal-entry"><summary>Записи до обновления ${icon("chevron")}</summary>${recordsTable(oldRecords)}</details>` : ""}
    ${oldCycles.slice().reverse().map((cycle, i) => `<details class="journal-entry"><summary>Старый цикл ${oldCycles.length - i} · ${dateText.format(new Date(cycle.completedAt))} ${icon("chevron")}</summary>${recordsTable(cycle.records ?? {})}</details>`).join("")}
  </section>`;
}

let trendSelection = null;
function journalNav(active) {
  return `<nav class="journal-nav" aria-label="Дневник и достижения">
    <a href="#progress"${active === "progress" ? ' aria-current="page"' : ""}>${icon("book")} Дневник</a>
    <a href="#achievements"${active === "achievements" ? ' aria-current="page"' : ""}>${icon("award")} Награды</a>
  </nav>`;
}

function renderProgress() {
  const week = weekDates(today);
  const totals = week.flatMap((key) => days.map((day) => counts(day, entryFor(key).records)));
  const finished = totals.filter(({ complete }) => complete).length;
  const marked = totals.reduce((value, total) => value + total.done, 0);
  const core = week.filter((key) => coreCount(key) === coreExercises.length).length;
  return `${journalNav("progress")}<section class="page-intro"><span class="eyebrow with-dot">Тренировочный дневник</span><h1>Твой прогресс</h1>
    <p>Подходы и рабочие веса сохраняются по датам в этом браузере.</p></section>
  <section class="metric-grid" aria-label="Статистика текущей недели">
    <div class="metric-card" data-reveal><span class="eyebrow">Тренировки</span><strong>${finished} / 3</strong><p>Цель на неделю</p></div>
    <div class="metric-card" data-reveal style="--reveal-order:1"><span class="eyebrow">Подходы</span><strong>${marked}</strong><p>Выполнено за неделю</p></div>
    <div class="metric-card" data-reveal style="--reveal-order:2"><span class="eyebrow">Кор</span><strong>${core}</strong><p>Занятий за неделю</p></div>
  </section>
  <div class="progress-grid">
    <section class="progress-card"><span class="eyebrow">Расписание</span><h2>Текущая неделя</h2>${weekStrip()}
      <a class="button ghost compact" href="#plan">К плану</a></section>
    <section class="progress-card" id="today-journal"><span class="eyebrow">Сегодня · ${displayDate(today)}</span><h2>Текущие записи</h2>${recordsTable(entryFor().records)}
      ${coreCount() ? `<p>Упражнения на кор: ${coreCount()} из ${coreExercises.length}.</p>` : ""}</section>
  </div>
  ${renderHistory()}
  ${renderWeightTrends(weightSeries(days, journal.entries, today), trendSelection)}${nextRoom("achievements","Достижения")}`;
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionActive = () => !reducedMotion.matches;
function syncMotion(){
  document.documentElement.dataset.motion=motionActive()?"on":"off";
  requestFrame();
}
reducedMotion.addEventListener("change",syncMotion);
let returnPoint=null;
let activeDay = null;
let timerFocusRequested = false;
const sections = ["overview", "plan", "core", "progress", "achievements"];
const sectionLabels = {
  overview: "Обзор", plan: "План тренировок", workout: "Тренировки",
  core: "Упражнения на кор", progress: "Дневник", achievements: "Достижения",
};
let currentSection;
let navFrame = 0;

function setNavigation(section) {
  if (currentSection === section) return;
  currentSection = section;
  const tab = section === "achievements" ? "progress" : section === "plan" ? "workout" : section;
  document.body.style.setProperty("--mobile-tab", ["overview", "workout", "core", "progress"].indexOf(tab));
  $("#page-label").textContent = sectionLabels[section];
  for (const link of document.querySelectorAll(".nav a")) {
    if (link.dataset.main === (section==="achievements" && link.closest(".mobile-nav") ? section : tab)) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function trackNavigation() {
  if (navFrame) return;
  navFrame = requestAnimationFrame(() => {
    navFrame = 0;
    const section=sections[zoneAt(scrollY+2)];
    setNavigation(section);
    const hash=section==="plan" && activeDay ? urlFor(activeDay) : "#"+section;
    if(location.hash!==hash)history.replaceState(null,"",hash);
  });
}

function goTo(el,focus=true){
  if(!el)return;
  // Measure the rail before resolving deep links. A sheet still travelling
  // across the glass has a visual position different from its flow position.
  zoneAt(scrollY);
  const win=el.closest(".day-window");
  const top=el.id==="overview"?0:scrollY+(win?win.getBoundingClientRect().top+el.offsetTop:el.getBoundingClientRect().top)-inset();
  window.scrollTo({top,behavior:"instant"});
  if(focus)el.focus({preventScroll:true});
  trackNavigation();requestFrame();
}
function updateSections(){
  const previous = new Set([...app.querySelectorAll("[data-log-date][open]")].map(e=>e.dataset.logDate));
  $("#overview .training-poster").outerHTML=renderToday();
  $("#progress").innerHTML=renderProgress();
  for(const entry of app.querySelectorAll("[data-log-date]"))entry.open=previous.has(entry.dataset.logDate);
  $("#achievements").innerHTML=journalNav("achievements")+renderWeek("awards")+renderAchievements(achievementSummary(),icon)+nextRoom("overview","К обзору");
  $("#plan .week-panel").outerHTML=renderWeek();
  $(".journey-week").innerHTML=renderAchievementTeaser(achievementSummary(),icon);
  requestFrame();
}
function collapse(restore){
  releaseRoute();
  const pos=returnPoint;
  const old=activeDay;
  activeDay=null;returnPoint=null;
  document.body.dataset.route="overview";
  $("#day-drawer")?.remove();invalidate();
  $(".overview-details").outerHTML=renderPlan();
  updateSections();
  if(restore){
    if(pos!=null){
      window.scrollTo({top:pos,behavior:"instant"});
      app.querySelector('.day-card[href="'+urlFor(old)+'"]')?.focus({preventScroll:true});
    }else goTo($("#plan"));
    requestFrame();trackNavigation();
  }
}
function expand(day){
  const pin=pinRoute();
  if(!activeDay){
    const r=$("#plan").getBoundingClientRect();
    returnPoint=r.top<innerHeight && r.bottom>inset() && scrollY>0 ? scrollY : null;
  }else if(activeDay.id!==day.id){
    collapse(false);
    zoneAt(scrollY);
    const sheet=app.querySelector('.day-card[href="'+urlFor(day)+'"]').closest(".day-window");
    returnPoint=scrollY+sheet.getBoundingClientRect().top-inset()-8;
  }
  activeDay=day;
  const link=app.querySelector('.day-card[href="'+urlFor(day)+'"]');
  let drawer=$("#day-drawer");
  if(!drawer){
    drawer=document.createElement("section");drawer.id="day-drawer";drawer.tabIndex=-1;
    drawer.innerHTML=renderWorkout(day);
    link.after(drawer);
    link.setAttribute("aria-expanded","true");
    link.setAttribute("aria-controls",drawer.id);
    link.querySelector(".day-action span").textContent="Свернуть тренировку";
    invalidate();
  }
  document.body.dataset.route="workout";
  paintTimer();setNavigation("plan");
  goTo(drawer);pin();
  if(timerFocusRequested){timerFocusRequested=false;requestAnimationFrame(focusTimer)}
}
function navigateToRoute(){
  const hash=location.hash||"#overview";
  const day=days.find(d=>urlFor(d)===hash);
  if(day){expand(day);return}
  const id=hash.slice(1);
  if(!sections.includes(id))return;
  if(activeDay)collapse(false);
  releaseRoute();
  goTo(document.getElementById(id));
}
function render(navigate=false){
  const y=scrollY;
  activeDay=null;returnPoint=null;
  document.body.dataset.route="overview";
  $("#today-label").textContent=displayDate(today);
  app.innerHTML=renderJourney();invalidate();
  syncMotion();updateRail();paintTimer();
  if(navigate)navigateToRoute();
  else {
    const day=days.find(d=>urlFor(d)===location.hash);
    if(day)expand(day);
    window.scrollTo({top:y,behavior:"instant"});
  }
}
document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button!==0)return;
  const link=event.target.closest('a[href^="#"]');
  if(event.target.closest("[data-collapse]") || link?.matches(".day-card[aria-expanded=true]")){
    event.preventDefault();
    history.replaceState(null,"","#plan");collapse(true);return;
  }
  if(!link||link.hash==="#app")return;
  event.preventDefault();
  if(location.hash!==link.hash)history.pushState(null,"",link.hash);
  navigateToRoute();
});
const remaining = () => timer.deadline === null
  ? timer.paused ?? timer.seconds
  : Math.max(0, Math.ceil((timer.deadline - Date.now()) / 1000));
const clockText = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
let timerUI = "";

function paintTimer() {
  const left = remaining();
  if (timer.deadline !== null && left === 0) {
    timer.deadline = null;
    timer.paused = 0;
    saveTimer();
    navigator.vibrate?.(180);
    $("#announcement").textContent = "Отдых окончен. Можно начать следующий подход.";
  }
  const running = timer.deadline !== null;
  const clock = clockText(left);
  const dock = $(".timer-dock");
  dock.hidden = !running && timer.paused === null;
  dock.dataset.running = String(running);
  dock.dataset.finished = String(left === 0);
  const dockLabel = left === 0 ? "Отдых окончен" : `Отдых · ${clock}`;
  if ($("span", dock).textContent !== dockLabel) $("span", dock).textContent = dockLabel;
  dock.setAttribute("aria-label", `${dockLabel}. Открыть таймер`);
  const card = $("#rest");
  if (!card) return;
  card.dataset.running = String(running);
  card.dataset.finished = String(left === 0);
  const signature = `${timer.seconds}/${timer.paused}/${running}/${left}`;
  if (timerUI === signature && card.dataset.initialized) return;
  const toggle = $("[data-timer-toggle]", card);
  const label = running ? "Пауза" : timer.paused ? "Продолжить" : "Старт";
  if (toggle.textContent !== label) toggle.innerHTML = `${icon(running ? "pause" : "play")}<span>${label}</span>`;
  $("#timer-clock").textContent = clock;
  $(".linear-track span", card).style.width = `${(1 - left / timer.seconds) * 100}%`;
  card.querySelectorAll("[data-preset]").forEach((button) => button.setAttribute("aria-pressed", Number(button.dataset.preset) === timer.seconds));
  $("#timer-status").textContent = running ? "Время отдыха идёт." : left === 0 ? "Отдых окончен." : timer.paused ? "Таймер на паузе." : "Выбери время отдыха.";
  card.dataset.initialized = "true";
  timerUI = signature;
}

function setTimer(seconds, start = false) {
  if (activeDay) timer.workoutId = activeDay.id;
  timer.seconds = seconds;
  timer.paused = null;
  timer.deadline = start ? Date.now() + seconds * 1000 : null;
  saveTimer();
  paintTimer();
}

function toggleTimer() {
  if (activeDay) timer.workoutId = activeDay.id;
  if (timer.deadline !== null) {
    timer.paused = remaining();
    timer.deadline = null;
  } else {
    timer.deadline = Date.now() + (remaining() || timer.seconds) * 1000;
    timer.paused = null;
  }
  saveTimer();
  paintTimer();
}

function exerciseFrom(element) {
  const container = element.closest("[data-exercise]");
  return [container, activeDay.exercises[Number(container.dataset.exercise)]];
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.award) {
    const award = awards.find(({ goal }) => goal === Number(button.dataset.award));
    if (award) showGuide(award.name, awardDetails(award, achievementSummary()), `${award.goal} тренировок`);
  } else if (button.dataset.guide) {
    const { title, content } = guides[button.dataset.guide];
    showGuide(title, content, "Памятка");
  } else if (button.hasAttribute("data-set")) {
    const [container, exercise] = exerciseFrom(button);
    const position = Number(button.dataset.set);
    let record;
    const saved = updateEntry((entry) => {
      record = recordFor(activeDay, exercise, entry.records);
      record.sets[position] = !record.sets[position];
      entry.records[exerciseKey(activeDay, exercise)] = record;
    });
    const marked = record.sets[position];
    button.setAttribute("aria-pressed", marked);
    button.innerHTML = marked ? icon("check") : String(position + 1);
    if (marked && motionActive()) {
      button.classList.remove("set-pop");
      requestAnimationFrame(() => button.classList.add("set-pop"));
    }
    container.classList.toggle("complete", record.sets.every(Boolean));
    replaceProgress($("#workout-progress"), workoutProgress(activeDay));
    replaceProgress($("#session-progress"), sessionProgress(activeDay));
    const completion = $("#completion-state");
    const finished = counts(activeDay).complete;
    if (Boolean(completion.firstElementChild) !== finished) {
      const total = saved && marked && finished ? achievementSummary().total : 0;
      const award = awards.find(({ goal }) => goal === total);
      const y = button.getBoundingClientRect().top;
      completion.innerHTML = completionBanner(activeDay, award);
      const shift = button.getBoundingClientRect().top - y;
      if (shift) window.scrollBy({top:shift,behavior:"instant"});

      if (saved && finished) $("#announcement").textContent = award ? `Открыта награда «${award.name}».` : "Тренировка завершена.";
    }
    updateRail();updateSections();
  } else if (button.dataset.core) {
    const key = button.dataset.core;
    let marked;
    updateEntry((entry) => {
      marked = !entry.core[key];
      entry.core[key] = marked;
    });
    button.setAttribute("aria-pressed", marked);
    $("span", button).textContent = marked ? "Выполнено" : "Отметить";
    const progress = $("#progress");
    if (progress) progress.innerHTML = renderProgress();
    if (marked && motionActive()) {
      button.classList.remove("set-pop");
      requestAnimationFrame(() => button.classList.add("set-pop"));
    }
  } else if (button.dataset.preset) {
    setTimer(Number(button.dataset.preset));
  } else if (button.dataset.rest) {
    setTimer(Number(button.dataset.rest), true);
  } else if (button.hasAttribute("data-timer-toggle")) {
    toggleTimer();
  } else if (button.hasAttribute("data-timer-reset")) {
    setTimer(timer.seconds);
  } else if (button.hasAttribute("data-jump-timer")) {
    $("#rest").scrollIntoView({ block: "center" });
    $("#rest").focus({ preventScroll: true });
  }
});

app.addEventListener("change", (event) => {
  if (event.target.matches("#trend-exercise")) {
    trendSelection = event.target.value;
    const section = $("#weight-chart");
    section.outerHTML = renderWeightTrends(weightSeries(days, journal.entries, today), trendSelection);
    $("#trend-exercise")?.focus({ preventScroll: true });
    return;
  }
  const input = event.target.closest(".weight-input");
  if (!input) return;
  const value = input.value.trim().replace(",", ".");
  if (value && !/^\d{1,3}(\.\d{1,2})?$/.test(value)) {
    input.setAttribute("aria-invalid", "true");
    input.setCustomValidity("Укажи вес от 0 до 999,99 кг, например 12,5.");
    input.reportValidity();
    return;
  }
  input.removeAttribute("aria-invalid");
  input.setCustomValidity("");
  const [, exercise] = exerciseFrom(input);
  const weight = value ? Number(value) : null;
  updateEntry((entry) => {
    const record = recordFor(activeDay, exercise, entry.records);
    record.weight = weight;
    entry.records[exerciseKey(activeDay, exercise)] = record;
  });
  updateSections();
  input.value = weight === null ? "" : numericText.format(weight);
});

app.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.matches(".weight-input")) event.target.blur();
});
app.addEventListener("focusin", (event) => {
  document.body.classList.toggle("editing-weight", event.target.matches(".weight-input"));
});
app.addEventListener("focusout", () => {
  requestAnimationFrame(() => document.body.classList.toggle("editing-weight", Boolean(document.activeElement?.matches(".weight-input"))));
});

// Keep the decimal input in view when the on-screen keyboard resizes the viewport.
window.visualViewport?.addEventListener("resize", () => {
  const field = document.activeElement;
  if (!field?.matches(".weight-input")) return;
  const viewport = window.visualViewport;
  const { top, bottom } = field.getBoundingClientRect();
  if (bottom > viewport.offsetTop + viewport.height - 16 || top < viewport.offsetTop + 16) {
    field.scrollIntoView({ block: "center", behavior: "instant" });
  }
}, { passive: true });

function focusTimer() {
  const rest = $("#rest");
  if (!rest) return;
  rest.scrollIntoView({ block: "center", behavior: motionActive() ? "smooth" : "instant" });
  rest.focus({ preventScroll: true });
}

$(".timer-dock").addEventListener("click", () => {
  if (activeDay) focusTimer();
  else {
    timerFocusRequested = true;
    location.hash = urlFor(trainingFor(timer.workoutId) ?? suggested());
  }
});

$(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  app.focus();
});
// Keep the initial deep link in place through font loading or a switch
// to the compact fallback. Stop correcting as soon as the reader moves.
function alignInitialLink() {
  const id = location.hash.slice(1);
  if (!id || id === "overview") return;
  const controller = new AbortController();
  const observer = new ResizeObserver(() => {
    if (location.hash === "#" + id) goTo(activeDay ? $("#day-drawer") : document.getElementById(id),false);
    else stop();
  });
  const stop = () => {
    observer.disconnect();
    controller.abort();
  };
  observer.observe(app);
  for (const type of ["wheel","touchstart","pointerdown","keydown","hashchange"]) {
    window.addEventListener(type,stop,{passive:true,signal:controller.signal});
  }
  setTimeout(stop, 8000);
}
window.addEventListener("hashchange", navigateToRoute);
window.addEventListener("scroll", trackNavigation, { passive: true });

let midnightCheck;
function refreshDate() {
  const date = dateKey();
  if (date !== today) {
    today = date;
    const saved = read(timerKey);
    if (timer.deadline === null || timer.deadline <= Date.now()) {
      timer.seconds = saved?.date === date && presets.includes(saved.seconds) ? saved.seconds : 90;
      timer.deadline = saved?.date === date ? saved.deadline : null;
      timer.paused = saved?.date === date ? saved.paused : null;
    }
    render();
    $("#announcement").textContent = "Начался новый день. Предыдущие записи в журнале.";
  }
  clearTimeout(midnightCheck);
  const midnight = new Date().setHours(24, 0, 0, 30);
  midnightCheck = setTimeout(refreshDate, midnight - Date.now());
}

window.addEventListener("focus", refreshDate);
window.addEventListener("pageshow", refreshDate);
window.addEventListener("storage", (event) => {
  if (event.key !== journalKey) return;
  const saved = read(journalKey);
  if (saved?.entries) journal = saved;
  if (document.activeElement?.matches(".weight-input")) return;
  render();
});
document.addEventListener("visibilitychange", () => {
  document.documentElement.dataset.pageHidden = String(document.hidden);
  if (document.visibilityState === "visible") refreshDate();
  paintTimer();
});
setInterval(paintTimer, 250);
history.scrollRestoration="manual";
render(true);
alignInitialLink();
refreshDate();
