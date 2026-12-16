import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  BookOpen,
  PlayCircle,
  Search,
  Lock,
  Activity,
  SlidersHorizontal,
  Gauge,
  FileText,
  Clock,
  GraduationCap,
} from 'lucide-react';
import { motionTokens } from '../../design-system/tokens';

const themeMap = {
  'electro-flux': {
    topGlow: 'from-violet-500/20 via-amber-400/10 to-transparent',
    border: 'border-violet-400/30',
    badge: 'bg-amber-400/15 text-amber-200 border-amber-400/30',
    label: 'Sample UI · Industrial B2B',
  },
  'prompt-doctor': {
    topGlow: 'from-cyan-400/20 via-emerald-400/10 to-transparent',
    border: 'border-cyan-400/30',
    badge: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/30',
    label: 'Sample UI · AI Diagnostics',
  },
  libranet: {
    topGlow: 'from-purple-500/25 via-indigo-500/15 to-transparent',
    border: 'border-purple-400/30',
    badge: 'bg-purple-400/15 text-purple-200 border-purple-400/30',
    label: 'Sample UI · Library System',
  },
  'e-learn': {
    topGlow: 'from-blue-500/25 via-cyan-400/15 to-transparent',
    border: 'border-blue-400/30',
    badge: 'bg-blue-400/15 text-blue-200 border-blue-400/30',
    label: 'Sample UI · Learning Portal',
  },
};

const electroEquipment = [
  {
    id: 'Electromagnets',
    category: 'Heavy Lifting',
    spec: 'Circular & Rectangular · High-flux coil',
    status: 'In Catalogue',
  },
  {
    id: 'Separators',
    category: 'Material Handling',
    spec: 'Overband & Drum Magnetic Separation',
    status: 'Specs Ready',
  },
  {
    id: 'Feeders',
    category: 'Flow Control',
    spec: 'Electromagnetic Vibratory Feeders',
    status: 'Brochure PDF',
  },
];

const libraryBooks = [
  {
    title: 'Clean Architecture',
    shelf: 'CS-104',
    status: 'Available',
    due: '14d Loan',
    spine: 'from-purple-500/40 to-indigo-500/20',
  },
  {
    title: 'Database Internals',
    shelf: 'DB-212',
    status: 'Borrowed',
    due: 'Due in 5d',
    spine: 'from-indigo-500/40 to-violet-500/20',
  },
  {
    title: 'System Design',
    shelf: 'SD-308',
    status: 'Overdue',
    due: '₹10/day fine',
    spine: 'from-rose-500/35 to-purple-500/20',
  },
];

