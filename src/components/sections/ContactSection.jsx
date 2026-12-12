import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  XCircle,
} from 'lucide-react';
import { profile } from '../../data/portfolioData';
import { Reveal } from '../ui/Reveal';

function formatDelhiIST() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '00:00';
  }
}

export default function ContactSection() {
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState(() => formatDelhiIST());

  useEffect(() => {
    setIstTime(formatDelhiIST());
    const interval = window.setInterval(() => {
      setIstTime(formatDelhiIST());
    }, 15000);
    return () => window.clearInterval(interval);
  }, []);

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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      setErrorMsg('Please enter a valid email address.');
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
      data-nav-theme="dark"
      style={{
        background:
          'linear-gradient(to bottom, #070B1C 0%, #191E3B 20%, #444369 44%, #8E87A6 68%, #B8AFC4 84%, #F6E7E0 100%)',
      }}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden pt-20 sm:pt-20 pb-28 sm:pb-36 lg:pb-40 px-4 sm:px-6 lg:px-8"
    >
      {/* Feathered Hand-Drawn Dusk Horizon Anchored Along Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-0 flex justify-center"
      >
        <img
          src="/img/scenes/dusk-rooftop.jpg"
          alt=""
          className="w-full min-w-[760px] max-w-none sm:min-w-0 h-[240px] sm:h-[360px] lg:h-[430px] object-cover object-[50%_58%] scene-feather-top opacity-90"
        />
      </div>

      {/* Centered Frosted Dark-Glass Card */}
      <Reveal className="relative z-10 mx-auto w-full max-w-4xl">
        <div className="rounded-3xl bg-[#101426]/75 backdrop-blur-2xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Rail: Compact Contact Form */}
            <div className="lg:col-span-7 p-4 sm:p-7 lg:p-8">
              <span className="font-mono text-[11px] sm:text-xs text-[#B8AFC4]">Get in touch</span>

              <h2 className="mt-1 font-serif text-2xl sm:text-3xl lg:text-[38px] leading-[1.08] tracking-tight text-[#FBFBF9]">
                Let&apos;s build something together.
              </h2>

              <form onSubmit={handleSubmit} className="mt-3.5 sm:mt-5 space-y-2.5 sm:space-y-3.5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] sm:text-xs font-medium text-[#B8AFC4] mb-1"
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
                      className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3 py-2 text-xs sm:text-sm text-[#FBFBF9] placeholder:text-[#8E8A9E] focus:border-[#FF703A] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] sm:text-xs font-medium text-[#B8AFC4] mb-1"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@domain.com"
                      className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3 py-2 text-xs sm:text-sm text-[#FBFBF9] placeholder:text-[#8E8A9E] focus:border-[#FF703A] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] sm:text-xs font-medium text-[#B8AFC4] mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={2}
                    placeholder="What are you working on?"
                    className="w-full rounded-xl bg-white/[0.06] border border-white/15 px-3 py-2 text-xs sm:text-sm text-[#FBFBF9] placeholder:text-[#8E8A9E] focus:border-[#FF703A] focus:outline-none transition-colors resize-y min-h-[60px] sm:min-h-[92px]"
                  />
                </div>

                <div className="pt-0.5 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF703A] hover:bg-[#E85D2A] text-white px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:pointer-events-none"
                  >
                    {status === 'sending' && (
                      <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                    )}
                    <span>{status === 'sending' ? 'Sending...' : 'Send message'}</span>
                    {status !== 'sending' && <ArrowRight size={13} aria-hidden="true" />}
                  </button>

                  {status === 'sent' && (
                    <p
                      role="status"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300"
                    >
                      <CheckCircle2 size={14} aria-hidden="true" />
                      <span>Message sent. I&apos;ll reply soon.</span>
                    </p>
                  )}

                  {status === 'error' && (
                    <p
                      role="alert"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-300"
                    >
                      <XCircle size={14} aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </p>
                  )}
                </div>
              </form>
            </div>

            {/* Right Rail: Copy Email, Live Delhi IST Clock & Compact Socials */}
            <div className="lg:col-span-5 bg-white/[0.04] p-4 sm:p-7 lg:p-8 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${profile.contact.email}`}
                  className="w-full flex items-center justify-between gap-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] px-3.5 py-2 text-left transition-colors cursor-pointer"
                >
                  <span className="font-mono text-xs text-[#FBFBF9] truncate">
                    {profile.contact.email}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#B8AFC4] shrink-0">
                    {copied ? (
                      <>
                        <Check size={12} className="text-emerald-300" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <Copy size={12} aria-hidden="true" />
                    )}
                  </span>
                </button>

                {/* Live Asia/Kolkata IST Clock */}
                <p className="font-mono text-[11px] sm:text-xs text-[#B8AFC4] tabular-nums">
                  Delhi, {istTime} IST, open to 2026/27 roles
                </p>

                {/* Social Links: horizontal pills on mobile so everything fits cleanly, stacked on desktop */}
                <nav
                  aria-label="Direct links"
                  className="pt-1 grid grid-cols-3 lg:grid-cols-1 gap-2"
                >
                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center lg:justify-between gap-1 rounded-full lg:rounded-none border border-white/15 lg:border-0 bg-white/[0.04] lg:bg-transparent px-3 py-1.5 lg:px-0 lg:py-1.5 text-xs sm:text-sm font-medium text-[#FBFBF9] hover:text-[#FF703A] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#B8AFC4] group-hover:text-[#FF703A] transition-colors"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center lg:justify-between gap-1 rounded-full lg:rounded-none border border-white/15 lg:border-0 bg-white/[0.04] lg:bg-transparent px-3 py-1.5 lg:px-0 lg:py-1.5 text-xs sm:text-sm font-medium text-[#FBFBF9] hover:text-[#FF703A] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#B8AFC4] group-hover:text-[#FF703A] transition-colors"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={profile.contact.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center lg:justify-between gap-1 rounded-full lg:rounded-none border border-white/15 lg:border-0 bg-white/[0.04] lg:bg-transparent px-3 py-1.5 lg:px-0 lg:py-1.5 text-xs sm:text-sm font-medium text-[#FBFBF9] hover:text-[#FF703A] transition-colors"
                  >
                    <span>Resume</span>
                    <ArrowUpRight
                      size={14}
                      className="text-[#B8AFC4] group-hover:text-[#FF703A] transition-colors"
                      aria-hidden="true"
                    />
                  </a>
                </nav>
              </div>

              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] sm:text-xs text-[#B8AFC4]/80">Direct email</span>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] sm:text-xs text-[#FF703A] hover:underline"
                >
                  <span>Email me</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
