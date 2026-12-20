import { useLanguage } from '../../app/language';
import PracticeFooter from '../../components/practice-footer/PracticeFooter';
import privacy from './privacy.json';
import '../p07-agb/Terms.scss';

function renderParagraph(text) {
  const browser = text.match(/^§ (.+) \((https:\/\/[^\s)]+)\)$/);
  if (!browser) return text;
  return <>§ <a href={browser[2]} target="_blank" rel="noopener noreferrer">{browser[1]}</a></>;
}

export default function Privacy() {
  const { t, code } = useLanguage();
  return (
    <>
      <main className="practice-terms">
        <h1>{t(privacy.title)}</h1>
        {code !== 'de' && <p>{t('Übersetzung zur Orientierung.')}</p>}
        {privacy.sections.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2>{t(heading)}</h2>
            {paragraphs.map(text => <p key={text}>{renderParagraph(t(text))}</p>)}
          </section>
        ))}
      </main>
      <PracticeFooter />
    </>
  );
}
