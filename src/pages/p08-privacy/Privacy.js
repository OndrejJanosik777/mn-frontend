import PracticeFooter from '../../components/practice-footer/PracticeFooter';
import privacy from './privacy.json';
import '../p07-agb/Terms.scss';

function renderParagraph(text) {
  const browser = text.match(/^§ (.+) \((https:\/\/[^\s)]+)\)$/);
  if (!browser) return text;
  return <>§ <a href={browser[2]} target="_blank" rel="noopener noreferrer">{browser[1]}</a></>;
}

export default function Privacy() {
  return (
    <>
      <main className="practice-terms" lang="de-CH">
        <h1>{privacy.title}</h1>
        {privacy.sections.map(({ heading, paragraphs }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map(text => <p key={text}>{renderParagraph(text)}</p>)}
          </section>
        ))}
      </main>
      <PracticeFooter />
    </>
  );
}
