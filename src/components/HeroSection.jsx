import aiPortrait from '../assets/ai-portrait.svg';
import HeroAvatarCD from './HeroAvatarCD';
import { useApp } from '../context/AppContext.jsx';
import { t } from '../i18n/translations.js';

export default function HeroSection() {
  const { lang } = useApp();
  return (
    <section id="hero" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-eyebrow">Frontend • Cyberpunk • Neon UI</p>
          <h1 className="hero-title">
            <span className="hero-nameRow">
              <span className="hero-photoWrap" aria-hidden="true">
                <img className="hero-photo" src={aiPortrait} alt="" />
              </span>
              <span className="hero-name neon-text">{t(lang, 'hero.name')}</span>
            </span>
            <span className="hero-role">{t(lang, 'hero.role')}</span>
          </h1>
          <p className="hero-subtitle">
            {t(lang, 'hero.subtitle')}
          </p>
          <div className="hero-cta">
            <a href="#about" className="btn btn-primary">{t(lang, 'nav.about')}</a>
            <a href="#skills" className="btn btn-ghost">{t(lang, 'nav.skills')}</a>
          </div>
          <div className="hero-meta">
            <span className="meta-pill">HTML • CSS • JS • TS</span>
            <span className="meta-pill">Neon / Glassmorphism</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glass-card hero-card">
            <HeroAvatarCD />
            <div className="hero-status">
              <span className="status-dot" />
              <span>{t(lang, 'hero.status')}</span>
            </div>
            <div className="hero-stack">
              <span>TypeScript</span>
              <span>React / Vite</span>
              <span>UI Animations</span>
            </div>
            <div className="hero-code">
              <span className="code-line">&lt;frontend-dev level="junior"&gt;</span>
              <span className="code-line">  const focus = "UX + Animations";</span>
              <span className="code-line">&lt;/frontend-dev&gt;</span>
            </div>
          </div>
        </div>
      </div>

      <div className="particle p1" />
      <div className="particle p2" />
      <div className="particle p3" />
      <div className="particle p4" />
    </section>
  );
}
