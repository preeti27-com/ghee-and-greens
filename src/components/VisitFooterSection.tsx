import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { KitchenStatus } from '../types/kitchen';

interface VisitFooterSectionProps {
  status: KitchenStatus | null;
  onNavigate: (sectionId: string) => void;
}

export function VisitFooterSection({
  status,
  onNavigate,
}: VisitFooterSectionProps) {
  return (
    <footer id="visit" className="bg-[#0F3D2E] text-[#FAF7F0]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Flagship Kitchen Location */}
          <div className="lg:col-span-6">
            <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#DFAF4B]">
              VISIT THE COUNTER
            </span>
            <h2
              className="mt-3 font-display font-semibold text-[#FAF7F0] leading-tight text-balance"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              Warm bowls, cold-pressed tonics, daily at Punjab Law Gate.
            </h2>

            <div className="mt-8 space-y-4 text-sm sm:text-base text-[#FAF7F0]/85">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-[#DFAF4B] shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-medium text-[#FAF7F0]">
                    {status?.address ?? 'Punjab Law Gate'}
                  </div>
                  <div className="text-xs font-mono-tabular text-[#FAF7F0]/65 mt-0.5">
                    {status?.neighborhood ?? 'Law Gate, Punjab'} · Counter &amp; Patio Seating
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 text-[#DFAF4B] shrink-0" aria-hidden="true" />
                <span>{status?.phone ?? '9687472796'}</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 text-[#DFAF4B] shrink-0" aria-hidden="true" />
                <span>{status?.email ?? 'prokumaripreeti@mail.com'}</span>
              </div>
            </div>
          </div>

          {/* Right: Live Kitchen Status & Daily Hours Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#09291E] border border-[#FAF7F0]/15 p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#FAF7F0]/12">
                <div className="flex items-center gap-2.5 font-mono-tabular text-xs tracking-[0.14em] text-[#FAF7F0]/75">
                  <Clock className="w-4 h-4 text-[#DFAF4B]" aria-hidden="true" />
                  <span>LIVE KITCHEN HOURS</span>
                </div>

                {status && (
                  <span
                    className={`px-3 py-1 font-mono-tabular text-xs font-semibold tracking-[0.14em] border ${
                      status.is_open
                        ? 'bg-[#DFAF4B] text-[#09291E] border-[#DFAF4B]'
                        : 'bg-transparent text-[#FAF7F0]/80 border-[#FAF7F0]/25'
                    }`}
                  >
                    {status.status_label}
                  </span>
                )}
              </div>

              <div className="py-6 border-b border-[#FAF7F0]/12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <div className="font-display text-2xl font-semibold text-[#FAF7F0]">
                    Monday – Sunday
                  </div>
                  <div className="mt-1 font-mono-tabular text-xs text-[#FAF7F0]/68">
                    {status?.next_transition ?? 'Open daily from 7:00 AM to 9:30 PM'}
                  </div>
                </div>
                <div className="font-mono-tabular text-xl font-semibold text-[#DFAF4B]">
                  {status?.hours_display ?? '7:00 AM – 9:30 PM'}
                </div>
              </div>

              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-tabular text-[#FAF7F0]/72">
                <div>
                  <div className="text-[#DFAF4B] mb-1">MORNING COUNTER</div>
                  <div>7:00 AM – 11:00 AM · Smoothie Bowls &amp; Elixirs</div>
                </div>
                <div>
                  <div className="text-[#DFAF4B] mb-1">ALL-DAY TANDOOR &amp; BOWLS</div>
                  <div>11:00 AM – 9:30 PM · Full Grain Bar &amp; Wraps</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Editorial Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-[#FAF7F0]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-semibold text-[#FAF7F0]">
              Ghee &amp; Greens
            </span>
            <span className="font-mono-tabular text-xs text-[#FAF7F0]/55">
              © {new Date().getFullYear()} Ghee &amp; Greens Kitchen LLC
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono-tabular text-xs tracking-[0.12em] text-[#FAF7F0]/75">
            <button
              type="button"
              onClick={() => onNavigate('promise')}
              className="hover:text-[#DFAF4B] transition-colors cursor-pointer"
            >
              PROMISE
            </button>
            <button
              type="button"
              onClick={() => onNavigate('build')}
              className="hover:text-[#DFAF4B] transition-colors cursor-pointer"
            >
              BUILD
            </button>
            <button
              type="button"
              onClick={() => onNavigate('supers')}
              className="hover:text-[#DFAF4B] transition-colors cursor-pointer"
            >
              SUPERS
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="hover:text-[#DFAF4B] transition-colors cursor-pointer"
            >
              MENU
            </button>
            <a
              href="/Ghee_and_Greens_Presentation.pptx"
              download="Ghee_and_Greens_Presentation.pptx"
              className="hover:text-[#DFAF4B] transition-colors cursor-pointer"
            >
              PROJECT PPT
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
