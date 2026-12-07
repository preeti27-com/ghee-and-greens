import { useState } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types/kitchen';
import { formatRupees } from '../utils/currency';

interface OrderDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function OrderDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  onJumpToSection,
}: OrderDrawerProps) {
  const [pickupName, setPickupName] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  if (!isOpen) {
    return null;
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const totalProtein = items.reduce(
    (sum, item) => sum + item.protein_g * item.quantity,
    0,
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const code = `GG-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrderId(code);
    onClearBag();
  };

  const handleClose = () => {
    setConfirmedOrderId(null);
    onClose();
  };

  const handleNavigateFromDrawer = (sectionId: string) => {
    handleClose();
    window.setTimeout(() => onJumpToSection(sectionId), 60);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#09291E]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Pickup order bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-md bg-[#FAF7F0] text-[#102820] h-full flex flex-col border-l border-[#0F3D2E]/20 shadow-2xl">
        <div className="px-6 py-5 border-b border-[#0F3D2E]/12 flex items-center justify-between gap-4">
          <div>
            <span className="font-mono-tabular text-[11px] tracking-[0.15em] text-[#4A6358]">
              COUNTER PICKUP · GHEE &amp; GREENS
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#102820]">
              Your Order Bag
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order drawer"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#0F3D2E]/20 text-[#102820] hover:bg-[#F2ECE0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrderId ? (
            <div className="bg-[#0F3D2E] text-[#FAF7F0] p-6 border border-[#0F3D2E]">
              <CheckCircle2 className="w-8 h-8 text-[#DFAF4B] mb-3" aria-hidden="true" />
              <div className="font-mono-tabular text-xs tracking-[0.14em] text-[#DFAF4B]">
                ORDER #{confirmedOrderId} CONFIRMED
              </div>
              <h3 className="font-display text-2xl font-semibold mt-2">
                Fired on the Tandoor
              </h3>
              <p className="mt-2 text-sm text-[#FAF7F0]/80 leading-relaxed">
                {pickupName.trim()
                  ? `Thank you, ${pickupName.trim()}. `
                  : 'Thank you. '}
                Your bowls are being prepared fresh at our counter and will be
                ready for pickup in approximately 12 minutes.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full py-3 bg-[#DFAF4B] text-[#09291E] font-mono-tabular text-xs font-semibold tracking-[0.14em] cursor-pointer"
              >
                DONE
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-[#0F3D2E]/20 p-6">
              <p className="font-display text-xl text-[#102820]">
                Your bowl bag is empty
              </p>
              <p className="mt-2 text-sm text-[#4A6358]">
                Customize a bowl from scratch or choose any dish from our full
                kitchen menu.
              </p>
              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => handleNavigateFromDrawer('build')}
                  className="w-full py-3 px-4 bg-[#0F3D2E] text-[#FAF7F0] hover:bg-[#175540] font-mono-tabular text-xs tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  BUILD YOUR OWN BOWL
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateFromDrawer('menu')}
                  className="w-full py-3 px-4 border border-[#0F3D2E]/25 text-[#0F3D2E] hover:bg-[#F2ECE0] font-mono-tabular text-xs tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  EXPLORE FULL MENU
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-[#0F3D2E]/12">
              {items.map((item) => (
                <div key={item.key} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-semibold text-[#102820]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#4A6358] mt-0.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                      <div className="mt-1.5 font-mono-tabular text-[11px] text-[#4A6358]">
                        {item.calories * item.quantity} kcal ·{' '}
                        {item.protein_g * item.quantity}g protein
                      </div>
                    </div>

                    <div className="font-mono-tabular text-sm font-semibold text-[#0F3D2E] shrink-0">
                      {formatRupees(item.price * item.quantity)}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#0F3D2E]/20">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F2ECE0] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-mono-tabular text-xs font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => onUpdateQty(item.key, 1)}
                        className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F2ECE0] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemoveItem(item.key)}
                      className="text-xs font-mono-tabular text-[#4A6358] hover:text-[#102820] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      REMOVE
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !confirmedOrderId && (
          <form
            onSubmit={handleCheckout}
            className="px-6 py-5 border-t border-[#0F3D2E]/15 bg-[#F2ECE0] space-y-4"
          >
            <div className="flex items-baseline justify-between text-xs font-mono-tabular text-[#4A6358]">
              <span>TOTAL PROTEIN</span>
              <span className="text-[#0F3D2E] font-semibold">
                {totalProtein}g
              </span>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="font-mono-tabular text-xs tracking-[0.12em] text-[#4A6358]">
                PICKUP SUBTOTAL
              </span>
              <span className="font-mono-tabular text-2xl font-semibold text-[#0F3D2E]">
                {formatRupees(subtotal)}
              </span>
            </div>

            <div>
              <label
                htmlFor="pickup-name"
                className="block font-mono-tabular text-[11px] tracking-[0.12em] text-[#4A6358] mb-1.5"
              >
                NAME FOR PICKUP COUNTER
              </label>
              <input
                id="pickup-name"
                type="text"
                value={pickupName}
                onChange={(e) => setPickupName(e.target.value)}
                placeholder="e.g. Aarav"
                maxLength={48}
                className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#0F3D2E]/20 text-sm text-[#102820] focus:outline-none focus:border-[#0F3D2E]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#0F3D2E] hover:bg-[#175540] text-[#FAF7F0] font-mono-tabular text-xs font-semibold tracking-[0.14em] transition-colors cursor-pointer"
            >
              PLACE PICKUP ORDER · READY IN ~12 MIN
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
