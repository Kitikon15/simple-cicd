import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Twitter,
} from 'lucide-react';
import { profileConfig } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

export default function Contact({ profile }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [copied, setCopied] = useState(false);

  const socialItems = [
    {
      label: 'GitHub',
      href: profile?.html_url || profileConfig.socialLinks.github,
      icon: Github,
      handle: `@${profile?.login || profileConfig.githubUsername}`,
    },
    profileConfig.socialLinks.linkedin && {
      label: 'LinkedIn',
      href: profileConfig.socialLinks.linkedin,
      icon: Linkedin,
      handle: 'LinkedIn Profile',
    },
    profileConfig.socialLinks.twitter && {
      label: 'X / Twitter',
      href: profileConfig.socialLinks.twitter,
      icon: Twitter,
      handle: 'Twitter Profile',
    },
    profileConfig.socialLinks.website && {
      label: 'Website',
      href: profileConfig.socialLinks.website,
      icon: Globe,
      handle: profileConfig.socialLinks.website.replace(/^https?:\/\//, ''),
    },
  ].filter(Boolean);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedName(form.name.trim());
    setSubmitted(true);
    setErrors({});
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="space-y-2 text-center sm:text-left">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
          04. Contact
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Let&apos;s build something together
        </h2>
        <p className="max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
          Have a project idea, collaboration opportunity, or question about any of my repositories? Drop a message or reach out on GitHub.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Contact Info Card */}
        <div className="glass-panel flex min-w-0 flex-col justify-between space-y-6 rounded-2xl p-5 sm:p-8">
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Connect Directly
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white/70 p-3.5 dark:border-slate-700/80 dark:bg-slate-900/70">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="truncate text-sm font-medium text-slate-900 dark:text-white">
                      {profileConfig.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 text-slate-500 transition-colors hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/70 p-3.5 dark:border-slate-700/80 dark:bg-slate-900/70">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-cyan-400/10 dark:text-cyan-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {profile?.location || profileConfig.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Social Profiles
              </p>
              <div className="flex flex-col gap-2">
                {socialItems.map(({ label, href, icon: Icon, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white/60 px-4 py-3 text-sm transition-all hover:border-indigo-400/70 hover:bg-white dark:border-slate-700/80 dark:bg-slate-900/60 dark:hover:border-cyan-400/60 dark:hover:bg-slate-900"
                  >
                    <span className="flex items-center gap-3 font-semibold text-slate-800 group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-cyan-300">
                      <Icon className="h-4 w-4" />
                      {label}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <p className="border-t border-slate-200/70 pt-4 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
            Tip: Update your email and social links anytime in{' '}
            <code className="rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-[11px] dark:bg-slate-800">
              src/data/profile.js
            </code>
          </p>
        </div>

        {/* Contact Form */}
        <div className="glass-panel min-w-0 rounded-2xl p-5 sm:p-8">
          {submitted ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                <CheckCircle2 className="h-8 w-8" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">
                Message received, {submittedName}!
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Your message passed validation and was confirmed client-side. No backend is connected yet — feel free to send another note or connect directly on GitHub.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-opacity hover:opacity-95"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.name
                        ? 'border-rose-400 focus:ring-rose-500/20'
                        : 'border-slate-200/80 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-rose-500">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.email
                        ? 'border-rose-400 focus:ring-rose-500/20'
                        : 'border-slate-200/80 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-rose-500">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Project inquiry, collaboration, etc."
                  className="w-full rounded-xl border border-slate-200/80 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell me about what you're building..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-none rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-500/20'
                      : 'border-slate-200/80 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-700/80 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-rose-500">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:w-auto"
              >
                <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
