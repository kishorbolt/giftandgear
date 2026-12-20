'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, ShieldCheck, Sparkles, Tag, Truck } from 'lucide-react';
import { HOME_FAQS } from '@/lib/seo';

const LOCAL_COLLECTIONS = [
  {
    title: 'Our Toy Collection',
    subtitle: 'Toy Shop in Nellimoodu',
    description:
      'Low-price toys starting at ₹199, metal pocket cars, handheld mini games, and remote-control drift cars for kids and hobbyists.',
    href: '/toy-shop-nellimoodu',
    cta: 'Explore Toy Shop Nellimoodu',
  },
  {
    title: 'Diecast Model Collection',
    subtitle: 'Diecast Model Shop in Trivandrum',
    description:
      'BMW E30, BMW M4, Dodge Challenger, Skyline GTR, Porsche 911 GT3 RS, Defender, and scale bikes with real multi-colour photos.',
    href: '/diecast-model-cars-trivandrum',
    cta: 'Explore Diecast Models',
  },
  {
    title: 'Affordable Gift Collection',
    subtitle: 'Gift Shop in Thiruvananthapuram',
    description:
      'Birthday gifts, glowing Angel Dolls, pastel Table Lamps, eternal-rose keepsakes, and 3D motorsport wall frames from ₹200.',
    href: '/gift-shop-nellimoodu',
    cta: 'Explore Gift Shop Nellimoodu',
  },
  {
    title: 'Collectible Editions',
    subtitle: 'Collectible Toy Shop in Kerala',
    description:
      'Premium display pieces including BMW M4 Dragon Frame, BMW E30 Coca-Cola Edition, GT3 race models, and collector drift RC cars.',
    href: '/collectible-toys-kerala',
    cta: 'Explore Kerala Collectibles',
  },
];

export function LocalSeoSections() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <>
      {/* Curated Collections & Why Shop With Us */}
      <section className="border-t border-neutral-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-700">
              <Sparkles className="h-3 w-3" />
              Why Shop With GIFT AND GEAR
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              Your Neighbourhood Toy, Diecast &amp; Gift Destination in Nellimoodu
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Situated on New Higher Secondary School Road in Nellimoodu, Thiruvananthapuram,{' '}
              <strong>GIFT AND GEAR</strong> combines an affordable toy shop, a specialist diecast
              model store, and a thoughtful gift boutique—serving walk-in customers and WhatsApp
              orders across Trivandrum and Kerala.
            </p>
          </div>

          {/* 3 Trust Pillars */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-neutral-200/80 bg-neutral-50/60 p-6">
              <Tag className="h-5 w-5 text-neutral-950" />
              <h3 className="mt-3 font-display text-base font-semibold text-neutral-950">
                Low-Price Toys to Collector Editions
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                From ₹199 metal pocket cars and ₹200 glowing gifts to detailed collector diecasts
                and drift RC cars, every budget is welcome.
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200/80 bg-neutral-50/60 p-6">
              <ShieldCheck className="h-5 w-5 text-neutral-950" />
              <h3 className="mt-3 font-display text-base font-semibold text-neutral-950">
                Exact Colour Variant Photos
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Inspect every colour variant before ordering—click any circular swatch to see the
                real studio photo for that finish.
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200/80 bg-neutral-50/60 p-6">
              <Truck className="h-5 w-5 text-neutral-950" />
              <h3 className="mt-3 font-display text-base font-semibold text-neutral-950">
                Direct WhatsApp &amp; Local Pickup
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                Delivery available all over India — order via WhatsApp (+91 88911 88924) to confirm
                shipping details and charges, or pick up from our Nellimoodu store.
              </p>
            </div>
          </div>

          {/* 4 Local Guide Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOCAL_COLLECTIONS.map((col) => (
              <Link
                key={col.href}
                href={col.href}
                className="group flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-950 hover:shadow-sm"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    {col.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-neutral-950">
                    {col.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                    {col.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-950 group-hover:underline">
                  {col.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="border-t border-neutral-200/80 bg-neutral-50/50">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Helpful Information
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <h3 className="font-display text-sm font-semibold text-neutral-950 sm:text-base">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-neutral-950' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-neutral-100 px-5 py-4 text-sm leading-relaxed text-neutral-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
