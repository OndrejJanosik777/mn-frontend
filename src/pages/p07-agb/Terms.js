import PracticeFooter from '../../components/practice-footer/PracticeFooter';
import terms from './terms.json';
import './Terms.scss';

export default function Terms() {
  return (
    <>
      <main className="practice-terms" lang="de-CH">
        <h1>{terms.title}</h1>
        {terms.sections.map(({ heading, body }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
      </main>
      <PracticeFooter />
    </>
  );
}
