import { Award, Code2, CheckCircle2, GraduationCap, ArrowUpRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { AnimatedReveal, StaggerGroup, StaggerItem } from '../ui/AnimatedReveal';
import { achievements } from '../../data/achievements';

const iconMap = {
  Award,
  Code2,
  CheckCircle2,
  GraduationCap,
};

export function Achievements() {
  const featured = achievements[0]; // HackerRank SQL 5-Star Gold Badge
  const secondary = achievements.slice(1);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-20 relative bg-bg-secondary/35 py-20 sm:py-28"
    >
      <Container className="space-y-12">
        <SectionHeader
          id="achievements-heading"
          eyebrow="05 / Achievements"
          title="Milestones & Recognition"
          description="Verified coding benchmarks and internship evaluations across SQL, DSA, and full-stack development."
        />

        <div className="space-y-6">
          {/* Featured Banner: HackerRank SQL 5-Star Gold Badge */}
          <AnimatedReveal>
            <Card
              interactive
              className="border-amber-400/40 bg-gradient-to-r from-bg-card via-bg-card to-amber-950/35 hover:border-amber-400/65"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4 sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/45 bg-amber-400/15 text-amber-300 shadow-[0_0_28px_-6px_rgba(251,191,36,0.5)] transition-transform duration-200 group-hover/card:scale-105">
                    <Award className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Badge variant="gold" mono>
                        {featured.metric}
                      </Badge>
                      <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
                        {featured.category}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-text-primary sm:text-2xl">
                      {featured.title}
                    </h3>
                    <p className="text-sm text-text-secondary">{featured.detail}</p>
                  </div>
                </div>

                {featured.href && (
                  <a
                    href={featured.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 font-mono text-xs font-medium text-amber-200 transition-colors hover:bg-amber-400/20"
                  >
                    View HackerRank
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </Card>
          </AnimatedReveal>

          {/* Secondary 3-Column Bento Row */}
          <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6" stagger={0.08}>
            {secondary.map((item) => {
              const Icon = iconMap[item.icon] ?? Award;
              const isCyan = item.accent === 'cyan';

              return (
                <StaggerItem key={item.id}>
                  <Card
                    interactive
                    className={`h-full ${
                      isCyan ? 'hover:border-accent-cyan/45' : 'hover:border-accent-violet/45'
                    }`}
                  >
                    <div className="flex h-full flex-col justify-between gap-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover/card:scale-105 ${
                              isCyan
                                ? 'border-accent-cyan/30 bg-accent-cyan/15 text-accent-cyan'
                                : 'border-accent-violet/30 bg-accent-violet/15 text-accent-lavender'
                            }`}
                          >
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>

                          <Badge variant={isCyan ? 'cyan' : 'violet'} mono>
                            {item.metric}
                          </Badge>
                        </div>

                        <div className="space-y-1.5">
                          <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                            {item.category}
                          </p>
                          <h3 className="font-display text-lg font-bold text-text-primary">
                            {item.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-text-secondary">
                            {item.detail}
                          </p>
                        </div>
                      </div>

                      {item.href && (
                        <div className="border-t border-border-subtle pt-3">
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-text-secondary transition-colors hover:text-accent-cyan"
                          >
                            View Profile
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      )}
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </Container>

      <div className="section-divider mt-20 sm:mt-24" aria-hidden="true" />
    </section>
  );
}
