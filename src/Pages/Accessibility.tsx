import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "@mui/material";
import { Cols, PageHead, Section } from "../Components/Section/Section";
import { CONTACT } from "../data/contact.data";
import "./Pages.css";

const MEASURES = ['item1', 'item2', 'item3', 'item4', 'item5', 'item6'] as const;

const Accessibility: React.FC = () => {
    const { t } = useTranslation('accessibility');

    return (
        <>
            <PageHead title={t('eyebrow')} label="WCAG 2.1 AA, RGAA" lead={<p className="muted">{t('intro')}</p>} />

            <Section id="status" num="01" title={t('compliance_status.title')}>
                <Cols><div className="prose"><p>{t('compliance_status.description')}</p></div></Cols>
            </Section>

            <Section id="measures" num="02" title={t('measures.title')}>
                <Cols>
                    <div className="prose">
                        <p>{t('measures.intro')}</p>
                        <ul className="points" style={{ marginTop: 'var(--space-md)' }}>
                            {MEASURES.map((key) => <li key={key}>{t(`measures.${key}`)}</li>)}
                        </ul>
                    </div>
                </Cols>
            </Section>

            <Section id="limits" num="03" title={t('non_accessible.title')}>
                <Cols><div className="prose"><p>{t('non_accessible.description')}</p></div></Cols>
            </Section>

            <Section id="feedback" num="04" title={t('feedback.title')}>
                <Cols>
                    <div className="prose">
                        <p>{t('feedback.description')}</p>
                        <p style={{ marginTop: 'var(--space-sm)' }}>
                            {t('feedback.email')}: <Link href={`mailto:${CONTACT.email}`}>{CONTACT.email}</Link>
                        </p>
                    </div>
                </Cols>
            </Section>

            <Section id="enforcement" num="05" title={t('enforcement.title')}>
                <Cols><div className="prose"><p>{t('enforcement.description')}</p></div></Cols>
            </Section>
        </>
    );
};

export default Accessibility;
