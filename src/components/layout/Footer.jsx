import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Container } from '../ui/Container';
import { SocialLinks } from '../ui/SocialLinks';
import { profile } from '../../data/profile';
import { motionTokens } from '../../design-system/tokens';

const footerNavLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={motionTokens.viewport}
      transition={{ duration: 0.55, ease: motionTokens.ease.outExpo }}
      className="relative z-10 border-t border-border-subtle bg-bg-secondary/75 backdrop-blur-md py-12"
    >
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Name & Tagline */}
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border-default bg-bg-card font-display text-xs font-bold text-text-primary">
                {profile.monogram}
              </span>
              <p className="font-display text-base font-semibold text-text-primary">
                {profile.name}
              </p>
            </div>
            <p className="text-sm text-text-secondary">
              Full Stack Developer building scalable web applications with clean architecture.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {footerNavLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-text-secondary transition-colors hover:text-accent-cyan"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Back to top */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Back to top"
            className="group inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-border-default bg-bg-card px-4 text-xs font-medium text-text-secondary transition-colors duration-150 hover:border-accent-violet/45 hover:bg-bg-elevated hover:text-text-primary cursor-pointer"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.button>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-text-muted">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
          <SocialLinks includeEmail />
        </div>
      </Container>
    </motion.footer>
  );
}
