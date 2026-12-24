'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Info,
  Lock,
  Send,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import {
  contactSchema,
  markContactFormMounted,
  submitContactWithGuards,
  type ContactInput,
} from '@/lib/validation';
import { useLabStore } from '@/lib/store';
import { safeExternalUrl } from '@/lib/utils';
import { DisplayHeading, SectionLabel } from '@/components/ui/SectionHeading';

function PlatformIcon({ id }: { id: string }) {
  if (id === 'github') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  return <Globe className="h-4 w-4" aria-hidden="true" />;
}

export function Contact() {
  const { contact } = PORTFOLIO;
  const setTerminalOpen = useLabStore((s) => s.setTerminalOpen);

  const [outcome, setOutcome] = useState<{
    tone: 'idle' | 'success' | 'warning' | 'error';
    message: string;
  }>({ tone: 'idle', message: '' });

  useEffect(() => {
    markContactFormMounted();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      senderLabel: '',
      replyChannel: '',
      purpose: contact.purposes[0] ?? 'General Inquiry',
      message: '',
      honeypot: '',
    },
  });

  const enabledPlatforms = contact.platformLinks.filter(
    (p) => p.enabled && safeExternalUrl(p.url) !== null,
  );

  async function onSubmit(values: ContactInput) {
    const res = await submitContactWithGuards(
      values,
      process.env.NEXT_PUBLIC_CONTACT_ENDPOINT,
    );

    if (res.status === 'sent' || res.status === 'spam_ignored') {
      setOutcome({ tone: 'success', message: res.message });
      reset();
    } else if (res.status === 'unconfigured' || res.status === 'rate_limited') {
      setOutcome({ tone: 'warning', message: res.message });
    } else {
      setOutcome({ tone: 'error', message: res.message });
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-bg py-20 md:py-28"
    >
      <div className="lab-shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel index="06">Contact</SectionLabel>
          <div className="mt-5">
            <DisplayHeading
              id="contact-heading"
              lead="Let's build something"
              accent="intelligent."
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {contact.supporting}
          </p>

          <div className="mt-8 space-y-2.5">
            {enabledPlatforms.map((platform) => {
              const safeUrl = safeExternalUrl(platform.url);
              if (!safeUrl) return null;
              return (
                <a
                  key={platform.id}
                  href={safeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-on-ink"
                >
                  <span className="flex items-center gap-3">
                    <PlatformIcon id={platform.id} />
                    <span>
                      <strong className="block font-semibold">{platform.label}</strong>
                      <span className="font-mono text-[10px] text-muted group-hover:text-on-ink/70">
                        {platform.handle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted group-hover:text-on-ink" aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-ink/80 px-5 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-on-ink"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            Launch CLI terminal
          </button>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-card border border-line-strong bg-surface p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-2 border-b border-line pb-4 font-mono text-[10px] uppercase tracking-[0.12em]">
              <span className="inline-flex items-center gap-2 text-accent-green">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Zero raw email in source
              </span>
              <span className="text-muted">RHF + Zod</span>
            </div>

            {/* Honeypot spam trap */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="lab-hp">Leave blank</label>
              <input
                id="lab-hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register('honeypot')}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sender-label"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink"
                >
                  Name / Team <span className="text-muted">(optional)</span>
                </label>
                <input
                  id="sender-label"
                  type="text"
                  placeholder="Hiring team or project"
                  aria-invalid={Boolean(errors.senderLabel)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line-strong bg-bg px-3.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  {...register('senderLabel')}
                />
                {errors.senderLabel ? (
                  <p className="mt-1 text-xs text-danger">{errors.senderLabel.message}</p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="reply-channel"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink"
                >
                  Reply channel <span className="text-danger">*</span>
                </label>
                <input
                  id="reply-channel"
                  type="text"
                  placeholder="team@company.example"
                  aria-invalid={Boolean(errors.replyChannel)}
                  aria-describedby={errors.replyChannel ? 'err-reply' : undefined}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line-strong bg-bg px-3.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                  {...register('replyChannel')}
                />
                {errors.replyChannel ? (
                  <p id="err-reply" className="mt-1 text-xs text-danger">
                    {errors.replyChannel.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-purpose"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink"
              >
                Opportunity type <span className="text-danger">*</span>
              </label>
              <select
                id="contact-purpose"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line-strong bg-bg px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                {...register('purpose')}
              >
                {contact.purposes.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-msg"
                className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink"
              >
                Message <span className="text-danger">*</span>
              </label>
              <textarea
                id="contact-msg"
                rows={5}
                placeholder="Describe the engineering problem, role scope, or system goal..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-msg' : undefined}
                className="mt-1.5 w-full rounded-xl border border-line-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
                {...register('message')}
              />
              {errors.message ? (
                <p id="err-msg" className="mt-1 text-xs text-danger">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            {outcome.tone !== 'idle' ? (
              <div
                role="status"
                aria-live="polite"
                className={
                  outcome.tone === 'success'
                    ? 'mt-5 flex items-start gap-2.5 rounded-xl border border-accent-green/40 bg-accent-green/10 p-3.5 text-xs text-accent-green'
                    : outcome.tone === 'warning'
                      ? 'mt-5 flex items-start gap-2.5 rounded-xl border border-line-strong bg-bg p-3.5 text-xs text-ink'
                      : 'mt-5 flex items-start gap-2.5 rounded-xl border border-danger/40 bg-danger/10 p-3.5 text-xs text-danger'
                }
              >
                {outcome.tone === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : outcome.tone === 'warning' ? (
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{outcome.message}</span>
              </div>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[38ch] text-xs leading-relaxed text-muted">
                {contact.privacyNote}
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-7 py-2.5 text-xs font-medium text-on-ink transition-colors hover:bg-ink-soft disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                {isSubmitting ? 'Sending…' : 'Send message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
