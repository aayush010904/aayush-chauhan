import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  XCircle,
} from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { AppleReveal } from '../ui/AppleReveal';
import { MaskedText } from '../ui/MaskedText';

export default function ContactSection() {
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    const form = e.target;
    const fd = new FormData(form);
    const body = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      message: String(fd.get('message') || '').trim(),
    };

    if (!body.name || !body.email || !body.message) {
      setErrorMsg('Please fill out your name, email, and message.');
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const contentType = res.headers.get('content-type') || '';
      let data;
      if (contentType.includes('application/json')) {
        data = await res.json();
      } else {
        const text = await res.text();
        throw new Error(text || `Server error (${res.status})`);
      }

      if (!res.ok) {
        throw new Error(data.error || 'Could not send message. Please email directly.');
      }

      setStatus('sent');
      form.reset();
      window.setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to send message. Please email directly.');
      setStatus('error');
    }
  }

  return (
    <section
      id="contact"
      className="pt-[100px] pb-16 md:pt-[88px] lg:pt-[90px] lg:pb-10 lg:min-h-[calc(100svh-5.5rem)] lg:flex lg:items-center px-4 sm:px-6 lg:px-8"
    >
      <AppleReveal mode="scrub" className="mx-auto w-full max-w-6xl">
        <h2 className="sr-only md:hidden">Get in touch</h2>
        <div className="max-w-2xl mb-5">
          <MaskedText
            as="h2"
            lines={['Get in touch']}
            className="hidden md:block type-heading font-extrabold text-ink"
          />
          <p className="md:mt-1.5 text-sm sm:text-[15px] text-inkMuted leading-relaxed">
            Reach out for AI/ML internships, backend engineering roles, or research collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Contact Form (Preserves Express + Nodemailer API) */}
          <div className="lg:col-span-7 editorial-card rounded-2xl p-5 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-inkMuted mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl field-input px-3.5 py-2.5 text-base sm:text-[15px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-inkMuted mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl field-input px-3.5 py-2.5 text-base sm:text-[15px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-inkMuted mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full rounded-xl field-input px-3.5 py-2.5 text-base sm:text-[15px] resize-y min-h-[112px]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Send size={15} />
                  )}
                  <span>{status === 'sending' ? 'Sending message…' : 'Send message'}</span>
                </Button>

                {status === 'sent' && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400"
                  >
                    <CheckCircle2 size={16} />
                    Message sent. I&apos;ll get back shortly.
                  </p>
                )}

                {status === 'error' && (
                  <p
                    role="alert"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600 dark:text-red-400"
                  >
                    <XCircle size={16} />
                    {errorMsg}
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Direct Channels + One-Click Copy Email */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="editorial-card rounded-2xl p-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="h-10 w-10 rounded-xl bg-accentSoft text-accent grid place-items-center shrink-0">
                  <Mail size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-inkMuted">Direct Email</p>
                  <p className="font-mono text-xs sm:text-[13px] font-medium text-ink truncate">
                    {profile.contact.email}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyEmail}
                  className="flex-1"
                >
                  {copied ? (
                    <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                  <span>{copied ? 'Copied email' : 'Copy email'}</span>
                </Button>
                <Button
                  as="a"
                  href={`mailto:${profile.contact.email}`}
                  variant="ghost"
                  size="sm"
                  className="border border-line"
                >
                  <span>Mail app</span>
                  <ArrowUpRight size={13} />
                </Button>
              </div>
            </div>

            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group editorial-card editorial-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="h-10 w-10 rounded-xl bg-surfaceMuted border border-line text-ink grid place-items-center shrink-0">
                  <Linkedin size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">LinkedIn</p>
                  <p className="font-mono text-xs text-inkMuted truncate">in/aayushchauhan019</p>
                </div>
              </div>
              <ArrowUpRight
                size={15}
                className="text-inkSubtle group-hover:text-accent transition-colors shrink-0"
              />
            </a>

            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group editorial-card editorial-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="h-10 w-10 rounded-xl bg-surfaceMuted border border-line text-ink grid place-items-center shrink-0">
                  <Github size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">GitHub</p>
                  <p className="font-mono text-xs text-inkMuted truncate">github.com/aayush010904</p>
                </div>
              </div>
              <ArrowUpRight
                size={15}
                className="text-inkSubtle group-hover:text-accent transition-colors shrink-0"
              />
            </a>

            <a
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group editorial-card editorial-card-interactive rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="h-10 w-10 rounded-xl bg-btnPrimary text-btnPrimaryFg grid place-items-center shrink-0">
                  <FileDown size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink">Resume (PDF)</p>
                  <p className="text-xs text-inkMuted truncate">One-page PDF resume</p>
                </div>
              </div>
              <ArrowUpRight
                size={15}
                className="text-inkSubtle group-hover:text-accent transition-colors shrink-0"
              />
            </a>
          </div>
        </div>
      </AppleReveal>
    </section>
  );
}
