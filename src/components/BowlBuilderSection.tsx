import { useEffect, useState } from 'react';
import { Check, Plus, RotateCcw } from 'lucide-react';
import { calculateBowl } from '../services/api';
import { formatRupees } from '../utils/currency';
import type {
  BowlBuilderOptions,
  BowlCalculationResult,
  BowlOption,
} from '../types/kitchen';

interface BowlBuilderSectionProps {
  options: BowlBuilderOptions | null;
  onAddCustomBowl: (result: BowlCalculationResult) => void;
}

export function BowlBuilderSection({
  options,
  onAddCustomBowl,
}: BowlBuilderSectionProps) {
  const [baseId, setBaseId] = useState<string>('base-jeera-quinoa');
  const [proteinId, setProteinId] = useState<string>('prot-charred-paneer');
  const [toppingIds, setToppingIds] = useState<string[]>([
    'top-makhana',
    'top-pomegranate',
  ]);
  const [dressingIds, setDressingIds] = useState<string[]>(['dr-mint-coriander']);

  const [result, setResult] = useState<BowlCalculationResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!options) return;
    if (!options.bases.some((b) => b.id === baseId) && options.bases[0]) {
      setBaseId(options.bases[0].id);
    }
    if (
      !options.proteins.some((p) => p.id === proteinId) &&
      options.proteins[0]
    ) {
      setProteinId(options.proteins[0].id);
    }
  }, [options, baseId, proteinId]);

  useEffect(() => {
    if (!options) return;
    let active = true;
    setIsCalculating(true);
    setErrorMsg(null);

    calculateBowl({
      base_id: baseId,
      protein_id: proteinId,
      topping_ids: toppingIds,
      dressing_ids: dressingIds,
    })
      .then((data) => {
        if (active) {
          setResult(data);
        }
      })
      .catch((err: Error) => {
        if (active) {
          setErrorMsg(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setIsCalculating(false);
        }
      });

    return () => {
      active = false;
    };
  }, [options, baseId, proteinId, toppingIds, dressingIds]);

  if (!options) {
    return null;
  }

  const maxToppings = options.limits.max_toppings;
  const maxDressings = options.limits.max_dressings;

  const toggleTopping = (id: string) => {
    setErrorMsg(null);
    setToppingIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= maxToppings) {
        setErrorMsg(`Maximum ${maxToppings} crunch & produce toppings per bowl.`);
        return prev;
      }
      return [...prev, id];
    });
  };

  const toggleDressing = (id: string) => {
    setErrorMsg(null);
    setDressingIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= maxDressings) {
        setErrorMsg(`Maximum ${maxDressings} stone-ground dressings per bowl.`);
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleReset = () => {
    setErrorMsg(null);
    setBaseId(options.bases[0]?.id ?? 'base-jeera-quinoa');
    setProteinId(options.proteins[0]?.id ?? 'prot-charred-paneer');
    setToppingIds(['top-makhana', 'top-pomegranate']);
    setDressingIds(['dr-mint-coriander']);
  };

  const handleAddOrder = () => {
    if (!result) return;
    onAddCustomBowl(result);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const renderSingleGroup = (
    title: string,
    stepLabel: string,
    items: BowlOption[],
    selectedId: string,
    onSelect: (id: string) => void,
  ) => (
    <div className="py-8 border-b border-[#0F3D2E]/12 first:pt-0">
      <div className="flex items-baseline justify-between gap-4 mb-5">
        <div className="flex items-baseline gap-3">
          <span className="font-mono-tabular text-xs font-semibold text-[#C89B3C]">
            {stepLabel}
          </span>
          <h3 className="font-display text-xl font-semibold text-[#102820]">
            {title}
          </h3>
        </div>
        <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#4A6358]">
          CHOOSE 1 REQUIRED
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((opt) => {
          const selected = opt.id === selectedId;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              aria-pressed={selected}
              className={`text-left p-4 border transition-colors cursor-pointer ${
                selected
                  ? 'bg-[#0F3D2E] text-[#FAF7F0] border-[#0F3D2E]'
                  : 'bg-[#FAF7F0] text-[#102820] border-[#0F3D2E]/15 hover:border-[#0F3D2E]/50'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-medium text-[15px] leading-snug">
                  {opt.name}
                </span>
                <span
                  className={`font-mono-tabular text-sm font-semibold shrink-0 ${
                    selected ? 'text-[#DFAF4B]' : 'text-[#0F3D2E]'
                  }`}
                >
                  {formatRupees(opt.price)}
                </span>
              </div>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  selected ? 'text-[#FAF7F0]/75' : 'text-[#4A6358]'
                }`}
              >
                {opt.note}
              </p>
              <div
                className={`mt-3 font-mono-tabular text-[11px] flex items-center gap-2.5 ${
                  selected ? 'text-[#FAF7F0]/80' : 'text-[#4A6358]'
                }`}
              >
                <span>{opt.calories} kcal</span>
                <span aria-hidden="true">·</span>
                <span>{opt.protein_g}g protein</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderMultiGroup = (
    title: string,
    stepLabel: string,
    items: BowlOption[],
    selectedIds: string[],
    maxCount: number,
    onToggle: (id: string) => void,
  ) => (
    <div className="py-8 border-b border-[#0F3D2E]/12 last:border-b-0">
      <div className="flex items-baseline justify-between gap-4 mb-5">
        <div className="flex items-baseline gap-3">
          <span className="font-mono-tabular text-xs font-semibold text-[#C89B3C]">
            {stepLabel}
          </span>
          <h3 className="font-display text-xl font-semibold text-[#102820]">
            {title}
          </h3>
        </div>
        <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#4A6358]">
          {selectedIds.length} / {maxCount} SELECTED
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((opt) => {
          const selected = selectedIds.includes(opt.id);
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onToggle(opt.id)}
              aria-pressed={selected}
              className={`text-left p-4 border transition-colors cursor-pointer ${
                selected
                  ? 'bg-[#0F3D2E] text-[#FAF7F0] border-[#0F3D2E]'
                  : 'bg-[#FAF7F0] text-[#102820] border-[#0F3D2E]/15 hover:border-[#0F3D2E]/50'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 inline-flex items-center justify-center border shrink-0 ${
                      selected
                        ? 'border-[#DFAF4B] bg-[#DFAF4B] text-[#0F3D2E]'
                        : 'border-[#0F3D2E]/30'
                    }`}
                  >
                    {selected && <Check className="w-3 h-3 stroke-[2.5]" />}
                  </span>
                  <span className="font-medium text-[15px] leading-snug truncate">
                    {opt.name}
                  </span>
                </div>
                <span
                  className={`font-mono-tabular text-sm font-semibold shrink-0 ${
                    selected ? 'text-[#DFAF4B]' : 'text-[#0F3D2E]'
                  }`}
                >
                  +{formatRupees(opt.price)}
                </span>
              </div>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  selected ? 'text-[#FAF7F0]/75' : 'text-[#4A6358]'
                }`}
              >
                {opt.note}
              </p>
              <div
                className={`mt-2.5 font-mono-tabular text-[11px] flex items-center gap-2.5 ${
                  selected ? 'text-[#FAF7F0]/80' : 'text-[#4A6358]'
                }`}
              >
                <span>+{opt.calories} kcal</span>
                <span aria-hidden="true">·</span>
                <span>+{opt.protein_g}g protein</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="build"
      className="bg-[#FAF7F0] py-16 sm:py-24 border-b border-[#0F3D2E]/12"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0F3D2E]/12">
          <div>
            <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#4A6358]">
              CUSTOM KITCHEN ENGINE
            </span>
            <h2
              className="mt-2 font-display font-semibold text-[#102820] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.75rem)' }}
            >
              Build Your Bowl
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#102820]/75 max-w-[46ch] leading-relaxed">
            Pair warm heritage grains with live-fire tandoor proteins, crunch, and
            stone-ground chutneys. Price and macros calculate in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-start">
          {/* Left: 4 Ingredient Groups */}
          <div className="lg:col-span-7 xl:col-span-8">
            {renderSingleGroup(
              'Grain & Sprout Base',
              '01',
              options.bases,
              baseId,
              (id) => {
                setErrorMsg(null);
                setBaseId(id);
              },
            )}

            {renderSingleGroup(
              'Tandoor & Plant Protein',
              '02',
              options.proteins,
              proteinId,
              (id) => {
                setErrorMsg(null);
                setProteinId(id);
              },
            )}

            {renderMultiGroup(
              'Crunch & Produce Toppings',
              '03',
              options.toppings,
              toppingIds,
              maxToppings,
              toggleTopping,
            )}

            {renderMultiGroup(
              'Stone-Ground Dressings',
              '04',
              options.dressings,
              dressingIds,
              maxDressings,
              toggleDressing,
            )}
          </div>

          {/* Right: Live Summary Panel */}
          <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <div className="bg-[#0F3D2E] text-[#FAF7F0] p-6 sm:p-8 border border-[#0F3D2E]">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#FAF7F0]/15">
                <div>
                  <span className="font-mono-tabular text-[11px] tracking-[0.16em] text-[#DFAF4B]">
                    LIVE BOWL LEDGER
                  </span>
                  <h3 className="font-display text-2xl font-semibold mt-1">
                    Your Custom Bowl
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset selections"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#FAF7F0]/20 text-[#FAF7F0]/80 hover:text-[#FAF7F0] hover:border-[#FAF7F0]/50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-4 p-3 bg-[#DFAF4B]/15 border border-[#DFAF4B]/50 text-[#FAF7F0] text-xs leading-relaxed"
                >
                  {errorMsg}
                </div>
              )}

              {/* Totals Readout */}
              <div className="py-6 border-b border-[#FAF7F0]/15">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[#FAF7F0]/70">
                    TOTAL PRICE
                  </span>
                  <span className="font-mono-tabular text-3xl sm:text-4xl font-semibold text-[#DFAF4B]">
                    {result ? formatRupees(result.total_price) : '₹0'}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 mt-5 pt-5 border-t border-[#FAF7F0]/12">
                  <div>
                    <div className="font-mono-tabular text-lg font-semibold text-[#FAF7F0]">
                      {result ? result.calories : 0}
                    </div>
                    <div className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#FAF7F0]/65">
                      KCAL
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-lg font-semibold text-[#DFAF4B]">
                      {result ? result.protein_g : 0}g
                    </div>
                    <div className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#FAF7F0]/65">
                      PROTEIN
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-lg font-semibold text-[#FAF7F0]">
                      {result ? result.carbs_g : 0}g
                    </div>
                    <div className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#FAF7F0]/65">
                      CARBS
                    </div>
                  </div>
                  <div>
                    <div className="font-mono-tabular text-lg font-semibold text-[#FAF7F0]">
                      {result ? result.fat_g : 0}g
                    </div>
                    <div className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#FAF7F0]/65">
                      FAT
                    </div>
                  </div>
                </div>
              </div>

              {/* Itemized Breakdown */}
              <div className="py-5 space-y-3 text-sm">
                {result ? (
                  <>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#FAF7F0]/90">
                        <span className="font-mono-tabular text-[11px] text-[#DFAF4B] mr-2">
                          BASE
                        </span>
                        {result.base.name}
                      </span>
                      <span className="font-mono-tabular text-[#FAF7F0]/80 shrink-0">
                        {formatRupees(result.base.price)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-[#FAF7F0]/90">
                        <span className="font-mono-tabular text-[11px] text-[#DFAF4B] mr-2">
                          PROT
                        </span>
                        {result.protein.name}
                      </span>
                      <span className="font-mono-tabular text-[#FAF7F0]/80 shrink-0">
                        {formatRupees(result.protein.price)}
                      </span>
                    </div>

                    {result.toppings.map((top) => (
                      <div key={top.id} className="flex justify-between gap-3">
                        <span className="text-[#FAF7F0]/85">
                          <span className="font-mono-tabular text-[11px] text-[#FAF7F0]/55 mr-2">
                            TOP
                          </span>
                          {top.name}
                        </span>
                        <span className="font-mono-tabular text-[#FAF7F0]/75 shrink-0">
                          +{formatRupees(top.price)}
                        </span>
                      </div>
                    ))}

                    {result.dressings.map((dr) => (
                      <div key={dr.id} className="flex justify-between gap-3">
                        <span className="text-[#FAF7F0]/85">
                          <span className="font-mono-tabular text-[11px] text-[#FAF7F0]/55 mr-2">
                            DRESS
                          </span>
                          {dr.name}
                        </span>
                        <span className="font-mono-tabular text-[#FAF7F0]/75 shrink-0">
                          +{formatRupees(dr.price)}
                        </span>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="text-xs font-mono-tabular text-[#FAF7F0]/70">
                    Calculating bowl totals...
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-[#FAF7F0]/15">
                <button
                  type="button"
                  disabled={!result || isCalculating}
                  onClick={handleAddOrder}
                  className="w-full py-3.5 px-5 bg-[#DFAF4B] hover:bg-[#E7BD64] disabled:opacity-60 text-[#09291E] font-mono-tabular text-xs font-semibold tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      ADDED TO ORDER BAG
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      ADD CUSTOM BOWL TO ORDER
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
