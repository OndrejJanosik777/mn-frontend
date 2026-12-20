import { useLanguage } from '../../app/language';
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import PracticeFooter from '../../components/practice-footer/PracticeFooter';
import { treatments, treatmentUrl } from '../../app/treatments';
import './p01.scss';

const image = (path, width = 500) =>
  'https://images.squarespace-cdn.com/content/v1/635b8cb652d4e8330241b8e6/' + path + '?format=' + width + 'w';

const photos = [
  '6ec8b8a1-ef9d-43f7-a4f8-9352ec97f9b6/221119_Ilona-21.jpg',
  '83406e59-2d86-4e31-9ff9-05af8777cbf5/221119_Ilona-108.jpg',
  '12b8fdef-915d-4cc0-a4cf-14179daece77/221119_Ilona-79.jpg',
  'b868f735-d2cc-44f9-b95f-3c89f9885fc4/221119_Ilona-5.jpg',
  '61a6255a-6c79-492e-9427-c2bfa68d72b4/221119_Ilona-3.jpg',
];

function Gallery() {
  const { t } = useLanguage();
  const strip = useRef(null);

  function scroll(direction) {
    const row = strip.current;
    const end = row.scrollWidth - row.clientWidth;
    if (direction > 0 && row.scrollLeft >= end - 1) row.scrollTo(0, 0);
    else if (direction < 0 && row.scrollLeft <= 1) row.scrollTo(end, 0);
    else row.scrollBy(direction * row.clientWidth * 0.75, 0);
  }

  return (
    <section className="gallery" aria-label={t('Einblicke in die Praxis')}>
      <div ref={strip}>
        {photos.map(photo => <img key={photo} src={image(photo, 750)} alt="" loading="lazy" />)}
      </div>
      <button aria-label={t('Vorheriges Bild')} onClick={() => scroll(-1)}>‹</button>
      <button aria-label={t('Nächstes Bild')} onClick={() => scroll(1)}>›</button>
    </section>
  );
}

export default function P01_WELCOME() {
  const { t } = useLanguage();
  return (
    <div className="p01">
      <header>
        <img src={image('8541eab7-82bb-4ee7-855d-d4a30ef9142c/Logo+Ilona_Libelle_neg.png', 1000)} alt="Medicina Naturalis – Ilona Łypik" />
      </header>
      <main>
        <section className="intro">
          <h1>Ilona Łypik<br />{t('Praxis für Naturheilkunde TEN')}</h1>
          <h2>{t('Ihre Natur ruft Sie.')}</h2>
          <p>{t('Willkommen bei Medicina Naturalis in Buchs SG. In meiner Praxis verbinde ich die Traditionelle Europäische Naturheilkunde (TEN) mit heutigen Arbeitsmethoden.')}</p>
          <p>{t('Was beschäftigt Sie im Alltag? Wann machen sich Ihre Beschwerden bemerkbar? Im persönlichen Gespräch nehmen wir uns Zeit für diese Fragen und besprechen, welche Behandlung zu Ihnen passt.')}</p>
        </section>
        <section className="portrait">
          <img src={image('c34bcf48-7552-4fbc-ba7c-6e4ccac9047d/221119_Ilona_Retusche-5.jpg')} alt="Ilona Łypik" />
          <div>
            <h2>{t('Ich bin Ilona Łypik')}</h2>
            <p>{t('Als diplomierte Naturheilpraktikerin TEN begleite ich Sie auf Ihrem Weg zu mehr Wohlbefinden. Hier können Sie mich und meine Arbeitsweise kennenlernen.')}</p>
            <Link to="/ueber-mich">{t('Mehr über mich →')}</Link>
          </div>
        </section>
        <section id="angebot">
          <h2>{t('Angebot')}</h2>
          <div>
            {treatments.map(([title, slug, photo]) => (
              <Link key={slug} to={treatmentUrl(slug)}>
                <img loading="lazy" src={image(photo)} alt="" />
                {t(title)}
              </Link>
            ))}
          </div>
          <Link className="booking" to="/termin-reservation">{t('Termin buchen')}</Link>
        </section>
        <Gallery />
      </main>
      <PracticeFooter />
    </div>
  );
}
