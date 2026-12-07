import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { SuperIngredient } from '../types/kitchen';
import { DishVisual } from './DishVisual';

gsap.registerPlugin(ScrollTrigger);

interface HeritageSupersSectionProps {
  supers: SuperIngredient[];
}

const SUPER_IMAGES: Record<string, string> = {
  'moong-sprouts': '/src/assets/images/dish_moong_avocado_bowl_1796665338518.jpg',
  'ragi-finger-millet': '/src/assets/images/dish_black_chana_millet_1796665338740.jpg',
  'cold-pressed-amla': '/src/assets/images/dish_amla_mint_elixir_1796665338307.jpg',
  'artisanal-paneer': '/src/assets/images/dish_paneer_tikka_bowl_1796665337469.jpg',
  'roasted-makhana': '/src/assets/images/dish_alphonso_chia_bowl_1796665337461.jpg',
  'chia-and-flax': '/src/assets/images/smoothie_rose_jamun_1796666209503.jpg',
  'curry-leaf-mustard': '/src/assets/images/dish_tandoori_chicken_bowl_1796665338164.jpg',
  'kokum-and-jeera': '/src/assets/images/drink_kokum_chaas_1796666210871.jpg',
  'saffron-and-cardamom': '/src/assets/images/sweet_saffron_laddoo_1796666210882.jpg',
};

export function HeritageSupersSection({ supers }: HeritageSupersSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    supers[0]?.id ?? 'moong-sprouts',
  );
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const prevIndexRef = useRef<number>(0);

  const activeIdx = Math.max(
    0,
    supers.findIndex((item) => item.id === selectedId),
  );
  const active = supers[activeIdx] ?? supers[0];

  // Scroll-linked row activation on desktop viewports
  useEffect(() => {
    if (!sectionRef.current || supers.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const rows = gsap.utils.toArray<HTMLElement>('.supers-row');
        rows.forEach((row) => {
          const id = row.dataset.superId;
          if (!id) return;
          ScrollTrigger.create({
            trigger: row,
            start: 'top 56%',
            end: 'bottom 44%',
            onEnter: () => setSelectedId(id),
            onEnterBack: () => setSelectedId(id),
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [supers]);

  // Smooth rolling dish wheel spin on active ingredient change
  useEffect(() => {
    if (!wheelRef.current) return;
    if (prevIndexRef.current === activeIdx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const dir = activeIdx > prevIndexRef.current ? 1 : -1;
    prevIndexRef.current = activeIdx;

    if (prefersReducedMotion) return;

    gsap.fromTo(
      wheelRef.current,
      { rotate: -48 * dir, scale: 0.92 },
      {
        rotate: 0,
        scale: 1,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform',
      },
    );
  }, [activeIdx]);

  if (supers.length === 0 || !active) {
    return null;
  }

  const counterLabel = `${String(activeIdx + 1).padStart(2, '0')} / ${String(
    supers.length,
  ).padStart(2, '0')}`;
  const activeImage =
    SUPER_IMAGES[active.id] ??
    '/src/assets/images/dish_moong_avocado_bowl_1796665338518.jpg';

  return (
    <section
      ref={sectionRef}
      id="supers"
      className="bg-[#0F3D2E] text-[#FAF7F0] py-16 sm:py-24 border-b border-[#FAF7F0]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#FAF7F0]/15">
          <div>
            <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#DFAF4B]">
              PANTRY ARCHIVE · 09 BOTANICALS
            </span>
            <h2
              className="mt-2 font-display font-semibold text-[#FAF7F0] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              Nine supers your nani already knew.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#FAF7F0]/75 max-w-[46ch] leading-relaxed">
            Nine foundational Indian grains, living sprouts, cultured dairy, and
            wild botanicals sourced directly for clean daily fuel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-start">
          {/* Left Sticky Column: Rotating Ingredient Bowl + Active Specimen Readout */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-[#09291E] border border-[#FAF7F0]/15 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#FAF7F0]/12">
                <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#DFAF4B]">
                  {counterLabel}
                </span>
                <span className="font-mono-tabular text-[11px] tracking-[0.14em] text-[#FAF7F0]/70">
                  {active.botanical_code}
                </span>
              </div>

              <div className="py-7 flex justify-center">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-full border border-dashed border-[#DFAF4B]/45"
                  />
                  <div
                    ref={wheelRef}
                    className="w-full h-full rounded-full overflow-hidden border-2 border-[#DFAF4B]/70 bg-[#0F3D2E] shadow-[0_22px_50px_-15px_rgba(0,0,0,0.55)]"
                  >
                    <DishVisual
                      key={activeImage}
                      src={activeImage}
                      alt={active.name}
                      fallbackTag={active.category}
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#FAF7F0]/12">
                <div className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#DFAF4B]">
                  {active.category} · {active.origin}
                </div>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#FAF7F0]">
                  {active.name}
                </h3>
                <p className="mt-2 font-display italic text-base text-[#FAF7F0]/90">
                  &ldquo;{active.tagline}&rdquo;
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/72">
                  {active.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#FAF7F0]/12 flex flex-wrap items-center justify-between gap-3 font-mono-tabular text-xs">
                  <span className="text-[#DFAF4B]">{active.nutrition_highlight}</span>
                  <span className="text-[#FAF7F0]/65">{active.key_benefit}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Scrollable & Clickable #01–#09 Ingredient List */}
          <div className="lg:col-span-7 border-t border-[#FAF7F0]/15">
            {supers.map((item, idx) => {
              const isSelected = item.id === active.id;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={item.id}
                  type="button"
                  data-super-id={item.id}
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`supers-row w-full text-left px-5 py-6 sm:py-7 border-b border-[#FAF7F0]/15 flex items-start justify-between gap-5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#FAF7F0] text-[#102820]'
                      : 'hover:bg-[#09291E] text-[#FAF7F0]'
                  }`}
                >
                  <div className="flex items-start gap-5 min-w-0">
                    <span
                      className={`font-mono-tabular text-sm font-semibold mt-1 shrink-0 ${
                        isSelected ? 'text-[#0F3D2E]' : 'text-[#DFAF4B]'
                      }`}
                    >
                      {num}
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-2xl sm:text-[26px] font-semibold block leading-tight">
                        {item.name}
                      </span>
                      <span
                        className={`text-sm block mt-1.5 leading-relaxed ${
                          isSelected ? 'text-[#102820]/80' : 'text-[#FAF7F0]/70'
                        }`}
                      >
                        {item.pairing_note}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-mono-tabular text-[11px] uppercase tracking-[0.12em] shrink-0 mt-1.5 ${
                      isSelected ? 'text-[#0F3D2E] font-semibold' : 'text-[#FAF7F0]/60'
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
