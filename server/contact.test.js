const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const registerContact = require('./contact');

test('Kontaktversand an feste Adresse und Fehlerbehandlung', async t => {
  const app = express();
  const messages = [];
  registerContact(app, {
    async sendMail(mail) {
      messages.push(mail);
      if (messages.length > 1) throw new Error('SMTP unavailable');
      return { accepted: [mail.to] };
    },
  });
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
  assert.equal(await send(fields), 204);
  assert.equal(messages[0].to, 'ondrej.janosik@gmail.com');
  assert.equal(messages[0].replyTo, fields.email);
  assert.equal(messages[0].text, 'Anna\nanna@example.org\n\nHallo!');
  assert.equal(await send(fields), 502);
});
