import React from 'react';
import { Link } from 'react-router-dom';
import { apiOrigin } from '../../app/apiOrigin';
import './PracticeFooter.scss';

import { useHoursQuery } from '../../app/features/appointmentApi';
import { formatTime } from '../../app/openingHours';

export default function PracticeFooter() {
  const { data: openingHours = [], isError, isLoading } = useHoursQuery(undefined, { refetchOnMountOrArgChange: true });
  return (
    <footer className="practice-footer">
        <section>
          <h2>Öffnungszeiten</h2>
          {isLoading && <p>Öffnungszeiten werden geladen …</p>}
          {isError && <p>Öffnungszeiten derzeit nicht verfügbar.</p>}
          <dl>{openingHours.map(([day, periods]) => (
            <div key={day}><dt>{day}</dt><dd>{periods.map(([start, end]) => (
              <div key={start}>{formatTime(start, '.')} – {formatTime(end, '.')}</div>
            ))}</dd></div>
          ))}</dl>
        </section>
        <section>
          <h2>Kontakt</h2>
          <address>Ilona Łypik<br />Wiedenstrasse 52c<br />9470 Buchs SG</address>
          <a href="mailto:kontakt@medicina-naturalis.ch">kontakt@medicina-naturalis.ch</a><br />
          <a href="tel:+41786416327">+41 78 641 63 27</a>
          <Link className="contact-link" to="/kontakt">Kontaktformular →</Link>
          <a className="admin-link" href={apiOrigin + '/admin/'}>Praxisverwaltung</a>
        </section>
      </footer>
  );
}
