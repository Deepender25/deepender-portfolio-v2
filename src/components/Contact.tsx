import React, { useEffect, useRef, useState } from 'react';
import portfolioData from '../data/portfolio.json';
import { AnimatePresence, motion } from 'motion/react';
import { isTypingTarget } from '../lib/utils';
import { track, trackOnce } from '../lib/track';
import { scrollToTarget } from '../utils/navigation';
import { HELLO } from '../gl/lettering';
import type { StickerSpec } from '../gl/stage';
import { LooseMe } from './ui/Me';
import StickerPile from './ui/StickerPile';
import GlassScene, { FlatWord, sticker } from './ui/GlassScene';
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, XCircle } from 'lucide-react';

/* The glass under each field is drawn by the scene; without WebGL a plain rounded bar stands in */
const BAR = 'relative rounded-[30px] group-data-[flat=true]/scene:bg-white/10 group-data-[flat=true]/scene:ring-1 group-data-[flat=true]/scene:ring-white/30';
const FIELD = 'peer relative block w-full bg-transparent pl-7 pr-24 text-base text-white outline-none [text-shadow:0_1px_3px_rgb(0_0_0/0.55)] placeholder:text-white/75 autofill:[-webkit-text-fill-color:#fff] autofill:[transition:background-color_99999s]';
/* Once there is text in place of the placeholder, the name of the field moves to the right */
const LABEL = 'pointer-events-none absolute right-7 top-[21px] text-xs text-white/60 transition-opacity duration-200 peer-placeholder-shown:opacity-0';

const BOX = '-60 -370 1200 570';

/** The ways to reach me. Each one is a sticker in the glass scene and a real link on top of it. */
const WAYS = [
  { label: 'Email', icon: 'sticker-mail', href: `mailto:${portfolioData.contact.email}`, rot: -0.1 },
  { label: 'LinkedIn', icon: 'sticker-linkedin', href: portfolioData.contact.linkedinUrl, rot: 0.07 },
  { label: 'GitHub', icon: 'sticker-github', href: portfolioData.hero.social.github, rot: -0.06 },
  { label: 'Instagram', icon: 'sticker-instagram', href: portfolioData.contact.instagramUrl, rot: 0.1 },
];
const STICKERS: StickerSpec[] = WAYS.map(({ icon, rot }, i) => {
  const x = (i + 0.5) / WAYS.length;
  return { ...sticker(icon, x, 0.4, 100, x, 0.4, 70, rot, 0.12), link: true };
});

