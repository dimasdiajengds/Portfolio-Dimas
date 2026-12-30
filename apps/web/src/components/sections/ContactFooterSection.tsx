'use client';

import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { SolidSocialIcon } from '@/components/ui/SocialIcon';

type TogetherPhase = 'idle' | 'drifted' | 'floating';
type CopyToastState = 'idle' | 'copied' | 'failed';

export function ContactFooterSection() {
  const { contact } = PROFILE;
  const footerRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [toastState, setToastState] = useState<CopyToastState>('idle');
  const [togetherPhase, setTogetherPhase] = useState<TogetherPhase>('idle');
  const [reducedMotion, setReducedMotion] = useState(false);
  const timerRef = useRef<number | null>(null);
  const driftTimerRef = useRef<number | null>(null);
  const floatTimerRef = useRef<number | null>(null);
  const inZoneRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    const clearTogetherTimers = () => {
      if (driftTimerRef.current !== null) {
        window.clearTimeout(driftTimerRef.current);
        driftTimerRef.current = null;
      }
      if (floatTimerRef.current !== null) {
        window.clearTimeout(floatTimerRef.current);
        floatTimerRef.current = null;
      }
    };

    const startTogetherSequence = () => {
      if (inZoneRef.current) return;
      inZoneRef.current = true;
      clearTogetherTimers();
      // Brief 600ms beat on arrival, then slow smooth sine drift -> continuous zero-gravity float
      driftTimerRef.current = window.setTimeout(() => {
        driftTimerRef.current = null;
        setTogetherPhase('drifted');
        floatTimerRef.current = window.setTimeout(() => {
          floatTimerRef.current = null;
          setTogetherPhase('floating');
        }, 1850);
      }, 600);
    };

    const resetTogetherSequence = () => {
      if (!inZoneRef.current) return;
      inZoneRef.current = false;
      clearTogetherTimers();
      setTogetherPhase('idle');
    };

    const checkContactPresence = () => {
      if (reducedMotion) return;
      const targetEl = headlineRef.current ?? footerRef.current;
      if (!targetEl) return;

      const rect = targetEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const atPageBottom =
        window.scrollY > 40 &&
        window.scrollY + vh >= document.documentElement.scrollHeight - 40;
      const reachedContact = (rect.top <= vh * 0.88 && rect.bottom >= 0) || atPageBottom;
      const leftContactUpward = rect.top > vh * 0.98 && !atPageBottom;

      if (reachedContact) {
        startTogetherSequence();
      } else if (leftContactUpward) {
        resetTogetherSequence();
      }
    };

    const targetEl = headlineRef.current ?? footerRef.current;
    let observer: IntersectionObserver | null = null;
    if (targetEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        () => {
          checkContactPresence();
        },
        { threshold: [0, 0.15, 0.5] },
      );
      observer.observe(targetEl);
    }

    checkContactPresence();
    window.addEventListener('scroll', checkContactPresence, { passive: true });
    window.addEventListener('resize', checkContactPresence, { passive: true });

    return () => {
      // Always reset inZoneRef on cleanup so React StrictMode double-mount re-arms cleanly
      inZoneRef.current = false;
      clearTogetherTimers();
      observer?.disconnect();
      window.removeEventListener('scroll', checkContactPresence);
      window.removeEventListener('resize', checkContactPresence);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [reducedMotion]);

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = contact.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setToastState(copied ? 'copied' : 'failed');
    timerRef.current = window.setTimeout(() => {
      setToastState('idle');
      timerRef.current = null;
    }, 2800);
  };

  const isDrifted = !reducedMotion && togetherPhase !== 'idle';
  const isFloating = !reducedMotion && togetherPhase === 'floating';
  const togetherMatch = /^(.*?)(together\.?)$/i.exec(contact.headline);
  const headlinePrefix = togetherMatch ? togetherMatch[1] : `${contact.headline} `;
  const headlineTail = togetherMatch ? togetherMatch[2] : '';
  const tailPeriod = headlineTail.endsWith('.') ? '.' : '';

  return (
    <>
      <footer
        ref={footerRef}
        id="contact"
        aria-label="Contact and Footer"
        className="relative w-full overflow-hidden bg-[#0A0A0A] text-white px-4 md:px-9 pt-16 md:pt-24 pb-5"
      >
      <div className="max-w-[1520px] mx-auto">
        {/* High-Whitespace Contact Stage with Large Dark D! Watermark Background */}
        <div className="pt-10 pb-20 md:pt-16 md:pb-32 lg:pb-36">
          <div className="relative py-8 md:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute left-[42%] sm:left-[38%] md:left-[35%] lg:left-[30%] xl:left-[28%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] sm:w-[600px] md:w-[740px] lg:w-[880px] xl:w-[980px] opacity-[0.45]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo/Dark-r2-hd.png"
                alt=""
                width={1080}
                height={1080}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain brightness-105 contrast-110"
              />
            </div>

            <div className="relative z-10 max-w-[980px] [text-shadow:0_2px_22px_rgba(10,10,10,0.95)]">
              <h2
                ref={headlineRef}
                className="text-[clamp(36px,5.6vw,76px)] font-extrabold leading-[1.03] tracking-[-0.035em] text-white"
              >
                {headlineTail ? (
                  <>
                    {headlinePrefix}
                    <span className="sr-only">{headlineTail}</span>
                    <span className="inline-block whitespace-nowrap" aria-hidden="true">
                      <span>to</span>
                      <span
                        className="inline-block will-change-transform transition-transform duration-[1800ms]"
                        style={{
                          transform: isDrifted
                            ? 'translate3d(0.04em, -0.14em, 0) rotate(-1.6deg)'
                            : 'translate3d(0px, 0px, 0) rotate(0deg)',
                          transitionTimingFunction: 'cubic-bezier(0.37, 0, 0.63, 1)',
                        }}
                      >
                        <span className={`inline-block ${isFloating ? 'ag-float-get' : ''}`}>
                          get
                        </span>
                      </span>
                      <span
                        className="inline-block will-change-transform transition-transform duration-[1800ms]"
                        style={{
                          transform: isDrifted
                            ? 'translate3d(0.11em, 0.13em, 0) rotate(1.6deg)'
                            : 'translate3d(0px, 0px, 0) rotate(0deg)',
                          transitionTimingFunction: 'cubic-bezier(0.37, 0, 0.63, 1)',
                        }}
                      >
                        <span className={`inline-block ${isFloating ? 'ag-float-her' : ''}`}>
                          her{tailPeriod}
                        </span>
                      </span>
                    </span>
                  </>
                ) : (
                  contact.headline
                )}
              </h2>

              <p className="text-[17.5px] md:text-[18.5px] font-medium leading-[1.56] tracking-[-0.015em] text-white/85 mt-8 max-w-[56ch]">
                {contact.subtext}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Minimalist Footer Bar */}
        <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="lbl text-white/80">
            © 2026 {PROFILE.fullName.toUpperCase()}. ALL RIGHTS RESERVED.
          </span>

          <div className="flex items-center gap-3.5">
            {/* Email Copy Icon (Footer-only, positioned left of existing icons) */}
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email ${contact.email}`}
              title={`Copy ${contact.email}`}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors duration-200 cursor-pointer ${
                toastState === 'copied' ? 'text-white' : 'text-white/75 hover:text-white'
              }`}
            >
              <SolidSocialIcon id="email" size={22} />
            </button>

            {/* Linktree Icon (Footer-only, positioned left of existing icons) */}
            <a
              href={contact.linktree}
              target="_blank"
              rel="noreferrer"
              aria-label="Linktree"
              title="Linktree"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-white/75 hover:text-white transition-colors duration-200"
            >
              <SolidSocialIcon id="linktree" size={20} />
            </a>

            {contact.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.name}
                title={soc.name}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-white/75 hover:text-white transition-colors duration-200"
              >
                <SolidSocialIcon id={soc.id} size={22} />
              </a>
            ))}
          </div>
        </div>
        </div>
      </footer>

      {/* Floating Pop-Up Toast on Email Copy (positioned above footer bar to avoid overlapping icons) */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 right-4 sm:right-9 z-50 pointer-events-none transition-all duration-300 ${
          toastState !== 'idle'
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-3 scale-95'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#141414] border border-white/25 shadow-[0_14px_38px_rgba(0,0,0,0.75)]">
          <span
            aria-hidden="true"
            className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-white text-[11px] font-bold shrink-0 ${
              toastState === 'failed' ? 'bg-red-600' : 'bg-[var(--cobalt)]'
            }`}
          >
            {toastState === 'failed' ? '!' : '✓'}
          </span>
          <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-white">
            {toastState === 'failed'
              ? `Could not copy ${contact.email}`
              : `${contact.email} copied to clipboard`}
          </span>
        </div>
      </div>
    </>
  );
}
