const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const registerContact = require('./contact');

test('Kontaktversand an feste Adresse und Fehlerbehandlung', async t => {
  const app = express();
  const messages = [];
  registerContact(app, {
    emails: { async send(mail) {
      messages.push(mail);
      if (messages.length === 2) return { error: { message: 'Rejected' } };
      if (messages.length === 3) throw new Error('Network unavailable');
      return { data: { id: 'test-id' } };
    } },
  }, 'sender@example.org');
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise(resolve => server.once('listening', resolve));
  const send = async fields => (await fetch('http://127.0.0.1:' + server.address().port + '/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(fields),
  })).status;
  const fields = { name: 'Anna', email: 'anna@example.org', message: 'Hallo!', to: 'other@example.org' };
  assert.equal(await send({ ...fields, message: ' ' }), 400);
  assert.equal(await send({ ...fields, cc: 'other@example.org' }), 204);
  assert.equal(messages[0].to, 'ondrej.janosik@gmail.com');
  assert.equal(messages[0].cc, 'kontakt@medicina-naturalis.ch');
  assert.equal(messages[0].replyTo, fields.email);
  assert.equal(messages[0].text, 'Anna\nanna@example.org\n\nHallo!');
  assert.match(messages[0].html, /Hallo!/);
  assert.match(messages[0].html, /mailto:anna@example.org/);
  assert.equal(messages[0].from, 'sender@example.org');
  assert.equal(await send(fields), 502);
  assert.equal(await send(fields), 502);
});

test('Resend-Testabsender behält den Versand ohne externe Kopie bei', async t => {
  const app = express();
  let mail;
  registerContact(app, { emails: { send: async payload => {
    mail = payload;
    return { data: { id: 'test-id' } };
  } } }, 'onboarding@resend.dev');
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await new Promise(resolve => server.once('listening', resolve));
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Anna', email: 'anna@example.org', message: 'Hallo!' }),
  });
  assert.equal(response.status, 204);
  assert.equal(mail.cc, undefined);
});
