import SectionHeader from './SectionHeader';

const AI_TOOLS = [
  {
    icon: 'C',
    iconClass: 'ai-cursor',
    name: 'Cursor AI',
    desc: 'Использую Cursor как основной редактор для ускорения разработки, рефакторинга и генерации идей.',
  },
  {
    icon: 'G',
    iconClass: 'ai-chatgpt',
    name: 'ChatGPT',
    desc: 'Помогает находить решения, разбирать сложные темы и улучшать качество кода.',
  },
  {
    icon: 'D',
    iconClass: 'ai-deepseek',
    name: 'DeepSeek',
    desc: 'Использую для экспериментов, оптимизации и анализа разных подходов в разработке.',
  },
];

export default function AiSection() {
  return (
    <section id="ai" className="section ai-section">
      <div className="container section-inner fade-in-on-scroll">
        <SectionHeader kicker="AI в моём коде" title="Опыт работы с AI" />

        <p className="ai-text">
          Я активно использую современные нейросети и AI‑инструменты в разработке,
          что помогает мне ускорять процесс создания проектов и находить эффективные
          решения.
        </p>

        <div className="ai-grid">
          {AI_TOOLS.map(({ icon, iconClass, name, desc }) => (
            <div key={name} className="ai-card">
              <div className={`ai-icon ${iconClass}`}>{icon}</div>
              <h3 className="ai-name">{name}</h3>
              <p className="ai-desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
