const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { Resend } = require('resend');
const { render } = require('react-email');
const { createElement } = require('react');
const { Email } = require('../src/components/email/email');

const recipient = 'ondrej.janosik@gmail.com';
const practiceCc = 'kontakt@medicina-naturalis.ch';

function createClient() {
  return process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
}

module.exports = function registerContact(app, client = createClient(), from = process.env.RESEND_FROM) {
  const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });
  app.post('/api/contact', limit, express.json({ limit: '12kb' }), async (req, res) => {
    const { name, email, message } = req.body || {};
    if (![name, email, message].every(value => typeof value === 'string' && value.trim()) ||
        name.length > 100 || message.length > 1000 || email.length > 254 ||
        !/^[a-zA-Z0-9._%+'-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email)) {
      return res.sendStatus(400);
    }
    if (!client || !from) return res.sendStatus(503);

    try {
      const html = await render(createElement(Email, {
        name: name.trim(), email, message: message.trim(),
      }));
      const { data, error } = await client.emails.send({
        from,
        html,
        to: recipient,
        // Resend's test domain only permits the account owner's address.
        ...(/@resend\.dev>?\s*$/i.test(from) ? {} : { cc: practiceCc }),
        replyTo: email,
        subject: 'Kontaktanfrage – Medicina Naturalis',
        text: [name.trim(), email, '', message.trim()].join('\n'),
      });
      return res.sendStatus(!error && data?.id ? 204 : 502);
    } catch {
      return res.sendStatus(502);
    }
  });
};
