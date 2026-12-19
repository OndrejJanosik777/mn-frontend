const afternoon = [[12 * 60, 20 * 60 + 30]];
const splitDay = [[7 * 60 + 30, 11 * 60 + 30], [13 * 60 + 30, 18 * 60]];

export const openingHours = [
  ['Montag', afternoon],
  ['Dienstag', splitDay],
  ['Mittwoch', afternoon],
  ['Donnerstag', splitDay],
  ['Freitag', splitDay],
];

export function formatTime(minutes, separator = ':') {
  const hours = String(Math.floor(minutes / 60)).padStart(2, '0');
  return hours + separator + String(minutes % 60).padStart(2, '0');
}

export function appointmentRows(duration) {
  const rows = [];
  const first = Math.min(...openingHours.map(([, periods]) => periods[0][0]));
  const last = Math.max(...openingHours.flatMap(([, periods]) => periods.map(([, end]) => end)));

  for (let start = first; start + duration <= last; start += 15) {
    const available = openingHours.map(([, periods]) =>
      periods.some(([from, to]) => start >= from && start + duration <= to)
    );
    if (available.some(Boolean)) rows.push({ time: formatTime(start), available });
  }
  return rows;
}
