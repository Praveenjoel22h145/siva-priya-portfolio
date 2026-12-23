import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import SectionHeading from './SectionHeading';

/**
 * Contact section featuring direct email, phone, WhatsApp CTA,
 * Netlify Forms submission (with honeypot spam protection), and resume download.
 */
export default function Contact() {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState({ name: '', email: '', message: '', 'bot-field': '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Netlify Forms expects URL-encoded body with matching form-name
    const payload = new URLSearchParams({
      'form-name': 'contact',
      name: form.name,
      email: form.email,
      message: form.message,
      'bot-field': form['bot-field'],
    }).toString();

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload,
      });

      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '', 'bot-field': '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12 lg:pt-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeading
          label="GET IN TOUCH"
          corner="06"
          title="Let's Talk"
          className="mb-12 sm:mb-14"
        />

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Direct contact links & Resume CTA */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="plum-card flex flex-col justify-between gap-8 rounded-[28px] p-7 sm:p-10 lg:col-span-5"
          >
            <div className="flex flex-col gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-[#F6C6DC]/12 bg-[#1A0A14]/60 p-4 transition hover:border-[#E0188F]/60"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0188F]/16 text-[#E0188F] transition group-hover:bg-[#E0188F] group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="mono-label block text-[10px] text-[#F6C6DC]/55">
                    EMAIL
                  </span>
                  <span className="block truncate text-sm font-semibold text-[#F7EFF3] sm:text-base">
                    {PROFILE.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${PROFILE.phoneHref}`}
                className="group flex items-center gap-4 rounded-2xl border border-[#F6C6DC]/12 bg-[#1A0A14]/60 p-4 transition hover:border-[#E0188F]/60"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E0188F]/16 text-[#E0188F] transition group-hover:bg-[#E0188F] group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <span className="mono-label block text-[10px] text-[#F6C6DC]/55">
                    PHONE
                  </span>
                  <span className="block text-sm font-semibold text-[#F7EFF3] sm:text-base">
                    {PROFILE.phoneDisplay}
                  </span>
                </div>
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C8128A] to-[#E0188F] px-7 py-3.5 text-sm font-bold tracking-tight text-white shadow-xl shadow-[#C8128A]/25 transition hover:-translate-y-0.5 hover:shadow-[#E0188F]/40"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Siva-Priya-Resume.pdf"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#F6C6DC]/30 bg-[#2A0F1E]/70 px-7 py-3.5 text-sm font-bold tracking-tight text-[#F7EFF3] transition hover:-translate-y-0.5 hover:border-[#E0188F]/75 hover:bg-[#3A1529]"
              >
                <Download className="h-4 w-4 text-[#F6C6DC]" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Netlify Forms contact form */}
          <motion.form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="plum-card flex flex-col gap-5 rounded-[28px] p-7 sm:p-10 lg:col-span-7"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Don&apos;t fill this out if you&apos;re human:{' '}
                <input
                  name="bot-field"
                  value={form['bot-field']}
                  onChange={(e) => setForm({ ...form, 'bot-field': e.target.value })}
                />
              </label>
            </p>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="mono-label text-[10px] text-[#F6C6DC]/65">
                  YOUR NAME
                </span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="rounded-2xl border border-[#F6C6DC]/18 bg-[#160710]/70 px-4 py-3.5 text-sm text-[#F7EFF3] placeholder:text-[#F6C6DC]/35 transition focus:border-[#E0188F] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="mono-label text-[10px] text-[#F6C6DC]/65">
                  YOUR EMAIL
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="rounded-2xl border border-[#F6C6DC]/18 bg-[#160710]/70 px-4 py-3.5 text-sm text-[#F7EFF3] placeholder:text-[#F6C6DC]/35 transition focus:border-[#E0188F] focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="mono-label text-[10px] text-[#F6C6DC]/65">
                MESSAGE
              </span>
              <textarea
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or opportunity..."
                className="resize-none rounded-2xl border border-[#F6C6DC]/18 bg-[#160710]/70 px-4 py-3.5 text-sm text-[#F7EFF3] placeholder:text-[#F6C6DC]/35 transition focus:border-[#E0188F] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F7EFF3] px-7 py-3.5 text-sm font-bold tracking-tight text-[#1A0A14] transition hover:-translate-y-0.5 hover:bg-[#E0188F] hover:text-white disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#F6C6DC]">
                  <CheckCircle2 className="h-4 w-4 text-[#E0188F]" />
                  Message sent! Thank you for reaching out.
                </span>
              )}
              {status === 'error' && (
                <span className="text-xs text-[#FF85B8]">
                  Could not send right now — please email{' '}
                  <a href={`mailto:${PROFILE.email}`} className="underline">
                    {PROFILE.email}
                  </a>
                  .
                </span>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
