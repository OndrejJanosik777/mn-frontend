const express = require('express');
const { rateLimit } = require('express-rate-limit');
const nodemailer = require('nodemailer');

const recipient = 'ondrej.janosik@gmail.com';

function smtpTransport(env) {
  const port = Number(env.SMTP_PORT || 587);
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: true,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

module.exports = function registerContact(app, transport = smtpTransport(process.env)) {
  const limit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5 });
  app.post('/api/contact', limit, express.json({ limit: '12kb' }), async (req, res) => {
    const { name, email, message } = req.body || {};
    if (![name, email, message].every(value => typeof value === 'string' && value.trim()) ||
        name.length > 100 || message.length > 1000 || email.length > 254 ||
        !/^[a-zA-Z0-9._%+'-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email)) {
      return res.sendStatus(400);
    }
    if (!transport) return res.sendStatus(503);

    try {
      const result = await transport.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: recipient,
        replyTo: email,
        subject: 'Kontaktanfrage – Medicina Naturalis',
        text: [name.trim(), email, '', message.trim()].join('\n'),
      });
      return res.sendStatus(result.accepted.includes(recipient) ? 204 : 502);
    } catch {
      return res.sendStatus(502);
    }
  });
};
