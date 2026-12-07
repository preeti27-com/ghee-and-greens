import type { StationStep } from '../types/kitchen';
import { DishVisual } from './DishVisual';

interface StationsSectionProps {
  stations: StationStep[];
  bowlImage?: string;
}

const STATION_IMAGES: Record<string, string> = {
  '01': '/src/assets/images/dish_black_chana_millet_1796665338740.jpg',
  '02': '/src/assets/images/dish_paneer_tikka_bowl_1796665337469.jpg',
  '03': '/src/assets/images/dish_moong_avocado_bowl_1796665338518.jpg',
  '04': '/src/assets/images/dish_tandoori_chicken_bowl_1796665338164.jpg',
  '05': '/src/assets/images/dish_amla_mint_elixir_1796665338307.jpg',
};

export function StationsSection({ stations, bowlImage }: StationsSectionProps) {
  return (
    <section
      id="stations"
      className="bg-[#FAF7F0] border-b border-[#0F3D2E]/12 overflow-x-clip"
    >
      <div className="stations-pin-wrapper max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:min-h-[82vh] lg:flex lg:flex-col lg:justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Sticky / Pinned Editorial Column */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#C89B3C] font-semibold">
                  FIVE STATIONS · ONE BOWL
                </span>
              </div>

              <h2
                className="mt-3 font-display font-semibold text-[#102820] leading-[1.06] tracking-[-0.02em] text-balance"
                style={{ fontSize: 'clamp(2rem, 3.3vw, 3.05rem)' }}
              >
                Built in front of you, never in advance.
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] text-[#102820]/75 max-w-[40ch] leading-relaxed">
                Your bowl moves step-by-step across our open brass counter—warm
                heritage grains first, live tandoor proteins next, finished with
                cold stone-ground chutneys.
              </p>
            </div>

            {/* Rolling Assembly Bowl + Station Progress Indicator */}
            <div className="mt-8 pt-6 border-t border-[#0F3D2E]/12 flex items-center gap-4">
              <div className="stations-rolling-bowl w-16 h-16 rounded-full overflow-hidden border-2 border-[#C89B3C] bg-[#EDE5D4] shadow-md shrink-0">
                <DishVisual
                  src={bowlImage}
                  alt="Harvest bowl rolling across stations"
                  fallbackTag="Bowl"
                  className="w-full h-full"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between font-mono-tabular text-[11px] tracking-[0.14em] text-[#4A6358] mb-2">
                  <span>COUNTER FLOW</span>
                  <span>01 — 05</span>
                </div>
                <div className="h-1 w-full bg-[#0F3D2E]/12 overflow-hidden">
                  <div className="stations-progress-fill h-full bg-[#0F3D2E] origin-left scale-x-20" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Pinned Horizontal Card Viewport */}
          <div className="lg:col-span-8 stations-viewport overflow-x-auto lg:overflow-hidden pb-3 lg:pb-0">
            <div className="stations-track flex gap-5 w-max lg:will-change-transform">
              {stations.map((station) => {
                const cardImage =
                  STATION_IMAGES[station.step] ??
                  bowlImage ??
                  '/src/assets/images/dish_paneer_tikka_bowl_1796665337469.jpg';
                return (
                  <article
                    key={station.step}
                    className="station-slide w-[275px] sm:w-[310px] lg:w-[330px] shrink-0 bg-[#F2ECE0] border border-[#0F3D2E]/15 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(15,61,46,0.22)]"
                  >
                    <div>
                      {/* Card Image + Step Pill */}
                      <div className="relative h-52 sm:h-56 overflow-hidden bg-[#EDE5D4]">
                        <DishVisual
                          src={cardImage}
                          alt={station.title}
                          fallbackTag={station.subtitle}
                          className="w-full h-full transition-transform duration-500 hover:scale-105"
                        />
                        <div className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-[#FAF7F0]/95 border border-[#0F3D2E]/15 font-mono-tabular text-xs font-semibold text-[#0F3D2E]">
                          {station.step}
                        </div>
                        <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 bg-[#0F3D2E]/90 text-[#DFAF4B] font-mono-tabular text-[10px] tracking-[0.14em] uppercase">
                          {station.subtitle}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <h3 className="font-display text-xl font-semibold leading-snug text-[#102820]">
                          {station.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#102820]/76">
                          {station.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-[#0F3D2E]/10 flex items-center justify-between font-mono-tabular text-[11px] tracking-[0.12em] text-[#4A6358]">
                      <span>{station.station_tag.toUpperCase()}</span>
                      <span className="text-[#C89B3C] font-semibold">
                        STEP {station.step}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
