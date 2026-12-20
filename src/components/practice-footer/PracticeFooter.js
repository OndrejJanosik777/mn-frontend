import { useLanguage } from '../../app/language';
import React from 'react';
import { Link } from 'react-router-dom';
import { apiOrigin } from '../../app/apiOrigin';
import './PracticeFooter.scss';

import { useHoursQuery } from '../../app/features/appointmentApi';
import { formatTime } from '../../app/openingHours';

export default function PracticeFooter() {
  const { t } = useLanguage();
  const { data: openingHours = [], isError, isLoading } = useHoursQuery(undefined, { refetchOnMountOrArgChange: true });
  return (
    <footer className="practice-footer">
        <section>
          <h2>{t('Öffnungszeiten')}</h2>
          {isLoading && <p>{t('Öffnungszeiten werden geladen …')}</p>}
          {isError && <p>{t('Öffnungszeiten derzeit nicht verfügbar.')}</p>}
          <dl>{openingHours.map(([day, periods]) => (
            <div key={day}><dt>{t(day)}</dt><dd>{periods.map(([start, end]) => (
              <div key={start}>{formatTime(start, '.')} – {formatTime(end, '.')}</div>
            ))}</dd></div>
          ))}</dl>
        </section>
        <section>
          <h2>{t('Kontakt')}</h2>
          <address>Ilona Łypik<br />Wiedenstrasse 52c<br />9470 Buchs SG</address>
          <a href="mailto:kontakt@medicina-naturalis.ch">kontakt@medicina-naturalis.ch</a><br />
          <a href="tel:+41786416327">+41 78 641 63 27</a>
          <Link className="contact-link" to="/kontakt">{t('Kontaktformular →')}</Link>
          <a className="admin-link" href={apiOrigin + '/admin/'}>{t('Praxisverwaltung')}</a>
        </section>
      </footer>
  );
}
