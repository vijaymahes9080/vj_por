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
    if (honeypot.trim()) return; // Spam bot trap

    const now = Date.now();
    if (now - lastSubmitAt < 5000) {
      setStatus({ type: 'error', text: 'Please wait a few seconds before sending again.' });
      return;
    }

    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.trim().length < 10) {
      setStatus({
        type: 'error',
        text: 'Please provide your name, a valid email address, and a message (at least 10 characters).',
      });
      return;
    }

    setLastSubmitAt(now);
    const mailtoSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name.trim()}`);
    const mailtoBody = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus({
      type: 'sent',
      text: 'Email client opened with your validated message. You can also reach out directly via LinkedIn or GitHub.',
    });
  }

  return (
    <section id="contact" className="section-shell pb-16">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="section-kicker">06 // DIGITAL CONNECTION HUB</span>
            <h2 className="section-title">Let’s Engineer Something Real</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Open to AI Engineering, Full-Stack Development, and Applied ML opportunities.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-subtle flex items-center gap-3 rounded-2xl p-4 transition hover:border-electric/50"
            >
              <Mail className="h-5 w-5 text-electric" />
              <div>
                <span className="block font-mono text-[11px] text-slate-400">EMAIL</span>
                <span className="text-sm font-semibold text-white">{PROFILE.email}</span>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-subtle flex items-center gap-3 rounded-2xl p-4 transition hover:border-electric/50"
            >
              <Github className="h-5 w-5 text-electric" />
              <div>
                <span className="block font-mono text-[11px] text-slate-400">GITHUB</span>
                <span className="text-sm font-semibold text-white">github.com/{PROFILE.githubUsername}</span>
              </div>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-subtle flex items-center gap-3 rounded-2xl p-4 transition hover:border-electric/50"
            >
              <Linkedin className="h-5 w-5 text-violet-300" />
              <div>
                <span className="block font-mono text-[11px] text-slate-400">LINKEDIN</span>
                <span className="text-sm font-semibold text-white">linkedin.com/in/vijaypradhaps</span>
              </div>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-electric to-violet px-5 py-3.5 font-sans text-sm font-bold text-void shadow-lg shadow-electric/15"
            >
              <Download className="h-4 w-4" />
              Download Resume (VJ.pdf)
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7 space-y-4">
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
              <label htmlFor="contact-name" className="block font-mono text-xs text-slate-300 mb-1.5">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-void/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block font-mono text-xs text-slate-300 mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-void/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block font-mono text-xs text-slate-300 mb-1.5">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="AI Engineering / Full-Stack Opportunity"
              className="w-full rounded-xl border border-white/10 bg-void/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono text-xs text-slate-300 mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the problem you are solving..."
              className="w-full rounded-xl border border-white/10 bg-void/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric"
            />
          </div>

          {status.type !== 'idle' && (
            <p
              role="status"
              className={`rounded-xl px-4 py-2.5 font-mono text-xs ${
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
            className="inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3 font-sans text-sm font-bold text-void transition hover:brightness-110"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </div>

      <footer className="mt-20 border-t border-white/10 pt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
        <span>MAJI · {PROFILE.name} — “I don’t just write code. I engineer intelligent digital experiences.”</span>
        <span>Built with React · TypeScript · Three.js · R3F</span>
      </footer>
    </section>
  );
}
