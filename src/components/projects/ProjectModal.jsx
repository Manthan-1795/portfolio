import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, ShieldCheck, Lightbulb } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { motionTokens } from '../../design-system/tokens';

export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-2xl border border-border-default bg-bg-card p-0 text-evergreen shadow-2xl backdrop:bg-evergreen/50"
    >
      {project && (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.outExpo }}
          className="max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-6"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border-default pb-5">
            <div className="space-y-2">
              <Badge variant="accent" mono>
                {project.number} · {project.architecture}
              </Badge>
              <h2
                id="project-modal-title"
                className="font-display text-2xl font-bold text-evergreen sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="text-sm text-text-secondary sm:text-base">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-default bg-bg-primary text-text-secondary transition-colors hover:border-accent hover:text-evergreen cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Full Description */}
          <div className="space-y-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-text-muted">
              Overview
            </h3>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.description}
            </p>
          </div>

          {/* Problem It Solves */}
          {project.problemSolved && (
            <div className="rounded-xl border border-beige bg-bg-sand p-4 space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-moss">
                <Lightbulb className="h-4 w-4 text-terracotta" aria-hidden="true" />
                Problem It Solves
              </div>
              <p className="text-sm leading-relaxed text-text-primary">
                {project.problemSolved}
              </p>
            </div>
          )}

          {/* All Key Features */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-moss">
              Key Features
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.allFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture & Implementation */}
          {project.securityNotes?.length > 0 && (
            <div className="rounded-xl border border-border-default bg-bg-primary p-4 space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-evergreen">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                Architecture &amp; Implementation
              </div>
              <ul className="space-y-1.5 text-sm text-text-secondary">
                {project.securityNotes.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Complete Technology Stack */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-text-muted">
              Complete Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <Badge key={item} variant="default">
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 border-t border-border-default pt-5">
            <Button
              variant="secondary"
              size="md"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Repository
            </Button>

            {project.liveUrl && (
              <Button
                variant="primary"
                size="md"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
