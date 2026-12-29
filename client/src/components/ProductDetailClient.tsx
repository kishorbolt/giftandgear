'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Flame,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Zap,
} from 'lucide-react';
import { Product, ProductVariant } from '@/types/product';
import { ColourSwatches } from './ColourSwatches';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';
import { SmartImage } from './SmartImage';
import { useStore } from '@/context/StoreContext';
import { DELIVERY_ANNOUNCEMENT, WHATSAPP_DISPLAY_NUMBER } from '@/lib/business';
import { buildSingleOrderMessage, buildWhatsAppUrl, formatINR } from '@/lib/whatsapp';

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const getDefaultVariant = (): ProductVariant => {
    return (
      product.variants.find((v) => v.colorSlug === product.defaultVariantColor) ||
      product.variants.find((v) => v.available) ||
      product.variants[0]
    );
  };

  const [selectedColorSlug, setSelectedColorSlug] = useState<string>(
    () => getDefaultVariant().colorSlug
  );
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product;
    colorSlug: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedColor = params.get('color');
    if (requestedColor) {
      const match = product.variants.find((v) => v.colorSlug === requestedColor);
      if (match) {
        setSelectedColorSlug(match.colorSlug);
        setQuantity(1);
        return;
      }
    }
    setSelectedColorSlug(getDefaultVariant().colorSlug);
    setSelectedGalleryIdx(0);
    setQuantity(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);

  const activeVariant: ProductVariant =
    product.variants.find((v) => v.colorSlug === selectedColorSlug) || product.variants[0];

  const galleryList =
    product.galleryImages && product.galleryImages.length > 0 ? product.galleryImages : null;
  const activeMedia = galleryList ? galleryList[selectedGalleryIdx] || galleryList[0] : activeVariant;

  const handleSelectColor = (colorSlug: string) => {
    setSelectedColorSlug(colorSlug);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (colorSlug && colorSlug !== 'standard') {
        url.searchParams.set('color', colorSlug);
      } else {
        url.searchParams.delete('color');
      }
      window.history.replaceState(null, '', url.pathname + url.search);
    }
  };

  const wishlisted = isWishlisted(product.slug);

  const handleProceedToCheckout = () => {
    if (!activeVariant.available) return;
    addToCart(product, activeVariant, quantity, false);
    router.push('/checkout');
  };

  const handleDirectWhatsApp = () => {
    if (!activeVariant.available) return;
    const message = buildSingleOrderMessage({
      productSlug: product.slug,
      productName: product.name,
      colorName: activeVariant.colorName,
      colorSlug: activeVariant.colorSlug,
      quantity,
      unitPrice: activeVariant.price,
    });
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
        <Link href="/" className="transition-colors hover:text-neutral-950">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
        <Link
          href={`/?category=${encodeURIComponent(product.category)}#catalogue`}
          className="transition-colors hover:text-neutral-950"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
        <span className="font-medium text-neutral-950">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Studio Gallery */}
        <div className="lg:col-span-7">
          <div className="relative flex aspect-[4/4] w-full items-center justify-center overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-white p-8 shadow-[0_6px_30px_rgba(0,0,0,0.03)] sm:aspect-[5/4] sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMedia.imageUrl}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full w-full items-center justify-center"
              >
                <SmartImage
                  src={activeMedia.imageUrl}
                  alt={`${product.name}${activeVariant.colorName !== 'Standard' ? ` ${activeVariant.colorName}` : ''} – ${product.category} at GIFT AND GEAR Nellimoodu, Trivandrum`}
                  width={activeMedia.width}
                  height={activeMedia.height}
                  sizes="(max-width: 1024px) 92vw, 56vw"
                  priority
                  quality={90}
                  className="max-h-full max-w-full object-contain"
                  fallbackLabel={product.name}
                />
              </motion.div>
            </AnimatePresence>

            <span className="absolute left-5 top-5 rounded-full border border-neutral-200 bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-600">
              {galleryList ? galleryList[selectedGalleryIdx]?.label || product.packInfo : activeVariant.colorName}
            </span>
          </div>

          {/* Clickable Gallery Previews (Pack Products) or Variant Thumbnails */}
          {galleryList && galleryList.length > 1 ? (
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-4">
              {galleryList.map((item, idx) => {
                const isSelected = idx === selectedGalleryIdx;
                return (
                  <button
                    key={item.imageUrl}
                    type="button"
                    onClick={() => setSelectedGalleryIdx(idx)}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border bg-white p-2.5 transition-all ${
                      isSelected
                        ? 'border-neutral-950 ring-1 ring-neutral-950'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex h-14 w-full items-center justify-center">
                      <SmartImage
                        src={item.imageUrl}
                        alt={`${product.name} ${item.label}`}
                        width={item.width}
                        height={item.height}
                        sizes="112px"
                        quality={75}
                        className="h-full w-full object-contain"
                        fallbackLabel={item.label}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-neutral-700">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : product.variants.length > 1 ? (
            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
              {product.variants.map((variant) => {
                const isSelected = variant.colorSlug === activeVariant.colorSlug;
                return (
                  <button
                    key={variant.colorSlug}
                    type="button"
                    disabled={!variant.available}
                    onClick={() => handleSelectColor(variant.colorSlug)}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl border bg-white p-2.5 transition-all ${
                      !variant.available
                        ? 'cursor-not-allowed border-neutral-200 opacity-40'
                        : isSelected
                          ? 'border-neutral-950 ring-1 ring-neutral-950'
                          : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex h-14 w-full items-center justify-center">
                      <SmartImage
                        src={variant.imageUrl}
                        alt={variant.colorName}
                        width={variant.width}
                        height={variant.height}
                        sizes="112px"
                        quality={75}
                        className="h-full w-full object-contain"
                        fallbackLabel={variant.colorName}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-neutral-700">
                      {variant.colorName}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Right Buy Box */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                {product.category}
              </p>
              {!activeVariant.available ? (
                <span className="inline-flex items-center rounded-full bg-neutral-900 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                  OUT OF STOCK
                </span>
              ) : (
                <>
                  {product.isFastMoving && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                      <Zap className="h-3 w-3 fill-current" />
                      FAST MOVING
                    </span>
                  )}
                  {product.isHotSale && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
                      <Flame className="h-3 w-3 fill-current" />
                      HOT SALE
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="mt-2 flex items-start justify-between gap-4">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
                {product.name}
              </h1>

              <button
                type="button"
                onClick={() => toggleWishlist(product.slug, product.name)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  wishlisted
                    ? 'border-neutral-950 bg-neutral-950 text-white'
                    : 'border-neutral-200 bg-white text-neutral-700 hover:border-neutral-950'
                }`}
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <p className="font-display text-2xl font-semibold tabular-nums text-neutral-950 sm:text-3xl">
                {formatINR(activeVariant.price)}
              </p>
              {activeVariant.available ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <Check className="h-3 w-3" />
                  In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-700">
                  Out of Stock
                </span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-neutral-600">{product.description}</p>

            {/* Colour Selection / Pack Details */}
            <div className="mt-7 border-t border-neutral-200 pt-6">
              {product.packInfo ? (
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                    Pack Details
                  </span>
                  <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-950">
                    {product.packInfo}
                  </span>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                      Selected Colour
                    </span>
                    <span className="text-sm font-semibold text-neutral-950">
                      {activeVariant.colorName}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <ColourSwatches
                      variants={product.variants}
                      selectedColorSlug={activeVariant.colorSlug}
                      onSelect={(variant) => handleSelectColor(variant.colorSlug)}
                      size="lg"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Quantity & Subtotal */}
            <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-6">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                  Quantity
                </span>
                <span className="mt-0.5 block text-xs text-neutral-500">
                  Subtotal: {formatINR(activeVariant.price * quantity)}
                </span>
              </div>

              <div className="inline-flex items-center rounded-full border border-neutral-300 bg-neutral-50 px-1.5 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-neutral-700 hover:text-neutral-950"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2 text-neutral-700 hover:text-neutral-950"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={!activeVariant.available}
                onClick={() => addToCart(product, activeVariant, quantity, true)}
                className="flex items-center justify-center gap-2 rounded-full border border-neutral-950 bg-white py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-950 transition-all hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ShoppingBag className="h-4 w-4" />
                {activeVariant.available ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <button
                type="button"
                disabled={!activeVariant.available}
                onClick={handleProceedToCheckout}
                className="flex items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Buy Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={!activeVariant.available}
              onClick={handleDirectWhatsApp}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 py-2.5 text-xs font-semibold text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {activeVariant.available
                ? `Quick WhatsApp Inquiry (${WHATSAPP_DISPLAY_NUMBER})`
                : 'Unavailable — Out of Stock'}
            </button>

            {/* Specifications & Guarantees */}
            <div className="mt-8 space-y-4 border-t border-neutral-200 pt-6">
              {product.specs.length > 0 && (
                <div className="rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                    Specifications
                  </p>
                  <dl className="mt-3 space-y-2.5 text-sm">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4">
                        <dt className="text-neutral-500">{spec.label}</dt>
                        <dd className="text-right font-medium text-neutral-950">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 text-xs text-neutral-600">
                <div className="flex items-center gap-2.5 rounded-2xl border border-neutral-200/80 p-3.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-neutral-900" />
                  <span>Authentic studio stock</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-2xl border border-neutral-200/80 p-3.5">
                  <Truck className="h-4 w-4 shrink-0 text-neutral-900" />
                  <span>{DELIVERY_ANNOUNCEMENT}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-neutral-200 pt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                You May Also Like
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-neutral-950">
                Related Pieces
              </h2>
            </div>
            <Link
              href="/#catalogue"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
            >
              View All
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, idx) => (
              <ProductCard
                key={item.slug}
                product={item}
                index={idx}
                onQuickView={(prod, colorSlug) =>
                  setQuickViewState({ product: prod, colorSlug })
                }
              />
            ))}
          </div>
        </section>
      )}

      <QuickViewModal
        product={quickViewState?.product || null}
        initialColorSlug={quickViewState?.colorSlug}
        onClose={() => setQuickViewState(null)}
      />
    </div>
  );
}
