import { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Layers,
  Database,
  Cpu,
  MapPin,
  Terminal,
  Calendar,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { StaggerGroup, StaggerItem } from '../ui/AnimatedReveal';
import { profile } from '../../data/profile';
import { motionTokens } from '../../design-system/tokens';

const focusPillars = [
  {
    title: 'Full-Stack Development',
    description: 'Building frontend and backend applications.',
    icon: Layers,
    accent: 'text-accent-lavender bg-accent-violet/15 border-accent-violet/35',
    borderHover: 'hover:border-accent-violet/45',
  },
  {
    title: 'Database & System Design',
    description: 'Structuring data and designing reliable application architecture.',
    icon: Database,
    accent: 'text-blue-300 bg-accent-blue/15 border-accent-blue/35',
    borderHover: 'hover:border-accent-blue/45',
  },
  {
    title: 'Problem Solving',
    description: 'DSA, debugging and writing maintainable code.',
    icon: Cpu,
    accent: 'text-accent-cyan bg-accent-cyan/15 border-accent-cyan/35',
    borderHover: 'hover:border-accent-cyan/45',
  },
];

const bioTags = ['React', 'Node.js', 'JavaScript', 'Databases'];

const bioStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const bioItem = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: motionTokens.ease.outExpo },
  },
};

export function About() {
  const bioRef = useRef(null);

  const handleBioMouseMove = (event) => {
    if (!bioRef.current) return;
    const rect = bioRef.current.getBoundingClientRect();
    bioRef.current.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    bioRef.current.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 relative py-16 sm:py-20"
    >
      <Container className="space-y-9 sm:space-y-10">
        <SectionHeader
          id="about-heading"
          eyebrow="01 / About & Education"
          title="Engineering with clarity and purpose."
          description="A closer look at my background, academic foundation, and how I approach full-stack software."
        />

        {/* Balanced Two-Column Layout */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Left Column: Biography with Pointer Lighting, Dev Visual & Animated Accent Line */}
          <motion.div
            ref={bioRef}
            onMouseMove={handleBioMouseMove}
            variants={bioStagger}
            initial="hidden"
            whileInView="visible"
            viewport={motionTokens.viewport}
            className="group/bio relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-card/85 p-6 sm:p-7 backdrop-blur-sm shadow-[var(--shadow-card)] lg:col-span-7 flex flex-col justify-between gap-6"
          >
            {/* Subtle pointer-responsive lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/bio:opacity-100 hidden sm:block"
              style={{
                background:
                  'radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, 0.11), rgba(34, 211, 238, 0.05) 45%, transparent 72%)',
              }}
            />

            <div className="relative z-10 space-y-5">
              {/* Subtle Animated Developer Header Strip */}
              <motion.div
                variants={bioItem}
                className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4"
              >
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-violet/35 bg-accent-violet/15 text-accent-lavender">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="font-mono text-xs">
                    <span className="text-accent-cyan">~/about/</span>
                    <span className="text-text-primary">manthan-kore</span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary/80 px-3 py-1 font-mono text-xs text-text-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                  {profile.location}
                </span>
              </motion.div>

              {/* Biography Content with Animated Vertical Accent Line */}
              <div className="relative pl-5">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={motionTokens.viewport}
                  transition={{ duration: 0.65, delay: 0.1, ease: motionTokens.ease.outExpo }}
                  className="absolute left-0 top-1 bottom-1 w-[3px] origin-top rounded-full bg-gradient-to-b from-accent-violet via-accent-blue to-accent-cyan"
                />

                <div className="space-y-3.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                  <motion.p variants={bioItem} className="font-medium text-text-primary">
                    I&apos;m Manthan Prasanna Kore, a Full Stack Developer and final-year Computer
                    Science and Engineering student focused on building practical, reliable web
                    applications from database schema to user interface.
                  </motion.p>
                  <motion.p variants={bioItem}>
                    I enjoy breaking down complex problems into clean, maintainable systems—whether
                    designing structured REST APIs in Node.js and Express, modeling relational data
                    in MySQL, or crafting responsive React interfaces. I&apos;m continually learning
                    modern technologies with a strong focus on clean architecture and scalable
                    software.
                  </motion.p>
                </div>
              </div>
            </div>

            {/* Small Technology Labels */}
            <motion.div
              variants={bioItem}
              className="relative z-10 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4"
            >
              <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                Core Stack:
              </span>
              {bioTags.map((tag) => (
                <Badge key={tag} variant="default" mono>
                  {tag}
                </Badge>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Education Card Entering from Opposite Direction */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={motionTokens.viewport}
            transition={{ duration: 0.6, delay: 0.1, ease: motionTokens.ease.outExpo }}
            className="lg:col-span-5"
          >
            <Card
              interactive
              className="h-full border-accent-blue/30 bg-gradient-to-br from-bg-card via-bg-card to-indigo-950/75"
            >
              {/* Subtle top cyan/violet ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),rgba(139,92,246,0.12)_55%,transparent_75%)] blur-xl"
              />

              <div className="relative flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.08 }}
                      transition={motionTokens.spring.snappy}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent-cyan/35 bg-accent-cyan/15 text-accent-cyan shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]"
                    >
                      <GraduationCap className="h-6 w-6" aria-hidden="true" />
                    </motion.div>

                    <Badge variant="cyan" mono>
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      Graduation: {profile.education.graduation}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent-lavender">
                      Education
                    </p>
                    <h3 className="font-display text-xl font-bold leading-snug text-text-primary">
                      {profile.education.degree}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {profile.education.college}
                    </p>
                  </div>

                  {/* Academic Timeline Detail */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
                      <span>2023</span>
                      <span className="text-accent-cyan">B.Tech CSE</span>
                      <span>{profile.education.graduation}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '75%' }}
                        viewport={motionTokens.viewport}
                        transition={{ duration: 0.8, delay: 0.2, ease: motionTokens.ease.outExpo }}
                        className="h-full rounded-full bg-gradient-to-r from-accent-violet via-accent-blue to-accent-cyan"
                      />
                    </div>
                  </div>
                </div>

                {/* CGPA Hierarchy */}
                <div className="flex items-center justify-between rounded-xl border border-accent-cyan/25 bg-bg-secondary/90 px-4 py-3.5">
                  <div className="space-y-0.5">
                    <span className="block font-mono text-xs uppercase tracking-wider text-text-muted">
                      Academic Standing
                    </span>
                    <span className="text-xs text-text-secondary">Cumulative GPA</span>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-3xl font-bold bg-gradient-to-r from-accent-lavender via-accent-cyan to-accent-blue bg-clip-text text-transparent">
                      {profile.education.cgpa}
                    </span>
                    <span className="font-mono text-sm text-text-muted">/10</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Connected Engineering Focus Pillars */}
        <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6" stagger={0.08}>
          {focusPillars.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <Card interactive className={`h-full ${item.borderHover}`}>
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover/card:scale-110 ${item.accent}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-semibold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>

      <div className="section-divider mt-16 sm:mt-20" aria-hidden="true" />
    </section>
  );
}
