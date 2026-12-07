import { DishVisual } from './DishVisual';

interface FreshInterludeSectionProps {
  bannerImage?: string;
  accentImage?: string;
}

export function FreshInterludeSection({
  bannerImage = '/src/assets/images/dish_moong_avocado_bowl_1796665338518.jpg',
  accentImage = '/src/assets/images/dish_amla_mint_elixir_1796665338307.jpg',
}: FreshInterludeSectionProps) {
  return (
    <section
      aria-label="Fresh daily harvest"
      className="fresh-interlude relative bg-[#FAF7F0] border-b border-[#0F3D2E]/12 overflow-hidden"
    >
      {/* Part A: Zooming Masked "FRESH" Cutout Display */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-14 pb-10 sm:pt-20 sm:pb-14 text-center">
        <span className="font-mono-tabular text-[11px] tracking-[0.2em] text-[#4A6358] block mb-4">
          DAWN PREP · 5:30 AM AT PUNJAB LAW GATE
        </span>
        <div className="overflow-hidden py-2">
          <div
            className="fresh-mask-word font-display font-bold uppercase tracking-[-0.04em] leading-[0.86] select-none mx-auto"
            style={{
              fontSize: 'clamp(4.75rem, 19vw, 15.5rem)',
              backgroundImage: `url(${bannerImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            FRESH
          </div>
        </div>
      </div>

      {/* Part B: Full-Bleed Crisp Produce & Rolling Garnish Banner */}
      <div className="relative h-[320px] sm:h-[420px] lg:h-[460px] overflow-hidden bg-[#0F3D2E]">
        <img
          src={bannerImage}
          alt="Dawn-prepped sprouted moong greens, avocado, and ragi crisps"
          loading="lazy"
          className="fresh-banner-img w-full h-full object-cover opacity-70 scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09291E]/90 via-[#0F3D2E]/35 to-[#09291E]/35"
        />

        <div className="absolute inset-0 max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 py-10 sm:py-12">
          <div className="max-w-[560px]">
            <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#DFAF4B]">
              ZERO FREEZERS · ZERO OVERNIGHT HOLDS
            </span>
            <h3
              className="mt-2 font-display font-semibold text-[#FAF7F0] leading-[1.08] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3.1rem)' }}
            >
              Washed this morning.
              <br />
              Gone by tonight.
            </h3>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="fresh-spin-accent w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-[#DFAF4B]/80 bg-[#09291E] shadow-xl">
              <DishVisual
                src={accentImage}
                alt="Cold-pressed green mint and amla tonic"
                className="w-full h-full"
              />
            </div>
            <div className="text-left">
              <div className="font-mono-tabular text-xs tracking-[0.14em] text-[#DFAF4B]">
                38°F COLD-PRESS
              </div>
              <div className="font-mono-tabular text-xs text-[#FAF7F0]/80 mt-0.5">
                Bottled raw daily
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
