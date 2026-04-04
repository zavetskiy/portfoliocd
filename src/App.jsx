import { useEffect, useState } from 'react';
import './index.css';
import { useFadeInOnScroll } from './hooks/useFadeInOnScroll';
import {
  Loader,
  Header,
  Background,
  HeroSection,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  AiSection,
  Footer,
} from './components';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  useFadeInOnScroll();

  return (
    <>
      <Loader isLoading={isLoading} />

      <Background />

      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <AiSection />
      </main>

      <Footer />
    </>
  );
}
