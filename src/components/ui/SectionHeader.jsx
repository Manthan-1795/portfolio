import { motion } from 'framer-motion';
import { motionTokens } from '../../design-system/tokens';

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  id,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={motionTokens.viewport}
      transition={{ duration: 0.6, ease: motionTokens.ease.outExpo }}
      className={`flex flex-col gap-3.5 max-w-2xl ${alignment} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2.5 rounded-full border border-accent-blue/25 bg-bg-card/85 px-3.5 py-1 font-mono text-xs font-medium tracking-widest uppercase text-accent-cyan shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent-violet to-accent-cyan" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <div className="space-y-2.5">
        <h2
          id={id}
          className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
        >
          {title}
        </h2>
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={motionTokens.viewport}
          transition={{ duration: 0.55, delay: 0.12, ease: motionTokens.ease.outExpo }}
          className={`h-[2px] w-20 origin-left rounded-full bg-gradient-to-r from-accent-violet via-accent-blue to-accent-cyan ${
            align === 'center' ? 'mx-auto origin-center' : ''
          }`}
        />
      </div>
      {description && (
        <p className="text-sm leading-relaxed text-text-secondary sm:text-base lg:text-[1.0625rem]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
