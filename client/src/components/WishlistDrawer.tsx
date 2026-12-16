'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/catalogue';
import { formatINR } from '@/lib/whatsapp';
import { SmartImage } from './SmartImage';

export function WishlistDrawer() {
  const { wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.slug));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
              <div>
                <h2 className="font-display text-base font-semibold tracking-tight text-neutral-950">
                  Saved Wishlist ({wishlist.length})
                </h2>
                <p className="text-xs text-neutral-500">Your curated favourites</p>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                    <Heart className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-base font-medium text-neutral-900">
                    No saved items yet
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-neutral-500">
                    Tap the heart icon on any product to bookmark it for later.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {savedProducts.map((product) => {
                    const defaultVariant =
                      product.variants.find((v) => v.colorSlug === product.defaultVariantColor) ||
                      product.variants[0];
                    return (
                      <div
                        key={product.slug}
                        className="flex items-center gap-4 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-3.5"
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => setIsWishlistOpen(false)}
                          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-neutral-200/70 bg-white p-2"
                        >
                          <SmartImage
                            src={defaultVariant.imageUrl}
                            alt={product.name}
                            width={defaultVariant.width}
                            height={defaultVariant.height}
                            sizes="80px"
                            quality={80}
                            className="h-full w-full object-contain"
                            fallbackLabel={product.name}
                          />
                        </Link>
                        <div className="flex-1">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setIsWishlistOpen(false)}
                            className="font-display text-sm font-semibold text-neutral-950 hover:underline"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-neutral-500">
                            {formatINR(defaultVariant.price)} · {product.variants.length}{' '}
                            {product.variants.length === 1 ? 'edition' : 'colours'}
                          </p>
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setIsWishlistOpen(false)}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 hover:underline"
                          >
                            Select Variant <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.slug, product.name)}
                          aria-label="Remove from wishlist"
                          className="rounded-full p-2 text-neutral-400 hover:bg-neutral-200/70 hover:text-neutral-900"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
