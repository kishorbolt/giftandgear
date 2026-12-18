'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Flame, Heart, Plus } from 'lucide-react';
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
    product.variants.find((v) => v.colorSlug === product.defaultVariantColor && v.available) ||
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
      className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_40px_rgba(10,10,10,0.06)]"
    >
      {/* Image Presentation Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-white to-neutral-50/70 p-5">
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
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                quality={85}
                className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                fallbackLabel={product.name}
              />
            </motion.div>
          </AnimatePresence>
        </Link>

        {/* Top Badges & Wishlist */}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.isHotSale && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-sm shadow-red-600/25">
                <Flame className="h-3 w-3 fill-current" />
                HOT SALE
              </span>
            )}
            <span className="rounded-full border border-neutral-200/80 bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-600 backdrop-blur-xs">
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
            className={`pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
              wishlisted
                ? 'border-neutral-950 bg-neutral-950 text-white'
                : 'border-neutral-200/90 bg-white/90 text-neutral-700 hover:border-neutral-950 hover:text-neutral-950'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Floating Quick View Pill */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-center sm:translate-y-2 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product, activeVariant.colorSlug);
            }}
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-900 shadow-sm backdrop-blur-md transition-colors hover:bg-neutral-950 hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info Body */}
      <div className="flex flex-1 flex-col justify-between border-t border-neutral-100 p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                {product.category}
              </p>
              <Link
                href={productHref}
                className="mt-1 block font-display text-base font-semibold tracking-tight text-neutral-950 transition-colors hover:text-neutral-600"
              >
                {product.name}
              </Link>
            </div>
            <p className="font-display text-base font-semibold tabular-nums text-neutral-950">
              {formatINR(activeVariant.price)}
            </p>
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2">
            <ColourSwatches
              variants={product.variants}
              selectedColorSlug={activeVariant.colorSlug}
              onSelect={(variant) => setSelectedColorSlug(variant.colorSlug)}
              size="sm"
            />
            <span className="text-[11px] font-medium text-neutral-500">
              {activeVariant.colorName}
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={!activeVariant.available}
          onClick={() => addToCart(product, activeVariant, 1, false)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-neutral-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" />
          Add to Cart
        </button>
      </div>
    </motion.article>
  );
});
