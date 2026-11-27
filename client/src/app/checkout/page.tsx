'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getProductBySlug } from '@/data/catalogue';
import { FREE_DELIVERY_THRESHOLD, STORE_ADDRESS } from '@/lib/business';
import { buildCheckoutOrderMessage, buildWhatsAppUrl, formatINR } from '@/lib/whatsapp';

interface FormErrors {
  customerName?: string;
  phone?: string;
  address?: string;
}

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    deliveryCharge,
    cartTotal,
    updateCartQuantity,
    changeCartVariant,
    removeFromCart,
    showToast,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [lastGeneratedUrl, setLastGeneratedUrl] = useState<string | null>(null);
  const [lastMessagePreview, setLastMessagePreview] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (address.trim().length < 10) {
      nextErrors.address = 'Please enter your complete delivery address with landmark/pincode.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!validate()) {
      showToast('Please complete required delivery details');
      return;
    }

    const message = buildCheckoutOrderMessage({
      customerName,
      phone,
      address,
      notes,
      items: cart,
      subtotal: cartSubtotal,
      deliveryCharge,
      grandTotal: cartTotal,
    });

    const whatsappUrl = buildWhatsAppUrl(message);
    setLastGeneratedUrl(whatsappUrl);
    setLastMessagePreview(message);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const remainingForFreeDelivery = useMemo(
    () => Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal),
    [cartSubtotal]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/#catalogue"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500 transition-colors hover:text-neutral-950"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Shopping
      </Link>

      <div className="mt-4 flex flex-col justify-between gap-2 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
            Direct WhatsApp Checkout
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-neutral-950">
            Checkout
          </h1>
        </div>
        <p className="text-xs text-neutral-500">
          No online payment required — confirm your order directly with GIFT AND GEAR on WhatsApp.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50/70 px-6 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-neutral-400 shadow-xs">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-neutral-950">
            Your shopping bag is empty
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-neutral-500">
            Add diecast models, framed art, or keepsake gifts before checking out.
          </p>
          <Link
            href="/#catalogue"
            className="mt-6 rounded-full bg-neutral-950 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800"
          >
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Customer Form */}
          <form onSubmit={handlePlaceOrder} noValidate className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950">
                Customer &amp; Delivery Information
              </h2>
              <p className="mt-1 text-xs text-neutral-500">
                All required details will be formatted neatly into your WhatsApp order message.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }}
                    placeholder="Enter your full name"
                    className={`mt-1.5 w-full rounded-2xl border bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:outline-hidden ${
                      errors.customerName ? 'border-red-500' : 'border-neutral-200 focus:border-neutral-950'
                    }`}
                  />
                  {errors.customerName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="e.g. +91 98765 43210"
                    className={`mt-1.5 w-full rounded-2xl border bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:outline-hidden ${
                      errors.phone ? 'border-red-500' : 'border-neutral-200 focus:border-neutral-950'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="address"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600"
                  >
                    Full Delivery Address *
                  </label>
                  <textarea
                    id="address"
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                    }}
                    placeholder="House / Flat No., Street, Landmark, City, State & Pincode"
                    className={`mt-1.5 w-full rounded-2xl border bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:bg-white focus:outline-hidden ${
                      errors.address ? 'border-red-500' : 'border-neutral-200 focus:border-neutral-950'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600"
                  >
                    Gift Note / Delivery Instructions (Optional)
                  </label>
                  <input
                    id="notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Gift wrap requested or preferred delivery timing"
                    className="mt-1.5 w-full rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 py-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:bg-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4 text-xs text-neutral-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-900" />
                <div>
                  <p className="font-semibold text-neutral-900">Dispatched from {STORE_ADDRESS.name}</p>
                  <p className="mt-0.5">{STORE_ADDRESS.full}</p>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-full bg-neutral-950 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all hover:bg-neutral-800"
              >
                <MessageCircle className="h-4 w-4" />
                Place Order via WhatsApp ({formatINR(cartTotal)})
              </button>
            </div>

            {lastGeneratedUrl && lastMessagePreview && (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="h-5 w-5" />
                  <p className="font-display text-sm font-semibold">
                    WhatsApp Order Ready — Press Send in WhatsApp to Submit!
                  </p>
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-emerald-200/80 bg-white p-4 font-mono text-xs text-neutral-700">
                  {lastMessagePreview}
                </pre>
                <a
                  href={lastGeneratedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-neutral-800"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Open WhatsApp Again
                </a>
              </div>
            )}
          </form>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50/60 p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="font-display text-lg font-semibold text-neutral-950">
                Order Summary
              </h2>

              <div className="mt-5 space-y-3.5">
                {cart.map((item) => {
                  const product = getProductBySlug(item.productSlug);
                  const availableVariants = product?.variants.filter((v) => v.available) || [];

                  return (
                    <div
                      key={`${item.productSlug}-${item.colorSlug}`}
                      className="flex gap-3.5 rounded-2xl border border-neutral-200 bg-white p-3.5"
                    >
                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-neutral-100 bg-neutral-50 p-2">
                        <img
                          src={item.imageUrl}
                          alt={`${item.productName} - ${item.colorName}`}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-display text-sm font-semibold text-neutral-950">
                              {item.productName}
                            </p>
                            <p className="text-xs text-neutral-500">
                              Colour: <span className="font-medium text-neutral-800">{item.colorName}</span> ·{' '}
                              {formatINR(item.unitPrice)} each
                            </p>

                            {availableVariants.length > 1 && (
                              <div className="mt-1.5 flex items-center gap-1.5">
                                {availableVariants.map((v) => (
                                  <button
                                    key={v.colorSlug}
                                    type="button"
                                    title={`Switch colour to ${v.colorName}`}
                                    onClick={() =>
                                      changeCartVariant(item.productSlug, item.colorSlug, v)
                                    }
                                    style={{ backgroundColor: v.colorHex }}
                                    className={`h-3.5 w-3.5 rounded-full border border-neutral-300 ${
                                      v.colorSlug === item.colorSlug
                                        ? 'ring-2 ring-neutral-950 ring-offset-1'
                                        : 'opacity-70 hover:opacity-100'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productSlug, item.colorSlug)}
                            aria-label="Remove item"
                            className="p-1 text-neutral-400 hover:text-neutral-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50">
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
                              className="p-1 text-neutral-600 hover:text-neutral-950"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-6 text-center text-xs font-semibold tabular-nums">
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
                              className="p-1 text-neutral-600 hover:text-neutral-950"
                            >
                              <Plus className="h-3 w-3" />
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

              <div className="mt-6 space-y-2.5 border-t border-neutral-200 pt-5 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="font-semibold tabular-nums text-neutral-950">
                    {formatINR(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery Charge</span>
                  <span className="font-semibold tabular-nums text-neutral-950">
                    {deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}
                  </span>
                </div>
                {remainingForFreeDelivery > 0 && (
                  <p className="text-[11px] text-neutral-500">
                    Free delivery automatically applies on orders above{' '}
                    {formatINR(FREE_DELIVERY_THRESHOLD)}.
                  </p>
                )}

                <div className="flex items-center justify-between border-t border-neutral-200 pt-3.5">
                  <span className="font-display text-base font-semibold text-neutral-950">
                    Grand Total
                  </span>
                  <span className="font-display text-2xl font-semibold tabular-nums text-neutral-950">
                    {formatINR(cartTotal)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-neutral-500">
                <ShieldCheck className="h-4 w-4 text-neutral-800" />
                <span>Order confirmation handled directly on WhatsApp (+91 88911 88924)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
