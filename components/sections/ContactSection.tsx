'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Info, Lock, Send } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { useAnnounce } from '@/components/ui/LiveRegion';
import {
  submitContactForm,
  validateContactInput,
  type ContactFormValues,
} from '@/lib/contact';
import { safeExternalUrl } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

interface FeedbackState {
  tone: 'idle' | 'success' | 'warning' | 'error';
  message: string;
}

export function ContactSection() {
  const { contactSection, platformLinks } = PORTFOLIO;
  const announce = useAnnounce();

  const [senderLabel, setSenderLabel] = useState('');
  const [replyChannel, setReplyChannel] = useState('');
  const [subject, setSubject] = useState(contactSection.subjects[0] ?? 'General Inquiry');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [feedback, setFeedback] = useState<FeedbackState>({ tone: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const renderedAtRef = useRef(0);
  const lastSubmittedAtRef = useRef(0);

  useEffect(() => {
    renderedAtRef.current = Date.now();
  }, []);

  const enabledLinks = platformLinks.filter(
    (link) => link.enabled && safeExternalUrl(link.url) !== null,
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackEvent('contact_submit_attempt');

    const candidate = { senderLabel, replyChannel, subject, message, website };
    const validation = validateContactInput(candidate);

    if (!validation.success || !validation.data) {
      setErrors(validation.fieldErrors);
      setFeedback({
        tone: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      announce('Contact form has validation errors. Please review the highlighted fields.');
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const outcome = await submitContactForm({
        values: validation.data,
        endpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT,
        renderedAt: renderedAtRef.current,
        lastSubmittedAt: lastSubmittedAtRef.current,
      });

      if (outcome.status === 'sent' || outcome.status === 'spam_ignored') {
        lastSubmittedAtRef.current = Date.now();
        setFeedback({ tone: 'success', message: outcome.message });
        announce(outcome.message);
        setSenderLabel('');
        setReplyChannel('');
        setMessage('');
        setWebsite('');
      } else if (outcome.status === 'unconfigured') {
        lastSubmittedAtRef.current = Date.now();
        setFeedback({ tone: 'warning', message: outcome.message });
        announce(outcome.message);
      } else if (outcome.status === 'rate_limited') {
        setFeedback({ tone: 'warning', message: outcome.message });
        announce(outcome.message);
      } else {
        setFeedback({ tone: 'error', message: outcome.message });
        announce(outcome.message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SectionWrapper id="contact" labelledBy="contact-heading" tone="surface">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-5">
          <SectionHeader
            id="contact-heading"
            label="Contact"
            title={contactSection.headline}
            subtitle={contactSection.supporting}
          />

          <div className="mt-8 rounded-2xl border border-line bg-canvas p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent-emerald/25 bg-accent-emerald-soft text-accent-emerald-text">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-ink">Privacy-first contact design</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {contactSection.privacyNotice}
                </p>
              </div>
            </div>
          </div>

          {enabledLinks.length > 0 ? (
            <div className="mt-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                Optional platforms
              </p>
              <ul className="mt-2.5 space-y-2">
                {enabledLinks.map((link) => {
                  const safeUrl = safeExternalUrl(link.url);
                  if (!safeUrl) return null;
                  return (
                    <li key={link.id}>
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-accent-blue-text hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-describedby="contact-privacy-footnote"
            className="surface-elevated rounded-2xl border border-line bg-canvas p-5 sm:p-7"
          >
            {/* Honeypot anti-spam trap (hidden from assistive tech & keyboard navigation) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-sender"
                  className="block text-sm font-medium text-ink"
                >
                  Team / Organization <span className="font-normal text-ink-muted">(optional)</span>
                </label>
                <input
                  id="contact-sender"
                  name="senderLabel"
                  type="text"
                  value={senderLabel}
                  onChange={(e) => setSenderLabel(e.target.value)}
                  placeholder="Hiring team or project label"
                  aria-invalid={Boolean(errors.senderLabel)}
                  aria-describedby={errors.senderLabel ? 'error-sender' : undefined}
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/25"
                />
                {errors.senderLabel ? (
                  <p id="error-sender" className="mt-1.5 text-xs text-danger">
                    {errors.senderLabel}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-reply"
                  className="block text-sm font-medium text-ink"
                >
                  Reply email or profile URL <span className="text-danger">*</span>
                </label>
                <input
                  id="contact-reply"
                  name="replyChannel"
                  type="text"
                  required
                  value={replyChannel}
                  onChange={(e) => setReplyChannel(e.target.value)}
                  placeholder="recruiter@company.example"
                  aria-invalid={Boolean(errors.replyChannel)}
                  aria-describedby={errors.replyChannel ? 'error-reply' : undefined}
                  className="mt-1.5 w-full min-h-[44px] rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/25"
                />
                {errors.replyChannel ? (
                  <p id="error-reply" className="mt-1.5 text-xs text-danger">
                    {errors.replyChannel}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="block text-sm font-medium text-ink">
                Topic <span className="text-danger">*</span>
              </label>
              <select
                id="contact-subject"
                name="subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'error-subject' : undefined}
                className="mt-1.5 w-full min-h-[44px] rounded-lg border border-line-strong bg-surface px-3.5 py-2 text-sm text-ink focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/25"
              >
                {contactSection.subjects.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {errors.subject ? (
                <p id="error-subject" className="mt-1.5 text-xs text-danger">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                Message <span className="text-danger">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe the engineering problem, role focus, or collaboration scope..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'error-message' : undefined}
                className="mt-1.5 w-full rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted/70 focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/25"
              />
              {errors.message ? (
                <p id="error-message" className="mt-1.5 text-xs text-danger">
                  {errors.message}
                </p>
              ) : null}
            </div>

            {feedback.tone !== 'idle' ? (
              <div
                role="status"
                aria-live="polite"
                className={
                  feedback.tone === 'success'
                    ? 'mt-5 flex items-start gap-2.5 rounded-xl border border-accent-emerald/30 bg-accent-emerald-soft p-3.5 text-xs leading-relaxed text-accent-emerald-text'
                    : feedback.tone === 'warning'
                      ? 'mt-5 flex items-start gap-2.5 rounded-xl border border-accent-blue/30 bg-accent-blue-soft p-3.5 text-xs leading-relaxed text-accent-blue-text'
                      : 'mt-5 flex items-start gap-2.5 rounded-xl border border-danger/30 bg-danger-soft p-3.5 text-xs leading-relaxed text-danger'
                }
              >
                {feedback.tone === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : feedback.tone === 'warning' ? (
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{feedback.message}</span>
              </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p id="contact-privacy-footnote" className="text-xs leading-relaxed text-ink-muted">
                Protected by honeypot &amp; rate-limit guards. Endpoint env:{' '}
                <code className="font-mono text-ink-secondary">{contactSection.endpointEnvVar}</code>.
              </p>
              <Button type="submit" variant="primary" size="md" disabled={submitting}>
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'Submitting…' : 'Send message'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
}
