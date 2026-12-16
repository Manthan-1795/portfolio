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
    <div className={`flex flex-col gap-3 max-w-2xl ${alignment} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={motionTokens.viewport}
        transition={{ duration: motionTokens.duration.reveal, ease: motionTokens.ease.outExpo }}
        className="space-y-2.5"
      >
        {eyebrow && (
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] uppercase text-moss">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h2
          id={id}
          className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
        >
          {title}
        </h2>
      </motion.div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={motionTokens.viewport}
          transition={{
            duration: motionTokens.duration.reveal,
            delay: 0.1,
            ease: motionTokens.ease.outExpo,
          }}
          className="text-sm leading-relaxed text-text-secondary sm:text-base"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
