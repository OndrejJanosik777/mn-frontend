import { useTreatmentsQuery } from '../../app/features/appointmentApi';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setActiveService } from '../../app/features/apiSlice';
import PracticeFooter from '../../components/practice-footer/PracticeFooter';
import { descriptions, methods } from './content';
import './p05.scss';

export default function TreatmentPage({ slug, title }) {
  const dispatch = useDispatch();
  const info = descriptions[slug];
  const { data: services = [] } = useTreatmentsQuery(undefined, { refetchOnMountOrArgChange: true });
  const choices = services.filter(([id]) => info.booking.some(([serviceId]) => id === serviceId));
  const diagnostic = slug === 'naturheilkundliche-diagnostik';
  const photo = number => require('./images/' + slug + '-' + number + '.webp');

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  return (
    <div className="p05" lang="de-CH">
      <header><img src={photo(0)} alt="" /></header>
      <main>
        <h1>{info.title || title}</h1>
        {info.subtitle && <h2>{info.subtitle}</h2>}
        <p className="intro">{info.intro}</p>
        {diagnostic && (
          <section>
            <h2>Diagnostik und Behandlungsmethoden</h2>
            <p>Diese traditionellen Methoden ersetzen keine ärztliche Abklärung. Vor einer Behandlung besprechen wir mögliche Risiken und Gründe, die gegen das Verfahren sprechen.</p>
            <div className="methods">
              {methods.map(([name, text, index]) => (
                <article key={name}>
                  {index && <img src={photo(index)} loading="lazy" alt="" />}
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="treatment">
          {!diagnostic && <img src={photo(1)} alt={info.title || title} />}
          <div>
            <h2>{diagnostic ? 'Erstkonsultation' : 'Ablauf der Behandlung'}</h2>
            <p>{info.method}</p>
            <h3>{diagnostic ? 'Was erwartet Sie beim ersten Termin?' : 'Mögliche Anliegen'}</h3>
            <ul>{info.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
            {!choices.length && <Link to="/termin-reservation">Zur Terminreservation →</Link>}
            {choices.map(([id, , minutes]) => (
              <Link key={id} to="/termin-reservation" onClick={() => dispatch(setActiveService(id))}>
                {minutes} Min. · Termin buchen →
              </Link>
            ))}
          </div>
        </section>
      </main>
      <PracticeFooter />
    </div>
  );
}
