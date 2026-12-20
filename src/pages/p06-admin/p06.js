import React, { useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { updateAdmin, logout } from '../../app/features/adminSlice';
import { appointmentApi, useTreatmentsQuery } from '../../app/features/appointmentApi';

import './p06.scss';

function csrfToken() {
  return document.cookie.split('; ').find(item => item.startsWith('csrftoken='))?.split('=')[1] || '';
}

const endpoint = '/api/appointments/admin';
const labels = { pending: 'Angefragt', confirmed: 'Bestätigt', cancelled: 'Storniert' };
const monday = date => moment(date).startOf('isoWeek').format('YYYY-MM-DD');
const errors = {
  400: 'Bitte prüfen Sie die Eingaben, Öffnungszeiten und Behandlungsdauer. Der Termin muss in der Zukunft liegen.',
  403: 'Bitte melden Sie sich mit einem Konto mit vollständigen Verwaltungsrechten an.',
  409: 'Die Zeit ist belegt oder der Eintrag wurde geändert. Bitte aktualisieren Sie die Liste.',
  429: 'Zu viele Versuche. Bitte warten Sie 15 Minuten.',
  503: 'Der Zugang zur Verwaltung ist noch nicht eingerichtet.',
};

export default function Admin() {
  const dispatch = useDispatch();
  const { rows, week, editing, notice, loading } = useSelector(state => state.admin);
  const { data: services = [], isError } = useTreatmentsQuery(undefined, { refetchOnMountOrArgChange: true });
  const current = useRef();
  const change = useCallback(values => dispatch(updateAdmin(values)), [dispatch]);

  const load = useCallback(async (target, mutation) => {
    current.current?.abort();
    const controller = new AbortController();
    current.current = controller;
    const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
    if (mutation) headers['X-CSRFToken'] = csrfToken();
    const options = { headers, signal: controller.signal };
    change({ loading: true, notice: '' });
    let saved = false;
    try {
      if (mutation) {
        const response = await fetch(endpoint + mutation.path, {
          ...options, method: mutation.method, body: JSON.stringify(mutation.body),
        });
        if (!response.ok) throw response;
        saved = true;
        change({ editing: null });
        dispatch(appointmentApi.util.invalidateTags(['Schedule']));
      }
      const result = await fetch(endpoint + '?week=' + target, options);
      if (!result.ok) throw result;
      const list = await result.json();
      if (!Array.isArray(list)) throw new Error();
      if (!controller.signal.aborted) change({
        week: target, rows: list, loading: false, editing: null,
        notice: saved ? 'Änderung gespeichert.' : '',
      });
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error.status === 403 || error.status === 401) dispatch(logout());
      change({ loading: false, notice: saved ? 'Gespeichert. Bitte Liste neu laden.' :
        errors[error.status] || 'Keine Bestätigung vom Server. Bitte aktualisieren Sie die Liste.' });
    }
  }, [change, dispatch]);

  useEffect(() => {
    load('pending');
    return () => {
      current.current?.abort();
      dispatch(logout());
    };
  }, [load, dispatch]);

  async function signOut() {
    current.current?.abort();
    dispatch(logout());
    try {
      const response = await fetch('/admin/logout/', {
        method: 'POST', headers: { 'X-CSRFToken': csrfToken() },
      });
      if (!response.ok) throw new Error();
      change({ notice: 'Sie sind abgemeldet.' });
    } catch {
      change({ notice: 'Abmeldung nicht bestätigt. Bitte melden Sie sich in der Praxisverwaltung ab.' });
    }
  }

  function save(event) {
    event.preventDefault();
    const body = Object.fromEntries(new FormData(event.currentTarget));
    body.service = Number(body.service);
    body.version = editing.version;
    load(monday(body.day), { path: editing.id ? '/' + editing.id : '', method: editing.id ? 'PUT' : 'POST', body });
  }

  function cancel(row) {
    if (window.confirm('Termin von ' + row.name + ' am ' + moment(row.day).format('DD.MM.YYYY') + ' um ' + row.time + ' stornieren?')) {
      load(monday(row.day), { path: '/' + row.id + '/cancel', method: 'POST', body: { version: row.version } });
    }
  }

  const base = week === 'pending' ? monday() : week;
  const move = offset => load(monday(moment(base).add(offset, 'weeks')));
  return (
    <main className="p06" lang="de-CH">
      <header>
        <h1>Terminverwaltung</h1>
        {rows && <button onClick={signOut}>Abmelden</button>}
      </header>
      <p role="status">{notice}</p>
      {!rows ? (
        loading ? <p>Termine werden geladen …</p> :
          <a className="admin-login" href="/admin/login/?next=/verwaltung">Zur Anmeldung →</a>
      ) : (
        <fieldset disabled={loading}>
          {isError && <p role="alert">Die Behandlungen konnten nicht geladen werden.</p>}
          {editing ? (
            <form onSubmit={save}>
              <h2>{editing.id ? 'Termin bearbeiten' : 'Neuer Termin'}</h2>
              <label>Name<input name="name" required maxLength="160" defaultValue={editing.name} /></label>
              <label>E-Mail<input name="email" type="email" required maxLength="254" defaultValue={editing.email} /></label>
              <label>Datum<input name="day" type="date" required defaultValue={editing.day} /></label>
              <label>Beginn (Schweizer Zeit)<input name="time" type="time" required step="900" defaultValue={editing.time} /></label>
              <label>Behandlung<select name="service" required defaultValue={editing.service}>
                {services.map(([id, title, minutes]) => <option key={id} value={id}>{title} · {minutes} Min.</option>)}
              </select></label>
              <label>Status<select name="status" defaultValue={editing.status}>
                <option value="pending">Angefragt</option><option value="confirmed">Bestätigt</option>
              </select></label>
              <button className="primary">Speichern</button>
              <button type="button" onClick={() => change({ editing: null, notice: '' })}>Abbrechen</button>
            </form>
          ) : <>
            <div className="tools">
              <button onClick={() => load('pending')}>Offene Anfragen</button>
              <button onClick={() => load(monday())}>Diese Woche</button>
              <button onClick={() => load(week)}>Aktualisieren</button>
              <button className="primary" onClick={() => change({ editing: { status: 'confirmed' }, notice: '' })}>+ Neuer Termin</button>
            </div>
            <div className="tools">
              <button aria-label="Vorherige Woche" onClick={() => move(-1)}>‹</button>
              <input aria-label="Woche auswählen" type="date" value={base} onChange={e => e.target.value && load(monday(e.target.value))} />
              <button aria-label="Nächste Woche" onClick={() => move(1)}>›</button>
            </div>
            <h2>{week === 'pending' ? 'Offene Anfragen · alle Wochen' :
              moment(week).format('DD.MM.') + ' – ' + moment(week).add(6, 'days').format('DD.MM.YYYY')}</h2>
            {!rows.length && <p>Keine Termine in dieser Ansicht.</p>}
            {rows.map(row => (
              <article key={row.id}>
                <div><strong>{moment(row.day).format('DD.MM.YYYY')}</strong><br />{row.time} – {row.finish}</div>
                <div><strong>{row.name}</strong><br /><a href={'mailto:' + row.email}>{row.email}</a></div>
                <div>
                  {services.find(([id]) => id === row.service)?.[1] || 'Behandlung Nr. ' + row.service}
                  <br /><b>{labels[row.status]}</b>
                  {row.mail_status && <small className="mail-status">E-Mail: {row.mail_status}</small>}
                </div>
                {row.status !== 'cancelled' && <div className="tools">
                  {row.status === 'pending' && <button className="primary" onClick={() => load(monday(row.day), {
                    path: '/' + row.id, method: 'PUT', body: { ...row, status: 'confirmed' },
                  })}>Bestätigen</button>}
                  <button onClick={() => change({ editing: row, notice: '' })}>Bearbeiten</button>
                  <button onClick={() => cancel(row)}>Stornieren</button>
                </div>}
              </article>
            ))}
          </>}
          <p>Bei der Stornierung eines zukünftigen Termins erhält die Kundschaft automatisch eine E-Mail. Prüfen Sie nach dem Speichern den E-Mail-Status. In der <a href="/admin/appointments/appointment/">Praxisverwaltung</a> können Sie den Versand erneut versuchen.</p>
        </fieldset>
      )}
    </main>
  );
}
