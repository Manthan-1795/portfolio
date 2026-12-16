import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Terminal,
  Braces,
  FileCode2,
  Palette,
  Wind,
  Route,
  Network,
  KeyRound,
  Layers,
  Table2,
  HardDrive,
  GitBranch,
  Github,
  Send,
  Flame,
  Cloud,
  Mail,
  Laptop,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { StaggerGroup, StaggerItem } from '../ui/AnimatedReveal';
import { skillCategories } from '../../data/skills';
import { motionTokens } from '../../design-system/tokens';

const categoryIconMap = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
};

const skillIconMap = {
  Java: Code2,
  C: Terminal,
  'C++': Terminal,
  'C#': Code2,
  Python: FileCode2,
  JavaScript: Braces,
  SQL: Table2,
  React: Code2,
  HTML5: FileCode2,
  CSS3: Palette,
  SCSS: Palette,
  'Tailwind CSS': Wind,
  Bootstrap: Layout,
  'React Router': Route,
  'Node.js': Server,
  'Express.js': Server,
  'REST APIs': Network,
  MVC: Layers,
  JWT: KeyRound,
  MySQL: Database,
  'SQL Server': HardDrive,
  MongoDB: Database,
  Sequelize: Table2,
  Mongoose: Layers,
  Git: GitBranch,
  GitHub: Github,
  'VS Code': Laptop,
  'IntelliJ IDEA': Laptop,
  Eclipse: Laptop,
  Postman: Send,
  Firebase: Flame,
  Cloudinary: Cloud,
  Brevo: Mail,
};

const categoryThemes = {
  languages: {
    iconBox: 'border-violet-400/35 bg-violet-500/15 text-violet-300',
    topBar: 'from-violet-500/80 via-indigo-400/40 to-transparent',
    borderHover: 'hover:border-violet-400/50',
    chipHover: 'hover:border-violet-400/45 hover:bg-violet-500/12 hover:text-violet-100',
    chipIcon: 'text-violet-300',
    spotlight: 'rgba(139, 92, 246, 0.14), rgba(139, 92, 246, 0.04) 45%, transparent 72%',
  },
  frontend: {
    iconBox: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
    topBar: 'from-cyan-400/80 via-sky-400/40 to-transparent',
    borderHover: 'hover:border-cyan-400/50',
    chipHover: 'hover:border-cyan-400/45 hover:bg-cyan-500/12 hover:text-cyan-100',
    chipIcon: 'text-cyan-300',
    spotlight: 'rgba(34, 211, 238, 0.13), rgba(34, 211, 238, 0.04) 45%, transparent 72%',
  },
  backend: {
    iconBox: 'border-blue-400/35 bg-blue-500/15 text-blue-300',
    topBar: 'from-blue-500/80 via-indigo-400/40 to-transparent',
    borderHover: 'hover:border-blue-400/50',
    chipHover: 'hover:border-blue-400/45 hover:bg-blue-500/12 hover:text-blue-100',
    chipIcon: 'text-blue-300',
    spotlight: 'rgba(59, 130, 246, 0.14), rgba(59, 130, 246, 0.04) 45%, transparent 72%',
  },
  databases: {
    iconBox: 'border-teal-400/35 bg-teal-500/15 text-teal-300',
    topBar: 'from-teal-400/80 via-emerald-400/40 to-transparent',
    borderHover: 'hover:border-teal-400/50',
    chipHover: 'hover:border-teal-400/45 hover:bg-teal-500/12 hover:text-teal-100',
    chipIcon: 'text-teal-300',
    spotlight: 'rgba(20, 184, 166, 0.14), rgba(20, 184, 166, 0.04) 45%, transparent 72%',
  },
  tools: {
    iconBox: 'border-purple-400/35 bg-purple-500/15 text-purple-300',
    topBar: 'from-purple-500/80 via-fuchsia-400/35 to-transparent',
    borderHover: 'hover:border-purple-400/50',
    chipHover: 'hover:border-purple-400/45 hover:bg-purple-500/12 hover:text-purple-100',
    chipIcon: 'text-purple-300',
    spotlight: 'rgba(168, 85, 247, 0.14), rgba(168, 85, 247, 0.04) 45%, transparent 72%',
  },
};

const chipListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const chipItemVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: motionTokens.ease.outExpo,
    },
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 relative bg-bg-secondary/35 py-16 sm:py-22"
    >
      <Container className="space-y-9 sm:space-y-10">
        <SectionHeader
          id="skills-heading"
          eyebrow="02 / Technical Skills"
          title="Tools and technologies I build with."
          description="Grouped by layer across languages, frontend interfaces, backend services, databases, and developer tooling."
        />

        <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:gap-5" stagger={0.07}>
          {skillCategories.map((category) => {
            const CategoryIcon = categoryIconMap[category.icon] ?? Code2;
            const theme = categoryThemes[category.id] ?? categoryThemes.languages;

            return (
              <StaggerItem key={category.id} className={category.span}>
                <Card
                  interactive
                  spotlightColor={theme.spotlight}
                  padding="p-5 sm:p-6"
                  className={`h-full ${theme.borderHover}`}
                >
                  {/* Category-specific top accent bar */}
                  <div
                    aria-hidden="true"
                    className={`-mx-5 -mt-5 sm:-mx-6 sm:-mt-6 mb-4 h-1 bg-gradient-to-r ${theme.topBar}`}
                  />

                  <div className="flex flex-col gap-4">
                    {/* Compact Card Header */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover/card:scale-110 ${theme.iconBox}`}
                        >
                          <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-base font-semibold text-text-primary sm:text-lg">
                          {category.title}
                        </h3>
                      </div>

                      <span className="rounded-full border border-border-subtle bg-bg-secondary/90 px-2.5 py-0.5 font-mono text-[11px] text-text-muted">
                        {category.items.length}
                      </span>
                    </div>

                    {/* Interactive Technology Chips */}
                    <motion.ul
                      variants={chipListVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={motionTokens.viewport}
                      className="flex flex-wrap gap-2"
                      aria-label={`${category.title} skills`}
                    >
                      {category.items.map((skill) => {
                        const SkillIcon = skillIconMap[skill] ?? Code2;
                        return (
                          <motion.li
                            key={skill}
                            variants={chipItemVariants}
                            whileHover={{ y: -2, scale: 1.03 }}
                            transition={{ duration: 0.15, ease: motionTokens.ease.outExpo }}
                            className={`group/chip inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary/85 px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors duration-150 select-none ${theme.chipHover}`}
                          >
                            <SkillIcon
                              className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover/chip:scale-110 group-hover/chip:rotate-3 ${theme.chipIcon}`}
                              aria-hidden="true"
                            />
                            <span>{skill}</span>
                          </motion.li>
                        );
                      })}
                    </motion.ul>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>

      <div className="section-divider mt-16 sm:mt-20" aria-hidden="true" />
    </section>
  );
}
