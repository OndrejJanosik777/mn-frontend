import { appointmentRows, formatTime } from './openingHours';

test.each([45, 60, 90])('Startzeiten für %i Minuten liegen vollständig innerhalb der Öffnungszeiten', duration => {
  const hours = [0, 1, 2, 3, 4].map(day => [day, [0, 2].includes(day) ? [[720, 1230]] : [[450, 690], [810, 1080]]]);
  const rows = appointmentRows(duration, hours);
  const starts = (from, to) => Array.from(
    { length: (to - from - duration) / 15 + 1 },
    (_, index) => formatTime(from + index * 15)
  );
  for (let day = 0; day < 5; day++) {
    const expected = [0, 2].includes(day)
      ? starts(720, 1230)
      : [...starts(450, 690), ...starts(810, 1080)];
    expect(rows.filter(row => row.available[day]).map(row => row.time)).toEqual(expected);
  }
});
