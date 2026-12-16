import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, User } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { ResumePreviewModal } from '../ui/ResumePreviewModal';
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
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionTokens.duration.reveal,
      ease: motionTokens.ease.outExpo,
    },
  },
};

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-bg-primary py-16 sm:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Typography & Primary CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-7 lg:col-span-7"
          >
            {/* Optional Configurable Availability Indicator */}
            {profile.status?.show && (
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2.5 rounded-full border border-beige bg-bg-sand px-3.5 py-1.5 text-xs font-medium text-text-primary shadow-xs">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      profile.status.isAvailable ? 'bg-moss' : 'bg-terracotta'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="font-mono tracking-tight text-text-primary">
                    {profile.status.isAvailable
                      ? profile.status.availableLabel
                      : profile.status.label}
                  </span>
                </span>
              </motion.div>
            )}

            {/* Name, Title & Expressive Editorial Heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="font-mono text-xs font-medium tracking-[0.16em] uppercase text-text-secondary sm:text-sm">
                {profile.name} <span className="text-terracotta">/</span> {profile.title}
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-evergreen sm:text-5xl lg:text-[4rem] lg:leading-[1.06]">
                Building <span className="text-accent">digital experiences.</span>
              </h1>
            </motion.div>

            {/* Main Introduction */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Full Stack Developer passionate about building scalable applications, solving
              problems and creating meaningful digital experiences.
            </motion.p>

            {/* Focused Primary CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 pt-2"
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
                onClick={() => setResumeOpen(true)}
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                Download Resume
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column: Warm Ivory & Sage Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.reveal, delay: 0.14, ease: motionTokens.ease.outExpo }}
            className="lg:col-span-5"
          >
            <div className="group mx-auto max-w-[360px] lg:ml-auto lg:mr-0">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border-default bg-bg-card p-2.5 shadow-[var(--shadow-card)]">
                <div className="h-full w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-sage">
                  {!imgError ? (
                    <img
                      src={profile.avatarPath}
                      alt={`${profile.name} — ${profile.title}`}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border-default bg-bg-card text-text-muted">
                        <User className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-display text-sm font-medium text-text-primary">
                          Profile Photo
                        </p>
                        <p className="font-mono text-xs text-text-muted">
                          Place your photo at public/profile.jpg
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      <ResumePreviewModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </section>
  );
}
