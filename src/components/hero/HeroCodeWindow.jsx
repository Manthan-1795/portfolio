import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Sparkles, Terminal } from 'lucide-react';
import { motionTokens } from '../../design-system/tokens';

const snippets = [
  {
    id: 'React 19',
    file: 'src/core/engineer.js',
    role: 'Component UI & Motion',
    lines: [
      { text: '// Building expressive, accessible interfaces', type: 'comment' },
      { text: 'export const manthan = {', type: 'keyword' },
      { text: '  role: "Full Stack Developer",', type: 'string' },
      { text: '  ui: ["React 19", "Tailwind v4", "Framer Motion"],', type: 'accent' },
      { text: '  focus: "Clean architecture & scalable UX",', type: 'string' },
      { text: '};', type: 'plain' },
    ],
  },
  {
    id: 'Node.js',
    file: 'server/api/routes.js',
    role: 'Express & REST APIs',
    lines: [
      { text: '// 15+ production REST endpoints shipped', type: 'comment' },
      { text: 'router.post("/api/v1/orders", verifyJWT, async (req, res) => {', type: 'keyword' },
      { text: '  const payload = validateSchema(req.body);', type: 'accent' },
      { text: '  const result = await orderService.create(payload);', type: 'plain' },
      { text: '  return res.status(201).json({ ok: true, data: result });', type: 'string' },
      { text: '});', type: 'plain' },
    ],
  },
  {
    id: 'MySQL',
    file: 'db/models/schema.sql',
    role: 'Relational Schemas & ORM',
    lines: [
      { text: '-- Normalized relational models with Sequelize', type: 'comment' },
      { text: 'SELECT u.name, COUNT(e.id) AS enrolled_courses', type: 'keyword' },
      { text: 'FROM students u', type: 'plain' },
      { text: 'INNER JOIN enrollments e ON e.student_id = u.id', type: 'accent' },
      { text: 'GROUP BY u.id ORDER BY enrolled_courses DESC;', type: 'string' },
    ],
  },
  {
    id: 'Firebase',
    file: 'src/lib/settingsCrypto.js',
    role: 'Auth, Firestore & Web Crypto',
    lines: [
      { text: '// Client-side AES-GCM + PBKDF2 protection', type: 'comment' },
      { text: 'export async function encryptConfig(secret, key) {', type: 'keyword' },
      { text: '  const iv = crypto.getRandomValues(new Uint8Array(12));', type: 'accent' },
      { text: '  return crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, secret);', type: 'string' },
      { text: '}', type: 'plain' },
    ],
  },
];

const lineColorMap = {
  comment: 'text-text-muted italic',
  keyword: 'text-accent-lavender',
  string: 'text-emerald-300',
  accent: 'text-accent-cyan',
  plain: 'text-text-secondary',
};

export function HeroCodeWindow() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const current = snippets[activeIndex];
  const fullText = current.lines.map((l) => l.text).join('\n');

  useEffect(() => {
    if (prefersReducedMotion) {
      setCharCount(fullText.length);
      return;
    }

    setCharCount(0);
    let currentPos = 0;
    const interval = window.setInterval(() => {
      currentPos += 2;
      if (currentPos >= fullText.length) {
        setCharCount(fullText.length);
        window.clearInterval(interval);
      } else {
        setCharCount(currentPos);
      }
    }, 26);

    return () => window.clearInterval(interval);
  }, [activeIndex, fullText, prefersReducedMotion]);

  // Slice lines progressively based on charCount
  let remaining = charCount;
  const visibleLines = current.lines.map((line) => {
    if (remaining <= 0) return { ...line, visible: '' };
    const slice = line.text.slice(0, remaining);
    remaining -= line.text.length + 1;
    return { ...line, visible: slice };
  });

  const lastVisibleIdx = visibleLines.reduce(
    (acc, l, idx) => (l.visible.length > 0 || idx === 0 ? idx : acc),
    0
  );

  return (
    <div className="relative">
      {/* Multi-layer ambient glow behind IDE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent-violet/25 via-accent-blue/20 to-accent-cyan/25 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-border-default bg-bg-secondary/95 shadow-[0_28px_70px_-15px_rgba(5,8,20,0.9)] backdrop-blur-md">
        {/* IDE Top Bar */}
        <div className="flex items-center justify-between border-b border-border-subtle bg-bg-card/90 px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-400/85" />
            <span className="h-3 w-3 rounded-full bg-amber-400/85" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/85" />
          </div>

          <AnimatePresence mode="wait">
            <motion.span
              key={current.file}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.18 }}
              className="font-mono text-xs text-text-muted"
            >
              {current.file}
            </motion.span>
          </AnimatePresence>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <Terminal className="h-3 w-3" aria-hidden="true" />
            LIVE
          </span>
        </div>

        {/* Typed Code Area */}
        <div className="p-5 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionTokens.duration.fast }}
              className="min-h-[156px] overflow-x-auto font-mono text-xs leading-6 sm:text-[13px]"
            >
              {visibleLines.map((line, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="w-4 shrink-0 select-none text-right text-text-muted/50">
                    {idx + 1}
                  </span>
                  <span className={`whitespace-pre ${lineColorMap[line.type]}`}>
                    {line.visible}
                    {idx === lastVisibleIdx && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                        className="ml-0.5 inline-block h-4 w-[7px] translate-y-[2px] bg-accent-cyan"
                      />
                    )}
                  </span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Interactive Technology Chips */}
          <div className="rounded-xl border border-border-subtle bg-bg-card/85 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent-cyan">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Switch Snippet
              </span>
              <span className="font-mono text-[11px] text-text-muted truncate">
                {current.role}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Code snippet stack">
              {snippets.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative rounded-lg px-3 py-1 font-mono text-xs transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'text-cyan-100'
                        : 'border border-border-subtle bg-bg-secondary text-text-secondary hover:border-border-default hover:text-text-primary'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-snippet-chip"
                        transition={motionTokens.spring.snappy}
                        className="absolute inset-0 -z-0 rounded-lg border border-accent-cyan/50 bg-accent-cyan/15 shadow-[0_0_14px_-4px_rgba(34,211,238,0.45)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.id}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
