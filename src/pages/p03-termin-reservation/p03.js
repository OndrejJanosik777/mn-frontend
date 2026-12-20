import React, { useEffect } from 'react';
import { selectSlot, toggleForm, changeName, reviewReservation, resetReservation } from '../../app/features/reservationSlice';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveService, setActiveMoment, setActiveKW } from '../../app/features/apiSlice.js';
import { appointmentRows, openingHours } from '../../app/openingHours';
import './p03.scss';

const services = [
  [1, 'Erstkonsultation', 45],
  [2, 'Klassische Massage', 60],
  [3, 'Klassische Massage', 90],
  [4, 'Klassische Fussreflexzonen-Massage', 60],
  [5, 'Reflektorische Lymphdrainage', 60],
  [6, 'Psychozonen-Massage am Fuss', 60],
  [7, 'Pränatale Metamorphose', 60],
  [8, 'Energiebehandlung', 90],
];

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
  const { slot, expanded, first, last, reviewed } = useSelector(state => state.reservation);
  useEffect(() => {
    window.scrollTo(0, 0);
    return () => { dispatch(resetReservation()); };
  }, [dispatch]);
  const service = services.find(([id]) => id === activeService);
  const rows = appointmentRows(service ? service[2] : 45);
  const monday = activeMoment.clone().startOf('isoWeek');
  const friday = monday.clone().add(4, 'days');

  function changeWeek(offset) {
    const next = activeMoment.clone().add(offset, 'week');
    dispatch(setActiveMoment(next));
    dispatch(setActiveKW(next.format('WW')));
  }

  function handleNameChange(event) {
    const { name, value } = event.target;
    dispatch(changeName({ name, value }));
  }

  function review(event) {
    event.preventDefault();
    dispatch(reviewReservation());
  }

  return (
    <div className="p03" lang="de">
      <header>
        <Icon />
        <div><h1>Termin Reservation</h1>Wählen Sie Ihre Behandlung, Datum und Uhrzeit.</div>
      </header>
      <main>
        <section>
          <h2><span>1</span>Behandlung auswählen</h2>
          <div className="choices"><div>
          {services.map(([id, name, minutes]) => (
            <button key={id} className="service" aria-pressed={activeService === id}
              onClick={() => { if (id !== activeService) dispatch(setActiveService(id)); }}>
              {name}<strong>{minutes} min</strong>
            </button>
          ))}
          </div>
          <aside aria-live="polite">
            <Icon type={[4,6].includes(activeService) ? 'feet' : 'lotus'} />
            <h3>{service ? service[1] : 'Ihre Behandlung'}</h3>
            {service ? descriptions[activeService - 1] : 'Wählen Sie eine Behandlung, um mehr darüber zu erfahren.'}
            <Icon />
          </aside>
          </div>
        </section>
        <section>
          <h2><span>2</span>Datum und Uhrzeit wählen</h2>
          <div className="week">
            <button aria-label="Vorherige Woche" onClick={() => changeWeek(-1)}>‹</button>
            <div aria-live="polite">
              <Icon type="date" /> KW {monday.format('WW')} ({formatDate(monday)} – {formatDate(friday)})
            </div>
            <button aria-label="Nächste Woche" onClick={() => changeWeek(1)}>›</button>
          </div>
          <p>{service ? "Startzeiten für " + service[2] + " Minuten" : "Bitte zuerst eine Behandlung wählen."} · Für weitere Zeiten nach unten scrollen.</p>
          <div className="calendar">
            {openingHours.map(([weekday], i) => {
              const day = weekday.slice(0, 2);
              const date = monday.clone().add(i, 'days');
              return (
                <div key={day}>
                  <div className="day">{day}<b>{date.date()}. {months[date.month()]}</b></div>
                  {rows.map(({ time, available }) => {
                    const label = day + ', ' + formatDate(date) + ' · ' + time + ' Uhr';
                    return !available[i] ? <span key={time}>–</span> :
                      <button disabled={!service} key={time} aria-label={label} aria-pressed={slot === label}
                        onClick={() => dispatch(selectSlot(label))}>{time}</button>;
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
            <div><dt><Icon type="date" />Datum</dt><dd>{slot.split(' · ')[0] || '–'}</dd></div>
            <div><dt><Icon type="clock" />Uhrzeit</dt><dd>{slot.split(' · ')[1] || '–'}</dd></div>
          </dl>
          <button className="book" disabled={!service || !slot} aria-expanded={expanded}
            onClick={() => dispatch(toggleForm())}><Icon type="date" />Termin buchen</button>
          {expanded && <>
          <form onSubmit={review}>
            <label>Vorname<input name="first" value={first} onChange={handleNameChange} autoComplete="given-name" required pattern=".*\S.*" /></label>
            <label>Nachname<input name="last" value={last} onChange={handleNameChange} autoComplete="family-name" required pattern=".*\S.*" /></label>
            <button disabled={!service || !slot}>Termin prüfen →</button>
          </form>
          <div role="status">
            {reviewed && <p>{first.trim()} {last.trim()} · {service[1]} ({service[2]} Min.) · {slot}</p>}
            Vorschau ohne Abgleich mit bereits gebuchten Terminen. Es wird keine Buchung übermittelt.
          </div>
          </>}
        </section>
      </main>
    </div>
  );
}
