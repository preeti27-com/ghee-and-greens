import { DishVisual } from './DishVisual';

export function CraftStatementSection() {
  return (
    <section
      aria-label="Kitchen craft standards"
      className="craft-section overflow-x-clip"
    >
      {/* Part A: Deep Emerald Pour / Cold-Pressed Showcase with Parallax Floating Dish Cards */}
      <div className="relative bg-[#09291E] text-[#FAF7F0] py-20 sm:py-28 border-b border-[#FAF7F0]/10 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="font-mono-tabular text-xs tracking-[0.18em] text-[#DFAF4B]">
                PRESSED EVERY DAWN · ZERO SHORTCUTS
              </span>
              <h2
                className="mt-4 font-display font-semibold leading-[0.96] tracking-[-0.03em] text-[#FAF7F0]"
                style={{ fontSize: 'clamp(3rem, 6.2vw, 5.5rem)' }}
              >
                Mint.
                <br />
                Ginger.
                <br />
                <span className="italic text-[#DFAF4B]">Nothing else.</span>
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#FAF7F0]/78 max-w-[44ch] leading-relaxed">
                Cold-pressed at 38°F before sunrise and paired with stone-ground
                silbatta chutneys—never watered down, never refined-sugar glazed.
              </p>
            </div>

            {/* Parallax Floating Rounded Dish Cards (Video 00:20–00:23) */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-center">
              <div className="space-y-4 sm:space-y-6">
                <div className="craft-float-up bg-[#0F3D2E] border border-[#FAF7F0]/15 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/3] overflow-hidden">
                    <DishVisual
                      src="/src/assets/images/dish_amla_mint_elixir_1796665338307.jpg"
                      alt="Amla Mint Cold-Pressed Elixir"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <div className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#DFAF4B]">
                      HYDRAULIC PRESS
                    </div>
                    <div className="font-display text-base font-semibold text-[#FAF7F0] mt-0.5">
                      Amla &amp; Garden Mint
                    </div>
                  </div>
                </div>

                <div className="craft-float-up-slow bg-[#0F3D2E] border border-[#FAF7F0]/15 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/3] overflow-hidden">
                    <DishVisual
                      src="/src/assets/images/wrap_paneer_kathi_1796666207881.jpg"
                      alt="Smoked Paneer and Mint Kathi Wrap"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <div className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#DFAF4B]">
                      BAJRA &amp; WHEAT
                    </div>
                    <div className="font-display text-base font-semibold text-[#FAF7F0] mt-0.5">
                      Zero-Maida Kathi Wraps
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6 pt-8 sm:pt-12">
                <div className="craft-float-down bg-[#0F3D2E] border border-[#FAF7F0]/15 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/3] overflow-hidden">
                    <DishVisual
                      src="/src/assets/images/dish_alphonso_chia_bowl_1796665337461.jpg"
                      alt="Alphonso Chia Smoothie Bowl"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <div className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#DFAF4B]">
                      SAFFRON &amp; MAKHANA
                    </div>
                    <div className="font-display text-base font-semibold text-[#FAF7F0] mt-0.5">
                      Alphonso Chia Bowl
                    </div>
                  </div>
                </div>

                <div className="craft-float-up bg-[#0F3D2E] border border-[#FAF7F0]/15 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="aspect-[4/3] overflow-hidden">
                    <DishVisual
                      src="/src/assets/images/sweet_saffron_laddoo_1796666210882.jpg"
                      alt="Saffron Pistachio Date Laddoo"
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <div className="font-mono-tabular text-[11px] tracking-[0.12em] text-[#DFAF4B]">
                      DATE SWEETENED
                    </div>
                    <div className="font-display text-base font-semibold text-[#FAF7F0] mt-0.5">
                      Saffron Date Laddoo
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Bold Manifesto Quote + 4 Quantitative Proof Counters */}
      <div className="bg-[#FAF7F0] text-[#102820] py-16 sm:py-24 border-b border-[#0F3D2E]/12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="gsap-reveal max-w-[960px]">
            <h3
              className="font-display font-semibold leading-[1.1] tracking-[-0.02em] text-[#102820]"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3.6rem)' }}
            >
              No maida. Not in the wraps, not in the crisps. Zero seed oils.{' '}
              <span className="italic text-[#0F3D2E]">Just real Desi food.</span>
            </h3>
          </div>

          <div className="mt-12 pt-10 border-t border-[#0F3D2E]/15 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="gsap-reveal">
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#0F3D2E]">
                0
              </div>
              <div className="mt-2 font-mono-tabular text-xs tracking-[0.14em] text-[#4A6358]">
                DEEP FRYERS IN KITCHEN
              </div>
            </div>

            <div className="gsap-reveal">
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#0F3D2E]">
                42g
              </div>
              <div className="mt-2 font-mono-tabular text-xs tracking-[0.14em] text-[#4A6358]">
                PEAK BOWL PROTEIN
              </div>
            </div>

            <div className="gsap-reveal">
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#0F3D2E]">
                09
              </div>
              <div className="mt-2 font-mono-tabular text-xs tracking-[0.14em] text-[#4A6358]">
                HERITAGE SUPERS DAILY
              </div>
            </div>

            <div className="gsap-reveal">
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#0F3D2E]">
                90 sec
              </div>
              <div className="mt-2 font-mono-tabular text-xs tracking-[0.14em] text-[#4A6358]">
                COUNTER TO HANDS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
