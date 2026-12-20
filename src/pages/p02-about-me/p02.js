import { useLanguage } from '../../app/language';
import React from 'react';
import './p02.scss';

import PracticeFooter from '../../components/practice-footer/PracticeFooter';

export default function P02_ABOUT_ME() {
  const { t } = useLanguage();
  return (
    <div className="p02">
      <header />
      <main>
        <h1>{t('Über mich')}</h1>
        <div className="profile">
          <img alt="Ilona Łypik" src="https://images.squarespace-cdn.com/content/v1/635b8cb652d4e8330241b8e6/c34bcf48-7552-4fbc-ba7c-6e4ccac9047d/221119_Ilona_Retusche-5.jpg?format=500w" />
          <section>
            <h2>Ilona Łypik</h2>
            <h3>{t('Meine Ausbildungen')}</h3>
            <ul>
              <li>{t('Diplom in Naturheilpraxis TEN an der Heilpraktikerschule Luzern')}</li>
              <li>{t('Diplom in klassischer Massage an der HPS Luzern')}</li>
              <li>{t('Diplom in Fussreflexzonentherapie an der HPS Luzern')}</li>
              <li>{t('Traditionelle Europäische Naturheilkunde an der HPS Luzern (bis 2023)')}</li>
              <li>{t('Medizinische Energiearbeit bei Magdalena Dapczyńska in Grodzisk Mazowiecki, Polen')}</li>
              <li>{t('Bachelor in deutscher Philologie mit pädagogischer Ausbildung an der Jagiellonen-Universität in Krakau, Polen')}</li>
            </ul>
            <h3>{t('EMR-Zertifikat')}</h3>
            <p>{t('Ich bin beim ErfahrungsMedizinischen Register (EMR) registriert. Bitte klären Sie vor dem ersten Termin mit Ihrer Zusatzversicherung, ob sie sich an den Behandlungskosten beteiligt.')}</p>
            <a className="emr-profile" href="https://emr.ch/therapeut/ilona.lypik" target="_blank" rel="noopener noreferrer">
              <img src="https://images.squarespace-cdn.com/content/v1/635b8cb652d4e8330241b8e6/d9b08b32-bf61-458d-acce-ef96e1f21ac1/1659620719.png?format=300w" width="300" height="135" loading="lazy" alt="" />
              <span>{t('Mein EMR-Profil ↗')}</span>
            </a>
          </section>
        </div>
      </main>
      <PracticeFooter />
    </div>
  );
}
