import { Github, Linkedin, Code2, Award, Instagram, Mail } from 'lucide-react';
import { profile } from '../../data/profile';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  hackerrank: Award,
  instagram: Instagram,
  email: Mail,
};

export function SocialLinks({ includeEmail = false, className = '' }) {
  const links = includeEmail
    ? [...profile.socials, { label: 'Email', href: `mailto:${profile.email}`, key: 'email' }]
    : profile.socials;

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {links.map((item) => {
        const Icon = iconMap[item.key] ?? Code2;
        const isExternal = item.href.startsWith('http');

        return (
          <li key={item.key}>
            <a
              href={item.href}
              aria-label={item.label}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-text-secondary transition-[color,border-color,background-color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent-violet/40 hover:bg-bg-elevated hover:text-text-primary active:scale-95"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
