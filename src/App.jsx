import { MotionConfig } from 'framer-motion';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { CursorGlow } from './components/ui/CursorGlow';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/hero/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Achievements } from './components/sections/Achievements';
import { GitHubActivity } from './components/sections/GitHubActivity';
import { Contact } from './components/sections/Contact';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col overflow-x-clip bg-bg-primary text-text-primary">
        <AmbientBackground />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="relative z-10 flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <GitHubActivity />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
