'use client';

import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { SolidSocialIcon } from '@/components/ui/SocialIcon';

export function ContactFooterSection() {
  const { contact } = PROFILE;
  const [copiedPopup, setCopiedPopup] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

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
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setCopiedPopup(true);
    timerRef.current = window.setTimeout(() => {
      setCopiedPopup(false);
      timerRef.current = null;
    }, 2800);
  };

  return (
    <>
      <footer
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
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain brightness-105 contrast-110"
              />
            </div>

            <div className="relative z-10 max-w-[980px] [text-shadow:0_2px_22px_rgba(10,10,10,0.95)]">
              <h2 className="text-[clamp(36px,5.6vw,76px)] font-extrabold leading-[1.03] tracking-[-0.035em] text-white">
                {contact.headline}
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
                copiedPopup ? 'text-white' : 'text-white/75 hover:text-white'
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

      {/* Floating Pop-Up Toast on Email Copy */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-4 sm:right-8 z-50 pointer-events-none transition-all duration-300 ${
          copiedPopup
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-3 scale-95'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#141414]/95 border border-white/20 shadow-[0_14px_38px_rgba(0,0,0,0.65)] backdrop-blur-md">
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[var(--cobalt)] text-white text-[11px] font-bold shrink-0"
          >
            ✓
          </span>
          <span className="text-[13.5px] font-semibold tracking-[-0.01em] text-white">
            {contact.email} dimasukan ke clipboard
          </span>
        </div>
      </div>
    </>
  );
}
