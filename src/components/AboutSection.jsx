import SectionHeader from './SectionHeader';
import { useApp } from '../context/AppContext.jsx';
import { t } from '../i18n/translations.js';

export default function AboutSection() {
  const { lang } = useApp();
  return (
    <section id="about" className="section about-section">
      <div className="container section-inner fade-in-on-scroll">
        <SectionHeader kicker={t(lang, 'about.kicker')} title={t(lang, 'about.title')} />
        <div className="about-grid">
          <div className="glass-card about-card">
            <p className="about-text">
              {t(lang, 'about.text1')}
            </p>
            <p className="about-text secondary">
              {t(lang, 'about.text2')}
            </p>
            <p className="about-text tertiary">
              {t(lang, 'about.text3')}
            </p>
            <div className="about-pillRow">
              <span className="about-pill">UI/UX mindset</span>
              <span className="about-pill">Self‑taught developer</span>
              <span className="about-pill">AI‑powered workflow</span>
            </div>
          </div>
          <div className="about-side">
            <div className="about-stat glass-chip">
              <span className="label">{t(lang, 'about.exp')}</span>
              <span className="value">15</span>
            </div>
            <div className="about-stat glass-chip">
              <span className="label">Focus</span>
              <span className="value">Frontend / UI</span>
            </div>
            <div className="about-stat glass-chip">
              <span className="label">Stack</span>
              <span className="value">HTML • CSS • JS • TS</span>
            </div>
          </div>
          <div className="about-gallery">
            <div className="about-galleryItem about-galleryItem--code">
              <span className="about-galleryLabel">Clean Code</span>
              <span className="about-galleryText">
                Structured projects for easy growth and maintenance.
              </span>
            </div>
            <div className="about-galleryItem about-galleryItem--ai">
              <span className="about-galleryLabel">Code + AI</span>
              <span className="about-galleryText">
                Experimenting with neural networks for faster solutions.
              </span>
            </div>
            <div className="about-galleryItem about-galleryItem--future">
              <span className="about-galleryLabel">Future Goals</span>
              <span className="about-galleryText">
                Deep dive into animations and product UI creation.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
