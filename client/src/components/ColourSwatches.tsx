'use client';

import React from 'react';
import { ProductVariant } from '@/types/product';

interface ColourSwatchesProps {
  variants: ProductVariant[];
  selectedColorSlug: string;
  onSelect: (variant: ProductVariant) => void;
  size?: 'sm' | 'lg';
}

function getSwatchBackground(variant: ProductVariant): string {
  const lower = variant.colorName.toLowerCase();
  if (lower === 'black & green') {
    return 'linear-gradient(135deg, #141414 50%, #16A34A 50%)';
  }
  if (lower === 'red & gold') {
    return 'linear-gradient(135deg, #DC2626 50%, #D97706 50%)';
  }
  return variant.colorHex;
}

export function ColourSwatches({
  variants,
  selectedColorSlug,
  onSelect,
  size = 'sm',
}: ColourSwatchesProps) {
  const dimensions = size === 'lg' ? 'h-8 w-8' : 'h-4 w-4 sm:h-5 sm:w-5';
  const ringOffset = size === 'lg' ? 'ring-offset-[3px]' : 'ring-offset-1 sm:ring-offset-2';
  const gap = size === 'lg' ? 'gap-2.5' : 'gap-1.5 sm:gap-2.5';

  return (
    <div className={`flex flex-wrap items-center ${gap}`} role="radiogroup" aria-label="Colour variants">
      {variants.map((variant) => {
        const isSelected = variant.colorSlug === selectedColorSlug;
        const isLight =
          variant.colorHex.toUpperCase() === '#FAFAFA' ||
          variant.colorHex.toUpperCase() === '#FFFFFF' ||
          variant.colorHex.toUpperCase() === '#CBD5E1';

        return (
          <button
            key={variant.colorSlug}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={`${variant.colorName}${variant.available ? '' : ' (Out of Stock)'}`}
            title={variant.available ? variant.colorName : `${variant.colorName} (Out of Stock)`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSelect(variant);
            }}
            style={{ background: getSwatchBackground(variant) }}
            className={`relative cursor-pointer rounded-full transition-all duration-200 ${dimensions} ${
              isLight ? 'border border-neutral-300' : 'border border-black/10'
            } ${
              !variant.available
                ? isSelected
                  ? `opacity-60 ring-2 ring-neutral-950 ${ringOffset} scale-105`
                  : 'opacity-45 hover:opacity-75'
                : isSelected
                  ? `ring-2 ring-neutral-950 ${ringOffset} scale-105`
                  : 'hover:scale-110 hover:ring-1 hover:ring-neutral-400 hover:ring-offset-1'
            }`}
          >
            {!variant.available && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <span className="h-[1.5px] w-[115%] rotate-45 bg-neutral-700" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
