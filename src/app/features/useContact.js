import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setStatus } from './contactSlice';
import { apiOrigin } from '../apiOrigin';

const notices = {
  sent: 'Vielen Dank! Ihre Nachricht wurde vom Mailserver angenommen.',
  unavailable: 'Der E-Mail-Versand ist noch nicht eingerichtet.',
  limited: 'Zu viele Anfragen. Bitte versuchen Sie es in 15 Minuten erneut.',
  invalid: 'Bitte überprüfen Sie Ihre Eingaben und die E-Mail-Adresse.',
  error: 'Der Versand konnte nicht bestätigt werden.',
};

export default function useContact() {
  const dispatch = useDispatch();
  const status = useSelector(state => state.contact);
  const pending = useRef(null);

  useEffect(() => () => {
    pending.current?.abort();
    dispatch(setStatus('idle'));
  }, [dispatch]);

  async function send(fields) {
    if (pending.current) return false;
    const controller = new AbortController();
    pending.current = controller;
    dispatch(setStatus('sending'));
    let result = 'error';
    try {
      const response = await fetch(apiOrigin + '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
        signal: controller.signal,
      });
      const codes = { 204: 'sent', 400: 'invalid', 429: 'limited', 503: 'unavailable' };
      result = codes[response.status] || 'error';
    } catch {
      if (controller.signal.aborted) return false;
    } finally {
      pending.current = null;
    }
    if (controller.signal.aborted) return false;
    dispatch(setStatus(result));
    return result === 'sent';
  }

  return {
    send, status, sending: status === 'sending', notice: notices[status],
    clear: () => { if (status !== 'idle' && !pending.current) dispatch(setStatus('idle')); },
  };
}
