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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={motionTokens.viewport}
      transition={{ duration: motionTokens.duration.reveal, ease: motionTokens.ease.outExpo }}
      className="border-t border-moss bg-evergreen text-text-light py-12"
    >
      <Container className="space-y-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
            {/* Name & Tagline */}
            <div className="space-y-2 max-w-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md border border-moss bg-moss/60 font-display text-xs font-bold text-text-light">
                  {profile.monogram}
                </span>
                <p className="font-display text-base font-semibold text-text-light">
                  {profile.name}
                </p>
              </div>
              <p className="text-sm text-sage-muted">
                Full Stack Developer building scalable web applications with clean architecture.
              </p>
            </div>

            {/* Navigation Links */}
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
              {footerNavLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-sage-muted transition-colors hover:text-beige"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Back to top — anchored to extreme right */}
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Back to top"
            className="group md:ml-auto shrink-0 self-start md:self-center inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-moss bg-moss/60 px-4 text-xs font-medium text-text-light transition-colors duration-150 hover:border-terracotta hover:bg-moss hover:text-white cursor-pointer"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 text-terracotta transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </motion.button>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-moss pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-sage-muted">
            &copy; {currentYear} <span className="text-beige">{profile.name}</span>. All rights reserved.
          </p>
          <SocialLinks includeEmail darkSurface />
        </div>
      </Container>
    </motion.footer>
  );
}
