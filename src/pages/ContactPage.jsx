import { useState } from 'react';
import { profile } from '../data/portfolioData';

export default function ContactPage() {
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
      subject: String(fd.get('subject') || '').trim(),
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
    <div className="max-w-[1120px] mx-auto px-gutter-md sm:px-gutter-lg md:px-gutter-xl pt-gutter-sm sm:py-section">
      {/* 2-column split (5 cols / 7 cols on Large) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
        {/* Left Column (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          {/* Responsive Header (single H1, avatar visible on compact mobile matching MobileContact.html) */}
          <div className="flex items-center sm:items-start gap-gutter-md">
            <img
              src={profile.avatar}
              alt={profile.name}
              width="64"
              height="64"
              decoding="async"
              className="sm:hidden w-16 h-16 rounded-full object-cover shrink-0"
            />
            <div className="flex flex-col gap-0.5 sm:gap-gutter-sm">
              <h1 className="font-headline text-headline-lg text-on-surface dark:text-dark-on-surface">
                Get in touch
              </h1>
              <p className="sm:hidden font-body text-body-md text-on-surface-variant dark:text-dark-on-surface-variant">
                Open to ML/AI engineering roles and research collaborations.
              </p>
              <p className="hidden sm:block font-body text-body-lg text-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Open to AI/ML Engineering, GenAI, and Applied Research roles starting 2027, as well as technical collaborations.
              </p>
            </div>
          </div>

          {/* 3 Clickable M3 Tonal Action Rows (zero borders) */}
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full text-left bg-surface-container dark:bg-dark-surface-container hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high rounded-lg px-gutter-md sm:px-[20px] py-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="sm:hidden w-10 h-10 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    mail
                  </span>
                </span>
                <span className="hidden sm:inline-block material-symbols-rounded text-[22px] text-primary dark:text-dark-primary shrink-0" aria-hidden="true">
                  mail
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="sm:hidden font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    Email
                  </span>
                  <span className="font-title text-title-md sm:font-body sm:text-body-md text-on-surface dark:text-dark-on-surface truncate">
                    <span className="sr-only">Copy email address </span>
                    {profile.contact.email}
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 shrink-0 text-on-surface-variant dark:text-dark-on-surface-variant">
                {copied ? (
                  <>
                    <span className="material-symbols-rounded text-[18px] text-primary dark:text-dark-primary" aria-hidden="true">
                      check
                    </span>
                    <span className="font-label text-label-sm text-primary dark:text-dark-primary">
                      Copied
                    </span>
                  </>
                ) : (
                  <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                    content_copy
                  </span>
                )}
              </span>
            </button>

            <a
              href={profile.contact.phoneHref}
              className="bg-surface-container dark:bg-dark-surface-container hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high rounded-lg px-gutter-md sm:px-[20px] py-gutter-md flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="sm:hidden w-10 h-10 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    call
                  </span>
                </span>
                <span className="hidden sm:inline-block material-symbols-rounded text-[22px] text-primary dark:text-dark-primary shrink-0" aria-hidden="true">
                  call
                </span>
                <div className="flex flex-col">
                  <span className="font-title text-title-md sm:font-body sm:text-body-md text-on-surface dark:text-dark-on-surface tabular-nums">
                    {profile.contact.phone}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">
                    {profile.contact.location}
                  </span>
                </div>
              </div>
              <span className="material-symbols-rounded text-[18px] text-on-surface-variant dark:text-dark-on-surface-variant shrink-0" aria-hidden="true">
                arrow_outward
              </span>
            </a>

            <div className="bg-surface-container dark:bg-dark-surface-container rounded-lg px-gutter-md sm:px-[20px] py-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="sm:hidden w-10 h-10 rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-rounded text-[20px]" aria-hidden="true">
                    code
                  </span>
                </span>
                <span className="hidden sm:inline-block material-symbols-rounded text-[22px] text-primary dark:text-dark-primary shrink-0" aria-hidden="true">
                  code
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[32px] font-title text-title-md sm:font-body sm:text-body-md text-on-surface dark:text-dark-on-surface hover:text-primary dark:hover:text-dark-primary truncate transition-colors duration-state-change ease-state-change"
                  >
                    {profile.contact.githubDisplay}
                  </a>
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[32px] font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary dark:hover:text-dark-primary truncate transition-colors duration-state-change ease-state-change"
                  >
                    {profile.contact.linkedinDisplay}
                  </a>
                </div>
              </div>
              <span className="material-symbols-rounded text-[18px] text-on-surface-variant dark:text-dark-on-surface-variant shrink-0" aria-hidden="true">
                arrow_outward
              </span>
            </div>
          </div>

          <div>
            <a
              href={profile.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container hover:bg-secondary-container dark:hover:bg-dark-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                download
              </span>
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>

        {/* Right Column (7 cols): M3 Filled Surface Container */}
        <div className="lg:col-span-7 bg-surface-container dark:bg-dark-surface-container rounded-panel sm:rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg">
          <h2 className="font-title text-title-lg sm:font-headline sm:text-headline-md text-on-surface dark:text-dark-on-surface">
            Send a message
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="contact-name"
                className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Jane Smith"
                className="m3-filled-input w-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 px-gutter-md py-gutter-md font-body text-body-lg"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="contact-email"
                className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="jane@company.com"
                className="m3-filled-input w-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 px-gutter-md py-gutter-md font-body text-body-lg"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="contact-subject"
                className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Role / Collaboration"
                className="m3-filled-input w-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 px-gutter-md py-gutter-md font-body text-body-lg"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="contact-message"
                className="font-label text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Tell me about your team, research, or project..."
                className="m3-filled-input w-full bg-surface-container-lowest dark:bg-dark-surface-container-lowest text-on-surface dark:text-dark-on-surface placeholder:text-on-surface-variant/60 dark:placeholder:text-dark-on-surface-variant/60 px-gutter-md py-gutter-md font-body text-body-lg resize-none"
              />
            </div>

            {status === 'sent' && (
              <p
                role="status"
                className="rounded-lg bg-primary-container dark:bg-dark-primary-container text-on-primary-container dark:text-dark-on-primary-container px-gutter-md py-gutter-sm font-body text-body-md flex items-center gap-gutter-sm"
              >
                <span className="material-symbols-rounded text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>Message sent. I&apos;ll get back to you soon.</span>
              </p>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="rounded-lg bg-surface-container-high dark:bg-dark-surface-container-high text-on-surface dark:text-dark-on-surface px-gutter-md py-gutter-sm font-body text-body-md flex flex-wrap items-center justify-between gap-gutter-sm"
              >
                <span className="inline-flex items-center gap-gutter-sm">
                  <span className="material-symbols-rounded text-[18px] text-primary dark:text-dark-primary" aria-hidden="true">
                    error
                  </span>
                  <span>{errorMsg}</span>
                </span>
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="font-label text-label-lg text-primary dark:text-dark-primary hover:underline"
                >
                  Email directly
                </a>
              </div>
            )}

            <div className="flex justify-end pt-gutter-sm">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-primary dark:bg-dark-primary text-on-primary dark:text-dark-on-primary hover:opacity-90 font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer disabled:opacity-60 disabled:pointer-events-none"
              >
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
