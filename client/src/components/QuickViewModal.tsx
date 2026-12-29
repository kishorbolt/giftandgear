'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Flame, Minus, Plus, ShoppingBag, X, Zap } from 'lucide-react';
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
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const pushedHistoryRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Sync initial selected colour & quantity whenever product opens or changes
  useEffect(() => {
    if (!product) {
      setSelectedColorSlug('');
      setSelectedGalleryIdx(0);
      setQuantity(1);
      return;
    }
    const requested = product.variants.find((v) => v.colorSlug === initialColorSlug);
    const firstAvailable =
      product.variants.find((v) => v.colorSlug === product.defaultVariantColor) ||
      product.variants.find((v) => v.available) ||
      product.variants[0];

    setSelectedColorSlug((requested || firstAvailable).colorSlug);
    setSelectedGalleryIdx(0);
    setQuantity(1);
  }, [product, initialColorSlug]);

  // Dismiss modal while keeping browser history clean (without racing forward navigation)
  const dismissModal = useCallback(() => {
    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false;
      window.history.back();
    }
    onCloseRef.current();
  }, []);

  // Close modal immediately when navigating to another page (/checkout or /products/[slug])
  const closeForNavigation = useCallback(() => {
    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false;
      try {
        const nextState = { ...(window.history.state || {}) };
        delete nextState.__quickViewModal;
        window.history.replaceState(nextState, '');
      } catch {
        // Ignore history errors
      }
    }
    onCloseRef.current();
  }, []);

  // Lock background scroll, restore exact scroll position, handle Escape & Android back button
  useEffect(() => {
    if (!product) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const html = document.documentElement;

    const prevBodyStyle = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
    };
    const prevHtmlOverflow = html.style.overflow;

    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    html.style.overflow = 'hidden';

    try {
      window.history.pushState({ ...(window.history.state || {}), __quickViewModal: true }, '');
      pushedHistoryRef.current = true;
    } catch {
      pushedHistoryRef.current = false;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dismissModal();
      }
    };

    const handlePopState = () => {
      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);

      body.style.overflow = prevBodyStyle.overflow;
      body.style.position = prevBodyStyle.position;
      body.style.top = prevBodyStyle.top;
      body.style.left = prevBodyStyle.left;
      body.style.right = prevBodyStyle.right;
      body.style.width = prevBodyStyle.width;
      html.style.overflow = prevHtmlOverflow;

      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });

      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        try {
          const nextState = { ...(window.history.state || {}) };
          delete nextState.__quickViewModal;
          window.history.replaceState(nextState, '');
        } catch {
          // Ignore
        }
      }
    };
  }, [product, dismissModal]);

  const activeVariant: ProductVariant | null = product
    ? product.variants.find((v) => v.colorSlug === selectedColorSlug) || product.variants[0]
    : null;

  const galleryList = product?.galleryImages && product.galleryImages.length > 0
    ? product.galleryImages
    : null;
  const activeMedia = galleryList
    ? galleryList[selectedGalleryIdx] || galleryList[0]
    : activeVariant;

  const productDetailHref =
    product && activeVariant
      ? activeVariant.colorSlug !== 'standard'
        ? `/products/${product.slug}?color=${encodeURIComponent(activeVariant.colorSlug)}`
        : `/products/${product.slug}`
      : '/';

  const handleAddToCart = () => {
    if (!product || !activeVariant || !activeVariant.available) return;
    addToCart(product, activeVariant, quantity, true);
    closeForNavigation();
  };

  const handleBookNow = () => {
    if (!product || !activeVariant || !activeVariant.available) return;
    addToCart(product, activeVariant, quantity, false);
    closeForNavigation();
    router.push('/checkout');
  };

  return (
    <AnimatePresence>
      {product && activeVariant && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.name}`}
          className="fixed inset-0 z-[60] flex items-end justify-center md:items-center md:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismissModal}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          {/* Responsive Modal: Full-screen scrollable sheet on mobile (<768px), centered 2-col card on desktop (md+) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-[100dvh] w-full max-w-full flex-col overflow-hidden bg-white md:grid md:h-auto md:max-h-[90dvh] md:max-w-4xl md:grid-cols-2 md:rounded-3xl md:shadow-2xl"
          >
            {/* Mobile Fixed Top Header Bar (Close X always reachable even when scrolled) */}
            <div className="flex shrink-0 items-center justify-between border-b border-neutral-100 bg-white px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:hidden">
              <div className="flex min-w-0 items-center gap-2 pr-3">
                <span className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  {product.category}
                </span>
                {!activeVariant.available ? (
                  <span className="inline-flex shrink-0 items-center rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    OUT OF STOCK
                  </span>
                ) : (
                  <>
                    {product.isFastMoving && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        <Zap className="h-2.5 w-2.5 fill-current" />
                        FAST MOVING
                      </span>
                    )}
                    {product.isHotSale && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        <Flame className="h-2.5 w-2.5 fill-current" />
                        HOT SALE
                      </span>
                    )}
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={dismissModal}
                aria-label="Close quick view"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-900 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Desktop Floating Close Button (Preserved Desktop Design) */}
            <button
              type="button"
              onClick={dismissModal}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-20 hidden h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white/90 text-neutral-700 transition-colors hover:bg-neutral-950 hover:text-white md:flex"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Mobile Scrollable Body + Desktop 2-Column Layout */}
            <div
              style={{ WebkitOverflowScrolling: 'touch' }}
              className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain md:contents"
            >
              {/* Left Visual Stage */}
              <div className="relative flex min-h-[220px] items-center justify-center bg-neutral-50 p-5 sm:min-h-[280px] md:min-h-[420px] md:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMedia?.imageUrl || activeVariant.imageUrl}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-[210px] w-full items-center justify-center sm:h-[260px] md:h-[320px]"
                  >
                    <SmartImage
                      src={activeMedia?.imageUrl || activeVariant.imageUrl}
                      alt={`${product.name} - ${activeVariant.colorName}`}
                      width={activeMedia?.width || activeVariant.width}
                      height={activeMedia?.height || activeVariant.height}
                      sizes="(max-width: 768px) 90vw, 420px"
                      quality={85}
                      className="max-h-full w-full object-contain"
                      fallbackLabel={product.name}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Info */}
              <div className="flex flex-col justify-between p-5 pb-6 sm:p-6 md:max-h-[90dvh] md:overflow-y-auto md:p-8">
                <div>
                  <div className="hidden items-center gap-2 md:flex">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      {product.category}
                    </p>
                    {!activeVariant.available ? (
                      <span className="inline-flex items-center rounded-full bg-neutral-900 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                        OUT OF STOCK
                      </span>
                    ) : (
                      <>
                        {product.isFastMoving && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                            <Zap className="h-3 w-3 fill-current" />
                            FAST MOVING
                          </span>
                        )}
                        {product.isHotSale && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                            <Flame className="h-3 w-3 fill-current" />
                            HOT SALE
                          </span>
                        )}
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl md:mt-1.5">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 font-display text-xl font-semibold tabular-nums text-neutral-950 md:mt-2">
                    {formatINR(activeVariant.price)}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 md:mt-3">
                    {product.shortDescription}
                  </p>

                  <div className="mt-5 border-t border-neutral-100 pt-4 md:mt-6 md:pt-5">
                    {product.packInfo ? (
                      <>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold uppercase tracking-[0.14em] text-neutral-500">
                            Pack
                          </span>
                          <span className="font-semibold text-neutral-950">
                            {product.packInfo}
                          </span>
                        </div>
                        {galleryList && galleryList.length > 1 && (
                          <div className="mt-3 grid grid-cols-4 gap-2">
                            {galleryList.map((item, idx) => (
                              <button
                                key={item.imageUrl}
                                type="button"
                                onClick={() => setSelectedGalleryIdx(idx)}
                                className={`flex h-12 items-center justify-center rounded-xl border bg-white p-1 transition-all ${
                                  selectedGalleryIdx === idx
                                    ? 'border-neutral-950 ring-1 ring-neutral-950'
                                    : 'border-neutral-200 hover:border-neutral-400'
                                }`}
                              >
                                <SmartImage
                                  src={item.imageUrl}
                                  alt={`${product.name} ${item.label}`}
                                  width={item.width}
                                  height={item.height}
                                  sizes="64px"
                                  quality={75}
                                  className="h-full w-full object-contain"
                                  fallbackLabel={item.label}
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold uppercase tracking-[0.14em] text-neutral-500">
                            Colour
                          </span>
                          <span className="font-medium text-neutral-950">
                            {activeVariant.colorName}
                          </span>
                        </div>
                        <div className="mt-3">
                          <ColourSwatches
                            variants={product.variants}
                            selectedColorSlug={activeVariant.colorSlug}
                            onSelect={(variant) => setSelectedColorSlug(variant.colorSlug)}
                            size="lg"
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 md:justify-start">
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

                  <Link
                    href={productDetailHref}
                    onClick={closeForNavigation}
                    className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-neutral-200 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950 md:hidden"
                  >
                    View Full Product Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Desktop Action Buttons (Preserved) */}
                <div className="mt-7 hidden space-y-2.5 md:block">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={!activeVariant.available}
                      onClick={handleAddToCart}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-950 bg-white py-3 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-950 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {activeVariant.available ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    <button
                      type="button"
                      disabled={!activeVariant.available}
                      onClick={handleBookNow}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Buy Now
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <Link
                    href={productDetailHref}
                    onClick={closeForNavigation}
                    className="flex w-full items-center justify-center gap-1.5 py-2 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
                  >
                    View Full Product Details <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile Fixed Bottom Action Bar (Always reachable while scrolling) */}
            <div className="shrink-0 border-t border-neutral-200 bg-white px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.06)] md:hidden">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={!activeVariant.available}
                  onClick={handleAddToCart}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-950 bg-white py-3 text-xs font-semibold uppercase tracking-[0.1em] text-neutral-950 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  {activeVariant.available ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button
                  type="button"
                  disabled={!activeVariant.available}
                  onClick={handleBookNow}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Book Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
