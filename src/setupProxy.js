const registerDjango = require('../server/django');
const registerContact = require('../server/contact');

module.exports = app => {
  registerContact(app);
  registerDjango(app);
  const configured = Boolean(process.env.RESEND_API_KEY && process.env.RESEND_FROM);
  console.info(configured
    ? '[Kontakt] Resend-Konfiguration geladen.'
    : '[Kontakt] RESEND_API_KEY oder RESEND_FROM fehlt. Nach Änderungen an .env.local neu starten.');
};
