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

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 bg-bg-sand py-16 sm:py-24"
    >
      <Container className="space-y-10">
        <SectionHeader
          id="skills-heading"
          eyebrow="02 / Technical Skills"
          title="Tools & Technologies"
          description="Grouped by layer across languages, frontend, backend, databases, and developer tooling."
        />

        {/* Mix of Warm Ivory and Soft Sage Category Surfaces */}
        <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:gap-5" stagger={0.09}>
          {skillCategories.map((category, idx) => {
            const CategoryIcon = categoryIconMap[category.icon] ?? Code2;
            const useSageSurface = idx % 2 === 1;

            return (
              <StaggerItem key={category.id} className={category.span}>
                <Card
                  interactive
                  surface={useSageSurface ? 'sage' : 'ivory'}
                  padding="p-5 sm:p-6"
                  className="h-full"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-default bg-bg-primary text-accent">
                          <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-base font-semibold text-evergreen sm:text-lg">
                          {category.title}
                        </h3>
                      </div>

                      <span className="font-mono text-xs text-text-muted">
                        {category.items.length}
                      </span>
                    </div>

                    <ul
                      className="flex flex-wrap gap-2"
                      aria-label={`${category.title} skills`}
                    >
                      {category.items.map((skill) => {
                        const SkillIcon = skillIconMap[skill] ?? Code2;
                        return (
                          <motion.li
                            key={skill}
                            whileHover={{ y: -2 }}
                            transition={{ duration: motionTokens.duration.fast }}
                            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium text-evergreen transition-colors duration-150 ${
                              useSageSurface
                                ? 'border-border-default bg-bg-card hover:border-accent hover:bg-bg-sand'
                                : 'border-border-default bg-bg-primary hover:border-accent hover:bg-bg-sage'
                            }`}
                          >
                            <SkillIcon
                              className="h-3.5 w-3.5 shrink-0 text-accent"
                              aria-hidden="true"
                            />
                            <span>{skill}</span>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
