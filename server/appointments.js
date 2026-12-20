const express = require('express');
const { timingSafeEqual } = require('node:crypto');
const { rateLimit } = require('express-rate-limit');
const { openDatabase, validateSlot, validDate, clock } = require('./schedule');

module.exports = function registerAppointments(app, db = openDatabase(), key = process.env.PRACTICE_ADMIN_KEY) {
  const router = express.Router();
  app.use('/api/appointments', router);
  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  router.use(express.json({ limit: '4kb' }));

  router.get('/busy', (req, res) => {
    const { week } = req.query;
    if (!validDate(week)) return res.sendStatus(400);
    const busy = db.prepare(`SELECT day,time,finish FROM appointments
      WHERE day >= ? AND day < date(?, '+7 days') AND status != 'cancelled'`).all(week, week);
    res.json({ busy, now: clock.format(new Date()) });
  });

  function save(req, res) {
    const input = req.body || {};
    const { day, time, service, name, email, version } = input;
    const id = req.params.id;
    const status = req.method === 'POST' && req.path === '/' ? 'pending' : input.status;
    const finish = validateSlot(input);
    if (!finish || !['pending', 'confirmed'].includes(status) ||
        typeof name !== 'string' || !name.trim() || name.length > 160 ||
        typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.sendStatus(400);
    }

    db.exec('BEGIN IMMEDIATE');
    try {
      const conflict = db.prepare(`SELECT id FROM appointments
        WHERE day=? AND status!='cancelled' AND time < ? AND finish > ? AND id != ?`)
        .get(day, finish, time, id || 0);
      if (conflict) {
        db.exec('ROLLBACK');
        return res.sendStatus(409);
      }
      const values = [day, time, finish, service, name.trim(), email, status];
      if (id) {
        const result = db.prepare(`UPDATE appointments SET day=?,time=?,finish=?,service=?,name=?,email=?,status=?,version=version+1
          WHERE id=? AND version=? AND status!='cancelled'`).run(...values, id, Number(version));
        if (!result.changes) {
          db.exec('ROLLBACK');
          return res.sendStatus(409);
        }
      } else {
        db.prepare('INSERT INTO appointments(day,time,finish,service,name,email,status) VALUES(?,?,?,?,?,?,?)').run(...values);
      }
      db.exec('COMMIT');
      res.sendStatus(id ? 204 : 201);
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  }

  router.post('/', rateLimit({ windowMs: 900000, limit: 10 }), save);
  router.use('/admin', rateLimit({ windowMs: 900000, limit: 12, skipSuccessfulRequests: true }),
    (req, res, next) => {
      if (!key || key.length < 24) return res.sendStatus(503);
      const supplied = Buffer.from(req.get('Authorization') || '');
      const expected = Buffer.from('Bearer ' + key);
      if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) return res.sendStatus(401);
      next();
    });
  router.get('/admin', (req, res) => {
    const { week } = req.query;
    if (week === 'pending') {
      return res.json(db.prepare("SELECT * FROM appointments WHERE status='pending' ORDER BY day,time").all());
    }
    if (!validDate(week)) return res.sendStatus(400);
    res.json(db.prepare(`SELECT * FROM appointments WHERE day >= ? AND day < date(?, '+7 days')
      ORDER BY day,time`).all(week, week));
  });
  router.post('/admin', save);
  router.put('/admin/:id', save);
  router.post('/admin/:id/cancel', (req, res) => {
    const result = db.prepare(`UPDATE appointments SET status='cancelled',version=version+1
      WHERE id=? AND version=? AND status!='cancelled'`).run(req.params.id, Number(req.body?.version));
    res.sendStatus(result.changes ? 204 : 409);
  });
};
