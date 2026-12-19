import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStatus } from '../../app/features/contactSlice';
import './p04.scss';

const recipient = 'ondrej.janosik@gmail.com';

const notices = {
  sent: 'Vielen Dank! Ihre Nachricht wurde vom Mailserver angenommen.',
  unavailable: 'Der E-Mail-Versand ist noch nicht eingerichtet. Bitte schreiben Sie direkt an die Adresse unten.',
  limited: 'Zu viele Anfragen. Bitte versuchen Sie es in 15 Minuten erneut.',
  invalid: 'Bitte überprüfen Sie Ihre Eingaben und die E-Mail-Adresse.',
  error: 'Der Versand konnte nicht bestätigt werden. Ihre Eingaben bleiben erhalten.',
};

export default function P04_CONTACT() {
  const dispatch = useDispatch();
  const status = useSelector(state => state.contact);
  const sending = status === 'sending';

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => { dispatch(setStatus('idle')); };
  }, [dispatch]);

  async function send(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    dispatch(setStatus('sending'));
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!form.isConnected) return;
      if (response.status === 204) {
        form.reset();
        dispatch(setStatus('sent'));
      } else {
        const errors = { 400: 'invalid', 429: 'limited', 503: 'unavailable' };
        dispatch(setStatus(errors[response.status] || 'error'));
      }
    } catch {
      if (form.isConnected) dispatch(setStatus('error'));
    }
  }

  return (
    <main className="p04" lang="de-CH">
      <form onSubmit={send} onInput={() => { if (status !== 'idle') dispatch(setStatus('idle')); }}>
        <h1>Kontaktformular</h1>
        <p>Wie kann ich Ihnen helfen? Bitte teilen Sie mir medizinische Details erst im persönlichen Gespräch mit.</p>
        <label>Ihr Name
          <input readOnly={sending} name="name" autoComplete="name" required pattern=".*\S.*" maxLength={100} />
        </label>
        <label>Ihre E-Mail-Adresse
          <input readOnly={sending} name="email" type="email" autoComplete="email" required />
        </label>
        <label>Ihre Nachricht
          <textarea readOnly={sending} name="message" rows={6} required maxLength={1000}
            onChange={({ target }) => target.setCustomValidity(target.value.trim() ? '' : 'Bitte schreiben Sie eine Nachricht.')} />
        </label>
        <button type="submit" disabled={sending}>{sending ? 'Wird gesendet …' : 'Senden'}</button>
        <div role="status">{notices[status]}</div>
        {['unavailable', 'error'].includes(status) && (
          <p><a href={'mailto:' + recipient}>{recipient}</a></p>
        )}
      </form>
    </main>
  );
}
