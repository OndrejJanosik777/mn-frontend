const { DatabaseSync } = require('node:sqlite');
const { mkdirSync } = require('node:fs');
const path = require('node:path');
const services = require('../src/app/services.json');
const { formatTime } = require('../src/app/openingHours.js');

// Original schedule for the retired SQLite adapter and its tests only.
const splitDay = [[450, 690], [810, 1080]];
const openingHours = [[[720, 1230]], splitDay, [[720, 1230]], splitDay, splitDay];

const clock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Zurich', dateStyle: 'short', timeStyle: 'short',
});

function validDate(day) {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const date = new Date(day);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === day;
}

function validateSlot({ day, time, service }, now = clock.format(new Date())) {
  if (!validDate(day) || typeof time !== 'string' || !/^([01]\d|2[0-3]):(00|15|30|45)$/.test(time)) return null;
  const minutes = services.find(([id]) => id === service)?.[2];
  const periods = openingHours[new Date(day).getUTCDay() - 1];
  const start = Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  if (!minutes || day + ' ' + time <= now || !periods?.some(([a, b]) => start >= a && start + minutes <= b)) return null;
  return formatTime(start + minutes);
}

function openDatabase(filename) {
  if (!filename) {
    const dir = path.join(__dirname, '../data');
    mkdirSync(dir, { recursive: true });
    filename = path.join(dir, 'appointments.sqlite');
  }
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY,
      day TEXT NOT NULL, time TEXT NOT NULL, finish TEXT NOT NULL,
      service INTEGER NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('pending','confirmed','cancelled')),
      version INTEGER NOT NULL DEFAULT 1
    );
    CREATE INDEX IF NOT EXISTS schedule ON appointments(day,time);
  `);
  return db;
}

module.exports = { openDatabase, validateSlot, validDate, clock };
