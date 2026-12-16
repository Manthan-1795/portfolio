import { lazy, Suspense, useState } from 'react';
import { Github, ExternalLink, Maximize2 } from 'lucide-react';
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

function ProjectActions({ project, onOpenModal }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-4">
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

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-y border-border-default bg-bg-primary py-16 sm:py-24"
    >
      <Container className="space-y-12">
        <SectionHeader
          id="projects-heading"
          eyebrow="03 / Projects"
          title="Selected Work"
          description="Full-stack web applications and platforms built with clean architecture."
        />

        {/* 2-Column CSS Grid with Alternating Warm Ivory & Soft Sage Surfaces */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => {
            const isFullWidth = index === 0 || index === 3;
            const reverseHorizontal = index === 3;
            const cardSurface = index % 2 === 1 ? 'sage' : 'ivory';

            if (isFullWidth) {
              return (
                <AnimatedReveal key={project.id} className="md:col-span-2">
                  <Card interactive surface={cardSurface} padding="p-6 sm:p-8">
                    <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                      <div
                        className={`lg:col-span-6 ${
                          reverseHorizontal ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <ProjectPreview
                          projectId={project.id}
                          image={project.image}
                          title={project.title}
                        />
                      </div>

                      <div
                        className={`flex flex-col justify-between gap-5 lg:col-span-6 ${
                          reverseHorizontal ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div className="space-y-3">
                          <span className="font-mono text-xs tracking-widest uppercase text-moss">
                            <span className="text-terracotta">{project.number}</span> · {project.subtitle}
                          </span>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-evergreen sm:text-3xl">
                            {project.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                            {project.shortDescription}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {project.cardTech.map((tech) => (
                            <Badge key={tech} variant={cardSurface === 'sage' ? 'sand' : 'default'}>
                              {tech}
                            </Badge>
                          ))}
                        </div>

                        <ProjectActions project={project} onOpenModal={setSelectedProject} />
                      </div>
                    </div>
                  </Card>
                </AnimatedReveal>
              );
            }

            return (
              <AnimatedReveal
                key={project.id}
                delay={index === 2 ? 0.1 : 0}
                className="md:col-span-1 h-full"
              >
                <Card
                  interactive
                  surface={cardSurface}
                  padding="p-6 sm:p-7"
                  className="flex h-full flex-col justify-between gap-6"
                >
                  <div className="space-y-5">
                    <ProjectPreview
                      projectId={project.id}
                      image={project.image}
                      title={project.title}
                    />

                    <div className="space-y-2.5">
                      <span className="font-mono text-xs tracking-widest uppercase text-moss">
                        <span className="text-terracotta">{project.number}</span> · {project.subtitle}
                      </span>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-evergreen">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {project.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {project.cardTech.map((tech) => (
                        <Badge key={tech} variant={cardSurface === 'sage' ? 'sand' : 'default'}>
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <ProjectActions project={project} onOpenModal={setSelectedProject} />
                  </div>
                </Card>
              </AnimatedReveal>
            );
          })}
        </div>
      </Container>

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
