'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Product, ProductVariant } from '@/types/product';
import { ColourSwatches } from './ColourSwatches';
import { SmartImage } from './SmartImage';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/whatsapp';

interface QuickViewModalProps {
  product: Product | null;
  initialColorSlug?: string;
  onClose: () => void;
}

export function QuickViewModal({ product, initialColorSlug, onClose }: QuickViewModalProps) {
  const router = useRouter();
  const { addToCart } = useStore();
  const [selectedColorSlug, setSelectedColorSlug] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    const requested = product.variants.find(
      (v) => v.colorSlug === initialColorSlug && v.available
    );
    const firstAvailable =
      product.variants.find((v) => v.colorSlug === product.defaultVariantColor && v.available) ||
      product.variants.find((v) => v.available) ||
      product.variants[0];

    setSelectedColorSlug((requested || firstAvailable).colorSlug);
    setQuantity(1);
  }, [product, initialColorSlug]);

  if (!product) return null;

  const activeVariant: ProductVariant =
    product.variants.find((v) => v.colorSlug === selectedColorSlug) || product.variants[0];

  const handleBuyNow = () => {
    if (!activeVariant.available) return;
    addToCart(product, activeVariant, quantity, false);
    onClose();
    router.push('/checkout');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-700 transition-colors hover:bg-neutral-950 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Left Visual Stage */}
          <div className="relative flex min-h-[300px] items-center justify-center bg-neutral-50 p-8 sm:min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVariant.imageUrl}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="flex h-[320px] w-full items-center justify-center"
              >
                <SmartImage
                  src={activeVariant.imageUrl}
                  alt={`${product.name} - ${activeVariant.colorName}`}
                  width={activeVariant.width}
                  height={activeVariant.height}
                  sizes="(max-width: 768px) 90vw, 420px"
                  quality={85}
                  className="max-h-[320px] w-full object-contain"
                  fallbackLabel={product.name}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                {product.category}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-neutral-950">
                {product.name}
              </h3>
              <p className="mt-2 font-display text-xl font-semibold tabular-nums text-neutral-950">
                {formatINR(activeVariant.price)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {product.shortDescription}
              </p>

              <div className="mt-6 border-t border-neutral-100 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-neutral-500">
                    Colour
                  </span>
                  <span className="font-medium text-neutral-950">{activeVariant.colorName}</span>
                </div>
                <div className="mt-3">
                  <ColourSwatches
                    variants={product.variants}
                    selectedColorSlug={activeVariant.colorSlug}
                    onSelect={(variant) => setSelectedColorSlug(variant.colorSlug)}
                    size="lg"
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Quantity
                </span>
                <div className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-1 py-0.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2 text-neutral-600 hover:text-neutral-950"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-2 text-neutral-600 hover:text-neutral-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={!activeVariant.available}
                  onClick={() => {
                    addToCart(product, activeVariant, quantity, true);
                    onClose();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-950 bg-white py-3 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-950 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  disabled={!activeVariant.available}
                  onClick={handleBuyNow}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Buy Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <Link
                href={`/products/${product.slug}?color=${activeVariant.colorSlug}`}
                onClick={onClose}
                className="flex w-full items-center justify-center gap-1.5 py-2 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
              >
                View Full Product Details <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
