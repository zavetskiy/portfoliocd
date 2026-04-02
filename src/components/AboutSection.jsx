import SectionHeader from './SectionHeader';

export default function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container section-inner fade-in-on-scroll">
        <SectionHeader kicker="Кто я" title="Обо мне" />
        <div className="about-grid">
          <div className="glass-card about-card">
            <p className="about-text">
              Меня зовут <span className="text-highlight">Цой Даниил</span>, мне{' '}
              <span className="text-highlight">15 лет</span>. Я начинающий
              frontend‑разработчик, увлечённый созданием современных и стильных
              веб‑приложений. Постоянно изучаю новые технологии и стремлюсь
              развиваться в сфере IT, создавая удобные и красивые интерфейсы.
            </p>
            <p className="about-text secondary">
              Мне нравится сочетать минималистичный дизайн с мощными визуальными
              эффектами — плавные анимации, неоновые акценты и аккуратный UI, который
              чувствуется живым, но не перегруженным.
            </p>
            <p className="about-text tertiary">
              Сейчас изучаю <span className="text-highlight">React</span>,
              <span className="text-highlight"> TypeScript</span> и подходы к
              построению удобных интерфейсов, тестирую идеи с помощью AI‑ассистентов и
              собираю собственный набор best‑практик по фронтенду.
            </p>
            <div className="about-pillRow">
              <span className="about-pill">UI/UX mindset</span>
              <span className="about-pill">Self‑taught developer</span>
              <span className="about-pill">AI‑powered workflow</span>
            </div>
          </div>
          <div className="about-side">
            <div className="about-stat glass-chip">
              <span className="label">Возраст</span>
              <span className="value">15</span>
            </div>
            <div className="about-stat glass-chip">
              <span className="label">Фокус</span>
              <span className="value">Frontend / UI</span>
            </div>
            <div className="about-stat glass-chip">
              <span className="label">Стек</span>
              <span className="value">HTML • CSS • JS • TS</span>
            </div>
          </div>
          <div className="about-gallery">
            <div className="about-galleryItem about-galleryItem--code">
              <span className="about-galleryLabel">Чистый код</span>
              <span className="about-galleryText">
                Структурирую проекты так, чтобы их было легко развивать и поддерживать.
              </span>
            </div>
            <div className="about-galleryItem about-galleryItem--ai">
              <span className="about-galleryLabel">Код + AI</span>
              <span className="about-galleryText">
                Экспериментирую с нейросетями, ускоряя поиск решений и генерацию идей.
              </span>
            </div>
            <div className="about-galleryItem about-galleryItem--future">
              <span className="about-galleryLabel">Дальнейшие цели</span>
              <span className="about-galleryText">
                Углубиться в анимации, микровзаимодействия и создавать продуктовый UI.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
