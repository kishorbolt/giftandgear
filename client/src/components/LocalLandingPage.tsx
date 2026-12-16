'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  MessageCircle,
  Navigation,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Product } from '@/types/product';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';
import {
  GOOGLE_MAPS_SHARE_URL,
  STORE_ADDRESS,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_NUMBER,
} from '@/lib/business';
import { FaqItem } from '@/lib/seo';

interface RelatedGuideLink {
  title: string;
  description: string;
  href: string;
}

interface LocalLandingPageProps {
  badge: string;
  h1: string;
  intro: string;
  sectionTitle: string;
  sectionSubtitle: string;
  products: Product[];
  highlightsTitle: string;
  highlights: Array<{ title: string; body: string }>;
  faqs: FaqItem[];
  relatedGuides: RelatedGuideLink[];
  breadcrumbLabel: string;
}

export function LocalLandingPage({
  badge,
  h1,
  intro,
  sectionTitle,
  sectionSubtitle,
  products,
  highlightsTitle,
  highlights,
  faqs,
  relatedGuides,
  breadcrumbLabel,
}: LocalLandingPageProps) {
  const [quickViewState, setQuickViewState] = useState<{
    product: Product;
    colorSlug: string;
  } | null>(null);

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="border-b border-neutral-200/80 bg-neutral-50/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500">
            <Link href="/" className="transition-colors hover:text-neutral-950">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="font-medium text-neutral-950">{breadcrumbLabel}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-700">
                <Sparkles className="h-3 w-3" />
                {badge}
              </div>

              <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-neutral-950 sm:text-5xl">
                {h1}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-relaxed text-neutral-600">{intro}</p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Order
              </a>
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-950 transition-colors hover:border-neutral-950"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Product Collection */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-neutral-200/80 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              In-Store &amp; WhatsApp Ready
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
              {sectionTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-neutral-600">{sectionSubtitle}</p>
          </div>
          <Link
            href="/#catalogue"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-950 underline underline-offset-4 hover:text-neutral-600"
          >
            Browse All 42 Products <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, idx) => (
            <ProductCard
              key={product.slug}
              product={product}
              index={idx}
              onQuickView={(prod, colorSlug) => setQuickViewState({ product: prod, colorSlug })}
            />
          ))}
        </div>
      </section>

      {/* Local Relevance & Highlights */}
      <section className="border-t border-neutral-200/80 bg-neutral-50/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
            {highlightsTitle}
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-neutral-200/90 bg-white p-6 shadow-2xs"
              >
                <ShieldCheck className="h-5 w-5 text-neutral-950" />
                <h3 className="mt-3 font-display text-lg font-semibold text-neutral-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.body}</p>
              </div>
            ))}
          </div>

          {/* Store Address Banner */}
          <div className="mt-8 flex flex-col justify-between gap-6 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-neutral-950" />
              <div>
                <h3 className="font-display text-lg font-semibold text-neutral-950">
                  Visit {STORE_ADDRESS.name} in Nellimoodu
                </h3>
                <p className="mt-1 text-sm text-neutral-600">{STORE_ADDRESS.full}</p>
                <p className="mt-1 text-xs text-neutral-500">
                  WhatsApp Ordering &amp; Inquiries: {WHATSAPP_DISPLAY_NUMBER}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-neutral-800"
              >
                <Navigation className="h-3.5 w-3.5" />
                Open Google Maps
              </a>
              <Link
                href="/checkout"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-950 hover:border-neutral-950"
              >
                Go to Checkout
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs + Related Collections */}
      <section className="border-t border-neutral-200/80 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-950">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-5"
                >
                  <h3 className="font-display text-base font-semibold text-neutral-950">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-neutral-950">
              Explore More Collections
            </h2>
            <div className="mt-6 space-y-3.5">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="group block rounded-2xl border border-neutral-200 bg-white p-5 transition-all hover:border-neutral-950"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-neutral-950">
                      {guide.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-neutral-950" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    {guide.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewState?.product || null}
        initialColorSlug={quickViewState?.colorSlug}
        onClose={() => setQuickViewState(null)}
      />
    </div>
  );
}