interface FormState {
  name: string;
  email: string;
  message: string;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

/** `paused` rests the scene while an overlay covers the page. */
export default function Contact({ paused }: { paused: boolean }) {
  const wordBox = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [flashEmail, setFlashEmail] = useState(false);

  /* Easter egg: typing "hiredev" anywhere summons this section */
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.length !== 1 || isTypingTarget(event.target)) return;
      buffer = (buffer + event.key.toLowerCase()).slice(-7);
      if (buffer === 'hiredev') {
        buffer = '';
        track('easter_egg_found', { egg: 'hiredev' });
        scrollToTarget('contact');
        setFlashEmail(true);
        window.setTimeout(() => setFlashEmail(false), 2600);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setEmailCopied(true);
      track('email_copied', { place: 'contact' });
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      /* clipboard unavailable — mailto link still works */
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    trackOnce('contact_form_started');
    setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    let answer = 'no connection';

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      answer = String(res.status);

      // A platform error page may not be JSON — fall back to a generic message
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setStatus('success');
      track('contact_form_sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to send. Please try again.');
      setStatus('error');
      track('contact_form_failed', { answer });
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" style={{ scrollMarginTop: 0 }}>
      <GlassScene
        drop
        word={HELLO}
        box={BOX}
        stickers={STICKERS}
        paused={paused}
        wordBox={wordBox}
        stickerBox={row}
        className="min-h-svh"
        frameClass="bottom-[104px]"
        fade={[0.14, 0.12]}
      >
        <div className="relative mx-4 grid min-h-svh grid-cols-1 gap-6 px-4 pb-[128px] pt-[116px] md:mx-[3.6vw] md:px-8 md:pb-[136px] md:pt-[140px] lg:mx-[5vw] lg:grid-cols-[1.12fr_1fr] lg:gap-10 lg:px-10">
          {/* The glass word, and the stickers that lead elsewhere */}
          <div className="flex min-w-0 flex-col">
            <div ref={wordBox} className="grid min-h-[190px] flex-1 place-items-center md:min-h-[300px]">
              <FlatWord word={HELLO} box={BOX} className="hidden w-[92%] -rotate-5 group-data-[flat=true]/scene:block" />
            </div>
            <nav ref={row} aria-label="Ways to reach me" className="grid h-[112px] shrink-0 grid-cols-4 md:h-[164px]">
              {WAYS.map(({ label, icon, href }) => (
                <a
                  key={label}
                  href={href}
                  data-sticker
                  draggable={false}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex cursor-pointer flex-col items-center justify-end rounded-2xl text-[13px] text-white/70 outline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white/70 md:text-[15px]"
                >
                  <img src={`/images/stickers/${icon}.webp`} alt="" draggable={false} loading="lazy" className="hidden min-h-0 flex-1 group-data-[flat=true]/scene:block" />
                  <span className="inline-flex items-center gap-1">
                    {label}
                    <ArrowUpRight size={14} className="text-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="relative select-text self-center md:px-4">
            {/* I stand on the first field and wave; once the message is sent I jump for joy */}
            <div aria-hidden="true" className="absolute -top-3 right-2 z-10 md:right-4 lg:-top-9">
              {status === 'success'
                ? <div key="sent"><StickerPile><LooseMe name="celebrating" rot={4} className="w-[78px] md:w-[106px]" /></StickerPile></div>
                : <div key="hello"><StickerPile><LooseMe name="waving" rot={3} className="w-[56px] md:w-[80px]" /></StickerPile></div>}
            </div>
            <h2 className="text-gradient pb-1 font-display text-4xl font-medium tracking-tight md:text-[3.25rem] md:leading-[1.1]">
              Let's talk.
            </h2>
            <p className="mt-2 text-base font-light text-white/75 max-md:pr-24 lg:max-xl:pr-32">{portfolioData.contact.text}</p>
            <form onSubmit={handleSubmit} className="mt-7 space-y-[18px]">
              <div data-glass className={BAR}>
                <input
                  type="text"
                  id="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`${FIELD} h-[60px]`}
                  placeholder="Name"
                />
                <label htmlFor="name" className={LABEL}>Name</label>
              </div>
              <div data-glass className={BAR}>
                <input
                  type="email"
                  id="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`${FIELD} h-[60px]`}
                  placeholder="Email"
                />
                <label htmlFor="email" className={LABEL}>Email</label>
              </div>
              <div data-glass className={BAR}>
                <textarea
                  id="message"
                  rows={3}
                  required
                  value={form.message}
                  onChange={handleChange}
                  className={`${FIELD} h-[136px] resize-none pb-4 pt-[26px]`}
                  placeholder="Message"
                />
                <label htmlFor="message" className={LABEL}>Message</label>
              </div>

              <AnimatePresence initial={false}>
                {(status === 'success' || status === 'error') && (
                  <motion.div
                    key={status}
                    role="status"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className={`flex items-center gap-2 text-sm ${status === 'success' ? 'text-green-400' : 'text-red-400'}`}
                  >
                    {status === 'success' ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                    {status === 'success' ? "Message sent! I'll get back to you soon." : errorMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              <div data-glass="milk" className={`${BAR} group-data-[flat=true]/scene:!bg-white`}>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="relative flex h-[60px] w-full cursor-pointer items-center justify-center gap-2 rounded-[30px] text-base font-medium text-black outline-offset-4 focus-visible:outline-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-60"
                >
                  {status === 'idle' && <><span>Send</span><ArrowRight size={16} /></>}
                  {status === 'submitting' && (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      Sending…
                    </span>
                  )}
                  {status === 'success' && 'Sent!'}
                  {status === 'error' && 'Try Again'}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="absolute inset-x-4 bottom-0 flex h-[104px] flex-col items-center justify-center gap-2 text-white/90 md:inset-x-[3.6vw] md:flex-row md:justify-between lg:inset-x-[5vw]">
          <div className={`flex w-fit items-center gap-2 rounded-full px-3 py-1.5 transition-all duration-500 md:-mx-3 ${flashEmail ? 'bg-white/10 ring-1 ring-white/30' : ''}`}>
            <a href={`mailto:${portfolioData.contact.email}`} className="select-text font-display text-base font-medium tracking-tight underline-offset-4 hover:underline lg:text-xl">
              {portfolioData.contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
              title="Copy email address"
              className="cursor-pointer rounded-full p-2 text-white/60 transition-colors hover:bg-white/15 hover:text-white"
            >
              {emailCopied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
            </button>
          </div>
        </div>
      </GlassScene>
    </section>
  );
}
