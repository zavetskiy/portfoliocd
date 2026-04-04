import { useEffect, useRef, useState } from 'react';
import LogoCD from './LogoCD';
import { useApp } from '../context/AppContext.jsx';
import { t } from '../i18n/translations.js';

export default function Header() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const contactRef = useRef(null);
  const { theme, lang, toggleTheme, toggleLang } = useApp();

  useEffect(() => {
    function handleDocumentClick(event) {
      if (!contactRef.current?.contains(event.target)) {
        setIsContactOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsContactOpen(false);
      }
    }

    document.addEventListener('mousedown', handleDocumentClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <LogoCD className="logo-glow" size="header" />
          <span className="logo-text">{t(lang, 'hero.name')}</span>
        </div>
        <nav className="nav">
          <a href="#hero" className="nav-link">{t(lang, 'nav.home')}</a>
          <a href="#about" className="nav-link">{t(lang, 'nav.about')}</a>
          <a href="#skills" className="nav-link">{t(lang, 'nav.skills')}</a>
          <a href="#projects" className="nav-link">{t(lang, 'nav.projects')}</a>
          <a href="#ai" className="nav-link">{t(lang, 'nav.ai')}</a>
          <div className="contact-dropdown" ref={contactRef}>
            <button
              type="button"
              className={`nav-link contact-trigger ${isContactOpen ? 'is-open' : ''}`}
              aria-expanded={isContactOpen}
              aria-haspopup="true"
              onClick={() => setIsContactOpen((prev) => !prev)}
            >
              {t(lang, 'nav.contact')}
            </button>
            <div className={`contact-menu ${isContactOpen ? 'is-open' : ''}`}>
              <a
                href="https://t.me/your_telegram"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-menu-link"
              >
                {t(lang, 'contact.telegram')}
              </a>
              <a href="mailto:your-email@example.com" className="contact-menu-link">
                {t(lang, 'contact.email')}
              </a>
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-menu-link"
              >
                {t(lang, 'contact.github')}
              </a>
            </div>
          </div>
          <div className="header-controls">
            <button
              type="button"
              className="control-btn lang-btn"
              onClick={toggleLang}
              title={lang === 'ru' ? 'English' : 'Русский'}
            >
              {lang === 'ru' ? 'EN' : 'RU'}
            </button>
            <button
              type="button"
              className="control-btn theme-btn"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
