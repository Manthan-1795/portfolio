import { Award, Code2, CheckCircle2, GraduationCap, ArrowUpRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { StaggerGroup, StaggerItem } from '../ui/AnimatedReveal';
import { achievements } from '../../data/achievements';

const iconMap = {
  Award,
  Code2,
  CheckCircle2,
  GraduationCap,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-20 border-y border-border-default bg-bg-sage py-16 sm:py-24"
    >
      <Container className="space-y-12">
        <SectionHeader
          id="achievements-heading"
          eyebrow="05 / Achievements"
          title="Milestones & Recognition"
          description="Verified coding benchmarks and internship evaluations across SQL, DSA, and full-stack development."
        />

        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6" stagger={0.09}>
          {achievements.map((item) => {
            const Icon = iconMap[item.icon] ?? Award;
            const isFeatured = item.id === 'hackerrank-sql';

            return (
              <StaggerItem key={item.id}>
                <Card
                  interactive
                  surface="ivory"
                  className={`h-full ${isFeatured ? 'border-terracotta/60' : ''}`}
                >
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                            isFeatured
                              ? 'border-terracotta/50 bg-terracotta/15 text-evergreen'
                              : 'border-border-default bg-bg-sand text-moss'
                          }`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>

                        <Badge variant={isFeatured ? 'terracotta' : 'accent'} mono>
                          {item.metric}
                        </Badge>
                      </div>

                      <div className="space-y-1.5">
                        <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                          {item.category}
                        </p>
                        <h3 className="font-display text-lg font-bold text-evergreen">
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
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-moss transition-colors hover:text-accent"
                        >
                          View Verified Profile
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
      </Container>
    </section>
  );
}
