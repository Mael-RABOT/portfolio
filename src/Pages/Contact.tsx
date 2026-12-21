import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@mui/material";
import { Cols, PageHead, Section } from "../Components/Section/Section";
import { CONTACT } from "../data/contact.data";
import { mm } from "../theme/glyphs";
import "./Pages.css";

const Contact: React.FC = () => {
    const { t } = useTranslation('contact');
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(CONTACT.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${CONTACT.email}`;
        }
    };

    const channels = [
        {
            key: 'email',
            value: CONTACT.email,
            actions: (
                <>
                    <Button variant="contained" href={`mailto:${CONTACT.email}`}>{mm(t('channels.email.send'))}</Button>
                    <Button variant="outlined" onClick={handleCopyEmail} aria-label={t('channels.email.copyLabel')}>
                        <span aria-live="polite">{mm(copied ? t('channels.email.copied') : t('channels.email.copy'))}</span>
                    </Button>
                </>
            ),
        },
        {
            key: 'linkedin',
            value: CONTACT.linkedin.replace('https://', ''),
            actions: (
                <Button variant="outlined" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                    {mm(t('channels.linkedin.action'))}
                </Button>
            ),
        },
        {
            key: 'github',
            value: CONTACT.github.replace('https://', ''),
            actions: (
                <Button variant="outlined" href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                    {mm(t('channels.github.action'))}
                </Button>
            ),
        },
    ];

    return (
        <>
            <PageHead title={t('header.title')} label={t('availability.open')} lead={<p className="muted">{t('header.intro')}</p>} />

            <Section id="channels" num="01" title={t('sections.channels')}>
                <Cols
                    aside={
                        <ul className="rows">
                            <li><span className="status"><span>{mm(t('availability.open'))}</span></span></li>
                            <li>{t('availability.response')}</li>
                            <li>{t('availability.location')}</li>
                            <li>{t('availability.scope')}</li>
                        </ul>
                    }
                >
                    <ul className="stack" style={{ listStyle: 'none' }} aria-label={t('channels.label')}>
                        {channels.map((channel) => (
                            <li key={channel.key} className="box channel">
                                <div>
                                    <div className="channel__label dlabel">{mm(t(`channels.${channel.key}.label`))}</div>
                                    <div className="channel__value">{channel.value}</div>
                                </div>
                                <div className="actions">{channel.actions}</div>
                            </li>
                        ))}
                    </ul>
                </Cols>
            </Section>
        </>
    );
};

export default Contact;
