import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Download,
  Github,
  Linkedin,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { HeroCodeWindow } from './HeroCodeWindow';
import { profile } from '../../data/profile';
import { motionTokens } from '../../design-system/tokens';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: motionTokens.ease.outExpo,
    },
  },
};

export function Hero() {
  const githubUrl = profile.socials.find((s) => s.key === 'github')?.href;
  const linkedinUrl = profile.socials.find((s) => s.key === 'linkedin')?.href;

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24"
    >
      {/* Hero-specific soft indigo/cyan radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-[540px] bg-[radial-gradient(ellipse_75%_60%_at_50%_10%,rgba(99,102,241,0.24),rgba(59,130,246,0.12)_45%,transparent_75%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Expressive Typography & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-7 lg:col-span-7"
          >
            {/* Configurable Status Pill */}
            {profile.status?.show && (
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-accent-blue/35 bg-bg-card/85 px-4 py-1.5 text-xs font-medium text-text-secondary shadow-[0_4px_20px_-6px_rgba(59,130,246,0.35)] backdrop-blur-sm">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    {profile.status.isAvailable && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${
                        profile.status.isAvailable ? 'bg-emerald-400' : 'bg-accent-cyan'
                      }`}
                    />
                  </span>
                  <span className="font-mono tracking-tight text-text-primary">
                    {profile.status.isAvailable
                      ? profile.status.availableLabel
                      : profile.status.label}
                  </span>
                </span>
              </motion.div>
            )}

            {/* Main Heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="font-mono text-xs font-medium tracking-widest uppercase text-accent-cyan sm:text-sm">
                {profile.name} · {profile.title}
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
                Building{' '}
                <span className="bg-gradient-to-r from-accent-lavender via-accent-violet to-accent-cyan bg-clip-text text-transparent">
                  digital experiences.
                </span>{' '}
                <span className="block text-text-primary/95">
                  One line of code at a time.
                </span>
              </h1>
            </motion.div>

            {/* Monospace Developer Pill */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-xl border border-border-default bg-bg-secondary/90 px-4 py-2 font-mono text-xs text-text-secondary shadow-sm sm:text-sm">
                <span className="text-accent-violet">const</span>
                <span className="text-text-primary">developer</span>
                <span className="text-text-muted">=</span>
                <span className="text-accent-cyan">&#123;</span>
                <span>
                  stack: <span className="text-emerald-300">&quot;MERN + Java&quot;</span>,
                </span>
                <span>
                  focus: <span className="text-accent-lavender">&quot;scalable systems&quot;</span>
                </span>
                <span className="text-accent-cyan">&#125;</span>
              </div>
            </motion.div>

            {/* Intro Paragraph */}
            <motion.p
              variants={itemVariants}
              className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Full Stack Developer passionate about building scalable applications, solving
              problems and creating meaningful digital experiences.
            </motion.p>

            {/* Primary CTAs & Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Button variant="primary" size="lg" href="#projects">
                View Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href={profile.resumePath}
                download="Manthan_Kore_Resume.pdf"
              >
                <Download className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
                Download Resume
              </Button>

              <div className="flex items-center gap-2 sm:ml-1">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-12 items-center gap-2 rounded-xl border border-border-default bg-bg-card/90 px-4 text-sm font-medium text-text-secondary transition-[color,border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent-violet/50 hover:bg-bg-elevated hover:text-text-primary active:scale-[0.97]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">GitHub</span>
                  </a>
                )}
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-12 items-center gap-2 rounded-xl border border-border-default bg-bg-card/90 px-4 text-sm font-medium text-text-secondary transition-[color,border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:bg-bg-elevated hover:text-text-primary active:scale-[0.97]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">LinkedIn</span>
                  </a>
                )}
              </div>
            </motion.div>

            {/* 3-Column Metadata Strip */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 gap-4 rounded-2xl border border-border-subtle bg-bg-secondary/75 p-4 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Education
                </p>
                <p className="mt-1 text-sm font-medium text-text-primary">
                  B.Tech CSE &apos;27 · 8.7 CGPA
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Experience
                </p>
                <p className="mt-1 text-sm font-medium text-text-primary">
                  MERN Intern @ Sunbeam
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-text-primary">
                  Full Stack &amp; REST APIs
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Typing Code-Window */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.16, ease: motionTokens.ease.outExpo }}
            className="lg:col-span-5"
          >
            <HeroCodeWindow />
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="mt-14 hidden justify-center sm:flex"
        >
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-2 text-xs font-mono text-text-muted transition-colors hover:text-accent-cyan"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-border-default bg-bg-card/80 group-hover:border-accent-cyan/45"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </Container>

      <div className="section-divider mt-16 sm:mt-20" aria-hidden="true" />
    </section>
  );
}
