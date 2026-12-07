import { DishVisual } from './DishVisual';

interface PromiseSectionProps {
  paneerImage?: string;
  moongImage?: string;
  elixirImage?: string;
}

export function PromiseSection({
  paneerImage,
  moongImage,
  elixirImage,
}: PromiseSectionProps) {
  return (
    <section
      id="promise"
      className="bg-[#0F3D2E] text-[#FAF7F0] py-16 sm:py-24 border-b border-[#0F3D2E] overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#FAF7F0]/15">
          <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#DFAF4B]">
            THE KITCHEN PROMISE
          </span>
          <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#FAF7F0]/70">
            SMALL-BATCH DESI CRAFT · ZERO REHEATING
          </span>
        </div>

        <div className="pt-10 sm:pt-14 max-w-[1180px]">
          <h2
            className="promise-headline font-display font-normal leading-[1.24] tracking-[-0.015em] text-[#FAF7F0]"
            style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3.35rem)' }}
          >
            <span className="promise-word inline">
              Every morning at 5:30 AM we press fresh paneer, sprout{' '}
            </span>
            <span className="promise-spin-medallion inline-flex items-center align-middle mx-1.5 rounded-full overflow-hidden border-2 border-[#DFAF4B]/75 w-11 h-11 sm:w-14 sm:h-14 shadow-md">
              <DishVisual
                src={moongImage}
                alt="24-hour sprouted green moong"
                className="w-full h-full"
              />
            </span>{' '}
            <span className="promise-word inline">
              green moong for 24 hours, and roast whole spices in grass-fed A2 ghee—with{' '}
            </span>
            <span className="promise-word inline italic text-[#DFAF4B]">
              zero reheating
            </span>
            <span className="promise-word inline">, zero seed oils, and </span>
            <span className="promise-spin-medallion inline-flex items-center align-middle mx-1.5 rounded-full overflow-hidden border-2 border-[#DFAF4B]/75 w-11 h-11 sm:w-14 sm:h-14 shadow-md">
              <DishVisual
                src={paneerImage}
                alt="Tandoor seared paneer"
                className="w-full h-full"
              />
            </span>{' '}
            <span className="promise-word inline">
              live clay-tandoor fire. Every tonic is hydraulic{' '}
            </span>
            <span className="promise-spin-medallion inline-flex items-center align-middle mx-1.5 rounded-full overflow-hidden border-2 border-[#DFAF4B]/75 w-11 h-11 sm:w-14 sm:h-14 shadow-md">
              <DishVisual
                src={elixirImage}
                alt="Cold-pressed amla mint elixir"
                className="w-full h-full"
              />
            </span>{' '}
            <span className="promise-word inline">
              cold-pressed raw before service.
            </span>
          </h2>
        </div>

        {/* Adjacent Culinary Proof Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 mt-12 border-t border-[#FAF7F0]/15">
          <div className="gsap-reveal">
            <div className="font-mono-tabular text-3xl sm:text-4xl font-semibold text-[#DFAF4B]">
              45 MIN
            </div>
            <div className="mt-2 font-display text-lg text-[#FAF7F0]">
              Grain &amp; Millet Steam Cycle
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F0]/72">
              Ragi, foxtail millet, and jeera quinoa are steamed in small batches
              all day so grains stay light and aromatic.
            </p>
          </div>

          <div className="gsap-reveal">
            <div className="font-mono-tabular text-3xl sm:text-4xl font-semibold text-[#DFAF4B]">
              24 HRS
            </div>
            <div className="mt-2 font-display text-lg text-[#FAF7F0]">
              Living Moong Germination
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F0]/72">
              Whole green mung is soaked and sprouted in breathable cotton before
              a crackling curry-leaf and mustard tadka.
            </p>
          </div>

          <div className="gsap-reveal">
            <div className="font-mono-tabular text-3xl sm:text-4xl font-semibold text-[#DFAF4B]">
              38°F
            </div>
            <div className="mt-2 font-display text-lg text-[#FAF7F0]">
              Hydraulic Cold-Press Extraction
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[#FAF7F0]/72">
              Wild amla, garden mint, kokum, and raw ginger are pressed cold each
              dawn with zero heat pasteurization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
