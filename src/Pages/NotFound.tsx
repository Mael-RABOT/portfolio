import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@mui/material";
import { PageHead } from "../Components/Section/Section";
import { useLocalePath } from "../i18n/locale";
import { mm } from '../theme/glyphs';

const NotFound: React.FC = () => {
    const navigate = useNavigate();
    const lp = useLocalePath();
    const { t } = useTranslation('navigation');

    return (
        <div style={{ minHeight: '60vh' }}>
            <PageHead
                title="404"
                label={t('notFound.title')}
                lead={
                    <>
                        <p className="muted">{t('notFound.text')}</p>
                        <div className="actions" style={{ marginTop: 'var(--space-lg)' }}>
                            <Button variant="contained" onClick={() => navigate(lp('/'))}>{mm(t('notFound.home'))}</Button>
                            <Button variant="outlined" onClick={() => navigate(-1)}>{mm(t('notFound.back'))}</Button>
                        </div>
                    </>
                }
            />
        </div>
    );
};

export default NotFound;
