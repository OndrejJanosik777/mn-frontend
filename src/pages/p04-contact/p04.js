import React, { useEffect } from 'react';
import useContact from '../../app/features/useContact';
import './p04.scss';

const recipient = 'ondrej.janosik@gmail.com';

export default function P04_CONTACT() {
  const { send, status, sending, notice, clear } = useContact();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (await send(Object.fromEntries(new FormData(form)))) form.reset();
  }

  return (
    <main className="p04" lang="de-CH">
      <form onSubmit={submit} onInput={clear}>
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
        <div role="status">{notice}</div>
        {['unavailable', 'error'].includes(status) && (
          <p><a href={'mailto:' + recipient}>{recipient}</a></p>
        )}
      </form>
    </main>
  );
}