export function ProjectPreview({ projectId }) {
  const theme = themeMap[projectId] ?? themeMap['electro-flux'];
  const [electroTab, setElectroTab] = useState(0);
  const [electroView, setElectroView] = useState('catalogue'); // 'catalogue' | 'leads'
  const [promptMode, setPromptMode] = useState('diagnosed'); // 'raw' | 'diagnosed'
  const [libraTab, setLibraTab] = useState('catalogue'); // 'catalogue' | 'admin'
  const [libraQuery, setLibraQuery] = useState('');
  const [elearnRole, setElearnRole] = useState('student'); // 'student' | 'admin'

  const filteredBooks = libraryBooks.filter((b) =>
    b.title.toLowerCase().includes(libraQuery.trim().toLowerCase())
  );

  return (
    <div
      className={`relative h-full min-h-[285px] w-full overflow-hidden rounded-2xl border ${theme.border} bg-bg-secondary/95 p-4 sm:p-5 transition-transform duration-300 ease-out group-hover/card:translate-y-[-2px]`}
    >
      {/* Top Ambient Gradient Overlay */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${theme.topGlow}`}
      />

      {/* Window Chrome */}
      <div className="relative mb-4 flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${theme.badge}`}>
          {theme.label}
        </span>
      </div>

      {/* 1. Electro Flux — Industrial B2B Catalogue & Lead Interface */}
      {projectId === 'electro-flux' && (
        <div className="relative space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-card/95 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 font-display font-semibold text-text-primary">
              <SlidersHorizontal className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              Equipment &amp; Leads
            </span>
            <div className="flex gap-1">
              {['catalogue', 'leads'].map((view) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => setElectroView(view)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] capitalize transition-colors cursor-pointer ${
                    electroView === view
                      ? 'bg-amber-400/20 text-amber-200'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {view}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {electroView === 'catalogue' ? (
              <motion.div
                key="ef-catalogue"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="space-y-2.5"
              >
                <div className="flex flex-wrap gap-1.5">
                  {electroEquipment.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setElectroTab(idx)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                        electroTab === idx
                          ? 'border border-amber-400/40 bg-amber-400/15 text-amber-200'
                          : 'border border-border-subtle bg-bg-card text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {item.id}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-border-subtle bg-bg-card/90 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-text-primary">
                      {electroEquipment[electroTab].id}
                    </span>
                    <span className="font-mono text-[10px] text-accent-cyan">
                      {electroEquipment[electroTab].category}
                    </span>
                  </div>
                  <p className="text-[11px] text-text-secondary">
                    {electroEquipment[electroTab].spec}
                  </p>
                  <div className="flex items-center justify-between pt-1 font-mono text-[10px] text-text-muted">
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      {electroEquipment[electroTab].status}
                    </span>
                    <span>Compare · Enquire</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="ef-leads"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="space-y-2"
              >
                {[
                  { title: 'Overband Separator Enquiry', status: 'New Lead' },
                  { title: 'Vibratory Feeder Service Req', status: 'In Review' },
                ].map((lead) => (
                  <div
                    key={lead.title}
                    className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-card/90 px-3 py-2.5"
                  >
                    <span className="font-medium text-text-primary truncate">{lead.title}</span>
                    <span className="rounded-full bg-violet-500/20 px-2 py-0.5 font-mono text-[10px] text-violet-200">
                      {lead.status}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/75 px-3 py-2 font-mono text-[10px] text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-violet" aria-hidden="true" />
              AES-GCM · Firebase Rules
            </span>
            <span className="text-accent-cyan">Cloudinary CMS</span>
          </div>
        </div>
      )}

      {/* 2. Prompt Doctor — Interactive AI Prompt Diagnostic Interface */}
      {projectId === 'prompt-doctor' && (
        <div className="relative space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-text-muted">Prompt Editor</span>
            <div className="flex gap-1 rounded-lg border border-border-subtle bg-bg-primary/70 p-0.5">
              {['raw', 'diagnosed'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPromptMode(mode)}
                  className={`rounded-md px-2.5 py-0.5 font-mono text-[10px] capitalize transition-colors cursor-pointer ${
                    promptMode === mode
                      ? 'bg-accent-cyan/20 text-cyan-200'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-bg-primary/80 px-3 py-2 font-mono text-[11px] text-text-secondary">
            <span className="text-accent-cyan">&gt;</span>{' '}
            {promptMode === 'raw'
              ? '"Build a login endpoint."'
              : '"Design an Express JWT auth route with input validation & error codes."'}
          </div>

          <div className="grid grid-cols-12 gap-2.5">
            <div className="col-span-4 flex flex-col items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3">
              <Gauge className="h-4 w-4 text-accent-cyan mb-1" aria-hidden="true" />
              <motion.span
                key={promptMode}
                initial={{ scale: 0.85, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-display text-2xl font-bold text-text-primary"
              >
                {promptMode === 'raw' ? '48' : '92'}
              </motion.span>
              <span className="font-mono text-[10px] text-cyan-200">Sample Score</span>
            </div>

            <div className="col-span-8 rounded-xl border border-border-subtle bg-bg-card/90 p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                  <Activity className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Diagnosis &amp; DNA
                </span>
                <Sparkles className="h-3.5 w-3.5 text-accent-violet" aria-hidden="true" />
              </div>
              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  animate={{ width: promptMode === 'raw' ? '48%' : '92%' }}
                  transition={{ duration: 0.45, ease: motionTokens.ease.outExpo }}
                  className="h-full rounded-full bg-gradient-to-r from-accent-violet via-accent-blue to-accent-cyan"
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-emerald-300">Security Scan: Safe</span>
                <span className="text-text-muted">Groq 120B</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. LibraNet — Library Catalogue, Borrowing & Admin Dashboard */}
      {projectId === 'libranet' && (
        <div className="relative space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-bg-card/90 px-3 py-1.5">
            <div className="flex flex-1 items-center gap-2 min-w-0">
              <Search className="h-3.5 w-3.5 shrink-0 text-purple-300" aria-hidden="true" />
              <input
                type="text"
                value={libraQuery}
                onChange={(e) => setLibraQuery(e.target.value)}
                placeholder="Search books..."
                aria-label="Filter sample library books"
                className="w-full bg-transparent text-xs text-text-primary placeholder:text-text-muted focus:outline-none"
              />
            </div>
            <div className="flex shrink-0 gap-1">
              {['catalogue', 'admin'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setLibraTab(tab)}
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] capitalize transition-colors cursor-pointer ${
                    libraTab === tab
                      ? 'bg-purple-500/25 text-purple-200'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {libraTab === 'catalogue' ? (
              <motion.div
                key="ln-catalogue"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="grid grid-cols-3 gap-2"
              >
                {(filteredBooks.length > 0 ? filteredBooks : libraryBooks).map((book) => (
                  <div
                    key={book.title}
                    className={`rounded-xl border border-border-subtle bg-gradient-to-br ${book.spine} p-2.5 space-y-1.5`}
                  >
                    <div className="flex items-center justify-between">
                      <BookOpen className="h-3.5 w-3.5 text-text-primary" aria-hidden="true" />
                      <span className="font-mono text-[9px] text-text-muted">{book.shelf}</span>
                    </div>
                    <p className="font-medium text-text-primary truncate">{book.title}</p>
                    <p className="font-mono text-[10px] text-purple-200">{book.due}</p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="ln-admin"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="rounded-xl border border-purple-400/25 bg-purple-500/10 p-3 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-text-primary">Admin Book Management</span>
                  <span className="font-mono text-[10px] text-amber-300">₹10/day Overdue</span>
                </div>
                <p className="font-mono text-[10px] text-text-secondary">
                  Book CRUD · Cloudinary Cover Uploads · 14-Day Issue/Return Tracking
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/75 px-3 py-2 font-mono text-[10px] text-text-secondary">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-purple-300" aria-hidden="true" />
              14-Day Borrowing Window
            </span>
            <span className="text-purple-200">OTP · JWT · Brevo</span>
          </div>
        </div>
      )}

      {/* 4. E-Learn — Online Learning & Role-Based Course Dashboard */}
      {projectId === 'e-learn' && (
        <div className="relative space-y-3 text-xs">
          <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-card/90 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 font-display font-semibold text-text-primary">
              <GraduationCap className="h-4 w-4 text-accent-blue" aria-hidden="true" />
              Learning Portal
            </span>
            <div className="flex items-center gap-1 font-mono text-[10px]">
              {['student', 'admin'].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setElearnRole(role)}
                  className={`rounded-md px-2 py-0.5 capitalize transition-colors cursor-pointer ${
                    elearnRole === role
                      ? 'bg-accent-blue/25 text-blue-200'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {elearnRole === 'student' ? (
              <motion.div
                key="el-student"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="rounded-xl border border-border-subtle bg-bg-card/90 p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-medium text-text-primary">
                    <PlayCircle className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                    Video Lesson · REST APIs
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-300">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Time-Bound
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: '35%' }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 0.6, ease: motionTokens.ease.outExpo }}
                    className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan"
                  />
                </div>
                <p className="font-mono text-[10px] text-text-muted">
                  Course Enrollment · Student Dashboard
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="el-admin"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: motionTokens.duration.fast }}
                className="rounded-xl border border-blue-400/25 bg-blue-500/10 p-3 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-text-primary">Course &amp; Video Manager</span>
                  <span className="font-mono text-[10px] text-cyan-200">Express 5 · MySQL</span>
                </div>
                <p className="font-mono text-[10px] text-text-secondary">
                  Create courses, manage student enrollments &amp; configure video access windows.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-primary/75 px-3 py-2 font-mono text-[10px] text-text-secondary">
            <span>Separate Admin &amp; Student Auth</span>
            <span className="text-accent-cyan">JWT · crypto-js</span>
          </div>
        </div>
      )}
    </div>
  );
}
