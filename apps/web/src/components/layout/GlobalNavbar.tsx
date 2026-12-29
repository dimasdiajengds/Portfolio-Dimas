'use client';

import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { SolidSocialIcon } from '@/components/ui/SocialIcon';

export function GlobalNavbar() {
  const [isLight, setIsLight] = useState(false);
  const [inHero, setInHero] = useState(true);
  const [visible, setVisible] = useState(true);
  const [activeId, setActiveId] = useState<string>('projects');
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);

    const onScroll = () => {
      const vh = window.innerHeight || 800;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 96) {
        setVisible(true);
        lastScrollYRef.current = currentY;
      } else if (delta > 12) {
        setVisible(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -10) {
        setVisible(true);
        lastScrollYRef.current = currentY;
      }

      const heroEl = document.getElementById('hero');
      const projectsEl = document.getElementById('projects');
      const timelineEl = document.getElementById('experience-timeline');
      const aboutEl = document.getElementById('about');
      const contactEl = document.getElementById('contact');

      setInHero(heroEl ? heroEl.getBoundingClientRect().bottom > 96 : currentY <= vh * 0.78);

      if (projectsEl) {
        const inLightZone =
          projectsEl.getBoundingClientRect().top <= 160 &&
          (!timelineEl || timelineEl.getBoundingClientRect().top > 96);
        setIsLight(inLightZone);
      } else {
        setIsLight(currentY > vh * 0.78);
      }

      const atPageBottom =
        currentY + vh >= document.documentElement.scrollHeight - 40;
      if (
        contactEl &&
        (contactEl.getBoundingClientRect().top <= vh * 0.65 || atPageBottom)
      ) {
        setActiveId('contact');
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= vh * 0.45) {
        setActiveId('about');
      } else {
        setActiveId('projects');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const showHeader = visible || menuOpen;
  const useDarkInk = isLight || menuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-[transform,background-color,border-color] duration-[500ms] will-change-transform motion-reduce:transition-none ${
          showHeader ? '' : 'pointer-events-none'
        } ${
          menuOpen
            ? 'bg-transparent border-b border-transparent'
            : isLight
              ? 'bg-white/95 border-b border-[var(--hairline)]'
              : inHero
                ? 'bg-transparent border-b border-transparent'
                : 'bg-[#0A0A0A]/90 backdrop-blur-sm border-b border-white/10'
        }`}
        style={{
          transform: showHeader ? 'translate3d(0, 0, 0)' : 'translate3d(0, -100%, 0)',
          transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="h-[76px] md:h-[92px] px-5 md:px-12 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] max-w-[1680px] mx-auto">
          {/* Left: Minimalist Brand (D! identity) */}
          <a
            href="#hero"
            className={`md:justify-self-start flex items-center gap-3.5 group focus:outline-none transition-colors duration-300 ${
              useDarkInk ? 'text-[var(--ink)]' : 'text-white'
            }`}
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={useDarkInk ? '/assets/logo/Light-r2.png' : '/assets/logo/Dark-r2.png'}
              alt={PROFILE.brandMark}
              width={120}
              height={120}
              className="h-[30px] w-auto object-contain"
            />
            <span className="text-[15px] md:text-[16px] font-bold tracking-[-0.01em]">
              {PROFILE.shortName}
            </span>
          </a>

          {/* Center: Clean Minimalist 3-Point Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex md:justify-self-center items-center gap-12"
          >
            {PROFILE.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1.5 text-[16px] md:text-[17px] font-bold tracking-[-0.01em] transition-colors duration-200 ${
                    isLight
                      ? isActive
                        ? 'text-[var(--ink)]'
                        : 'text-[var(--ink)]/60 hover:text-[var(--ink)]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[var(--cobalt)] origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Solid Social Icons (Light on dark surfaces / Dark on light sections) + Mobile Burger */}
          <div className="md:justify-self-end flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4">
              {PROFILE.headerSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ${
                    isLight
                      ? 'text-[var(--ink)] hover:text-[var(--cobalt)]'
                      : 'text-white hover:text-[var(--cobalt)]'
                  }`}
                >
                  <SolidSocialIcon id={social.id} />
                </a>
              ))}
            </div>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`md:hidden w-11 h-11 flex flex-col items-center justify-center gap-[7px] transition-colors duration-300 ${
                useDarkInk ? 'text-[var(--ink)]' : 'text-white'
              }`}
            >
              <span
                className={`block w-[26px] h-[2px] bg-current transition-transform duration-300 ${
                  menuOpen ? 'translate-y-[4.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-[26px] h-[2px] bg-current transition-transform duration-300 ${
                  menuOpen ? '-translate-y-[4.5px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Minimal Mobile Drawer */}
      <div
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-40 bg-[var(--paper)] md:hidden transition-transform duration-500 ${
          menuOpen ? 'translate-y-0' : '-translate-y-full pointer-events-none'
        }`}
        style={{ transitionTimingFunction: 'var(--ease)' }}
      >
        <div className="pt-28 px-6 pb-10 h-full flex flex-col justify-between">
          <nav className="flex flex-col border-t border-[var(--hairline)]">
            {PROFILE.navLinks.map((link, idx) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-6 border-b border-[var(--hairline)] flex items-baseline justify-between text-[var(--ink)] hover:text-[var(--cobalt)]"
              >
                <span className="text-3xl font-bold tracking-tight">{link.label}</span>
                <span className="text-[13px] font-semibold text-[var(--muted)]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between pt-6">
            <span className="text-[13px] font-medium text-[var(--muted)]">{PROFILE.location}</span>
            <div className="flex items-center gap-4">
              {PROFILE.headerSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center w-10 h-10 text-[var(--ink)] hover:text-[var(--cobalt)] transition-colors"
                >
                  <SolidSocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
