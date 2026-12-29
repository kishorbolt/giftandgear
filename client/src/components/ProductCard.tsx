'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Flame, Heart, Plus, Zap } from 'lucide-react';
import { Product, ProductVariant } from '@/types/product';
import { ColourSwatches } from './ColourSwatches';
import { SmartImage } from './SmartImage';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/whatsapp';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product, colorSlug: string) => void;
  index?: number;
}

export const ProductCard = React.memo(function ProductCard({
  product,
  onQuickView,
  index = 0,
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const initialVariant =
    product.variants.find((v) => v.colorSlug === product.defaultVariantColor) ||
    product.variants.find((v) => v.available) ||
    product.variants[0];

  const [selectedColorSlug, setSelectedColorSlug] = useState(initialVariant.colorSlug);
  const activeVariant: ProductVariant =
    product.variants.find((v) => v.colorSlug === selectedColorSlug) || initialVariant;

  const wishlisted = isWishlisted(product.slug);
  const productHref =
    activeVariant.colorSlug !== 'standard'
      ? `/products/${product.slug}?color=${encodeURIComponent(activeVariant.colorSlug)}`
      : `/products/${product.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.03, 0.2) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_40px_rgba(10,10,10,0.06)] sm:rounded-3xl"
    >
      {/* Image Presentation Frame */}
      <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-b from-white to-neutral-50/70 p-3 sm:aspect-[4/5] sm:p-5">
        <Link href={productHref} className="flex h-full w-full items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeVariant.imageUrl}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="flex h-full w-full items-center justify-center"
            >
              <SmartImage
                src={activeVariant.imageUrl}
                alt={`${product.name}${activeVariant.colorName !== 'Standard' ? ` ${activeVariant.colorName}` : ''} – ${product.category} at GIFT AND GEAR Nellimoodu`}
                width={activeVariant.width}
                height={activeVariant.height}
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 46vw, 23vw"
                quality={85}
                className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                fallbackLabel={product.name}
              />
            </motion.div>
          </AnimatePresence>
        </Link>

        {/* Top Badges & Wishlist */}
        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-1.5 sm:inset-x-4 sm:top-4 sm:gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-1 sm:gap-1.5">
            {!activeVariant.available ? (
              <span className="inline-flex items-center rounded-full border border-neutral-800 bg-neutral-900/95 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white shadow-sm sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                OUT OF STOCK
              </span>
            ) : (
              <>
                {product.isFastMoving && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white shadow-sm shadow-amber-600/25 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                    <Zap className="h-2.5 w-2.5 fill-current sm:h-3 sm:w-3" />
                    FAST MOVING
                  </span>
                )}
                {product.isHotSale && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white shadow-sm shadow-red-600/25 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                    <Flame className="h-2.5 w-2.5 fill-current sm:h-3 sm:w-3" />
                    HOT SALE
                  </span>
                )}
              </>
            )}
            <span
              className={`${
                !activeVariant.available || product.isHotSale || product.isFastMoving
                  ? 'hidden sm:inline-flex'
                  : 'inline-flex'
              } max-w-[82px] truncate rounded-full border border-neutral-200/80 bg-white/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-neutral-600 backdrop-blur-xs sm:max-w-none sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]`}
            >
              {product.variants.length > 1 ? `${product.variants.length} Colours` : product.category}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.slug, product.name);
            }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`pointer-events-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all sm:h-9 sm:w-9 ${
              wishlisted
                ? 'border-neutral-950 bg-neutral-950 text-white'
                : 'border-neutral-200/90 bg-white/90 text-neutral-700 hover:border-neutral-950 hover:text-neutral-950'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Floating Quick View Pill */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2 flex justify-center sm:inset-x-4 sm:bottom-3 sm:translate-y-2 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product, activeVariant.colorSlug);
            }}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-neutral-900 shadow-sm backdrop-blur-md transition-colors hover:bg-neutral-950 hover:text-white sm:gap-1.5 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.14em]"
          >
            <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info Body */}
      <div className="flex flex-1 flex-col justify-between border-t border-neutral-100 p-3 sm:p-5">
        <div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
            <div className="min-w-0">
              <p className="truncate text-[9px] font-semibold uppercase tracking-[0.12em] text-neutral-400 sm:text-[10px] sm:tracking-[0.16em]">
                {product.category}
              </p>
              <Link
                href={productHref}
                className="mt-0.5 line-clamp-2 min-h-[2.25rem] font-display text-[13px] font-semibold leading-snug tracking-tight text-neutral-950 transition-colors hover:text-neutral-600 sm:mt-1 sm:line-clamp-none sm:min-h-0 sm:text-base sm:leading-normal"
              >
                {product.name}
              </Link>
            </div>
            <p className="shrink-0 font-display text-sm font-semibold tabular-nums text-neutral-950 sm:text-base">
              {formatINR(activeVariant.price)}
            </p>
          </div>

          {product.packInfo ? (
            <div className="mt-2.5 flex items-center justify-between gap-1.5 sm:mt-3.5 sm:gap-2">
              <span className="truncate rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[10px] font-medium text-neutral-700 sm:px-2.5 sm:text-[11px]">
                {product.packInfo}
              </span>
              {product.galleryImages && product.galleryImages.length > 1 && (
                <span className="shrink-0 text-[10px] font-medium text-neutral-400 sm:text-[11px]">
                  {product.galleryImages.length} Designs
                </span>
              )}
            </div>
          ) : (
            <div className="mt-2.5 flex items-center justify-between gap-1.5 sm:mt-3.5 sm:gap-2">
              <ColourSwatches
                variants={product.variants}
                selectedColorSlug={activeVariant.colorSlug}
                onSelect={(variant) => setSelectedColorSlug(variant.colorSlug)}
                size="sm"
              />
              <span className="truncate text-[10px] font-medium text-neutral-500 sm:text-[11px]">
                {activeVariant.colorName}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          disabled={!activeVariant.available}
          onClick={() => addToCart(product, activeVariant, 1, false)}
          className="mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-full bg-neutral-950 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-neutral-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500 sm:mt-5 sm:gap-2 sm:py-2.5 sm:text-xs sm:tracking-[0.14em]"
        >
          {activeVariant.available ? (
            <>
              <Plus className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              Add to Cart
            </>
          ) : (
            'Out of Stock'
          )}
        </button>
      </div>
    </motion.article>
  );
});
