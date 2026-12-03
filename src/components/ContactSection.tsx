import { FormEvent, useState } from 'react';
import { Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'error' | 'sent'; text: string }>({
    type: 'idle',
    text: '',
  });
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot.trim()) return;

    const now = Date.now();
    if (now - lastSubmitAt < 5000) {
      setStatus({ type: 'error', text: 'Please wait a few seconds before sending again.' });
      return;
    }

    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.trim().length < 10) {
      setStatus({
        type: 'error',
        text: 'Please enter your name, a valid email address, and a short message (at least 10 characters).',
      });
      return;
    }

    setLastSubmitAt(now);
    const mailtoSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailtoBody = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus({
      type: 'sent',
      text: 'Your email client should open with the draft ready. You can also message me on LinkedIn.',
    });
  }

  return (
    <section id="contact" className="section-shell pb-16">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="section-title">Get in touch</h2>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
              Open to AI Engineering, Full-Stack, and Applied ML roles. If you have a team or project in mind, send a note below.
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="surface-subtle flex items-center gap-3 rounded-xl p-4 transition hover:border-white/25"
            >
              <Mail className="h-4 w-4 text-electric" />
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-muted">Email</span>
                <span className="text-sm font-medium text-ink">{PROFILE.email}</span>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-subtle flex items-center gap-3 rounded-xl p-4 transition hover:border-white/25"
            >
              <Github className="h-4 w-4 text-electric" />
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-muted">GitHub</span>
                <span className="text-sm font-medium text-ink">github.com/{PROFILE.githubUsername}</span>
              </div>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-subtle flex items-center gap-3 rounded-xl p-4 transition hover:border-white/25"
            >
              <Linkedin className="h-4 w-4 text-electric" />
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-muted">LinkedIn</span>
                <span className="text-sm font-medium text-ink">linkedin.com/in/vijaypradhaps</span>
              </div>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-obsidian px-5 py-3 text-sm font-semibold text-ink transition hover:border-electric/60 hover:text-electric"
            >
              <Download className="h-4 w-4 text-electric" />
              Download Resume (VJ.pdf)
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="surface-card rounded-xl p-6 sm:p-8 lg:col-span-7 space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company-website">Leave blank</label>
            <input
              id="company-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-muted mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-lg border border-white/10 bg-void px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:border-electric"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-muted mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/10 bg-void px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:border-electric"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-medium text-muted mb-1.5">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Role, project, or question"
              className="w-full rounded-lg border border-white/10 bg-void px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:border-electric"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-muted mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="w-full rounded-lg border border-white/10 bg-void px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/50 focus:border-electric"
            />
          </div>

          {status.type !== 'idle' && (
            <p
              role="status"
              className={`rounded-lg px-4 py-2.5 text-xs font-medium ${
                status.type === 'error'
                  ? 'border border-rose-500/30 bg-rose-500/10 text-rose-300'
                  : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              }`}
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-electric px-5 py-2.5 text-sm font-semibold text-void transition hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            Send message
          </button>
        </form>
      </div>

      <footer className="mt-20 border-t border-white/[0.08] pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
        <span>{PROFILE.name} ({PROFILE.brand}) · {PROFILE.educationShort}</span>
        <span>Built with React, TypeScript &amp; Three.js</span>
      </footer>
    </section>
  );
}
