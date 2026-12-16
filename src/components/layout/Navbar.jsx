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
      setIsScrolled(window.scrollY > 16);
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
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.outExpo }}
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 ${
        isScrolled || mobileOpen
          ? 'border-b border-border-subtle bg-bg-primary/90 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Left: Personal Logo & Name */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 text-text-primary"
          aria-label={`${profile.shortName} — Back to top`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-default bg-bg-card font-display text-xs font-bold tracking-wider text-text-primary transition-colors duration-150 group-hover:border-accent-violet/60 group-hover:text-accent-cyan">
            {profile.monogram}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight sm:text-base">
            {profile.shortName}
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1 rounded-full border border-border-subtle bg-bg-secondary/75 p-1">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-pill"
                        transition={motionTokens.spring.snappy}
                        className="absolute inset-0 -z-10 rounded-full border border-accent-violet/30 bg-bg-card shadow-[0_0_16px_-4px_rgba(139,92,246,0.35)]"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Prominent CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            href="#contact"
            aria-current={activeId === 'contact' ? 'page' : undefined}
            className={`hidden sm:inline-flex ${
              activeId === 'contact' ? 'ring-2 ring-accent-cyan/50 ring-offset-2 ring-offset-bg-primary' : ''
            }`}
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-default hover:text-text-primary lg:hidden"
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.outExpo }}
            className="border-t border-border-subtle bg-bg-secondary/95 px-5 py-4 backdrop-blur-md lg:hidden"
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
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-bg-card text-text-primary border border-accent-violet/30'
                            : 'text-text-secondary hover:bg-white/[0.04] hover:text-text-primary'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 border-t border-border-subtle pt-4">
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
    </motion.header>
  );
}
