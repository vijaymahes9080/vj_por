import { FormEvent, useState } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import LocalTime from './LocalTime';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

interface FormStatus {
  type: 'idle' | 'error' | 'sent';
  text: string;
}

const [EMAIL_USER, EMAIL_DOMAIN] = PROFILE.email.split('@');

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<FormStatus>({ type: 'idle', text: '' });
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (honeypot.trim()) return;

    const now = Date.now();
    if (now - lastSubmitAt < 5000) {
      setStatus({ type: 'error', text: 'Please wait a few seconds before sending again.' });
      return;
    }

    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.trim().length < 10) {
      setStatus({
        type: 'error',
        text: 'Please add your name, a valid email address, and a message of at least 10 characters.',
      });
      return;
    }

    setLastSubmitAt(now);
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio inquiry from ${name.trim()}`);
    const mailBody = encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus({
      type: 'sent',
      text: 'Your email client should open with the draft ready. You can also reach me directly at the address on the left.',
    });
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-ink/15 bg-parchment">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,rgba(224,74,29,0.1),transparent_55%)]"
      />
      <div className="shell relative py-20 sm:py-24 lg:py-28">
        <Reveal>
          <SectionHeading
            index="06"
            label="Contact"
            title={
              <>
                Have a problem worth <em className="italic text-flare">solving?</em>
              </>
            }
            description={
              <>
                I am open to AI engineering, full-stack, and applied ML roles. If you are building something
                that needs to hold up under real use, send a note.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-muted">Direct line</p>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email ${PROFILE.email}`}
              className="mt-4 block w-fit max-w-full font-display text-[clamp(1.7rem,3.2vw,2.8rem)] leading-[0.98] tracking-[-0.02em] text-ink"
            >
              <span className="block underline decoration-ink/20 decoration-1 underline-offset-[8px] transition-colors hover:text-flare-deep hover:decoration-flare-deep">
                {EMAIL_USER}
              </span>
              <span className="block text-ink/50 underline decoration-ink/15 decoration-1 underline-offset-[8px] transition-colors hover:text-flare-deep hover:decoration-flare-deep">
                @{EMAIL_DOMAIN}
              </span>
            </a>

            <div className="mt-8 border-t border-ink/15">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-ink/15 py-4"
              >
                <span className="inline-flex items-center gap-3 text-sm text-ink/75">
                  <Github className="h-4 w-4 text-muted" />
                  github.com/{PROFILE.githubUsername}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted/70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare-deep" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-ink/15 py-4"
              >
                <span className="inline-flex items-center gap-3 text-sm text-ink/75">
                  <Linkedin className="h-4 w-4 text-muted" />
                  linkedin.com/in/vijaypradhaps
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted/70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare-deep" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between gap-4 border-b border-ink/15 py-4"
              >
                <span className="inline-flex items-center gap-3 text-sm text-ink/75">
                  <Mail className="h-4 w-4 text-muted" />
                  {PROFILE.email}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted/70 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare-deep" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-muted">
              <span className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                {PROFILE.location}
              </span>
              <LocalTime className="inline-flex items-center gap-2" />
            </div>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 border border-ink/25 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/75 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="border border-ink/20 bg-paper/45 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-ink/15 pb-4">
                <p className="eyebrow text-muted">Send a message</p>
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted/80">
                  Opens your mail client
                </p>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-website">Leave blank</label>
                <input
                  id="company-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="eyebrow block text-muted">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-flare-deep focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="eyebrow block text-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-flare-deep focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="contact-subject" className="eyebrow block text-muted">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="Role, project, or question"
                  className="mt-2 w-full border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-flare-deep focus:outline-none"
                />
              </div>

              <div className="mt-6">
                <label htmlFor="contact-message" className="eyebrow block text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="What are you building, and where does it need to hold up?"
                  className="mt-2 w-full resize-none border-b border-ink/20 bg-transparent py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-flare-deep focus:outline-none"
                />
              </div>

              {status.type !== 'idle' && (
                <p
                  role="status"
                  className={`mt-5 border px-4 py-3 text-xs leading-relaxed ${
                    status.type === 'error'
                      ? 'border-flare/40 bg-flare/10 text-flare-deep'
                      : 'border-ink/20 bg-paper/70 text-ink/70'
                  }`}
                >
                  {status.text}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-[32ch] font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-muted/85">
                  No data is stored on this site. The form opens a prefilled email draft.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-flare hover:text-ink"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
