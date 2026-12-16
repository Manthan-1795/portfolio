import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { AnimatedReveal } from '../ui/AnimatedReveal';
import { experiences } from '../../data/experience';
import { motionTokens } from '../../design-system/tokens';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 bg-bg-card py-16 sm:py-24"
    >
      <Container className="space-y-12">
        <SectionHeader
          id="experience-heading"
          eyebrow="04 / Experience"
          title="Industry Experience"
          description="Practical experience building full-stack features, RESTful APIs, and collaborative Git workflows."
        />

        <div className="relative pl-6 sm:pl-8">
          {/* Olive Editorial Timeline Rail */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={motionTokens.viewport}
            transition={{ duration: motionTokens.duration.reveal, ease: motionTokens.ease.outExpo }}
            className="absolute left-[7px] top-2 bottom-2 w-[2px] origin-top bg-accent"
          />

          {experiences.map((exp) => (
            <div key={exp.id} className="relative">
              {/* Olive Timeline Marker */}
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={motionTokens.viewport}
                transition={{ duration: 0.35, ease: motionTokens.ease.outExpo }}
                className="absolute -left-6 sm:-left-8 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-bg-card"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
              </motion.span>

              <AnimatedReveal delay={0.08}>
                <Card interactive surface="sage" className="space-y-6">
                  <div className="flex flex-col justify-between gap-4 border-b border-border-default pb-5 sm:flex-row sm:items-start">
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 text-moss">
                        <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span className="font-mono text-xs font-medium uppercase tracking-wider">
                          Internship
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-evergreen sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-text-secondary sm:text-base">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      <Badge variant="sand" mono>
                        <Calendar className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        {exp.period}
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary">
                        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {exp.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-evergreen"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {exp.stack.map((tech) => (
                      <Badge key={tech} variant="default" mono>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </AnimatedReveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
