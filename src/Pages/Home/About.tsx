import React from 'react';
import { useTranslation } from 'react-i18next';
import { Cols, Section } from '../../Components/Section/Section';
import { mm } from '../../theme/glyphs';

interface Fact {
  title: string;
  text: string;
}

const About: React.FC = () => {
  const { t } = useTranslation('home');
  const facts = t('about.facts', { returnObjects: true }) as Fact[];
  const spoken = t('skills.languages.list', { returnObjects: true }) as string[];

  return (
    <Section id="about" num="04" title={t('about.title')}>
      <Cols>
        <div className="about__text">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
        </div>
        <ul className="facts">
          {Array.isArray(facts) && facts.map((fact) => (
            <li key={fact.title}>
              <h3 className="facts__title d">{mm(fact.title)}</h3>
              <p>{fact.text}</p>
            </li>
          ))}
          {/* spoken languages: 4th fact (lab l1) */}
          <li>
            <h3 className="facts__title d">{mm(t('skills.languages.title'))}</h3>
            <p>
              {Array.isArray(spoken) && spoken.map((lang, i) => (
                <React.Fragment key={lang}>{i > 0 && <br />}{lang}</React.Fragment>
              ))}
            </p>
          </li>
        </ul>
      </Cols>
    </Section>
  );
};

export default About;
