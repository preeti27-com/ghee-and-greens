import { useState } from 'react';
import { Clock, Menu, Users, X } from 'lucide-react';
import type { KitchenStatus } from '../types/kitchen';

interface NavbarProps {
  status: KitchenStatus | null;
  bagCount: number;
  onNavigate: (sectionId: string) => void;
  onOrderClick: () => void;
  onOpenReservation: () => void;
}

const NAV_ITEMS = [
  { id: 'promise', label: 'PROMISE' },
  { id: 'build', label: 'BUILD' },
  { id: 'supers', label: 'SUPERS' },
  { id: 'menu', label: 'MENU' },
  { id: 'visit', label: 'VISIT' },
];

export function Navbar({
  status,
  bagCount,
  onNavigate,
  onOrderClick,
  onOpenReservation,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#0F3D2E]/12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNav('top');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#0F3D2E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
        >
          Ghee &amp; Greens
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="font-mono-tabular text-[12px] font-medium tracking-[0.14em] text-[#102820]/80 hover:text-[#0F3D2E] py-1 border-b border-transparent hover:border-[#C89B3C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F3D2E]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#F2ECE0] border border-[#0F3D2E]/25 text-[#0F3D2E] hover:bg-[#EAE2D4] font-mono-tabular text-[11px] font-semibold tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-[#C89B3C]" />
            RESERVE &amp; WAITLIST
          </button>

          {status && (
            <button
              type="button"
              onClick={() => handleNav('visit')}
              title={`${status.hours_display} · ${status.next_transition}`}
              className={`hidden md:inline-flex items-center px-2.5 py-1 border text-[11px] font-mono-tabular font-medium tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                status.is_open
                  ? 'border-[#0F3D2E]/25 bg-[#0F3D2E]/6 text-[#0F3D2E] hover:border-[#0F3D2E]'
                  : 'border-[#102820]/20 bg-[#F2ECE0] text-[#4A6358] hover:border-[#102820]/40'
              }`}
            >
              {status.status_label}
            </button>
          )}

          <button
            type="button"
            onClick={onOrderClick}
            className="px-4 py-2.5 bg-[#0F3D2E] text-[#FAF7F0] hover:bg-[#175540] active:translate-y-px font-mono-tabular text-[11px] font-medium tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D2E]"
          >
            {bagCount > 0 ? `ORDER A BOWL (${bagCount})` : 'ORDER A BOWL'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 inline-flex items-center justify-center border border-[#0F3D2E]/20 text-[#0F3D2E] hover:bg-[#F2ECE0] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0F3D2E]/12 bg-[#FAF7F0] px-5 py-4">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="w-full text-left py-2.5 px-2 font-mono-tabular text-xs tracking-[0.14em] text-[#102820] hover:bg-[#F2ECE0] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="w-full text-left py-2.5 px-2 font-mono-tabular text-xs tracking-[0.14em] text-[#0F3D2E] font-semibold bg-[#F2ECE0] mt-1 flex items-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#C89B3C]" />
              RESERVE TABLE / WAITLIST
            </button>
            {status && (
              <div className="pt-2 mt-2 border-t border-[#0F3D2E]/10 flex items-center justify-between text-xs font-mono-tabular text-[#4A6358]">
                <span>{status.status_label}</span>
                <span>{status.hours_display}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
