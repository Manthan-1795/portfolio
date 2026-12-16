import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { profile } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { motionTokens } from '../../design-system/tokens';

const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
];

const sectionIds = [...navLinks.map((link) => link.id), 'contact'];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled || mobileOpen
          ? 'border-border-default bg-bg-primary/95 shadow-[0_2px_12px_-4px_rgba(48,55,47,0.08)]'
          : 'border-border-subtle bg-bg-primary'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Left: Personal Logo & Name */}
        <a
          href="#home"
          className="group inline-flex items-center gap-3 rounded-lg py-1 text-text-primary"
          aria-label={`${profile.shortName} — Back to top`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-default bg-bg-card font-display text-xs font-bold tracking-wider text-text-primary transition-colors duration-150 group-hover:border-accent group-hover:text-accent">
            {profile.monogram}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight sm:text-base">
            {profile.shortName}
          </span>
        </a>

        {/* Center: Clean Editorial Navigation */}
        <nav aria-label="Primary" className="hidden items-center lg:flex">
          <ul className="flex items-center gap-2">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                      isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-underline"
                        transition={motionTokens.spring.snappy}
                        className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Let's Talk CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            href="#contact"
            aria-current={activeId === 'contact' ? 'page' : undefined}
            className="hidden sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-default bg-bg-card text-text-secondary transition-colors hover:border-border-strong hover:text-text-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Responsive Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.outExpo }}
            className="border-t border-border-default bg-bg-card px-5 py-4 lg:hidden"
          >
            <Container className="px-0">
              <ul className="flex flex-col gap-1">
                {navLinks.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-bg-sage text-text-primary border border-border-strong'
                            : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-border-default pt-4">
                <Button
                  variant="primary"
                  size="md"
                  href="#contact"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
