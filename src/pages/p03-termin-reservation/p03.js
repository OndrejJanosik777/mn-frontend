import { useTreatmentsQuery, useHoursQuery, useBusyQuery, useRequestAppointmentMutation } from '../../app/features/appointmentApi';
import React, { useEffect } from 'react';
import { Link } from 'react-router';
import { selectSlot, toggleForm, changeName, changeConfirmation, reviewReservation, resetReservation } from '../../app/features/reservationSlice';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveService, setActiveMoment, setActiveKW } from '../../app/features/apiSlice.js';
import { appointmentRows, formatTime } from '../../app/openingHours';
import './p03.scss';



const termsUrl = '/agb';
const months = 'Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez'.split(' ');
const descriptions = [
  'Wir besprechen Ihre Wünsche und planen gemeinsam die erste Behandlung.',
  'Eine klassische Massage mit Fokus auf die von Ihnen gewählten Körperbereiche.',
  'Eine längere Massage mit Zeit für mehrere Körperbereiche.',
  'Mit gezielten Druckbewegungen werden einzelne Reflexzonen an den Füssen massiert.',
  'Eine sanfte Behandlung mit ruhigen, rhythmischen Griffen.',
  'Eine Fussmassage mit sanften Berührungen ausgewählter Zonen.',
  'Eine ruhige Behandlung mit feinen Berührungen an Füssen, Händen und Kopf.',
  'Eine stille Auszeit mit viel Raum für Ruhe und Entspannung.',
];

