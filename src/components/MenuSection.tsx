import { useState } from 'react';
import { Plus } from 'lucide-react';
import { fetchMenuByCategory } from '../services/api';
import type { MenuCategory, MenuItem } from '../types/kitchen';
import { formatRupees } from '../utils/currency';
import { DishVisual } from './DishVisual';

interface MenuSectionProps {
  categories: MenuCategory[];
  initialItems: MenuItem[];
  onAddMenuItem: (item: MenuItem) => void;
}

export function MenuSection({
  categories,
  initialItems,
  onAddMenuItem,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'All'>('All');
  const [items, setItems] = useState<MenuItem[]>(initialItems);

  const displayedItems =
    items.length > 0
      ? items
      : activeCategory === 'All'
        ? initialItems
        : initialItems.filter((item) => item.category === activeCategory);

  const handleSelectCategory = async (category: MenuCategory | 'All') => {
    setActiveCategory(category);
    const immediate =
      category === 'All'
        ? initialItems
        : initialItems.filter((item) => item.category === category);
    setItems(immediate);

    try {
      const response = await fetchMenuByCategory(category);
      setItems(response.items);
    } catch {
      // Keep immediate filtered items
    }
  };

  const tabs: Array<MenuCategory | 'All'> = ['All', ...categories];

  return (
    <section
      id="menu"
      className="bg-[#FAF7F0] py-16 sm:py-24 border-b border-[#0F3D2E]/12"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#0F3D2E]/12">
          <div>
            <span className="font-mono-tabular text-xs tracking-[0.16em] text-[#4A6358]">
              ALL-DAY KITCHEN COUNTER
            </span>
            <h2
              className="mt-2 font-display font-semibold text-[#102820] tracking-[-0.02em] text-balance"
              style={{ fontSize: 'clamp(1.9rem, 3vw, 2.75rem)' }}
            >
              Full Kitchen Menu
            </h2>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-1.5 bg-[#F2ECE0] p-1.5 border border-[#0F3D2E]/12"
          >
            {tabs.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(cat)}
                  className={`px-3.5 py-2 font-mono-tabular text-xs tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0F3D2E] text-[#FAF7F0]'
                      : 'text-[#102820]/80 hover:text-[#0F3D2E] hover:bg-[#FAF7F0]/60'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {displayedItems.map((item) => (
            <article
              key={item.id}
              className="bg-[#FAF7F0] border border-[#0F3D2E]/14 flex flex-col justify-between hover:-translate-y-0.5 hover:border-[#0F3D2E]/35 transition-all duration-200"
            >
              <div>
                {item.image_url && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#0F3D2E]/10 bg-[#EDE5D4]">
                    <DishVisual
                      src={item.image_url}
                      alt={item.name}
                      fallbackTag={item.category}
                      className="w-full h-full"
                    />
                  </div>
                )}

                <div className="p-6">
                  <div className="flex items-center justify-between gap-3 text-[11px] font-mono-tabular tracking-[0.12em] text-[#4A6358]">
                    <span>{item.category.toUpperCase()}</span>
                    <span>
                      {item.calories} KCAL · {item.protein_g}G PROTEIN
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-[#102820] leading-snug">
                      {item.name}
                    </h3>
                    <span className="font-mono-tabular text-base font-semibold text-[#0F3D2E] shrink-0">
                      {formatRupees(item.price)}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#102820]/75">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#0F3D2E]/10 flex items-center justify-between gap-4">
                <span className="font-mono-tabular text-[11px] text-[#4A6358] truncate">
                  {item.dietary.join(' · ')}
                </span>

                <button
                  type="button"
                  onClick={() => onAddMenuItem(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0F3D2E] text-[#FAF7F0] hover:bg-[#175540] font-mono-tabular text-[11px] font-medium tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  ADD
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
