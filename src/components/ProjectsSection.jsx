import SectionHeader from './SectionHeader';
import { useApp } from '../context/AppContext.jsx';
import { t } from '../i18n/translations.js';

const PROJECTS = [
  {
    icon: 'P',
    iconClass: 'project-icon--web',
    key: 'portfolio',
  },
  {
    icon: 'F',
    iconClass: 'project-icon--react',
    key: 'fastfood',
  },
  {
    icon: 'S',
    iconClass: 'project-icon--ui',
    key: 'silverhouse',
  },
];

export default function ProjectsSection() {
  const { lang } = useApp();
  return (
    <section id="projects" className="section projects-section">
      <div className="container section-inner fade-in-on-scroll">
        <SectionHeader kicker={t(lang, 'projects.kicker')} title={t(lang, 'projects.title')} />
        <div className="projects-grid">
          {PROJECTS.map(({ icon, iconClass, key }) => (
            <div key={key} className="project-card">
              <div className={`project-icon ${iconClass}`}>{icon}</div>
              <h3 className="project-name">{t(lang, `projects.${key}.name`)}</h3>
              <p className="project-desc">{t(lang, `projects.${key}.desc`)}</p>
              <div className="project-tags">
                {t(lang, `projects.${key}.tags`).split(',').map(tag => (
                  <span key={tag} className="project-tag">{tag.trim()}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={t(lang, `projects.${key}.github`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-link--primary"
                >
                  GitHub
                </a>
                <a
                  href={t(lang, `projects.${key}.demo`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-link--secondary"
                >
                  Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
