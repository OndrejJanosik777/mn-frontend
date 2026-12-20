const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const register = require('./appointments');
const { openDatabase, validateSlot } = require('./schedule');

test('Behandlungsdauer, Pause, Wochenende und Vergangenheit', () => {
  const slot = { day: '2035-01-02', time: '10:30', service: 2 };
  const check = changes => validateSlot({ ...slot, ...changes }, '2035-01-02 07:30');
  assert.equal(check({}), '11:30');
  assert.equal(check({ service: 3 }), null);
  assert.equal(check({ time: '07:30' }), null);
  assert.equal(check({ time: '12:00' }), null);
  assert.equal(check({ time: '13:31' }), null);
  assert.equal(check({ day: '2035-01-06' }), null);
  assert.equal(check({ day: '2035-02-31' }), null);
});

test('Anfrage, Kollision, Datenschutz, Bearbeitung und Storno', async t => {
  const app = express();
  const key = 'local-test-access-key-only';
  const db = openDatabase(':memory:');
  register(app, db, key);
  const server = app.listen(0, '127.0.0.1');
  t.after(() => { server.close(); db.close(); });
  await new Promise(resolve => server.once('listening', resolve));
  const call = (path, body, method = body ? 'POST' : 'GET', auth = true) =>
    fetch('http://127.0.0.1:' + server.address().port + '/api/appointments' + path, {
      method, headers: { 'Content-Type': 'application/json', Authorization: auth ? 'Bearer ' + key : '' },
      body: JSON.stringify(body),
    });
  const item = { day: '2091-01-01', time: '13:30', service: 2, name: 'Test', email: 'a@example.org', status: 'confirmed' };
  while(new Date(item.day).getUTCDay() !== 1) item.day = '2091-01-0' + (Number(item.day.slice(-1)) + 1);
  const admin = '/admin?week=' + item.day;
  assert.equal((await call(admin, undefined, 'GET', false)).status, 401);
  assert.equal((await call('/admin', item, 'POST', false)).status, 401);
  assert.equal((await call('/', { ...item, email: '' })).status, 400);
  const replies = await Promise.all([call('/', item), call('/', item)]);
  assert.deepEqual(replies.map(r => r.status).sort(), [201,409]);
  const [row] = await (await call('/admin?week=pending')).json();
  assert.equal(row.status, 'pending');
  const busy = await (await call('/busy?week=' + item.day)).json();
  assert.deepEqual(busy.busy, [{ day: item.day, time: '13:30', finish: '14:30' }]);
  assert.equal((await call('/admin', { ...item, time: '13:00' })).status, 409);
  assert.equal((await call('/admin', { ...item, time: '14:30' })).status, 201);
  const path = '/admin/' + row.id;
  assert.equal((await call(path, { ...row, status: 'confirmed', time: '12:00' }, 'PUT')).status, 204);
  assert.equal((await call(path, row, 'PUT')).status, 409);
  assert.equal((await call(path + '/cancel', {version: 2})).status, 204);
  assert.equal((await call('/', { ...item, time: '12:00' })).status, 201);
});
