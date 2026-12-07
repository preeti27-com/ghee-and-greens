import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import type { KitchenStatus, ShowcaseItem } from '../types/kitchen';
import { formatRupees } from '../utils/currency';
import { DishVisual } from './DishVisual';

interface HeroShowcaseProps {
  items: ShowcaseItem[];
  activeIndex: number;
  status: KitchenStatus | null;
  onSelectIndex: (index: number) => void;
  onAddShowcaseItem: (item: ShowcaseItem) => void;
  onJumpToBuild: () => void;
}

const RING_RADIUS = 30;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function HeroShowcase({
  items,
  activeIndex,
  status,
  onSelectIndex,
  onAddShowcaseItem,
  onJumpToBuild,
}: HeroShowcaseProps) {
  const bowlWheelRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const directionRef = useRef<number>(1);
  const isFirstRenderRef = useRef<boolean>(true);

  const current = items[activeIndex] ?? items[0];
  const [displayProtein, setDisplayProtein] = useState<number>(
    current?.protein_g ?? 32,
  );

  useEffect(() => {
    if (!current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const targetRatio = Math.min(1, Math.max(0.12, current.protein_g / 45));
    const targetOffset = RING_CIRCUMFERENCE * (1 - targetRatio);

    if (prefersReducedMotion) {
      setDisplayProtein(current.protein_g);
      if (ringCircleRef.current) {
        ringCircleRef.current.style.strokeDashoffset = String(targetOffset);
      }
      return;
    }

    // Animate SVG progress ring around protein readout
    if (ringCircleRef.current) {
      gsap.fromTo(
        ringCircleRef.current,
        { strokeDashoffset: RING_CIRCUMFERENCE },
        {
          strokeDashoffset: targetOffset,
          duration: 0.78,
          ease: 'power3.out',
        },
      );
    }

    // Smooth count-up for protein grams
    const counter = { value: 0 };
    const countTween = gsap.to(counter, {
      value: current.protein_g,
      duration: 0.65,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayProtein(Math.round(counter.value));
      },
    });

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return () => {
        countTween.kill();
      };
    }

    const dir = directionRef.current;

    if (bowlWheelRef.current) {
      gsap.fromTo(
        bowlWheelRef.current,
        { rotate: -65 * dir, scale: 0.9, opacity: 0.72 },
        {
          rotate: 0,
          scale: 1,
          opacity: 1,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
    }

    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 12 * dir, opacity: 0.4 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      );
    }

    return () => {
      countTween.kill();
    };
  }, [activeIndex, current]);

  if (items.length === 0 || !current) {
    return null;
  }

  const handlePrev = () => {
    directionRef.current = -1;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    directionRef.current = 1;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  const handleQuickSelect = (idx: number) => {
    directionRef.current = idx >= activeIndex ? 1 : -1;
    onSelectIndex(idx);
  };

  return (
    <section
      id="top"
      className="relative border-b border-[#0F3D2E]/12 bg-[#FAF7F0] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Top Editorial Kicker Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#0F3D2E]/10">
          <div className="flex items-center gap-3 text-xs font-mono-tabular tracking-[0.12em] text-[#4A6358]">
            <span className="text-[#0F3D2E] font-semibold">MODERN DESI BOWL KITCHEN</span>
            <span aria-hidden="true">·</span>
            <span>GRAIN BAR</span>
            <span aria-hidden="true">·</span>
            <span>COLD-PRESSED COUNTER</span>
          </div>
          {status && (
            <div className="flex items-center gap-3 text-xs font-mono-tabular text-[#4A6358]">
              <span>DAILY HOURS {status.hours_display}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#0F3D2E] font-medium">{status.neighborhood.toUpperCase()}</span>
            </div>
          )}
        </div>

        {/* 12-Column Editorial Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center pt-8 lg:pt-12">
          {/* Left Column: Counter, Controls, Title & Dish Details */}
          <div className="lg:col-span-4 flex flex-col justify-between order-2 lg:order-1">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tabular text-sm font-semibold tracking-[0.14em] text-[#0F3D2E]">
                    {current.index}
                  </span>
                  <span aria-hidden="true" className="text-[#0F3D2E]/30">
                    /
                  </span>
                  <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#4A6358]">
                    {current.category}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous signature dish"
                    className="w-11 h-11 inline-flex items-center justify-center border border-[#0F3D2E]/20 text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next signature dish"
                    className="w-11 h-11 inline-flex items-center justify-center border border-[#0F3D2E]/20 text-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h1
                ref={titleRef}
                className="font-display font-semibold text-[#102820] leading-[1.06] tracking-[-0.02em] text-balance"
                style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.4rem)' }}
              >
                {current.title}
              </h1>

              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#102820]/78 max-w-[44ch]">
                {current.description}
              </p>

              <p className="mt-4 font-mono-tabular text-xs tracking-[0.06em] text-[#4A6358]">
                {current.highlight_note}
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-[#0F3D2E]/12">
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
                <div>
                  <span className="block font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#4A6358]">
                    BOWL PRICE
                  </span>
                  <span className="font-mono-tabular text-2xl font-semibold text-[#0F3D2E]">
                    {formatRupees(current.price)}
                  </span>
                </div>

                <div className="flex items-center gap-4 font-mono-tabular text-xs text-[#4A6358]">
                  <span>{current.calories} KCAL</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.carbs_g}G CARBS</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.fat_g}G FAT</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAddShowcaseItem(current)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0F3D2E] text-[#FAF7F0] hover:bg-[#175540] font-mono-tabular text-xs font-medium tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  ADD TO ORDER
                </button>
                <button
                  type="button"
                  onClick={onJumpToBuild}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#0F3D2E]/25 text-[#0F3D2E] hover:bg-[#F2ECE0] font-mono-tabular text-xs font-medium tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  BUILD YOUR OWN
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Center Column: Scroll-Rolling Central Dish Visual + Circular Protein Ring Badge */}
          <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[440px] aspect-square mx-auto">
              {/* Counter-rotating brass orbital ring */}
              <div
                aria-hidden="true"
                className="hero-rolling-ring absolute -inset-3 rounded-full border border-dashed border-[#C89B3C]/50 pointer-events-none"
              />
              {/* Scroll-scrubbed & turntable-rolling bowl */}
              <div className="hero-rolling-bowl w-full h-full">
                <div
                  ref={bowlWheelRef}
                  className="relative w-full h-full rounded-full overflow-hidden border border-[#0F3D2E]/15 bg-[#EDE5D4] shadow-[0_24px_60px_-20px_rgba(15,61,46,0.24)]"
                >
                  <DishVisual
                    key={current.image_url}
                    src={current.image_url}
                    alt={current.title}
                    fallbackTag={current.category}
                    className="w-full h-full transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Prominent Circular SVG Ring Protein Badge (matches video 00:27–00:40) */}
              <div className="absolute -bottom-3 right-1 sm:top-2 sm:bottom-auto sm:-right-3 bg-[#0F3D2E] text-[#FAF7F0] border border-[#C89B3C]/55 rounded-full w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center shadow-[0_14px_34px_-10px_rgba(15,61,46,0.55)]">
                <svg
                  viewBox="0 0 72 72"
                  className="absolute inset-0 w-full h-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="36"
                    cy="36"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="rgba(250, 247, 240, 0.14)"
                    strokeWidth="2.5"
                  />
                  <circle
                    ref={ringCircleRef}
                    cx="36"
                    cy="36"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#DFAF4B"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={RING_CIRCUMFERENCE}
                  />
                </svg>
                <div className="relative text-center">
                  <div className="font-mono-tabular text-xl sm:text-2xl font-semibold leading-none text-[#DFAF4B]">
                    {displayProtein}g
                  </div>
                  <div className="font-mono-tabular text-[9px] tracking-[0.18em] text-[#FAF7F0]/85 mt-1">
                    PROTEIN
                  </div>
                </div>
              </div>

              {/* Spice / Profile stamp */}
              <div className="hidden sm:block absolute top-4 -left-2 bg-[#FAF7F0] border border-[#0F3D2E]/18 px-3 py-1.5 shadow-sm">
                <span className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#0F3D2E]">
                  {current.spice_level.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Quick-Switcher List (01 to 06) */}
          <div className="lg:col-span-3 order-3">
            <div className="border-t border-[#0F3D2E]/15">
              <div className="py-3 flex items-center justify-between text-[11px] font-mono-tabular tracking-[0.14em] text-[#4A6358]">
                <span>TODAY&apos;S BOWLS</span>
                <span>01 — 06</span>
              </div>
              <div role="listbox" aria-label="Signature showcase items">
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const shortIndex = item.index.slice(0, 2);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => handleQuickSelect(idx)}
                      className={`w-full text-left py-3.5 px-3 border-t border-[#0F3D2E]/10 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#0F3D2E] text-[#FAF7F0]'
                          : 'hover:bg-[#F2ECE0] text-[#102820]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span
                          className={`font-mono-tabular text-xs mt-0.5 shrink-0 ${
                            isActive ? 'text-[#DFAF4B]' : 'text-[#4A6358]'
                          }`}
                        >
                          {shortIndex}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[14px] font-medium leading-snug truncate">
                            {item.title}
                          </div>
                          <div
                            className={`font-mono-tabular text-[11px] mt-0.5 ${
                              isActive ? 'text-[#FAF7F0]/75' : 'text-[#4A6358]'
                            }`}
                          >
                            {item.protein_g}g protein · {formatRupees(item.price)}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
