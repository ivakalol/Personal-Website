import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Resume } from './components/sections/Resume';
import { Interests } from './components/sections/Interests';
import { Contact } from './components/sections/Contact';
import { usePageMotion } from './hooks/usePageMotion';

export default function App() {
  usePageMotion();
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Resume />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
