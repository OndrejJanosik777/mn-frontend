import React from 'react';
import './p02.scss';

import PracticeFooter from '../../components/practice-footer/PracticeFooter';

export default function P02_ABOUT_ME() {
  return (
    <div className="p02" lang="de-CH">
      <header />
      <main>
        <h1>Über mich</h1>
        <div className="profile">
          <img alt="Ilona Łypik" src="https://images.squarespace-cdn.com/content/v1/635b8cb652d4e8330241b8e6/c34bcf48-7552-4fbc-ba7c-6e4ccac9047d/221119_Ilona_Retusche-5.jpg?format=500w" />
          <section>
            <h2>Ilona Łypik</h2>
            <h3>Meine Ausbildungen</h3>
            <ul>
              <li>Diplom in Naturheilpraxis TEN an der Heilpraktikerschule Luzern</li>
              <li>Diplom in klassischer Massage an der HPS Luzern</li>
              <li>Diplom in Fussreflexzonentherapie an der HPS Luzern</li>
              <li>Traditionelle Europäische Naturheilkunde an der HPS Luzern (bis 2023)</li>
              <li>Medizinische Energiearbeit bei Magdalena Dapczyńska in Grodzisk Mazowiecki, Polen</li>
              <li>Bachelor in deutscher Philologie mit pädagogischer Ausbildung an der Jagiellonen-Universität in Krakau, Polen</li>
            </ul>
            <h3>EMR-Zertifikat</h3>
            <p>Ich bin beim ErfahrungsMedizinischen Register (EMR) registriert. Bitte klären Sie vor dem ersten Termin mit Ihrer Zusatzversicherung, ob sie sich an den Behandlungskosten beteiligt.</p>
            <a href="https://emr.ch/therapeut/ilona.lypik">Mein EMR-Profil →</a>
          </section>
        </div>
      </main>
      <PracticeFooter />
    </div>
  );
}
