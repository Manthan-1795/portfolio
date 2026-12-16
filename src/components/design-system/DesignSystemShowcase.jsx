import { ArrowUpRight, Sparkles, Terminal, Layers, Cpu } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { BentoGrid } from '../ui/BentoGrid';
import { AnimatedReveal, StaggerGroup, StaggerItem } from '../ui/AnimatedReveal';
import { SocialLinks } from '../ui/SocialLinks';

const colorSwatches = [
  { name: 'Main Background', hex: '#09090B', className: 'bg-bg-primary border border-border-default' },
  { name: 'Secondary Surface', hex: '#111318', className: 'bg-bg-secondary border border-border-default' },
  { name: 'Card Surface', hex: '#17191F', className: 'bg-bg-card border border-border-default' },
  { name: 'Primary Text', hex: '#F4F4F5', className: 'bg-text-primary' },
  { name: 'Secondary Text', hex: '#A1A1AA', className: 'bg-text-secondary' },
  { name: 'Accent Violet', hex: '#8B5CF6', className: 'bg-accent-violet' },
  { name: 'Accent Indigo', hex: '#6366F1', className: 'bg-accent-indigo' },
  { name: 'Highlight Cyan', hex: '#22D3EE', className: 'bg-accent-cyan' },
];

export function DesignSystemShowcase() {
  return (
    <main id="main-content" tabindex={-1} className="relative overflow-hidden">
      {/* Subtle top ambient light */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-ambient-violet" aria-hidden="true" />

      {/* Typography-led Foundation Header */}
      <section className="relative border-b border-border-subtle py-20 sm:py-28">
        <Container>
          <AnimatedReveal className="max-w-3xl space-y-6">
            <Badge variant="cyan" mono>
              Design System · v1.0
            </Badge>
            <h1 className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Visual Foundation &amp;{' '}
              <span className="bg-gradient-to-r from-accent-violet via-accent-indigo to-accent-cyan bg-clip-text text-transparent">
                Component Primitives
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              A restrained dark-mode design system built on Space Grotesk, Inter, and JetBrains Mono—combining
              crisp hierarchy, subtle violet-cyan accents, and accessible motion.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="primary" size="md" href="#components">
                Explore Components
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="md" href="#tokens">
                View Tokens
              </Button>
            </div>
          </AnimatedReveal>
        </Container>
      </section>

      {/* Color & Surface Tokens */}
      <section id="tokens" className="border-b border-border-subtle py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="01 / Color Tokens"
            title="Surfaces, Text & Accents"
            description="High-contrast dark surfaces paired with electric violet/indigo primary accents and restrained cyan highlights."
          />

          <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {colorSwatches.map((swatch) => (
              <StaggerItem key={swatch.name}>
                <Card padding="p-4" className="space-y-3">
                  <div className={`h-14 w-full rounded-xl ${swatch.className}`} />
                  <div>
                    <p className="text-sm font-medium text-text-primary">{swatch.name}</p>
                    <p className="font-mono text-xs text-text-secondary">{swatch.hex}</p>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* Typography Scale */}
      <section id="typography" className="border-b border-border-subtle bg-bg-secondary/40 py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="02 / Typography"
            title="Type Hierarchy & Rhythm"
            description="Space Grotesk for expressive headings, Inter for long-form legibility, and JetBrains Mono for technical metadata."
          />

          <Card className="divide-y divide-border-subtle p-0 overflow-hidden">
            <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="font-mono text-xs text-text-muted">Display / H1</span>
              <p className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                Full Stack Developer
              </p>
            </div>
            <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="font-mono text-xs text-text-muted">Section / H2</span>
              <p className="font-display text-2xl font-semibold tracking-tight text-text-primary">
                Selected Engineering Work
              </p>
            </div>
            <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="font-mono text-xs text-text-muted">Card / H3</span>
              <p className="font-display text-lg font-semibold text-text-primary">
                MERN Stack Software Development
              </p>
            </div>
            <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="font-mono text-xs text-text-muted">Body / Inter</span>
              <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                Building maintainable web applications with clean REST APIs, relational data models, and thoughtful UI interactions.
              </p>
            </div>
            <div className="flex flex-col gap-2 p-6 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="font-mono text-xs text-text-muted">Mono / Metadata</span>
              <p className="font-mono text-xs tracking-wider uppercase text-accent-cyan">
                DEC 2025 – JAN 2026 · PUNE, INDIA
              </p>
            </div>
          </Card>
        </Container>
      </section>

      {/* Reusable Components */}
      <section id="components" className="border-b border-border-subtle py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="03 / UI Primitives"
            title="Buttons, Badges & Interactive States"
            description="Every interactive control supports distinct hover, active press, and keyboard focus-visible states."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="space-y-5">
              <h3 className="font-display text-base font-semibold text-text-primary">Button Variants</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border-subtle">
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="primary" size="md">Medium</Button>
                <Button variant="primary" size="lg">Large</Button>
              </div>
            </Card>

            <Card className="space-y-5">
              <h3 className="font-display text-base font-semibold text-text-primary">Badges &amp; Social Controls</h3>
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="default">React</Badge>
                <Badge variant="default">Node.js</Badge>
                <Badge variant="violet">Framer Motion</Badge>
                <Badge variant="cyan" mono>8.7 CGPA</Badge>
                <Badge variant="outline" mono>2027</Badge>
              </div>
              <div className="pt-2 border-t border-border-subtle">
                <SocialLinks includeEmail />
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Bento Grid Foundation */}
      <section id="bento" className="py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="04 / Layout Pattern"
            title="Bento Grid System"
            description="Responsive 6-column bento grid proportions ready for About, Skills, Achievements, and Featured Work."
          />

          <BentoGrid>
            <Card interactive className="md:col-span-4 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <Badge variant="violet" mono>Primary Span · 4 cols</Badge>
                <h3 className="font-display text-xl font-semibold text-text-primary">
                  Feature Spotlight Card
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  Designed for flagship projects or experience highlights with subtle hover elevation and crisp 1px borders.
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-accent-cyan">
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>Clean separation of data and presentation</span>
              </div>
            </Card>

            <Card interactive className="md:col-span-2 flex flex-col justify-between gap-6 bg-subtle-grid">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-violet/30 bg-accent-violet/10 text-accent-violet">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-semibold text-text-primary">Compact Metric</h3>
                <p className="text-sm text-text-secondary">2-column bento tile for stats, badges, or education.</p>
              </div>
            </Card>

            <Card interactive className="md:col-span-3 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-default bg-bg-elevated text-accent-cyan">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-base font-semibold text-text-primary">Balanced Half-Width</h3>
                <p className="text-sm text-text-secondary">3-column tile for paired skills or experience blocks.</p>
              </div>
            </Card>

            <Card interactive className="md:col-span-3 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-default bg-bg-elevated text-accent-violet">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-base font-semibold text-text-primary">Reduced Motion Ready</h3>
                <p className="text-sm text-text-secondary">MotionConfig and CSS media queries respect user preferences.</p>
              </div>
            </Card>
          </BentoGrid>
        </Container>
      </section>
    </main>
  );
}
