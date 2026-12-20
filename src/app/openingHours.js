const weekdays = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];

function minutes(value) {
  const [hour, minute] = value.split(':').map(Number);
  return hour * 60 + minute;
}

export function groupHours(list) {
  return weekdays.map((name, index) => [
    name,
    list.filter(item => item.weekday === index).map(item => [minutes(item.opens_at), minutes(item.closes_at)]),
    index,
  ]).filter(([, periods]) => periods.length);
}

export function formatTime(minutes, separator = ':') {
  const hours = String(Math.floor(minutes / 60)).padStart(2, '0');
  return hours + separator + String(minutes % 60).padStart(2, '0');
}

export function appointmentRows(duration, openingHours) {
  const rows = [];
  const first = Math.ceil(Math.min(...openingHours.flatMap(([, periods]) => periods.map(([start]) => start))) / 15) * 15;
  const last = Math.max(...openingHours.flatMap(([, periods]) => periods.map(([, end]) => end)));

  for (let start = first; start + duration <= last; start += 15) {
    const available = openingHours.map(([, periods]) =>
      periods.some(([from, to]) => start >= from && start + duration <= to)
    );
    if (available.some(Boolean)) rows.push({ time: formatTime(start), available });
  }
  return rows;
}
