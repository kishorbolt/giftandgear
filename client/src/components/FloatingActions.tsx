'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Gift, PackagePlus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/catalogue';
import { ColourSwatches } from './ColourSwatches';
import { SmartImage } from './SmartImage';
import { formatINR } from '@/lib/whatsapp';

export function FloatingActions() {
  const {
    isHamperOpen,
    setIsHamperOpen,
    isGiftFinderOpen,
    setIsGiftFinderOpen,
    addToCart,
    setIsCartOpen,
  } = useStore();

  // Build a Hamper state: map of productSlug -> selected colorSlug
  const [hamperSelection, setHamperSelection] = useState<Record<string, string>>({});

  // Find a Gift quiz state
  const [occasionFilter, setOccasionFilter] = useState<'all' | 'motorsport' | 'keepsake' | 'decor'>(
    'all'
  );
  const [budgetFilter, setBudgetFilter] = useState<'all' | 'under500' | 'under2000' | 'luxury'>(
    'all'
  );

  const hamperItems = useMemo(() => {
    return Object.entries(hamperSelection)
      .map(([slug, colorSlug]) => {
        const product = PRODUCTS.find((p) => p.slug === slug);
        if (!product) return null;
        const variant =
          product.variants.find((v) => v.colorSlug === colorSlug) || product.variants[0];
        return { product, variant };
      })
      .filter(Boolean) as Array<{
      product: (typeof PRODUCTS)[number];
      variant: (typeof PRODUCTS)[number]['variants'][number];
    }>;
  }, [hamperSelection]);

  const hamperTotal = useMemo(
    () => hamperItems.reduce((sum, item) => sum + item.variant.price, 0),
    [hamperItems]
  );

  const toggleHamperProduct = (slug: string, defaultColor: string) => {
    setHamperSelection((prev) => {
      const copy = { ...prev };
      if (copy[slug]) {
        delete copy[slug];
      } else {
        copy[slug] = defaultColor;
      }
      return copy;
    });
  };

  const handleAddHamperToCart = () => {
    if (hamperItems.length === 0) return;
    for (const { product, variant } of hamperItems) {
      addToCart(product, variant, 1, false);
    }
    setHamperSelection({});
    setIsHamperOpen(false);
    setIsCartOpen(true);
  };

  const recommendedGifts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (
        occasionFilter === 'motorsport' &&
        p.category !== 'Diecast Cars' &&
        p.category !== 'RC Cars' &&
        p.category !== 'Scale Bikes'
      ) {
        return false;
      }
      if (
        occasionFilter === 'keepsake' &&
        p.category !== 'Dolls & Plush' &&
        p.category !== 'Gifts & Decor'
      ) {
        return false;
      }
      if (
        occasionFilter === 'decor' &&
        p.category !== 'Wall Frames' &&
        p.category !== 'Gifts & Decor'
      ) {
        return false;
      }

      if (budgetFilter === 'under500' && p.basePrice > 500) return false;
      if (budgetFilter === 'under2000' && (p.basePrice <= 500 || p.basePrice > 2000)) return false;
      if (budgetFilter === 'luxury' && p.basePrice <= 2000) return false;

      return true;
    });
  }, [occasionFilter, budgetFilter]);

  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-20 right-4 z-30 flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => setIsGiftFinderOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/95 px-4 py-2.5 text-xs font-semibold text-neutral-950 shadow-lg backdrop-blur-md transition-colors hover:border-neutral-950"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Find a Gift
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => setIsHamperOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2.5 text-xs font-semibold text-white shadow-xl transition-colors hover:bg-neutral-800"
        >
          <PackagePlus className="h-3.5 w-3.5" />
          Build a Hamper
        </motion.button>
      </div>

      {/* Build a Hamper Modal */}
      <AnimatePresence>
        {isHamperOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHamperOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    Custom Curation
                  </p>
                  <h3 className="font-display text-xl font-semibold text-neutral-950">
                    Build Your Gift Hamper
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsHamperOpen(false)}
                  aria-label="Close hamper builder"
                  className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <p className="text-sm text-neutral-600">
                  Select any combination of collectibles and choose each item&apos;s colour finish
                  to bundle into your custom gift hamper.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {PRODUCTS.map((product) => {
                    const selectedColor = hamperSelection[product.slug];
                    const isSelected = Boolean(selectedColor);
                    const activeVariant =
                      product.variants.find((v) => v.colorSlug === selectedColor) ||
                      product.variants.find((v) => v.colorSlug === product.defaultVariantColor) ||
                      product.variants[0];

                    return (
                      <div
                        key={product.slug}
                        className={`flex gap-3.5 rounded-2xl border p-3.5 transition-all ${
                          isSelected
                            ? 'border-neutral-950 bg-neutral-50'
                            : 'border-neutral-200 bg-white'
                        }`}
                      >
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white p-1.5">
                          <SmartImage
                            src={activeVariant.imageUrl}
                            alt={product.name}
                            width={activeVariant.width}
                            height={activeVariant.height}
                            sizes="80px"
                            quality={75}
                            className="h-full w-full object-contain"
                            fallbackLabel={product.name}
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-sm font-semibold text-neutral-950">
                                {product.name}
                              </p>
                              <p className="text-xs font-medium text-neutral-600">
                                {formatINR(activeVariant.price)} · {activeVariant.colorName}
                              </p>
                            </div>

                            <button
                              type="button"
                              disabled={!activeVariant.available && !isSelected}
                              onClick={() => {
                                if (!activeVariant.available && !isSelected) return;
                                toggleHamperProduct(product.slug, activeVariant.colorSlug);
                              }}
                              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                                isSelected
                                  ? 'border-neutral-950 bg-neutral-950 text-white'
                                  : !activeVariant.available
                                    ? 'cursor-not-allowed border-neutral-200 bg-neutral-100 text-neutral-300'
                                    : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-950'
                              }`}
                              aria-label={
                                !activeVariant.available
                                  ? 'Out of stock'
                                  : isSelected
                                    ? 'Remove from hamper'
                                    : 'Add to hamper'
                              }
                            >
                              {isSelected ? (
                                <Check className="h-3.5 w-3.5" />
                              ) : (
                                <Plus className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>

                          <div className="mt-2">
                            <ColourSwatches
                              variants={product.variants}
                              selectedColorSlug={activeVariant.colorSlug}
                              onSelect={(variant) =>
                                setHamperSelection((prev) => ({
                                  ...prev,
                                  [product.slug]: variant.colorSlug,
                                }))
                              }
                              size="sm"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 bg-neutral-50/70 px-6 py-4">
                <div>
                  <p className="text-xs text-neutral-500">
                    {hamperItems.length} {hamperItems.length === 1 ? 'item' : 'items'} selected
                  </p>
                  <p className="font-display text-lg font-semibold text-neutral-950">
                    Hamper Subtotal: {formatINR(hamperTotal)}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={hamperItems.length === 0}
                  onClick={handleAddHamperToCart}
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add Hamper to Bag
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Find a Gift Modal */}
      <AnimatePresence>
        {isGiftFinderOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsGiftFinderOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <Gift className="h-5 w-5 text-neutral-950" />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-neutral-950">
                      Find the Perfect Gift
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Filter by style and budget to get instant picks
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsGiftFinderOpen(false)}
                  aria-label="Close gift finder"
                  className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                      Recipient Interest
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        { id: 'all', label: 'Any Style' },
                        { id: 'motorsport', label: 'Car Lover' },
                        { id: 'keepsake', label: 'Cute Keepsake' },
                        { id: 'decor', label: 'Wall Art' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setOccasionFilter(
                              opt.id as 'all' | 'motorsport' | 'keepsake' | 'decor'
                            )
                          }
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            occasionFilter === opt.id
                              ? 'bg-neutral-950 text-white'
                              : 'border border-neutral-200 text-neutral-700 hover:border-neutral-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                      Budget Range
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        { id: 'all', label: 'All Budgets' },
                        { id: 'under500', label: 'Under ₹500' },
                        { id: 'under2000', label: '₹501 – ₹2,000' },
                        { id: 'luxury', label: 'Signature ₹2,000+' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setBudgetFilter(
                              opt.id as 'all' | 'under500' | 'under2000' | 'luxury'
                            )
                          }
                          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            budgetFilter === opt.id
                              ? 'bg-neutral-950 text-white'
                              : 'border border-neutral-200 text-neutral-700 hover:border-neutral-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {recommendedGifts.length === 0 ? (
                    <p className="col-span-full py-10 text-center text-sm text-neutral-500">
                      No exact match for that filter combination—try selecting All Budgets.
                    </p>
                  ) : (
                    recommendedGifts.map((product) => {
                      const def =
                        product.variants.find(
                          (v) => v.colorSlug === product.defaultVariantColor && v.available
                        ) ||
                        product.variants.find((v) => v.available) ||
                        product.variants[0];
                      return (
                        <div
                          key={product.slug}
                          className="flex items-center gap-3.5 rounded-2xl border border-neutral-200 p-3.5"
                        >
                          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-neutral-50 p-2">
                            <SmartImage
                              src={def.imageUrl}
                              alt={product.name}
                              width={def.width}
                              height={def.height}
                              sizes="80px"
                              quality={75}
                              className="h-full w-full object-contain"
                              fallbackLabel={product.name}
                            />
                          </div>
                          <div className="flex-1">
                            <p className="font-display text-sm font-semibold text-neutral-950">
                              {product.name}
                            </p>
                            <p className="text-xs text-neutral-500">
                              {formatINR(def.price)} · {product.variants.length}{' '}
                              {product.variants.length === 1 ? 'edition' : 'colours'}
                            </p>
                            <div className="mt-2.5 flex items-center gap-2">
                              <button
                                type="button"
                                disabled={!def.available}
                                onClick={() => addToCart(product, def, 1, false)}
                                className="rounded-full bg-neutral-950 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-500"
                              >
                                {def.available ? 'Add to Bag' : 'Out of Stock'}
                              </button>
                              <Link
                                href={`/products/${product.slug}`}
                                onClick={() => setIsGiftFinderOpen(false)}
                                className="text-[11px] font-semibold text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
                              >
                                Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
