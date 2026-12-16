'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Gift, Sparkles } from 'lucide-react';
import { BRAND_LOGO_PATH, PRODUCTS } from '@/data/catalogue';
import { SmartImage } from './SmartImage';

export function OurStorySection() {
  const frameProduct = PRODUCTS.find((p) => p.slug === 'bmw-m4-frame') || PRODUCTS[0];
  const teddyProduct = PRODUCTS.find((p) => p.slug === 'cute-teddy-with-ring') || PRODUCTS[1];
  const showcaseFrame = frameProduct?.variants[0];
  const showcaseTeddy = teddyProduct?.variants[0];

  return (
    <section id="our-story" className="border-t border-neutral-200/80 bg-neutral-50/60">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        {/* Visual Collage using actual local product & logo assets */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 gap-4 lg:col-span-6"
        >
          <div className="flex aspect-[4/5] items-center justify-center rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-xs">
            {showcaseFrame && (
              <SmartImage
                src={showcaseFrame.imageUrl}
                alt="BMW M4 Frame craftsmanship"
                width={showcaseFrame.width}
                height={showcaseFrame.height}
                sizes="(max-width: 1024px) 45vw, 24vw"
                quality={85}
                className="h-full w-full object-contain"
                fallbackLabel="BMW M4 Frame"
              />
            )}
          </div>
          <div className="mt-8 flex flex-col gap-4">
            <div className="flex aspect-square items-center justify-center rounded-3xl border border-neutral-200/80 bg-white p-5 shadow-xs">
              {showcaseTeddy && (
                <SmartImage
                  src={showcaseTeddy.imageUrl}
                  alt="Cute Teddy With Ring keepsake"
                  width={showcaseTeddy.width}
                  height={showcaseTeddy.height}
                  sizes="(max-width: 1024px) 45vw, 24vw"
                  quality={85}
                  className="h-full w-full object-contain"
                  fallbackLabel="Cute Teddy With Ring"
                />
              )}
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-neutral-200/80 bg-white p-3.5 shadow-xs">
              <SmartImage
                src={BRAND_LOGO_PATH}
                alt="GIFT AND GEAR Est. 2026"
                width={88}
                height={88}
                sizes="44px"
                quality={85}
                containerClassName="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-white p-0.5"
                className="h-full w-full object-contain"
                fallbackLabel="G&G"
              />
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-neutral-950">
                  Est. 2026
                </p>
                <p className="text-[11px] text-neutral-500">Nellimoodu, Kerala</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Editorial Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-700">
            <Sparkles className="h-3 w-3" />
            Our Story
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
            Where automotive passion meets unforgettable gifting.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-neutral-600">
            Born in Nellimoodu, Thiruvananthapuram, <strong>GIFT AND GEAR</strong> curates
            collectible scale diecast models, shadow-box motorsport frames, and luminous keepsake
            gifts that feel personal the moment they are unboxed.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-neutral-600">
            Every model in our catalogue is photographed directly from our store inventory so the
            colour you tap—from Midnight Black to Sao Paulo Green—is the exact finish delivered to
            your door.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
              <Award className="h-5 w-5 text-neutral-950" />
              <p className="mt-2.5 font-display text-sm font-semibold text-neutral-950">
                Handpicked Finishes
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                Each diecast car and keepsake is inspected for crisp paintwork and packaging.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-white p-4">
              <Gift className="h-5 w-5 text-neutral-950" />
              <p className="mt-2.5 font-display text-sm font-semibold text-neutral-950">
                Personal Concierge
              </p>
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                Direct WhatsApp ordering with gift notes, hamper curation, and local pickup.
              </p>
            </div>
          </div>

          <div className="mt-7">
            <Link
              href="/#visit-store"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-950 underline underline-offset-4 hover:text-neutral-600"
            >
              Visit Us in Nellimoodu <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
