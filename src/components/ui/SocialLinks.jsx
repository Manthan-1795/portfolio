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

export function SocialLinks({ includeEmail = false, darkSurface = false, className = '' }) {
  const links = includeEmail
    ? [...profile.socials, { label: 'Email', href: `mailto:${profile.email}`, key: 'email' }]
    : profile.socials;

  const linkClasses = darkSurface
    ? 'border-moss bg-moss/60 text-text-light hover:border-terracotta hover:bg-moss hover:text-white'
    : 'border-border-default bg-bg-card text-text-secondary hover:border-accent hover:bg-bg-sand hover:text-evergreen';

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
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-[color,border-color,background-color,transform] duration-150 hover:-translate-y-0.5 active:scale-95 ${linkClasses}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
