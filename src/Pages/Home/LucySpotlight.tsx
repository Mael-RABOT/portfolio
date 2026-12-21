import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { useLocalePath } from '../../i18n/locale';
import { Cols, Section } from '../../Components/Section/Section';
import { LUCY_LINKS } from '../../data/contact.data';
import { mm } from '../../theme/glyphs';
import LucyDiagram from './LucyDiagram';

const LINK_KEYS = ['site', 'docs', 'github', 'discord'] as const;

const LucySpotlight: React.FC = () => {
  const { t } = useTranslation('home');
  const navigate = useNavigate();
  const lp = useLocalePath();

  return (
    <Section id="lucy" num="02" title={t('sections.lucy')}>
      <Cols
        className="lucy"
        aside={
          <>
            <p className="lucy__title d" aria-hidden="true">{mm(t('lucy.title'))}</p>
            <p className="lucy__sub d">{mm(t('lucy.subtitle'))}</p>
            <p className="status"><span>{mm(t('lucy.status'))}</span></p>
            <p className="muted">{t('lucy.description')}</p>
            <ul className="lucy__links">
              {LINK_KEYS.map((key) => (
                <li key={key}>
                  <a className="lnk" href={LUCY_LINKS[key]} target="_blank" rel="noopener noreferrer">{t(`lucy.links.${key}`)}</a>
                  <span>{t(`lucy.links.${key}Desc`)}</span>
                </li>
              ))}
            </ul>
            <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate(lp('/projects/lucy'))}>
              {mm(t('lucy.cta'))}
            </Button>
          </>
        }
      >
        <LucyDiagram />
      </Cols>
    </Section>
  );
};

export default LucySpotlight;
