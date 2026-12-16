import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  Github,
  Linkedin,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Code2,
  Award,
  Instagram,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { AnimatedReveal } from '../ui/AnimatedReveal';
import { profile } from '../../data/profile';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  hp_field: '', // honeypot (non-autofill name)
};

function validateForm(values) {
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) return 'Please enter your name (at least 2 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return 'Please enter a valid email address.';
  }
  if (subject.length < 3) return 'Please enter a subject (at least 3 characters).';
  if (message.length < 10) return 'Please enter a message (at least 10 characters).';
  return null;
}

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: null, message: '' });

  const socialIconMap = {
    github: Github,
    linkedin: Linkedin,
    leetcode: Code2,
    hackerrank: Award,
    instagram: Instagram,
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (feedback.type === 'error') {
      setFeedback({ type: null, message: '' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const validationError = validateForm(form);
    if (validationError) {
      setFeedback({ type: 'error', message: validationError });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: null, message: '' });

    try {
      const response = await window.fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        throw new Error(
          data.error || 'Unable to send your message right now. Please email me directly.'
        );
      }

      setForm(initialForm);
      setFeedback({
        type: 'success',
        message: data.message || 'Thank you! Your message has been sent.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err?.message || 'Something went wrong. Please email me directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClasses =
    'w-full rounded-lg border border-border-default bg-bg-primary px-4 py-3 text-sm text-evergreen placeholder:text-text-muted transition-[border-color,box-shadow,background-color] duration-200 ease-out hover:border-border-strong focus:border-moss focus:bg-bg-card focus:ring-2 focus:ring-accent/20 focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-border-default bg-sage-muted/55 py-16 sm:py-24"
    >
      <Container className="space-y-12">
        <SectionHeader
          id="contact-heading"
          eyebrow="07 / Contact"
          title="Let's build something together."
          description="Have a project, internship opportunity, or technical question? Send a message or reach out directly."
        />

        <AnimatedReveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Direct Contact Details — Warm Ivory Surface */}
            <Card surface="ivory" className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-semibold text-evergreen">
                    Direct Contact
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    Prefer email or connecting on developer platforms? Reach me directly using any of
                    the channels below.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Email Box */}
                  <div className="rounded-lg border border-border-default bg-bg-sand/65 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-secondary">
                        <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        Email
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-md border border-border-default bg-bg-card px-2.5 py-1 font-mono text-[11px] text-text-secondary transition-colors hover:border-accent hover:text-evergreen cursor-pointer"
                        aria-label="Copy email address"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-moss" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="block font-medium text-evergreen transition-colors hover:text-accent break-all"
                    >
                      {profile.email}
                    </a>
                  </div>

                  {/* Location Box */}
                  <div className="rounded-lg border border-border-default bg-bg-sand/65 p-4 space-y-1.5">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-secondary">
                      <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                      Location
                    </span>
                    <p className="text-sm font-medium text-evergreen">{profile.location}</p>
                  </div>
                </div>
              </div>

              {/* All Social Profiles */}
              <div className="space-y-3 border-t border-border-subtle pt-5">
                <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {profile.socials.map((social) => {
                    const Icon = socialIconMap[social.key] ?? Code2;
                    return (
                      <Button
                        key={social.key}
                        variant="outline"
                        size="sm"
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                        {social.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
            </Card>

            {/* Contact Form — Warm Ivory Surface */}
            <Card surface="ivory" className="lg:col-span-7">
              <motion.form
                onSubmit={handleSubmit}
                noValidate
                animate={{ opacity: submitting ? 0.88 : 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                {/* Honeypot field for bot/spam protection (ignored by password managers & autofill) */}
                <div
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden', opacity: 0 }}
                >
                  <label htmlFor="contact-hp-field">Leave this field empty</label>
                  <input
                    id="contact-hp-field"
                    name="hp_field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="new-password"
                    data-lpignore="true"
                    data-1p-ignore="true"
                    value={form.hp_field}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-evergreen"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={100}
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-evergreen"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={150}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-evergreen"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={180}
                    placeholder="What would you like to discuss?"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-evergreen"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    maxLength={3000}
                    placeholder="Share a bit about your project, role, or inquiry..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${inputClasses} resize-y min-h-[130px]`}
                  />
                </div>

                {/* Live feedback region */}
                <AnimatePresence mode="wait">
                  {feedback.type && (
                    <motion.div
                      key={feedback.message}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      role={feedback.type === 'error' ? 'alert' : 'status'}
                      className={`flex items-start gap-2.5 rounded-lg border p-3.5 text-sm ${
                        feedback.type === 'success'
                          ? 'border-moss/40 bg-bg-sage text-evergreen'
                          : 'border-terracotta bg-terracotta/15 text-evergreen'
                      }`}
                    >
                      {feedback.type === 'success' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                      )}
                      <span>{feedback.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-text-muted">
                    Protected by rate limiting and server-side validation.
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send
                          className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </Button>
                </div>
              </motion.form>
            </Card>
          </div>
        </AnimatedReveal>
      </Container>
    </section>
  );
}
