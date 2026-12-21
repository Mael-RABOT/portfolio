import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitch from '../LanguageSwitch/LanguageSwitch';
import ThemeSwitch from '../ThemeSwitch/ThemeSwitch';
import { CONTACT } from '../../data/contact.data';
import { stripLang, useLocalePath } from '../../i18n/locale';
import { mm } from '../../theme/glyphs';
import './Layout.css';

const NAV_ITEMS = [
  { path: '/', key: 'home' },
  { path: '/projects', key: 'projects' },
  { path: '/resume', key: 'resume' },
  { path: '/contact', key: 'contact' },
] as const;

interface PageSection {
  id: string;
  num: string;
  title: string;
}

/**
 * Sections of the current page: every `<section data-section>` inside <main> (see Components/Section).
 * Read from the DOM after each navigation, so pages only have to mark their sections.
 */
const usePageSections = (): PageSection[] => {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const [sections, setSections] = useState<PageSection[]>([]);

  useLayoutEffect(() => {
    const read = () => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>('#content [data-section]'));
      setSections(nodes.map((n) => ({ id: n.id, num: n.dataset.num ?? '', title: n.dataset.section ?? '' })));
    };
    read();
    // pages may render their sections a moment later (data, images): watch <main> for changes
    const main = document.getElementById('content');
    if (!main) return;
    const observer = new MutationObserver(read);
    observer.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-section'] });
    return () => observer.disconnect();
  }, [pathname, i18n.language]);

  return sections;
};

/** Index of the section at the reading line; the rail marks it. State change only, nothing moves. */
const useActiveSection = (sections: PageSection[]): number => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let index = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) index = i;
      });
      // the last section may be too short to reach the line
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) index = sections.length - 1;
      setActive(Math.max(0, index));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sections]);

  return active;
};

const Brand: React.FC<{ stacked?: boolean }> = ({ stacked }) => {
  const { t } = useTranslation('navigation');
  const lp = useLocalePath();
  return (
    <Link to={lp('/')} className="brand d" aria-label={t('brandLabel')}>
      {mm('Maël')}
      {stacked ? <br /> : ' '}
      {mm('Rabot')}
    </Link>
  );
};

/** Site pages, with the current page's sections listed under it. */
const Index: React.FC<{ sections: PageSection[]; active: number; onNavigate?: () => void }> = ({ sections, active, onNavigate }) => {
  const { t } = useTranslation('navigation');
  const lp = useLocalePath();

  return (
    <nav aria-label={t('label')}>
      <ol className="index">
        {NAV_ITEMS.map((item) => (
          <li key={item.path}>
            <NavLink
              to={lp(item.path)}
              end={item.path === '/'}
              className={({ isActive }) => `index__page ${isActive ? 'is-active' : ''}`}
              onClick={onNavigate}
            >
              {mm(t(`menu.${item.key}`))}
            </NavLink>
            {/* sections, only under the current page */}
            <Sections path={item.path} sections={sections} active={active} onNavigate={onNavigate} />
          </li>
        ))}
      </ol>
    </nav>
  );
};

const Sections: React.FC<{ path: string; sections: PageSection[]; active: number; onNavigate?: () => void }> = ({ path, sections, active, onNavigate }) => {
  const { pathname } = useLocation();
  const { t } = useTranslation('navigation');
  const current = stripLang(pathname);
  const here = path === '/' ? current === '/' : current === path || current.startsWith(`${path}/`);
  if (!here || sections.length === 0) return null;

  return (
    <ol className="index__sections" aria-label={t('sections')}>
      {sections.map((s, i) => (
        <li key={s.id} className={i === active ? 'is-on' : undefined}>
          <a href={`#${s.id}`} aria-current={i === active ? 'location' : undefined} onClick={onNavigate}>
            <span className="index__n">{s.num}</span>
            <span className="index__t">{mm(s.title)}</span>
          </a>
        </li>
      ))}
    </ol>
  );
};

const Prefs: React.FC = () => {
  const { t } = useTranslation('navigation');
  return (
    <div className="prefs">
      <span>{mm(t('rail.location'))}</span>
      <LanguageSwitch />
      <ThemeSwitch />
    </div>
  );
};

const Rail: React.FC<{ sections: PageSection[]; active: number }> = ({ sections, active }) => {
  const { t } = useTranslation('navigation');
  return (
    <aside className="rail">
      <div>
        <Brand stacked />
        <p className="rail__role">{mm(t('rail.role'))}</p>
      </div>
      <Index sections={sections} active={active} />
      <Prefs />
    </aside>
  );
};

/** Mobile: the rail becomes a sticky strip with the current section and a menu. */
const Strip: React.FC<{ sections: PageSection[]; active: number }> = ({ sections, active }) => {
  const { t } = useTranslation('navigation');
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const current = sections[active];

  useLayoutEffect(() => setOpen(false), [pathname]);

  return (
    <div className={`strip ${open ? 'is-open' : ''}`}>
      <div className="strip__bar">
        <Brand />
        {current && (
          <span className="strip__current" aria-hidden="true">
            <span className="nblock">{current.num}</span> {mm(current.title)}
          </span>
        )}
        <button
          type="button"
          className="strip__toggle"
          aria-expanded={open}
          aria-controls="strip-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {mm(t(open ? 'rail.close' : 'rail.menu'))}
        </button>
      </div>
      <div id="strip-menu" className="strip__menu" hidden={!open}>
        <Index sections={sections} active={active} onNavigate={close} />
        <Prefs />
      </div>
    </div>
  );
};

const TopBar: React.FC<{ current?: PageSection }> = ({ current }) => {
  const { t } = useTranslation('navigation');
  return (
    <div className="topbar">
      <span className="topbar__current" aria-hidden="true">{current ? `${current.num} ${mm(current.title)}` : ''}</span>
      <nav className="topbar__links" aria-label={t('elsewhere')}>
        <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">{mm('GitHub')}</a>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">{mm('LinkedIn')}</a>
        <a href={`mailto:${CONTACT.email}`}>{mm(t('footer.email'))}</a>
      </nav>
    </div>
  );
};

const Footer: React.FC = () => {
  const { t } = useTranslation('navigation');
  const lp = useLocalePath();

  return (
    <footer className="footer">
      <span>{new Date().getFullYear()} {mm('Maël Rabot')}</span>
      <nav className="footer__links" aria-label={t('footer.label')}>
        <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">{mm('GitHub')}</a>
        <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">{mm('LinkedIn')}</a>
        <a href={`mailto:${CONTACT.email}`}>{mm(t('footer.email'))}</a>
        <Link to={lp('/legal')}>{mm(t('footer.legal'))}</Link>
        <Link to={lp('/accessibility')}>{mm(t('footer.accessibility'))}</Link>
      </nav>
    </footer>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useTranslation('navigation');
  const { pathname } = useLocation();
  // "/fr/projects/lucy" -> "projects": switching language or project keeps the scroll position
  const page = stripLang(pathname).split('/')[1] ?? '';
  const previous = useRef(page);
  const sections = usePageSections();
  const active = useActiveSection(sections);

  useEffect(() => {
    if (previous.current === page) return;
    previous.current = page;
    window.scrollTo({ top: 0 });
  }, [page]);

  return (
    <div className="layout">
      <a href="#content" className="skip-link">{t('skip')}</a>
      <Rail sections={sections} active={active} />
      <Strip sections={sections} active={active} />
      <div className="layout__main">
        <TopBar current={sections[active]} />
        <main id="content" className="page">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
