import React from 'react';
import { useTranslation } from 'react-i18next';
import { useThemeMode } from '../../theme/ThemeContext';
import type { ThemeMode } from '../../theme/theme.const';
import { mm } from '../../theme/glyphs';
import '../LanguageSwitch/LanguageSwitch.css';

const MODES: ThemeMode[] = ['dark', 'light'];

/** "dark light" as text, the current one underlined. Instant switch, no transition. */
const ThemeSwitch: React.FC = () => {
  const { t } = useTranslation('navigation');
  const { mode, toggleMode } = useThemeMode();

  return (
    <div className="toggle" role="group" aria-label={t('themeSwitch.title')}>
      {MODES.map((m) => (
        <button
          key={m}
          type="button"
          className={`toggle__btn ${mode === m ? 'is-active' : ''}`}
          onClick={() => mode !== m && toggleMode()}
          aria-pressed={mode === m}
          aria-label={t(m === 'dark' ? 'themeSwitch.toDark' : 'themeSwitch.toLight')}
        >
          {mm(t(`themeSwitch.${m}`))}
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitch;
