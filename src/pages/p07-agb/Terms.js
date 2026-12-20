import { useLanguage } from '../../app/language';
import PracticeFooter from '../../components/practice-footer/PracticeFooter';
import terms from './terms.json';
import './Terms.scss';

export default function Terms() {
  const { t, code } = useLanguage();
  return (
    <>
      <main className="practice-terms">
        <h1>{t(terms.title)}</h1>
        {code !== 'de' && <p>{t('Übersetzung zur Orientierung.')}</p>}
        {terms.sections.map(({ heading, body }) => (
          <section key={heading}>
            <h2>{t(heading)}</h2>
            <p>{t(body)}</p>
          </section>
        ))}
      </main>
      <PracticeFooter />
    </>
  );
}
