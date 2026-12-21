import React from "react";
import { useTranslation } from "react-i18next";
import { Link as RouterLink } from "react-router-dom";
import { Button, Chip, Link } from "@mui/material";
import type { Education, Experience } from "../data/types";
import { Carousel } from "../Components/Carousel/Carousel";
import { PageHead, Section } from "../Components/Section/Section";
import { CONTACT, RESUME_PDF } from "../data/contact.data";
import { mm } from "../theme/glyphs";
import "./Pages.css";

type Item = Experience | Education;

interface TimelineEntry {
    item: Item;
    title: string;
    organisation: string;
}

const Details: React.FC<{ item: Item; name: string }> = ({ item, name }) => {
    const { t } = useTranslation('resume');

    return (
        <>
            {item.description && <p className="entry__desc" style={{ whiteSpace: 'pre-line' }}>{item.description}</p>}

            {item.highlights && item.highlights.length > 0 && (
                <ul className="points" style={{ marginTop: 'var(--space-md)' }}>
                    {item.highlights.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
            )}

            {item.facts && Object.keys(item.facts).length > 0 && (
                <dl className="table-rows" style={{ marginTop: 'var(--space-md)' }}>
                    {Object.entries(item.facts).map(([key, value]) => (
                        <div key={key}>
                            <dt>{mm(key)}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            )}

            {item.images && item.images.length > 0 && (
                <Carousel
                    items={item.images}
                    label={t('experience.images', { name })}
                    altFor={(index) => t('experience.image', { index, name })}
                />
            )}

            {item.links && item.links.length > 0 && (
                <ul className="link-rows" style={{ marginTop: 'var(--space-md)' }}>
                    {item.links.map((link) => (
                        <li key={link.url}><Link href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</Link></li>
                    ))}
                </ul>
            )}

            {item.technologies && item.technologies.length > 0 && (
                <div className="tags" style={{ marginTop: 'var(--space-md)' }} role="list" aria-label={t('experience.stack')}>
                    {item.technologies.map((tech) => <Chip role="listitem" key={tech} label={mm(tech)} variant="outlined" size="small" />)}
                </div>
            )}
        </>
    );
};

const Timeline: React.FC<{ entries: TimelineEntry[] }> = ({ entries }) => (
    <ol className="timeline">
        {entries.map(({ item, title, organisation }) => (
            <li key={item.id} className="entry">
                <div className="entry__meta">
                    <div className="entry__date d">{item.duration}</div>
                    <div className="entry__org d">
                        {'website' in item && item.website ? (
                            <a className="lnk" href={item.website} target="_blank" rel="noopener noreferrer">{mm(organisation)}</a>
                        ) : mm(organisation)}
                    </div>
                    <div className="entry__place muted">
                        {[item.location, 'contractType' in item && item.contractType].filter(Boolean).join(', ')}
                    </div>
                </div>
                <div>
                    <h3 className="entry__title d">{mm(title)}</h3>
                    <Details item={item} name={organisation} />
                </div>
            </li>
        ))}
    </ol>
);

const Resume: React.FC<{ experiences: Experience[], educations: Education[] }> = ({ experiences, educations }) => {
    const { t, i18n } = useTranslation('resume');
    const preferred = i18n.language?.startsWith('fr') ? 'fr' : 'en';
    const downloads = preferred === 'fr' ? (['fr', 'en'] as const) : (['en', 'fr'] as const);

    return (
        <>
            <PageHead
                title={t('header.title')}
                label={t('profile.locationValue')}
                lead={
                    <>
                        <dl className="rows">
                            <div><dt className="muted">{t('profile.role')}</dt><dd>{t('profile.roleValue')}</dd></div>
                            <div><dt className="muted">{t('profile.focus')}</dt><dd>{t('profile.focusValue')}</dd></div>
                            <div><dt className="muted">{t('profile.contact')}</dt><dd><Link href={`mailto:${CONTACT.email}`}>{CONTACT.email}</Link></dd></div>
                        </dl>
                        <div className="actions" style={{ marginTop: 'var(--space-lg)' }}>
                            {downloads.map((lng, i) => (
                                <Button
                                    key={lng}
                                    variant={i === 0 ? 'contained' : 'outlined'}
                                    href={RESUME_PDF[lng].href}
                                    download={RESUME_PDF[lng].fileName}
                                >
                                    {mm(t(`download.${lng}`))}
                                </Button>
                            ))}
                        </div>
                        <Link component={RouterLink} to={`/cv/${preferred}`} sx={{ display: 'inline-block', mt: 2, fontSize: 'var(--size-sm)' }}>
                            {t('download.web')}
                        </Link>
                    </>
                }
            />

            <Section id="experience" num="01" title={t('experience.title')}>
                <Timeline entries={experiences.map((item) => ({ item, title: item.position, organisation: item.company }))} />
            </Section>

            <Section id="education" num="02" title={t('education.title')}>
                <Timeline entries={educations.map((item) => ({ item, title: item.degree, organisation: item.institution }))} />
            </Section>
        </>
    );
};

export default Resume;
