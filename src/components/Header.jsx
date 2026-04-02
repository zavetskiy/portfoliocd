import { useEffect, useRef, useState } from 'react';
import LogoCD from './LogoCD';

export default function Header() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const contactRef = useRef(null);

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
          <span className="logo-text">Цой Даниил</span>
        </div>
        <nav className="nav">
          <a href="#hero" className="nav-link">Главная</a>
          <a href="#about" className="nav-link">Обо мне</a>
          <a href="#skills" className="nav-link">Навыки</a>
          <a href="#ai" className="nav-link">AI Опыт</a>
          <div className="contact-dropdown" ref={contactRef}>
            <button
              type="button"
              className={`nav-link contact-trigger ${isContactOpen ? 'is-open' : ''}`}
              aria-expanded={isContactOpen}
              aria-haspopup="true"
              onClick={() => setIsContactOpen((prev) => !prev)}
            >
              Связь
            </button>
            <div className={`contact-menu ${isContactOpen ? 'is-open' : ''}`}>
              <a
                href="https://t.me/your_telegram"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-menu-link"
              >
                Telegram
              </a>
              <a href="mailto:your-email@example.com" className="contact-menu-link">
                Email
              </a>
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-menu-link"
              >
                GitHub
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