function Icon({ type = 'lotus' }) {
  const paths = {
    lotus: 'M12 20Q5 13 12 3Q19 13 12 20ZM10 20Q3 18 3 7L8 10M14 20Q21 18 21 7L16 10M4 13L1 14Q4 21 10 21M20 13L23 14Q20 21 14 21',
    date: 'M3 5H21V21H3ZM3 10H21M7 3V7M17 3V7M7 14H8M12 14H13M17 14H18M7 17H8M12 17H13',
    clock: 'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',
    feet: 'M8 19C8 23 4 22 4 18S0 8 5 7S8 13 8 19ZM16 16C16 20 20 19 20 15S24 5 19 4S16 10 16 16ZM8 4V3M5 4V3.5M2 5V4.8M16 2V1M19 1V1.5M22 3V2.8',
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d={paths[type]} /></svg>;
}

function formatDate(date) {
  return date.date() + '. ' + months[date.month()] + ' ' + date.year();
}

export default function P03_TERMIN_RESERVATION() {
  const { activeService, activeMoment } = useSelector(state => state.api);
  const dispatch = useDispatch();
  const { slot, expanded, first, last, email, reviewed, privacyRead, termsAccepted } = useSelector(state => state.reservation);
  useEffect(() => {
    window.scrollTo(0, 0);
    return () => { dispatch(resetReservation()); };
  }, [dispatch]);
  const catalog = useTreatmentsQuery(undefined, { refetchOnMountOrArgChange: true });
  const hours = useHoursQuery(undefined, { refetchOnMountOrArgChange: true });
  const services = catalog.data || [];
  const openingHours = hours.data || [];
  const service = services.find(([id]) => id === activeService);
  const rows = appointmentRows(service ? service[2] : 45, openingHours);
  const monday = activeMoment.clone().startOf('isoWeek');
  const lastDay = monday.clone().add(openingHours.at(-1)?.[2] ?? 4, 'days');

  const { currentData: schedule, isError, refetch } = useBusyQuery(monday.format('YYYY-MM-DD'), {
    pollingInterval: 30000, refetchOnMountOrArgChange: true,
  });
  const [request, { isLoading, error, isSuccess, reset }] = useRequestAppointmentMutation();

  function blocked(day, time) {
    if (!schedule || isError || catalog.isError || hours.isError || day + ' ' + time <= schedule.now) return true;
    const finish = formatTime(Number(time.slice(0, 2)) * 60 + Number(time.slice(3)) + (service?.[2] || 45));
    return schedule.busy.some(item => item.day === day && item.time < finish && item.finish > time);
  }

  async function submit(event) {
    event.preventDefault();
    if (!privacyRead || !termsAccepted || !service || isLoading || !slot || blocked(slot.day, slot.time)) return;
    if (!reviewed) {
      dispatch(reviewReservation());
      return;
    }
    const result = await request({
      service: activeService, day: slot.day, time: slot.time,
      name: first.trim() + ' ' + last.trim(), email: email.trim(),
      privacyRead, termsAccepted,
    });
    if (!result.error) dispatch(resetReservation());
  }

  function changeWeek(offset) {
    reset();
    const next = activeMoment.clone().add(offset, 'week');
    dispatch(setActiveMoment(next));
    dispatch(setActiveKW(next.format('WW')));
  }

  function handleConfirmation({ target: { name, checked } }) {
    dispatch(changeConfirmation({ name, checked }));
  }

  function handleNameChange(event) {
    const { name, value } = event.target;
    dispatch(changeName({ name, value }));
  }


  return (
    <div className="p03" lang="de">
      <header>
        <Icon />
        <div><h1>Termin Reservation</h1>Wählen Sie Ihre Behandlung, Datum und Uhrzeit.</div>
      </header>
      <main>
        <fieldset disabled={isLoading}>
        <section>
          <h2><span>1</span>Behandlung auswählen</h2>
          {(catalog.isLoading || hours.isLoading) && <p>Praxisdaten werden geladen …</p>}
          {(catalog.isError || hours.isError) && <p role="alert">Praxisdaten konnten nicht geladen werden. <button onClick={() => { catalog.refetch(); hours.refetch(); }}>Erneut laden</button></p>}
          <div className="choices"><div>
          {services.map(([id, name, minutes]) => (
            <button key={id} className="service" aria-pressed={activeService === id}
              onClick={() => { if (id !== activeService) { reset(); dispatch(setActiveService(id)); } }}>
              {name}<strong>{minutes} min</strong>
            </button>
          ))}
          </div>
          <aside aria-live="polite">
            <Icon type={[4,6].includes(activeService) ? 'feet' : 'lotus'} />
            <h3>{service ? service[1] : 'Ihre Behandlung'}</h3>
            {service ? (service[3] || descriptions[activeService - 1] || '') : 'Wählen Sie eine Behandlung, um mehr darüber zu erfahren.'}
            <Icon />
          </aside>
          </div>
        </section>
        <section>
          <h2><span>2</span>Datum und Uhrzeit wählen</h2>
          <div className="week">
            <button aria-label="Vorherige Woche" onClick={() => changeWeek(-1)}>‹</button>
            <div aria-live="polite">
              <Icon type="date" /> KW {monday.format('WW')} ({formatDate(monday)} – {formatDate(lastDay)})
            </div>
            <button aria-label="Nächste Woche" onClick={() => changeWeek(1)}>›</button>
          </div>
          <p>{service ? "Startzeiten für " + service[2] + " Minuten" : "Bitte zuerst eine Behandlung wählen."} · Für weitere Zeiten nach unten scrollen.</p>
          {isError && <p role="alert">Zeiten konnten nicht geladen werden. <button onClick={refetch}>Erneut laden</button></p>}
          {!schedule && !isError && <p>Termine werden geladen …</p>}
          {hours.data && !hours.isError && !rows.length && <p>Keine passenden Öffnungszeiten verfügbar.</p>}
          <div className="calendar">
            {openingHours.map(([weekday, , weekdayIndex], i) => {
              const day = weekday.slice(0, 2);
              const date = monday.clone().add(weekdayIndex, 'days');
              const iso = date.format('YYYY-MM-DD');
              return (
                <div key={day}>
                  <div className="day">{day}<b>{date.date()}. {months[date.month()]}</b></div>
                  {rows.map(({ time, available }) => {
                    const label = day + ', ' + formatDate(date) + ' · ' + time + ' Uhr';
                    return !available[i] || blocked(iso, time) ? <span key={time}>–</span> :
                      <button disabled={!service} key={time} aria-label={label} aria-pressed={slot?.label === label}
                        onClick={() => { reset(); dispatch(selectSlot({ day: iso, time, label })); }}>{time}</button>;
                  })}
                </div>
              );
            })}
          </div>
        </section>
        <section className="details">
          <h2><span>3</span>Buchung abschliessen</h2>
          <dl>
            <div><dt><Icon />Behandlung</dt><dd>{service?.[1] || '–'}</dd></div>
            <div><dt><Icon type="clock" />Dauer</dt><dd>{service ? service[2] + ' Minuten' : '–'}</dd></div>
            <div><dt><Icon type="date" />Datum</dt><dd>{slot?.label.split(' · ')[0] || '–'}</dd></div>
            <div><dt><Icon type="clock" />Uhrzeit</dt><dd>{slot?.label.split(' · ')[1] || '–'}</dd></div>
          </dl>
          <div className="booking-actions">
            <button className="book" disabled={!service || !slot} aria-expanded={expanded}
              onClick={() => dispatch(toggleForm())}><Icon type="date" />Termin buchen</button>
            <Link className="terms-link" to={termsUrl} target="_blank" rel="noopener noreferrer">
              AGB lesen <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {expanded && service && <>
          <form onSubmit={submit}>
            <label>Vorname<input name="first" value={first} onChange={handleNameChange} maxLength={79} autoComplete="given-name" required pattern=".*\S.*" /></label>
            <label>Nachname<input name="last" value={last} onChange={handleNameChange} maxLength={79} autoComplete="family-name" required pattern=".*\S.*" /></label>
            <label>E-Mail<input type="email" name="email" autoComplete="email" maxLength={254} required value={email} onChange={handleNameChange} /></label>
            <label className="confirmation">
              <input type="checkbox" name="privacyRead" checked={privacyRead} onChange={handleConfirmation} required />
              <span>Ich habe die <a href="https://medicina-naturalis.ch/datenschutz" target="_blank" rel="noopener noreferrer">Datenschutzerklärung</a> gelesen.</span>
            </label>
            <label className="confirmation">
              <input type="checkbox" name="termsAccepted" checked={termsAccepted} onChange={handleConfirmation} required />
              <span>Ich akzeptiere die <Link to={termsUrl} target="_blank" rel="noopener noreferrer">Allgemeinen Geschäftsbedingungen (AGB)</Link>.</span>
            </label>
            {reviewed && <p>{first.trim()} {last.trim()} · {service[1]} ({service[2]} Min.) · {slot.label}</p>}
            <button disabled={!slot || blocked(slot.day, slot.time)}>
              {isLoading ? 'Wird gespeichert …' : reviewed ? 'Anfrage absenden' : 'Termin prüfen →'}
            </button>
          </form>
          </>}
          <div role="status">
            {isSuccess && <p>Ihre Anfrage ist eingegangen. Der Termin ist erst nach Bestätigung durch die Praxis verbindlich.</p>}
            {slot && (error?.status === 409 || (schedule && !isError && blocked(slot.day, slot.time))) ?
              <p>Diese Zeit ist nicht mehr verfügbar. Bitte wählen Sie eine andere Zeit.</p> :
              error && <p>Die Anfrage konnte nicht gespeichert werden. Bitte prüfen Sie die Eingaben oder kontaktieren Sie die Praxis.</p>}
          </div>
        </section>
        </fieldset>
      </main>
    </div>
  );
}
