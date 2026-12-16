import { lazy, Suspense, useState } from 'react';
import { Github, ExternalLink, Maximize2, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { AnimatedReveal } from '../ui/AnimatedReveal';
import { ProjectPreview } from '../projects/ProjectPreview';
import { projects } from '../../data/projects';

const ProjectModal = lazy(() =>
  import('../projects/ProjectModal').then((mod) => ({ default: mod.ProjectModal }))
);

const projectAccentMap = {
  'electro-flux': {
    badge: 'violet',
    checkColor: 'text-amber-300',
    glow: 'hover:border-amber-400/45',
    spotlight: 'rgba(139, 92, 246, 0.13), rgba(251, 191, 36, 0.05) 45%, transparent 72%',
  },
  'prompt-doctor': {
    badge: 'cyan',
    checkColor: 'text-accent-cyan',
    glow: 'hover:border-accent-cyan/45',
    spotlight: 'rgba(34, 211, 238, 0.13), rgba(16, 185, 129, 0.05) 45%, transparent 72%',
  },
  libranet: {
    badge: 'violet',
    checkColor: 'text-purple-300',
    glow: 'hover:border-purple-400/45',
    spotlight: 'rgba(168, 85, 247, 0.14), rgba(99, 102, 241, 0.06) 45%, transparent 72%',
  },
  'e-learn': {
    badge: 'blue',
    checkColor: 'text-accent-blue',
    glow: 'hover:border-accent-blue/45',
    spotlight: 'rgba(59, 130, 246, 0.14), rgba(34, 211, 238, 0.05) 45%, transparent 72%',
  },
};

function ProjectActions({ project, onOpenModal }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <Button
        variant="secondary"
        size="sm"
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        GitHub
      </Button>

      {project.liveUrl && (
        <Button
          variant="primary"
          size="sm"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      )}

      <Button variant="ghost" size="sm" onClick={() => onOpenModal(project)}>
        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
        Full Specs
      </Button>
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const electroFlux = projects[0];
  const promptDoctor = projects[1];
  const libraNet = projects[2];
  const eLearn = projects[3];

  const renderEditorialCard = (project, reverse = false) => {
    const style = projectAccentMap[project.id] ?? projectAccentMap['electro-flux'];

    return (
      <AnimatedReveal key={project.id}>
        <Card
          interactive
          spotlightColor={style.spotlight}
          padding="p-6 sm:p-8"
          className={style.glow}
        >
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">
            <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
              <ProjectPreview projectId={project.id} />
            </div>

            <div
              className={`flex flex-col justify-between gap-5 lg:col-span-6 ${
                reverse ? 'lg:order-1' : 'lg:order-2'
              }`}
            >
              <div className="space-y-3">
                <Badge variant={style.badge} mono>
                  {project.number} · {project.architecture}
                </Badge>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-text-muted">{project.subtitle}</p>
                </div>
                <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                  {project.description}
                </p>
              </div>

              <ul className="space-y-2 border-y border-border-subtle py-4">
                {project.highlights.slice(0, 3).map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${style.checkColor}`}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 7).map((tech) => (
                  <Badge key={tech} variant="default">
                    {tech}
                  </Badge>
                ))}
                {project.tech.length > 7 && (
                  <Badge variant="outline" mono>
                    +{project.tech.length - 7} more
                  </Badge>
                )}
              </div>

              <ProjectActions project={project} onOpenModal={setSelectedProject} />
            </div>
          </div>
        </Card>
      </AnimatedReveal>
    );
  };

  const renderBentoPairCard = (project, delay = 0) => {
    const style = projectAccentMap[project.id] ?? projectAccentMap['prompt-doctor'];

    return (
      <AnimatedReveal key={project.id} delay={delay} className="h-full">
        <Card
          interactive
          spotlightColor={style.spotlight}
          padding="p-6 sm:p-7"
          className={`flex h-full flex-col justify-between gap-6 ${style.glow}`}
        >
          <div className="space-y-6">
            <ProjectPreview projectId={project.id} />

            <div className="space-y-3">
              <Badge variant={style.badge} mono>
                {project.number} · {project.architecture}
              </Badge>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-text-primary">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-text-muted">{project.subtitle}</p>
              </div>
              <p className="text-sm leading-relaxed text-text-secondary">
                {project.description}
              </p>
            </div>

            <ul className="space-y-2 border-y border-border-subtle py-4">
              {project.highlights.slice(0, 3).map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${style.checkColor}`}
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 6).map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
              {project.tech.length > 6 && (
                <Badge variant="outline" mono>
                  +{project.tech.length - 6} more
                </Badge>
              )}
            </div>

            <ProjectActions project={project} onOpenModal={setSelectedProject} />
          </div>
        </Card>
      </AnimatedReveal>
    );
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 relative py-20 sm:py-28"
    >
      {/* Subtle section ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-72 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(139,92,246,0.12),transparent_70%)]"
      />

      <Container className="relative space-y-12">
        <SectionHeader
          id="projects-heading"
          eyebrow="03 / Selected Projects"
          title="Engineering work built end to end."
          description="Full-stack web platforms, AI-powered diagnostics, and role-based systems engineered with clean architecture and real-world workflows."
        />

        {/* Editorial Bento Composition */}
        <div className="space-y-6 lg:space-y-8">
          {/* 01 · Flagship Full-Width */}
          {renderEditorialCard(electroFlux, false)}

          {/* 02 & 03 · Paired Tall Bento Cards */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {renderBentoPairCard(promptDoctor, 0.04)}
            {renderBentoPairCard(libraNet, 0.1)}
          </div>

          {/* 04 · Full-Width Reversed */}
          {renderEditorialCard(eLearn, true)}
        </div>
      </Container>

      <div className="section-divider mt-20 sm:mt-24" aria-hidden="true" />

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </Suspense>
    </section>
  );
}
