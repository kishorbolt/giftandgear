'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getProductBySlug } from '@/data/catalogue';
import { FREE_DELIVERY_THRESHOLD } from '@/lib/business';
import { formatINR } from '@/lib/whatsapp';
import { SmartImage } from './SmartImage';

export function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    cartCount,
    cartSubtotal,
    deliveryCharge,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    changeCartVariant,
    removeFromCart,
    clearCart,
  } = useStore();

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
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
                  Shopping Bag ({cartCount})
                </h2>
                <p className="text-xs text-neutral-500">
                  {cartSubtotal > 0 && remainingForFreeDelivery === 0
                    ? 'You unlocked free delivery!'
                    : `Free delivery on orders above ${formatINR(FREE_DELIVERY_THRESHOLD)}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cartSubtotal > 0 && (
              <div className="border-b border-neutral-100 bg-neutral-50/70 px-6 py-2.5">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                  <div
                    className="h-full rounded-full bg-neutral-950 transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100))}%`,
                    }}
                  />
                </div>
                {remainingForFreeDelivery > 0 && (
                  <p className="mt-1.5 text-[11px] text-neutral-500">
                    Add {formatINR(remainingForFreeDelivery)} more for free delivery.
                  </p>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-base font-medium text-neutral-900">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-xs text-sm text-neutral-500">
                    Explore our diecast collectibles, frames, and gifts to add items here.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 rounded-full bg-neutral-950 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => {
                    const product = getProductBySlug(item.productSlug);
                    const availableVariants = product?.variants.filter((v) => v.available) || [];

                    return (
                      <div
                        key={`${item.productSlug}-${item.colorSlug}`}
                        className="flex gap-4 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-3.5"
                      >
                        <Link
                          href={`/products/${item.productSlug}?color=${item.colorSlug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200/70 bg-white p-2"
                        >
                          <SmartImage
                            src={item.imageUrl}
                            alt={`${item.productName} - ${item.colorName}`}
                            width={192}
                            height={192}
                            sizes="96px"
                            quality={80}
                            className="h-full w-full object-contain"
                            fallbackLabel={item.productName}
                          />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/products/${item.productSlug}?color=${item.colorSlug}`}
                                onClick={() => setIsCartOpen(false)}
                                className="font-display text-sm font-semibold text-neutral-950 hover:underline"
                              >
                                {item.productName}
                              </Link>

                              {availableVariants.length > 1 ? (
                                <div className="mt-1.5 flex items-center gap-1.5">
                                  {availableVariants.map((v) => (
                                    <button
                                      key={v.colorSlug}
                                      type="button"
                                      title={`Switch to ${v.colorName}`}
                                      aria-label={`Switch to ${v.colorName}`}
                                      onClick={() =>
                                        changeCartVariant(item.productSlug, item.colorSlug, v)
                                      }
                                      style={{ backgroundColor: v.colorHex }}
                                      className={`h-3.5 w-3.5 rounded-full border border-neutral-300 transition-transform ${
                                        v.colorSlug === item.colorSlug
                                          ? 'ring-2 ring-neutral-950 ring-offset-1 scale-110'
                                          : 'opacity-70 hover:opacity-100'
                                      }`}
                                    />
                                  ))}
                                  <span className="ml-1 text-[11px] text-neutral-500">
                                    {item.colorName}
                                  </span>
                                </div>
                              ) : (
                                <p className="mt-1 text-xs text-neutral-500">{item.colorName}</p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productSlug, item.colorSlug)}
                              aria-label="Remove item"
                              className="rounded-full p-1 text-neutral-400 transition-colors hover:bg-neutral-200/70 hover:text-neutral-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-neutral-200 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    item.productSlug,
                                    item.colorSlug,
                                    item.quantity - 1
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="p-1.5 text-neutral-600 hover:text-neutral-950"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-7 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    item.productSlug,
                                    item.colorSlug,
                                    item.quantity + 1
                                  )
                                }
                                aria-label="Increase quantity"
                                className="p-1.5 text-neutral-600 hover:text-neutral-950"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <p className="text-sm font-semibold tabular-nums text-neutral-950">
                              {formatINR(item.unitPrice * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-neutral-200 bg-white px-6 py-5">
                <div className="space-y-1.5 text-xs text-neutral-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium tabular-nums text-neutral-900">
                      {formatINR(cartSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Charge</span>
                    <span className="font-medium tabular-nums text-neutral-900">
                      {deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-3 text-sm">
                  <span className="font-medium text-neutral-700">Final Total</span>
                  <span className="font-display text-lg font-semibold tabular-nums text-neutral-950">
                    {formatINR(cartTotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    router.push('/checkout');
                  }}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-neutral-800"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={clearCart}
                  className="mt-2.5 w-full py-1.5 text-center text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
