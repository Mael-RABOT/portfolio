import React, { useRef } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button, Chip, Link } from "@mui/material";
import type { Project } from "../data/types";
import { Carousel } from "../Components/Carousel/Carousel";
import { Cols, PageHead, Section } from "../Components/Section/Section";
import { LUCY_LINKS } from "../data/contact.data";
import { useLocalePath } from "../i18n/locale";
import { mm } from "../theme/glyphs";
import "./Pages.css";

const isUrl = (text?: string): text is string => {
    if (!text) return false;
    try {
        new URL(text);
        return true;
    } catch {
        return false;
    }
};

const statusKey = (project: Project) => project.status?.toLowerCase() || 'active';

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="block">
        <h3 className="block__title dlabel">{mm(title)}</h3>
        {children}
    </div>
);

const ProjectDetails: React.FC<{ project: Project }> = ({ project }) => {
    const { t } = useTranslation('projects');
    const repoUrl = project.repository;
    const highlights = project.highlights;

    return (
        <article className="box details" aria-labelledby="project-title">
            <p className={`status ${statusKey(project) === 'active' ? '' : 'status--off'}`}>
                <span>{mm(t(`status.${statusKey(project)}` as never))}</span>
            </p>
            <h2 id="project-title" className="details__title d">{mm(project.name)}</h2>
            {project.type && <p className="dlabel muted">{mm(project.type)}</p>}
            {project.stack && <p className="details__stack muted">{project.stack}</p>}

            {(isUrl(repoUrl) || isUrl(project.demo)) && (
                <div className="actions" style={{ marginTop: 'var(--space-lg)' }}>
                    {isUrl(repoUrl) && (
                        <Button variant="contained" href={repoUrl} target="_blank" rel="noopener noreferrer">
                            {mm(t('details.repository'))}
                        </Button>
                    )}
                    {isUrl(project.demo) && (
                        <Button variant="outlined" href={project.demo} target="_blank" rel="noopener noreferrer">
                            {mm(t('details.demo'))}
                        </Button>
                    )}
                </div>
            )}

            {project.images && project.images.length > 0 && (
                <Carousel
                    items={project.images}
                    label={t('details.images', { name: project.name })}
                    altFor={(index) => t('details.screenshot', { index, name: project.name })}
                />
            )}

            {project.description && (
                <Block title={t('details.overview')}>
                    <p style={{ whiteSpace: 'pre-line' }}>{project.description}</p>
                </Block>
            )}

            {highlights && highlights.length > 0 && (
                <Block title={t('details.highlights')}>
                    <ul className="points">
                        {highlights.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                </Block>
            )}

            {project.facts && Object.keys(project.facts).length > 0 && (
                <Block title={t('details.info')}>
                    <dl className="table-rows">
                        {Object.entries(project.facts).map(([key, value]) => (
                            <div key={key}>
                                <dt>{mm(key)}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </Block>
            )}

            {project.links && project.links.length > 0 && (
                <Block title={t('details.links')}>
                    <ul className="link-rows">
                        {project.links.map((link) => (
                            <li key={link.url}>
                                <Link href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </Block>
            )}

            {project.technologies && project.technologies.length > 0 && (
                <Block title={t('details.stack')}>
                    <div className="tags" role="list">
                        {project.technologies.map((tech) => (
                            <Chip role="listitem" key={tech} label={mm(tech)} variant="outlined" />
                        ))}
                    </div>
                </Block>
            )}
        </article>
    );
};

const Organizations: React.FC = () => {
    const { t } = useTranslation('projects');
    const stats = t('organizations.stats', { returnObjects: true }) as string[];

    return (
        <Section id="teams" num="03" title={t('organizations.title')}>
            <Cols
                aside={
                    <>
                        <p className="muted">{t('organizations.intro')}</p>
                        <ul className="rows" style={{ marginTop: 'var(--space-lg)' }}>
                            {Array.isArray(stats) && stats.map((s) => <li key={s}>{s}</li>)}
                        </ul>
                    </>
                }
            >
                <div className="stack">
                    <article className="box card">
                        <h3 className="card__title d">{mm(t('organizations.lucyRobotics.title'))}</h3>
                        <p>{t('organizations.lucyRobotics.p1')}</p>
                        <p className="muted" style={{ marginTop: 'var(--space-sm)' }}>{t('organizations.lucyRobotics.p2')}</p>

                        <Block title={t('organizations.lucyRobotics.pillars')}>
                            <ul className="link-rows">
                                <li>
                                    <Link href="https://github.com/Lucy-Robotics/lucy" target="_blank" rel="noopener noreferrer">
                                        {t('organizations.lucyRobotics.lucy')}
                                    </Link>
                                    <p className="muted">{t('organizations.lucyRobotics.lucyDesc')}</p>
                                </li>
                                <li>
                                    <Link href="https://github.com/Lucy-Robotics/huri-core" target="_blank" rel="noopener noreferrer">
                                        {t('organizations.lucyRobotics.huri')}
                                    </Link>
                                    <p className="muted">{t('organizations.lucyRobotics.huriDesc')}</p>
                                </li>
                            </ul>
                        </Block>

                        <div className="actions" style={{ marginTop: 'var(--space-lg)' }}>
                            <Button variant="contained" href={LUCY_LINKS.site} target="_blank" rel="noopener noreferrer">
                                {mm(t('organizations.lucyRobotics.website'))}
                            </Button>
                            <Button variant="outlined" href={LUCY_LINKS.github} target="_blank" rel="noopener noreferrer">
                                {mm(t('organizations.lucyRobotics.github'))}
                            </Button>
                            <Button variant="outlined" href={LUCY_LINKS.discord} target="_blank" rel="noopener noreferrer">
                                {mm(t('organizations.lucyRobotics.discord'))}
                            </Button>
                        </div>
                    </article>

                    <article className="box card">
                        <h3 className="card__title d">{mm(t('organizations.asm.title'))}</h3>
                        <p className="muted">{t('organizations.asm.description')}</p>
                        <Link href="https://github.com/ASM-Studios/" target="_blank" rel="noopener noreferrer" sx={{ display: 'inline-block', mt: 2 }}>
                            {t('organizations.asm.link')}
                        </Link>
                    </article>

                    <article className="box card">
                        <h3 className="card__title d">{mm(t('organizations.personal.title'))}</h3>
                        <p className="muted">{t('organizations.personal.description')}</p>
                    </article>
                </div>
            </Cols>
        </Section>
    );
};

/** Smaller and school projects: one row each, straight to the source */
const Archive: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const { t } = useTranslation('projects');
    if (projects.length === 0) return null;

    return (
        <Section id="archive" num="02" title={t('archive.title')}>
            <Cols aside={<p className="muted">{t('archive.intro')}</p>}>
                <ul className="archive-list">
                    {projects.map((project) => {
                        const url = isUrl(project.repository) ? project.repository : isUrl(project.demo) ? project.demo : undefined;
                        return (
                            <li key={project.id} className="archive-list__item">
                                <span className="archive-list__name d">{mm(project.name)}</span>
                                <span className="archive-list__desc">{project.description}</span>
                                <span className="archive-list__stack">{project.stack}</span>
                                {url && (
                                    <Link
                                        href={url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="archive-list__link"
                                        aria-label={t('archive.sourceLabel', { name: project.name })}
                                    >
                                        {t('archive.source')}
                                    </Link>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </Cols>
        </Section>
    );
};

const Projects: React.FC<{ projects: Project[] }> = ({ projects }) => {
    const { id } = useParams();
    const { t } = useTranslation('projects');
    const lp = useLocalePath();
    const detailsRef = useRef<HTMLDivElement>(null);
    const featured = projects.filter((p) => p.featured);
    const archived = projects.filter((p) => !p.featured);
    // /projects/<id> picks the project; /projects (or an unknown id) shows the first one
    const selected = featured.find((p) => p.id === id) || featured[0];

    // The link itself updates the URL (replace: switching projects doesn't pile up history entries)
    const select = () => {
        // Desktop: back to the top of the list. Mobile: the details sit below the list, so jump to them.
        if (window.matchMedia('(max-width: 900px)').matches) {
            detailsRef.current?.scrollIntoView({ block: 'start' });
        } else {
            document.getElementById('featured')?.scrollIntoView({ block: 'start' });
        }
    };

    return (
        <>
            <PageHead title={t('header.title')} label={t('list.count', { count: projects.length })} />

            <Section id="featured" num="01" title={t('sections.featured')}>
                <Cols
                    className="cols--top"
                    aside={
                        <nav className="sticky" aria-label={t('list.label')}>
                            <ol className="project-list">
                                {featured.map((project, i) => {
                                    const active = project.id === selected?.id;
                                    return (
                                        <li key={project.id}>
                                            <RouterLink
                                                to={lp(`/projects/${project.id}`)}
                                                replace
                                                className={`project-list__item ${active ? 'is-active' : ''}`}
                                                aria-current={active ? 'page' : undefined}
                                                onClick={select}
                                            >
                                                <span className="project-list__n">{String(i + 1).padStart(2, '0')}</span>
                                                <span className="project-list__name">{mm(project.name)}</span>
                                                <span className="project-list__type">{project.type}</span>
                                            </RouterLink>
                                        </li>
                                    );
                                })}
                            </ol>
                        </nav>
                    }
                >
                    <div ref={detailsRef} style={{ scrollMarginTop: 'calc(var(--layout-nav-height) + 16px)' }}>
                        {selected && <ProjectDetails project={selected} />}
                    </div>
                </Cols>
            </Section>

            <Archive projects={archived} />
            <Organizations />
        </>
    );
};

export default Projects;
