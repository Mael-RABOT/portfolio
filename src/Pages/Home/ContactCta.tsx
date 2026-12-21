import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import { useLocalePath } from '../../i18n/locale';
import { Cols, Section } from '../../Components/Section/Section';
import { RESUME_PDF } from '../../data/contact.data';
import { mm } from '../../theme/glyphs';

const ContactCta: React.FC = () => {
  const { t, i18n } = useTranslation('home');
  const navigate = useNavigate();
  const lp = useLocalePath();
  const resume = RESUME_PDF[i18n.language?.startsWith('fr') ? 'fr' : 'en'];

  return (
    <Section id="contact" num="05" title={t('sections.contact')}>
      <Cols>
        <p className="cta__title d">{mm(t('cta.title'))}</p>
        <p className="cta__text muted">{t('cta.text')}</p>
        <div className="actions">
          <Button variant="contained" onClick={() => navigate(lp('/contact'))}>{mm(t('cta.contact'))}</Button>
          <Button variant="outlined" href={resume.href} download={resume.fileName}>{mm(t('cta.resume'))}</Button>
        </div>
      </Cols>
    </Section>
  );
};

export default ContactCta;
