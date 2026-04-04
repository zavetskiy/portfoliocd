import SectionHeader from './SectionHeader';
import { useApp } from '../context/AppContext.jsx';
import { t } from '../i18n/translations.js';

const SKILLS = [
  { icon: 'TS', iconClass: 'skill-icon--ts', label: 'TypeScript', tag: 'Strong Typing' },
  { icon: 'JS', iconClass: 'skill-icon--js', label: 'JavaScript', tag: 'ES6+' },
  { icon: '</>', iconClass: 'skill-icon--html', label: 'HTML', tag: 'Semantic' },
  { icon: 'CSS', iconClass: 'skill-icon--css', label: 'CSS', tag: 'Layouts & Animations' },
  { icon: 'S', iconClass: 'skill-icon--scss', label: 'SCSS', tag: 'Clean Structure' },
];

export default function SkillsSection() {
  const { lang } = useApp();
  return (
    <section id="skills" className="section skills-section">
      <div className="container section-inner fade-in-on-scroll">
        <SectionHeader kicker={t(lang, 'skills.kicker')} title={t(lang, 'skills.title')} />
        <div className="skills-grid">
          {SKILLS.map(({ icon, iconClass, label, tag }) => (
            <div key={label} className="skill-card">
              <div className="skill-headerRow">
                <span className={`skill-icon ${iconClass}`}>{icon}</span>
                <span className="skill-label">{label}</span>
              </div>
              <span className="skill-tag">{tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
