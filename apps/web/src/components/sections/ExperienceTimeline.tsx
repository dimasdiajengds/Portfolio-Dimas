'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

export interface ExperienceItem {
  readonly period: string;
  readonly role: string;
  readonly org: string;
  readonly summary: string;
}

interface ExperienceTimelineProps {
  experiences: readonly ExperienceItem[];
}

const SVG_W = 1200;
const SVG_H = 128;
const Y_CREST = 28;
const Y_TROUGH = 98;
const Y_EDGE = 74;
const LEAD_X = 28;

interface WavePoint {
  x: number;
  y: number;
  xPercent: number;
  yPercent: number;
  isTrough: boolean;
}

function buildDesktopWave(count: number) {
  const safeCount = Math.max(1, count);
  const points: WavePoint[] = [];

  for (let i = 0; i < safeCount; i += 1) {
    const xRatio = (i + 0.5) / safeCount;
    const x = xRatio * SVG_W;
    const isTrough = i % 2 === 1;
    const y = isTrough ? Y_TROUGH : Y_CREST;
    points.push({
      x,
      y,
      xPercent: xRatio * 100,
      yPercent: (y / SVG_H) * 100,
      isTrough,
    });
  }

  const first = points[0];
  const last = points[points.length - 1];
  const leadMidX = (LEAD_X + first.x) * 0.5;
  let d = `M ${LEAD_X} ${Y_EDGE} C ${leadMidX.toFixed(1)} ${Y_EDGE}, ${leadMidX.toFixed(1)} ${first.y}, ${first.x.toFixed(1)} ${first.y}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const midX = (a.x + b.x) * 0.5;
    d += ` C ${midX.toFixed(1)} ${a.y}, ${midX.toFixed(1)} ${b.y}, ${b.x.toFixed(1)} ${b.y}`;
  }

  const endX = SVG_W - LEAD_X;
  const endMidX = (last.x + endX) * 0.5;
  d += ` C ${endMidX.toFixed(1)} ${last.y}, ${endMidX.toFixed(1)} ${Y_EDGE}, ${endX} ${Y_EDGE}`;

  return { d, points };
}

const MOBILE_SVG_W = 44;
const MOBILE_X_CENTER = 22;
const MOBILE_X_LEFT = 13;
const MOBILE_X_RIGHT = 31;

interface MobilePoint {
  x: number;
  y: number;
}

function buildMobileWave(nodeYs: readonly number[]) {
  if (nodeYs.length === 0) {
    return { d: `M ${MOBILE_X_CENTER} 0 L ${MOBILE_X_CENTER} 120`, totalH: 120, points: [] as MobilePoint[], totalLen: 120 };
  }

  const points: MobilePoint[] = nodeYs.map((y, i) => ({
    x: i % 2 === 0 ? MOBILE_X_LEFT : MOBILE_X_RIGHT,
    y,
  }));

  const first = points[0];
  const last = points[points.length - 1];
  const leadEndY = Math.max(first.y + 40, last.y + 64);

  // Smooth C1-continuous vertical S-curve entering at center, passing vertically through each crest/trough node
  const leadMidY = first.y * 0.5;
  let d = `M ${MOBILE_X_CENTER} 0 C ${MOBILE_X_CENTER} ${leadMidY.toFixed(1)}, ${first.x} ${leadMidY.toFixed(1)}, ${first.x} ${first.y.toFixed(1)}`;

  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i];
    const b = points[i + 1];
    const midY = (a.y + b.y) * 0.5;
    d += ` C ${a.x} ${midY.toFixed(1)}, ${b.x} ${midY.toFixed(1)}, ${b.x} ${b.y.toFixed(1)}`;
  }

  const tailMidY = (last.y + leadEndY) * 0.5;
  d += ` C ${last.x} ${tailMidY.toFixed(1)}, ${MOBILE_X_CENTER} ${tailMidY.toFixed(1)}, ${MOBILE_X_CENTER} ${leadEndY.toFixed(1)}`;

  return { d, totalH: Math.ceil(leadEndY), points, totalLen: leadEndY };
}

/**
 * Scroll-driven wavy left-to-right experience timeline:
 * - As the user scrolls down from About into the dark Timeline stage, the sinusoidal SVG wave
 *   smoothly fills from left to right via compositor-friendly strokeDashoffset interpolation.
 * - Each career node activates and reveals its work details right as the glowing line crosses it.
 * - Nodes remain clickable/hoverable to inspect and highlight any milestone.
 */
export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopCardsRef = useRef<HTMLDivElement | null>(null);
  const mobileCardsRef = useRef<HTMLDivElement | null>(null);
  const mobileBadgeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const desktopFillPathRef = useRef<SVGPathElement | null>(null);
  const desktopHaloPathRef = useRef<SVGPathElement | null>(null);
  const mobileFillPathRef = useRef<SVGPathElement | null>(null);
  const mobileHaloPathRef = useRef<SVGPathElement | null>(null);

  const count = experiences.length;
  const { d: desktopPathD, points: desktopPoints } = useMemo(() => buildDesktopWave(count), [count]);

  const [mobileNodeYs, setMobileNodeYs] = useState<number[]>(() =>
    Array.from({ length: count }, (_, i) => 14 + i * 176),
  );
  const { d: mobilePathD, totalH: mobileTotalH, points: mobilePoints } = useMemo(
    () => buildMobileWave(mobileNodeYs),
    [mobileNodeYs],
  );
  const mobilePathLenRef = useRef<number>(Math.max(1, mobileTotalH));
  const initialHiddenStrokeStyle = useMemo(
    () => ({ opacity: 0, visibility: 'hidden' as const }),
    [],
  );

  const nodeFractionsRef = useRef<number[]>(
    desktopPoints.map((pt) => (pt.x - LEAD_X) / Math.max(1, SVG_W - LEAD_X * 2)),
  );
  const mobileNodeFractionsRef = useRef<number[]>(
    Array.from({ length: count }, (_, i) => (i + 0.5) / Math.max(1, count)),
  );

  const [revealedCount, setRevealedCount] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const revealedCountRef = useRef(0);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const minOverrideRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        currentProgressRef.current = 1;
        targetProgressRef.current = 1;
        revealedCountRef.current = count;
        setRevealedCount(count);
      }
    };
    syncPreference();
    mq.addEventListener('change', syncPreference);
    return () => mq.removeEventListener('change', syncPreference);
  }, [count]);

  // Measure actual vertical center Y of each mobile milestone pill badge so SVG wave connects 1:1 with zero stretch
  useLayoutEffect(() => {
    const cardsEl = mobileCardsRef.current;
    if (!cardsEl) return;

    const measureMobileBadges = () => {
      if (cardsEl.getClientRects().length === 0) return;
      const cardsRect = cardsEl.getBoundingClientRect();
      const nextYs: number[] = [];
      for (let i = 0; i < count; i += 1) {
        const badge = mobileBadgeRefs.current[i];
        if (!badge) return;
        const r = badge.getBoundingClientRect();
        nextYs.push(Math.round(r.top + r.height * 0.5 - cardsRect.top));
      }
      setMobileNodeYs((prev) => {
        if (prev.length === nextYs.length && prev.every((v, idx) => Math.abs(v - nextYs[idx]) <= 1)) {
          return prev;
        }
        return nextYs;
      });
    };

    measureMobileBadges();
    window.addEventListener('resize', measureMobileBadges, { passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureMobileBadges);
      ro.observe(cardsEl);
    }
    return () => {
      window.removeEventListener('resize', measureMobileBadges);
      ro?.disconnect();
    };
  }, [count]);

  // Measure exact desktop & mobile curve arc-length fractions + true pixel length for mobile stroke dash
  useEffect(() => {
    const fallbackFractions = desktopPoints.map(
      (pt) => (pt.x - LEAD_X) / Math.max(1, SVG_W - LEAD_X * 2),
    );
    const fallbackMobileFractions = mobilePoints.map(
      (pt) => pt.y / Math.max(1, mobileTotalH),
    );

    const measurePaths = () => {
      const fillPath = desktopFillPathRef.current;
      if (fillPath && fillPath.getClientRects().length > 0) {
        try {
          const len = fillPath.getTotalLength();
          if (len > 0) {
            nodeFractionsRef.current = desktopPoints.map((pt) => {
              let lo = 0;
              let hi = len;
              for (let step = 0; step < 18; step += 1) {
                const mid = (lo + hi) * 0.5;
                if (fillPath.getPointAtLength(mid).x < pt.x) lo = mid;
                else hi = mid;
              }
              return ((lo + hi) * 0.5) / len;
            });
          } else {
            nodeFractionsRef.current = fallbackFractions;
          }
        } catch {
          nodeFractionsRef.current = fallbackFractions;
        }
      } else {
        nodeFractionsRef.current = fallbackFractions;
      }

      const mFill = mobileFillPathRef.current;
      const mHalo = mobileHaloPathRef.current;
      if (mFill && mFill.getClientRects().length > 0) {
        try {
          const len = mFill.getTotalLength();
          if (len > 0) {
            mobilePathLenRef.current = len;
            const dash = `${len.toFixed(2)} ${(len + 20).toFixed(2)}`;
            mFill.style.strokeDasharray = dash;
            if (mHalo) mHalo.style.strokeDasharray = dash;
            const p = currentProgressRef.current;
            const offset = p <= 0.002 ? len : Math.max(0, len * (1 - p));
            mFill.style.strokeDashoffset = offset.toFixed(2);
            if (mHalo) mHalo.style.strokeDashoffset = offset.toFixed(2);
            if (p > 0.002) {
              mFill.style.visibility = 'visible';
              mFill.style.opacity = '1';
              if (mHalo) {
                mHalo.style.visibility = 'visible';
                mHalo.style.opacity = '1';
              }
            }

            mobileNodeFractionsRef.current = mobilePoints.map((pt) => {
              let lo = 0;
              let hi = len;
              for (let step = 0; step < 18; step += 1) {
                const mid = (lo + hi) * 0.5;
                if (mFill.getPointAtLength(mid).y < pt.y) lo = mid;
                else hi = mid;
              }
              return ((lo + hi) * 0.5) / len;
            });
            return;
          }
        } catch {
          // Ignore SVG length read failure on hidden containers
        }
      }

      mobilePathLenRef.current = Math.max(1, mobileTotalH);
      mobileNodeFractionsRef.current = fallbackMobileFractions;
    };

    measurePaths();
    window.addEventListener('resize', measurePaths, { passive: true });
    return () => window.removeEventListener('resize', measurePaths);
  }, [desktopPoints, mobilePoints, mobileTotalH]);

  useEffect(() => {
    const syncNormalizedStroke = (el: SVGPathElement | null, p: number) => {
      if (!el) return;
      if (p <= 0.002) {
        el.style.visibility = 'hidden';
        el.style.opacity = '0';
        el.style.strokeDashoffset = '1';
      } else {
        el.style.visibility = 'visible';
        el.style.opacity = '1';
        el.style.strokeDashoffset = `${Math.max(0, 1 - p).toFixed(4)}`;
      }
    };

    const syncPixelStroke = (el: SVGPathElement | null, p: number, totalLen: number) => {
      if (!el) return;
      if (p <= 0.002) {
        el.style.visibility = 'hidden';
        el.style.opacity = '0';
        el.style.strokeDashoffset = totalLen.toFixed(2);
      } else {
        el.style.visibility = 'visible';
        el.style.opacity = '1';
        el.style.strokeDashoffset = Math.max(0, totalLen * (1 - p)).toFixed(2);
      }
    };

    const applyProgress = (p: number) => {
      const isDesktopVisible =
        desktopCardsRef.current !== null && desktopCardsRef.current.getClientRects().length > 0;
      const nodeFractions = isDesktopVisible
        ? nodeFractionsRef.current
        : mobileNodeFractionsRef.current;

      syncNormalizedStroke(desktopFillPathRef.current, p);
      syncNormalizedStroke(desktopHaloPathRef.current, p);
      syncPixelStroke(mobileFillPathRef.current, p, mobilePathLenRef.current);
      syncPixelStroke(mobileHaloPathRef.current, p, mobilePathLenRef.current);

      let nextRevealed = 0;
      for (let i = 0; i < nodeFractions.length; i += 1) {
        if (p >= nodeFractions[i] - 0.02) {
          nextRevealed = i + 1;
        }
      }

      if (nextRevealed !== revealedCountRef.current) {
        revealedCountRef.current = nextRevealed;
        setRevealedCount(nextRevealed);
      }
    };

    const tick = (now: number) => {
      const target = Math.max(targetProgressRef.current, minOverrideRef.current);
      const diff = target - currentProgressRef.current;

      if (Math.abs(diff) < 0.0008) {
        currentProgressRef.current = target;
        applyProgress(target);
        rafIdRef.current = null;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTimeRef.current) / 1000));
      lastFrameTimeRef.current = now;
      // Balanced smooth glide (~0.071 per 60fps frame): noticeably smoother than instant, quick enough to complete on arrival
      const alpha = 1 - Math.exp(-4.4 * dt);
      currentProgressRef.current += diff * alpha;
      applyProgress(currentProgressRef.current);
      rafIdRef.current = window.requestAnimationFrame(tick);
    };

    const kickLoop = () => {
      if (rafIdRef.current === null) {
        lastFrameTimeRef.current = performance.now();
        rafIdRef.current = window.requestAnimationFrame(tick);
      }
    };

    const updateTargetFromScroll = () => {
      if (reducedMotion) {
        applyProgress(1);
        return;
      }

      // Measure against the timeline description cards so animation begins only once the user reaches the text itself
      const isDesktopVisible =
        desktopCardsRef.current !== null && desktopCardsRef.current.getClientRects().length > 0;
      const cardsEl = isDesktopVisible
        ? desktopCardsRef.current
        : mobileCardsRef.current && mobileCardsRef.current.getClientRects().length > 0
          ? mobileCardsRef.current
          : containerRef.current;
      if (!cardsEl) return;

      const rect = cardsEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Start smoothly once cards enter the lower viewport (vh * 0.78), complete 100% smoothly across full scroll span
      const startTop = vh * 0.78;
      const endTop = isDesktopVisible
        ? vh * 0.5
        : vh * 0.72 - Math.max(280, rect.height - vh * 0.32);
      const raw = (startTop - rect.top) / Math.max(1, startTop - endTop);
      const atPageBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 24;
      const clamped = atPageBottom ? 1 : Math.max(0, Math.min(1, raw));

      // Clear manual minimum override once user scrolls back above the work descriptions
      if (clamped < 0.04) {
        minOverrideRef.current = 0;
        setSelectedIdx(null);
      }

      targetProgressRef.current = clamped;
      kickLoop();
    };

    updateTargetFromScroll();
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [count, reducedMotion]);

  const handleSelectNode = (idx: number) => {
    setSelectedIdx(idx);
    const isDesktopVisible =
      desktopCardsRef.current !== null && desktopCardsRef.current.getClientRects().length > 0;
    const fractions = isDesktopVisible ? nodeFractionsRef.current : mobileNodeFractionsRef.current;
    const targetFrac = fractions[idx] ?? 1;
    if (currentProgressRef.current < targetFrac) {
      const nextP = Math.max(minOverrideRef.current, Math.min(1, targetFrac + 0.02));
      minOverrideRef.current = nextP;
      if (rafIdRef.current === null) {
        currentProgressRef.current = nextP;
        const normOffset = `${Math.max(0, 1 - nextP).toFixed(4)}`;
        for (const el of [desktopFillPathRef.current, desktopHaloPathRef.current]) {
          if (el) {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
            el.style.strokeDashoffset = normOffset;
          }
        }
        const mOffset = `${Math.max(0, mobilePathLenRef.current * (1 - nextP)).toFixed(2)}`;
        for (const el of [mobileFillPathRef.current, mobileHaloPathRef.current]) {
          if (el) {
            el.style.visibility = 'visible';
            el.style.opacity = '1';
            el.style.strokeDashoffset = mOffset;
          }
        }
        revealedCountRef.current = Math.max(revealedCountRef.current, idx + 1);
        setRevealedCount(revealedCountRef.current);
      }
    }
  };

  const activeIdx =
    hoveredIdx ??
    selectedIdx ??
    (revealedCount > 0 ? Math.min(count - 1, revealedCount - 1) : 0);

  return (
    <div ref={containerRef} className="w-full pt-0 pb-10 md:pb-16">
      {/* Header Row */}
      <div className="mb-16 md:mb-24">
        <h2 className="text-[clamp(42px,4.5vw,70px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white uppercase">
          EXPERIENCE
        </h2>
      </div>

      {/* Desktop: Interactive Horizontal Wavy Curve + Progressive Nodes */}
      <div className="hidden lg:block">
        <div className="relative w-full h-[128px] select-none">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="timelineTrackFade" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="7%" stopColor="#FFFFFF" stopOpacity="0.16" />
                <stop offset="93%" stopColor="#FFFFFF" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="timelineFillFade" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.05" />
                <stop offset="6%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="94%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
              </linearGradient>
            </defs>

            {/* Dim background wavy guide path */}
            <path
              d={desktopPathD}
              fill="none"
              stroke="url(#timelineTrackFade)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Soft luminous aura following the filled segment */}
            <path
              ref={desktopHaloPathRef}
              d={desktopPathD}
              pathLength={1}
              fill="none"
              stroke="rgba(255, 255, 255, 0.18)"
              strokeWidth="9.5"
              strokeLinecap="round"
              style={{
                strokeDasharray: '1 10',
                strokeDashoffset: 1,
                opacity: 0,
                visibility: 'hidden',
              }}
            />

            {/* Main illuminated scroll-filling wavy line */}
            <path
              ref={desktopFillPathRef}
              d={desktopPathD}
              pathLength={1}
              fill="none"
              stroke="url(#timelineFillFade)"
              strokeWidth="3.6"
              strokeLinecap="round"
              style={{
                strokeDasharray: '1 10',
                strokeDashoffset: 1,
                opacity: 0,
                visibility: 'hidden',
              }}
            />
          </svg>

          {/* Interactive Node Points sitting directly along the wave peaks & troughs */}
          {experiences.map((exp, idx) => {
            const pt = desktopPoints[idx];
            const isReached = reducedMotion || idx < revealedCount;
            const isSpotlight = isReached && activeIdx === idx;
            return (
              <button
                key={`${idx}-${exp.period}-${exp.role}`}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                onClick={() => handleSelectNode(idx)}
                aria-label={`${exp.period}: ${exp.role}`}
                aria-pressed={selectedIdx === idx}
                style={{
                  left: `${pt.xPercent}%`,
                  top: `${pt.yPercent}%`,
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {/* Halo ring on active / spotlight node */}
                <span
                  className={`absolute rounded-full transition-all duration-500 ${isSpotlight
                      ? 'w-9 h-9 bg-white/15 scale-100 opacity-100'
                      : 'w-6 h-6 bg-white/0 scale-75 opacity-0 group-hover:opacity-100 group-hover:bg-white/10 group-hover:scale-100'
                    }`}
                />
                {/* Node Ring */}
                <span
                  className={`relative flex items-center justify-center rounded-full border-2 transition-all duration-700 ${isSpotlight
                      ? 'w-6 h-6 bg-white border-white shadow-[0_0_24px_rgba(255,255,255,0.45)] scale-105'
                      : isReached
                        ? 'w-5 h-5 bg-[#0A0A0A] border-white/85 group-hover:border-white group-hover:scale-110'
                        : 'w-4 h-4 bg-[#0A0A0A] border-white/25 group-hover:border-white/55'
                    }`}
                >
                  <span
                    className={`rounded-full transition-colors duration-300 ${isSpotlight
                        ? 'w-1.5 h-1.5 bg-[#0A0A0A]'
                        : isReached
                          ? 'w-1.5 h-1.5 bg-white'
                          : 'w-1 h-1 bg-white/30'
                      }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Progressive Work Cards aligned beneath each Wave Point */}
        <div
          ref={desktopCardsRef}
          className="grid gap-5 xl:gap-7 mt-4"
          style={{ gridTemplateColumns: `repeat(${Math.max(1, count)}, minmax(0, 1fr))` }}
        >
          {experiences.map((exp, idx) => {
            const pt = desktopPoints[idx];
            const isReached = reducedMotion || idx < revealedCount;
            const isSpotlight = isReached && activeIdx === idx;
            return (
              <article
                key={`${idx}-${exp.period}-${exp.role}`}
                onMouseEnter={() => {
                  if (isReached) setHoveredIdx(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => handleSelectNode(idx)}
                className={`transition-[opacity,transform] duration-700 cursor-pointer ${pt.isTrough ? 'pt-10' : 'pt-0'
                  } ${isReached
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6 pointer-events-none'
                  }`}
                style={{ transitionTimingFunction: 'var(--ease)' }}
              >
                <div className="max-w-[290px] mx-auto">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-[5px] border text-[11px] font-bold tracking-[0.06em] uppercase transition-colors duration-300 ${isSpotlight
                          ? 'border-white bg-white text-[#0A0A0A]'
                          : 'border-white/25 text-white/85'
                        }`}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[18.5px] xl:text-[21px] font-bold leading-[1.15] tracking-[-0.025em] text-white">
                    {exp.role}
                  </h3>

                  <p className="mt-2.5 text-[12px] font-bold tracking-[0.05em] uppercase text-white/75">
                    {exp.org}
                  </p>

                  <p className="mt-3 text-[14px] xl:text-[14.5px] font-medium leading-[1.55] tracking-[-0.01em] text-white/62">
                    {exp.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet: Vertical Wavy Interactive Scroll-Filling Timeline (1:1 CSS pixels, zero aspect distortion) */}
      <div className="lg:hidden relative pl-14">
        {/* Left Smooth Sinusoidal S-Wave SVG Spine + Nodes anchored directly onto curve */}
        <div
          className="absolute left-0 top-0 pointer-events-none select-none"
          style={{ width: `${MOBILE_SVG_W}px`, height: `${mobileTotalH}px` }}
        >
          <svg
            width={MOBILE_SVG_W}
            height={mobileTotalH}
            viewBox={`0 0 ${MOBILE_SVG_W} ${mobileTotalH}`}
            className="block w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mobileTimelineTrackFade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="5%" stopColor="#FFFFFF" stopOpacity="0.18" />
                <stop offset="94%" stopColor="#FFFFFF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="mobileTimelineFillFade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
                <stop offset="5%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="94%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.14" />
              </linearGradient>
            </defs>

            <path
              d={mobilePathD}
              fill="none"
              stroke="url(#mobileTimelineTrackFade)"
              strokeWidth="2.25"
              strokeLinecap="round"
            />
            <path
              ref={mobileHaloPathRef}
              d={mobilePathD}
              fill="none"
              stroke="rgba(255, 255, 255, 0.16)"
              strokeWidth="8"
              strokeLinecap="round"
              style={initialHiddenStrokeStyle}
            />
            <path
              ref={mobileFillPathRef}
              d={mobilePathD}
              fill="none"
              stroke="url(#mobileTimelineFillFade)"
              strokeWidth="3.2"
              strokeLinecap="round"
              style={initialHiddenStrokeStyle}
            />
          </svg>

          {/* Nodes positioned directly on the wave crests & troughs aligned horizontally with each pill badge */}
          {experiences.map((exp, idx) => {
            const pt = mobilePoints[idx];
            if (!pt) return null;
            const isReached = reducedMotion || idx < revealedCount;
            const isSpotlight = isReached && activeIdx === idx;
            return (
              <button
                key={`${idx}-${exp.period}-dot`}
                type="button"
                onClick={() => handleSelectNode(idx)}
                aria-label={`${exp.period}: ${exp.role}`}
                style={{ left: `${pt.x}px`, top: `${pt.y}px` }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full cursor-pointer"
              >
                <span
                  className={`flex items-center justify-center rounded-full border-2 transition-all duration-700 ${isSpotlight
                      ? 'w-5 h-5 bg-white border-white shadow-[0_0_16px_rgba(255,255,255,0.45)]'
                      : isReached
                        ? 'w-4 h-4 bg-[#0A0A0A] border-white/85'
                        : 'w-3.5 h-3.5 bg-[#0A0A0A] border-white/25'
                    }`}
                >
                  <span
                    className={`rounded-full ${isSpotlight
                        ? 'w-1.5 h-1.5 bg-[#0A0A0A]'
                        : isReached
                          ? 'w-1.5 h-1.5 bg-white'
                          : 'w-1 h-1 bg-white/30'
                      }`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div ref={mobileCardsRef} className="space-y-10">
          {experiences.map((exp, idx) => {
            const isReached = reducedMotion || idx < revealedCount;
            const isSpotlight = isReached && activeIdx === idx;
            return (
              <article
                key={`${idx}-${exp.period}-${exp.role}`}
                onClick={() => handleSelectNode(idx)}
                className="relative cursor-pointer"
              >
                <div
                  className={`transition-[opacity,transform] duration-700 ${isReached ? 'opacity-100 translate-y-0' : 'opacity-15 translate-y-4'
                    }`}
                  style={{ transitionTimingFunction: 'var(--ease)' }}
                >
                  <span
                    ref={(el) => {
                      mobileBadgeRefs.current[idx] = el;
                    }}
                    className={`inline-flex items-center px-2.5 py-1 rounded-[5px] border text-[11px] font-bold tracking-[0.06em] uppercase transition-colors duration-300 ${isSpotlight
                        ? 'border-white bg-white text-[#0A0A0A]'
                        : 'border-white/25 text-white/85'
                      }`}
                  >
                    {exp.period}
                  </span>

                  <h3 className="mt-3 text-[21px] font-bold leading-[1.18] tracking-[-0.02em] text-white">
                    {exp.role}
                  </h3>

                  <p className="mt-1.5 lbl text-white/75">{exp.org}</p>

                  <p className="mt-2.5 text-[15px] font-medium leading-[1.54] text-white/62 max-w-[48ch]">
                    {exp.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
