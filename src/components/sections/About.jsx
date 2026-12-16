import { motion } from 'framer-motion';
import { GraduationCap, Layers, Database, Cpu, MapPin } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { AnimatedReveal, StaggerGroup, StaggerItem } from '../ui/AnimatedReveal';
import { profile } from '../../data/profile';
import { motionTokens } from '../../design-system/tokens';

const focusPillars = [
  {
    title: 'Full-Stack Development',
    description: 'Building frontend and backend applications.',
    icon: Layers,
    surface: 'ivory',
  },
  {
    title: 'Database & System Design',
    description: 'Designing structured data and reliable application architecture.',
    icon: Database,
    surface: 'sand',
  },
  {
    title: 'Problem Solving',
    description: 'DSA, debugging and maintainable code.',
    icon: Cpu,
    surface: 'ivory',
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-y border-border-default bg-bg-sage py-16 sm:py-24"
    >
      <Container className="space-y-12">
        <SectionHeader
          id="about-heading"
          eyebrow="01 / About"
          title="Background & Education"
        />

        {/* Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Warm Ivory Content Surface */}
          <AnimatedReveal className="lg:col-span-7">
            <Card surface="ivory" padding="p-6 sm:p-7" className="space-y-5">
              <div className="relative pl-5">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={motionTokens.viewport}
                  transition={{ duration: 0.55, ease: motionTokens.ease.outExpo }}
                  className="absolute left-0 top-1 bottom-1 w-[2px] origin-top rounded-full bg-terracotta"
                />

                <p className="text-base leading-relaxed text-text-primary sm:text-lg">
                  I&apos;m a Full Stack Developer and Computer Science student who enjoys building
                  practical web applications. I work across frontend, backend and databases, with a
                  focus on clean architecture and reliable user experiences.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary pl-5">
                <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
            </Card>
          </AnimatedReveal>

          {/* Right Column: Warm Ivory Education Card */}
          <AnimatedReveal delay={0.1} className="lg:col-span-5">
            <Card interactive surface="ivory">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-default bg-bg-sand text-moss">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <Badge variant="terracotta" mono>
                    Graduation: {profile.education.graduation}
                  </Badge>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-lg font-semibold leading-snug text-evergreen">
                    {profile.education.degree}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {profile.education.college}
                  </p>
                </div>

                <div className="flex items-baseline justify-between border-t border-border-subtle pt-3">
                  <span className="font-mono text-xs text-text-muted">CGPA</span>
                  <span className="font-display text-xl font-bold text-evergreen">
                    {profile.education.cgpa}
                    <span className="text-sm font-normal text-text-muted">/10</span>
                  </span>
                </div>
              </div>
            </Card>
          </AnimatedReveal>
        </div>

        {/* Three Concise Engineering Focus Areas */}
        <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6" stagger={0.09}>
          {focusPillars.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <Card interactive surface={item.surface} padding="p-5" className="h-full">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-default bg-bg-sage text-moss">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-semibold text-evergreen">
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
    </section>
  );
}
