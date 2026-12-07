export function MarqueeStrip() {
  const rowOneText =
    'Made This Morning · Fresh First · Eat the Rainbow · Clay Tandoor Fired · Zero Reheating · ';
  const rowTwoText =
    'Turmeric · Living Moong · Ragi Millet · Cold-Pressed Amla · Curry Leaf · Ek Bowl Aur · ';

  return (
    <section
      aria-label="Kitchen craft highlights"
      className="marquee-band bg-[#FAF7F0] border-b border-[#0F3D2E]/12 py-10 sm:py-14 overflow-x-clip select-none"
    >
      <div className="text-center mb-6 px-5">
        <span className="font-mono-tabular text-[11px] tracking-[0.2em] text-[#4A6358]">
          SCROLL TO BUILD THE NEXT BOWL
        </span>
      </div>

      {/* Row 1: Left-moving italic display ticker + scroll parallax */}
      <div className="overflow-hidden whitespace-nowrap">
        <div className="marquee-track-left flex w-max items-baseline">
          <div className="marquee-loop-left flex items-baseline shrink-0">
            <span
              className="font-display italic font-normal text-[#102820] tracking-[-0.02em] pr-6"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.25rem)' }}
            >
              {rowOneText}
            </span>
            <span
              aria-hidden="true"
              className="font-display italic font-normal text-[#102820] tracking-[-0.02em] pr-6"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.25rem)' }}
            >
              {rowOneText}
            </span>
          </div>
        </div>
      </div>

      {/* Row 2: Opposing right-moving deep emerald serif ticker */}
      <div className="overflow-hidden whitespace-nowrap mt-1 sm:mt-2">
        <div className="marquee-track-right flex w-max items-baseline">
          <div className="marquee-loop-right flex items-baseline shrink-0">
            <span
              className="font-display italic font-medium text-[#0F3D2E] tracking-[-0.02em] pr-6"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.25rem)' }}
            >
              {rowTwoText}
            </span>
            <span
              aria-hidden="true"
              className="font-display italic font-medium text-[#0F3D2E] tracking-[-0.02em] pr-6"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.25rem)' }}
            >
              {rowTwoText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
