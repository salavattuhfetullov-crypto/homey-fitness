const trainingDays = [null, 1, null, 2, null, 3, null];

export function dateKey(date = new Date()) {
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

function parseDateKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  const date = new Date(0);
  // Local noon stays clear of most daylight saving transitions.
  date.setHours(12, 0, 0, 0);
  date.setFullYear(year, month - 1, day);
  if (dateKey(date) !== key) {
    throw new RangeError('Expected a local date in YYYY-MM-DD format.');
  }
  return date;
}

export function addDays(key, amount) {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + amount);
  return dateKey(date);
}

export function weekStart(key) {
  const weekday = parseDateKey(key).getDay();
  return addDays(key, -((weekday + 6) % 7));
}

export function scheduledDay(key) {
  return trainingDays[parseDateKey(key).getDay()];
}

export function nextTraining(key) {
  let date = key;
  let day = scheduledDay(date);
  while (day === null) {
    date = addDays(date, 1);
    day = scheduledDay(date);
  }
  return { date, day };
}

export function displayDate(key, options = { weekday: 'long', day: 'numeric', month: 'long' }) {
  return parseDateKey(key).toLocaleDateString('ru-RU', options);
}

export function weekDates(key) {
  const monday = weekStart(key);
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}
