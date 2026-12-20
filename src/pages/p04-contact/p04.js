import { useLanguage } from '../../app/language';
import React, { useEffect } from 'react';
import { Link } from 'react-router';
import useContact from '../../app/features/useContact';
import './p04.scss';

const recipient = 'ondrej.janosik@gmail.com';

export default function P04_CONTACT() {
  const { t } = useLanguage();
  const { send, status, sending, notice, clear } = useContact();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (await send(Object.fromEntries(new FormData(form)))) form.reset();
  }

  return (
    <main className="p04">
      <form onSubmit={submit} onInput={clear}>
        <h1>{t('Kontaktformular')}</h1>
        <p>{t('Wie kann ich Ihnen helfen? Bitte teilen Sie mir medizinische Details erst im persönlichen Gespräch mit.')}</p>
        <label>{t('Ihr Name')}
          <input readOnly={sending} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} />
        </label>
        <label>{t('Ihre E-Mail-Adresse')}
          <input readOnly={sending} name="email" type="email" autoComplete="email" required />
        </label>
        <label>{t('Ihre Nachricht')}
          <textarea readOnly={sending} name="message" rows={6} required maxLength={1000}
            onChange={({ target }) => target.setCustomValidity(target.value.trim() ? '' : t('Bitte schreiben Sie eine Nachricht.'))} />
        </label>
        <label className="confirmation">
          <input type="checkbox" required disabled={sending} />
          <span>{t('Ich habe die')} <Link to="/datenschutz" target="_blank" rel="noopener noreferrer">{t('Datenschutzerklärung')}</Link>{t(' gelesen.')}</span>
        </label>
        <label className="confirmation">
          <input type="checkbox" required disabled={sending} />
          <span>{t('Ich akzeptiere die')} <Link to="/agb" target="_blank" rel="noopener noreferrer">{t('Allgemeinen Geschäftsbedingungen (AGB)')}</Link>.</span>
        </label>
        <div className="contact-actions">
          <Link className="terms-link" to="/agb" target="_blank" rel="noopener noreferrer">
            {t('AGB lesen')} <span aria-hidden="true">↗</span>
          </Link>
          <button type="submit" disabled={sending}>{sending ? t('Wird gesendet …') : t('Senden')}</button>
        </div>
        <div role="status">{t(notice)}</div>
        {['unavailable', 'error'].includes(status) && (
          <p><a href={'mailto:' + recipient}>{recipient}</a></p>
        )}
      </form>
    </main>
  );
}
