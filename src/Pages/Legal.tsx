import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "@mui/material";
import { Cols, PageHead, Section } from "../Components/Section/Section";
import { CONTACT, HOSTING } from "../data/contact.data";
import "./Pages.css";

const DATA_ITEMS = ['controller', 'collected', 'logs', 'email', 'transfers', 'rights'] as const;
const STORAGE_ITEMS = ['theme', 'language'] as const;

const Legal: React.FC = () => {
    const { t } = useTranslation('legal');
    const email = <Link href={`mailto:${CONTACT.email}`}>{CONTACT.email}</Link>;

    return (
        <>
            <PageHead title={t('eyebrow')} label={t('title')} lead={<p className="muted">{t('intro')}</p>} />

            <Section id="publisher" num="01" title={t('editor.title')}>
                <Cols>
                    <div className="prose">
                        <p>{t('editor.description')}</p>
                        <p style={{ marginTop: 'var(--space-sm)' }}>{t('editor.contact')}: {email}</p>
                    </div>
                </Cols>
            </Section>

            <Section id="director" num="02" title={t('director.title')}>
                <Cols><div className="prose"><p>{t('director.description')}</p></div></Cols>
            </Section>

            <Section id="host" num="03" title={t('hosting.title')}>
                <Cols>
                    <div className="prose">
                        <p>
                            {HOSTING.name}<br />
                            {HOSTING.address}<br />
                            {HOSTING.phone}<br />
                            <Link href={HOSTING.website} target="_blank" rel="noopener noreferrer">{HOSTING.website.replace('https://', '')}</Link>
                        </p>
                    </div>
                </Cols>
            </Section>

            <Section id="ip" num="04" title={t('ip.title')}>
                <Cols><div className="prose"><p>{t('ip.description')}</p></div></Cols>
            </Section>

            <Section id="data" num="05" title={t('data.title')}>
                <Cols>
                    <div className="prose">
                        <ul className="points">
                            {DATA_ITEMS.map((key) => <li key={key}>{t(`data.${key}`)}</li>)}
                        </ul>
                        <p style={{ marginTop: 'var(--space-sm)' }}>{t('data.contact')}: {email}</p>
                    </div>
                </Cols>
            </Section>

            <Section id="storage" num="06" title={t('storage.title')}>
                <Cols>
                    <div className="prose">
                        <p>{t('storage.intro')}</p>
                        <ul className="points" style={{ marginTop: 'var(--space-md)' }}>
                            {STORAGE_ITEMS.map((key) => <li key={key}>{t(`storage.${key}`)}</li>)}
                        </ul>
                        <p style={{ marginTop: 'var(--space-sm)' }}>{t('storage.clear')}</p>
                    </div>
                </Cols>
            </Section>

            <Section id="links" num="07" title={t('links.title')}>
                <Cols>
                    <div className="prose">
                        <p>{t('links.description')}</p>
                        <p className="muted" style={{ marginTop: 'var(--space-lg)' }}>{t('updated')}</p>
                    </div>
                </Cols>
            </Section>
        </>
    );
};

export default Legal;
