import { PROFILE } from '@/data/profile';
import { SolidSocialIcon } from '@/components/ui/SocialIcon';

export function ContactFooterSection() {
  const { contact } = PROFILE;

  return (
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

          <div className="flex items-center gap-4">
            {contact.socials.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.name}
                className="inline-flex items-center justify-center w-9 h-9 text-white/75 hover:text-white transition-colors duration-200"
              >
                <SolidSocialIcon id={soc.id} size={22} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
