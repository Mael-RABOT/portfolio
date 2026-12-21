import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { useLocalePath } from '../../i18n/locale';
import { Dims, Section } from '../../Components/Section/Section';
import { mm } from '../../theme/glyphs';

/** First screen: the name on the right with its dimension lines, the tagline and actions bottom-left. */
const Hero: React.FC = () => {
  const { t } = useTranslation('home');
  const navigate = useNavigate();
  const lp = useLocalePath();

  return (
    <Section id="intro" num="00" title={t('sections.intro')} bare className="hero">
      <div className="hero__lead">
        <p className="hero__tagline">
          <Trans t={t} i18nKey="hero.tagline" components={[<strong key="epitech" />, <strong key="lucy" />]} />
        </p>
        <div className="actions">
          <Button variant="contained" onClick={() => navigate(lp('/projects'))}>{mm(t('hero.ctaWork'))}</Button>
          <Button variant="outlined" onClick={() => navigate(lp('/contact'))}>{mm(t('hero.ctaContact'))}</Button>
        </div>
      </div>
      <Dims as="h1" className="hero__name" lines={[t('hero.name').split(' ')[0], t('hero.name').split(' ').slice(1).join(' ')]} label={t('hero.eyebrow')} />
    </Section>
  );
};

export default Hero;
