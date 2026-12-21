import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLocalePath } from '../../i18n/locale';
import { Cols, Section } from '../../Components/Section/Section';
import { mm } from '../../theme/glyphs';

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

type Track = 'mentoring' | 'building';

/** One track in a folder-tab box (home only). */
const TrackTab: React.FC<{ track: Track; link: React.ReactNode }> = ({ track, link }) => {
  const { t } = useTranslation('home');
  const [open, setOpen] = useState(false);
  const stats = t(`tracks.${track}.stats`, { returnObjects: true }) as Stat[];
  const points = t(`tracks.${track}.points`, { returnObjects: true }) as string[];
  const detailsId = `track-${track}-details`;

  return (
    <article className="tab">
      <span className="tab__label">{mm(t(`tracks.${track}.label`))}</span>
      <h3 className="tab__title d">{mm(t(`tracks.${track}.role`))}</h3>
      <p className="tab__org dlabel">{mm(t(`tracks.${track}.org`))}</p>
      <p className="tab__text">{t(`tracks.${track}.summary`)}</p>

      <dl className="rows">
        {Array.isArray(stats) && stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.label}</dt>
            <dd className="d">{stat.value}{stat.suffix}</dd>
          </div>
        ))}
      </dl>

      <div id={detailsId} className={`collapse ${open ? 'is-open' : ''}`}>
        <ul className="points">
          {Array.isArray(points) && points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>

      <div className="tab__actions">
        <button type="button" className="textbtn lnk" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={detailsId}>
          {open ? t('tracks.less') : t('tracks.more')}
        </button>
        {link}
      </div>
    </article>
  );
};

const Tracks: React.FC = () => {
  const { t } = useTranslation('home');
  const lp = useLocalePath();

  return (
    <Section id="today" num="01" title={t('tracks.title')}>
      <Cols>
        <p className="intro">{t('tracks.intro')}</p>
      </Cols>
      <div className="tabs">
        <TrackTab track="mentoring" link={<Link className="lnk" to={lp('/resume')}>{t('tracks.mentoring.link')}</Link>} />
        <TrackTab track="building" link={<a className="lnk" href="#lucy">{t('tracks.building.link')}</a>} />
      </div>
    </Section>
  );
};

export default Tracks;
