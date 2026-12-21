import React from 'react';
import { useTranslation } from 'react-i18next';
import { Cols, Section } from '../../Components/Section/Section';
import { PROGRAMMING_LANGUAGES } from '../../data/skills.data';
import { mm } from '../../theme/glyphs';

/** Tools as rows: label on the left, values wrapping on the right (lab t2). Spoken languages are in About. */
const Skills: React.FC = () => {
  const { t } = useTranslation('home');
  const tools = t('skills.tools.list', { returnObjects: true });
  const rows: Array<[string, string[]]> = [
    [t('skills.programmingLanguages.title'), [...PROGRAMMING_LANGUAGES]],
    [t('skills.tools.title'), Array.isArray(tools) ? (tools as string[]) : []],
  ];

  return (
    <Section id="tools" num="03" title={t('sections.tools')}>
      <Cols>
        <dl className="table-rows">
          {rows.map(([label, items]) => (
            <div key={label}>
              <dt>{mm(label)}</dt>
              <dd>
                {items.map((item) => <span key={item}>{item}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </Cols>
    </Section>
  );
};

export default Skills;
