import SectionHeader from './SectionHeader';
import { useApp } from '../context/AppContext.jsx';
import { t } from '../i18n/translations.js';

const AI_TOOLS = [
  {
    icon: 'C',
    iconClass: 'ai-cursor',
    key: 'cursor',
  },
  {
    icon: 'G',
    iconClass: 'ai-chatgpt',
    key: 'chatgpt',
  },
  {
    icon: 'D',
    iconClass: 'ai-deepseek',
    key: 'deepseek',
  },
];

export default function AiSection() {
  const { lang } = useApp();
  return (
    <section id="ai" className="section ai-section">
      <div className="container section-inner fade-in-on-scroll">
        <SectionHeader kicker={t(lang, 'ai.kicker')} title={t(lang, 'ai.title')} />

        <p className="ai-text">
          {t(lang, 'ai.text')}
        </p>

        <div className="ai-grid">
          {AI_TOOLS.map(({ icon, iconClass, key }) => (
            <div key={key} className="ai-card">
              <div className={`ai-icon ${iconClass}`}>{icon}</div>
              <h3 className="ai-name">{t(lang, `ai.${key}.title`)}</h3>
              <p className="ai-desc">{t(lang, `ai.${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
