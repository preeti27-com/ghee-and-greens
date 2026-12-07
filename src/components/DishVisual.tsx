import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DishVisualProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackTag?: string;
}

export function DishVisual({
  src,
  alt,
  className = '',
  fallbackTag = 'Ghee & Greens',
}: DishVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EDE5D4] text-[#0F3D2E] p-6 text-center ${className}`}
      >
        <Utensils className="w-7 h-7 mb-2 text-[#C89B3C]" aria-hidden="true" />
        <span className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#4A6358]">
          {fallbackTag}
        </span>
        <span className="font-display text-sm font-medium mt-1 text-[#102820]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
