import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import PracticeFooter from '../../components/practice-footer/PracticeFooter';
import './p01.scss';

const image = (path, width = 500) =>
  'https://images.squarespace-cdn.com/content/v1/635b8cb652d4e8330241b8e6/' + path + '?format=' + width + 'w';

const treatments = [
  ['Naturheilkundliche Diagnostik', 'naturheilkundliche-diagnostik', 'd2f9fba6-1a20-4228-9c5e-8bbce76c7cba/Irisdiagnose.jpg'],
  ['Klassische Massage', 'klassische-massage', '6458eab2-8c27-4550-8bfe-5d3af70fa8e5/Kreis_3.png'],
  ['Klassische Fussreflexzonen-Massage', 'fussreflexzonenmassage', '76ecd5cf-f994-4d91-b6a7-c8215c765430/Kreis_32.png'],
  ['Energetische Behandlungen', 'energiebehandlung', '3c923ff9-3035-4681-88a7-d14607c05cde/Kreis_33.png'],
  ['Reflektorische Lymphdrainage', 'reflektorische-lymphdrainage', '6125c24b-4d6c-4be8-b6f6-6a00f4b7aaed/Kreis_34.png'],
  ['Psycho-Zonen-Massage', 'psychozonen-massage', 'c4ea7f47-77bd-45d5-ba3f-eb4141bb3b77/Kreis_1.png'],
  ['Pränatale Metamorphose', 'praenatale-metamorphose', '753d2ccf-9429-47d8-ba95-5e61b22eab62/Kreis_2.png'],
];

const photos = [
  '6ec8b8a1-ef9d-43f7-a4f8-9352ec97f9b6/221119_Ilona-21.jpg',
  '83406e59-2d86-4e31-9ff9-05af8777cbf5/221119_Ilona-108.jpg',
  '12b8fdef-915d-4cc0-a4cf-14179daece77/221119_Ilona-79.jpg',
  'b868f735-d2cc-44f9-b95f-3c89f9885fc4/221119_Ilona-5.jpg',
  '61a6255a-6c79-492e-9427-c2bfa68d72b4/221119_Ilona-3.jpg',
];

function Gallery() {
  const strip = useRef(null);

  function scroll(direction) {
    const row = strip.current;
    const end = row.scrollWidth - row.clientWidth;
    if (direction > 0 && row.scrollLeft >= end - 1) row.scrollTo(0, 0);
    else if (direction < 0 && row.scrollLeft <= 1) row.scrollTo(end, 0);
    else row.scrollBy(direction * row.clientWidth * 0.75, 0);
  }

  return (
    <section className="gallery" aria-label="Einblicke in die Praxis">
      <div ref={strip}>
        {photos.map(photo => <img key={photo} src={image(photo, 750)} alt="" loading="lazy" />)}
      </div>
      <button aria-label="Vorheriges Bild" onClick={() => scroll(-1)}>‹</button>
      <button aria-label="Nächstes Bild" onClick={() => scroll(1)}>›</button>
    </section>
  );
}

export default function P01_WELCOME() {
  return (
    <div className="p01" lang="de-CH">
      <header>
        <img src={image('8541eab7-82bb-4ee7-855d-d4a30ef9142c/Logo+Ilona_Libelle_neg.png', 1000)} alt="Medicina Naturalis – Ilona Łypik" />
        <a href="#angebot">Angebot ↓</a>
      </header>
      <main>
        <section className="intro">
          <h1>Ilona Łypik<br />Praxis für Naturheilkunde TEN</h1>
          <h2>Ihre Natur ruft Sie.</h2>
          <p>Willkommen bei Medicina Naturalis in Buchs SG. In meiner Praxis verbinde ich die Traditionelle Europäische Naturheilkunde (TEN) mit heutigen Arbeitsmethoden.</p>
          <p>Was beschäftigt Sie im Alltag? Wann machen sich Ihre Beschwerden bemerkbar? Im persönlichen Gespräch nehmen wir uns Zeit für diese Fragen und besprechen, welche Behandlung zu Ihnen passt.</p>
        </section>
        <section className="portrait">
          <img src={image('c34bcf48-7552-4fbc-ba7c-6e4ccac9047d/221119_Ilona_Retusche-5.jpg')} alt="Ilona Łypik" />
          <div>
            <h2>Ich bin Ilona Łypik</h2>
            <p>Als diplomierte Naturheilpraktikerin TEN begleite ich Sie auf Ihrem Weg zu mehr Wohlbefinden. Hier können Sie mich und meine Arbeitsweise kennenlernen.</p>
            <Link to="/about-me">Mehr über mich →</Link>
          </div>
        </section>
        <section id="angebot">
          <h2>Angebot</h2>
          <div>
            {treatments.map(([title, slug, photo]) => (
              <a key={slug} href={'https://medicina-naturalis.ch/' + slug}>
                <img loading="lazy" src={image(photo)} alt="" />
                {title}
              </a>
            ))}
          </div>
          <Link className="booking" to="/termin-reservation">Termin buchen</Link>
        </section>
        <Gallery />
      </main>
      <PracticeFooter />
    </div>
  );
}
