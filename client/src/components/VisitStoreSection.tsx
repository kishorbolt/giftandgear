'use client';

import React from 'react';
import { Instagram, MapPin, MessageCircle, Navigation } from 'lucide-react';
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_SHARE_URL,
  INSTAGRAM_URL,
  STORE_ADDRESS,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_NUMBER,
} from '@/lib/business';

export function VisitStoreSection() {
  return (
    <section id="visit-store" className="border-t border-neutral-200/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-700">
              <MapPin className="h-3 w-3" />
              Visit Our Store
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
              Experience GIFT AND GEAR in person.
            </h2>
          </div>

          <a
            href={GOOGLE_MAPS_SHARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full bg-neutral-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800 md:self-auto"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Google Map Embed */}
          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xs lg:col-span-7">
            <div className="aspect-[16/10] w-full min-h-[300px] sm:min-h-[360px]">
              <iframe
                title="GIFT AND GEAR Location Map — Nellimoodu, Thiruvananthapuram"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>

          {/* Shop Details Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                Store Location
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-neutral-950">
                {STORE_ADDRESS.name}
              </h3>

              <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-neutral-700">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-neutral-950" />
                <address className="not-italic">
                  <p>{STORE_ADDRESS.line1}</p>
                  <p>{STORE_ADDRESS.line2}</p>
                  <p>{STORE_ADDRESS.line3}</p>
                </address>
              </div>

              <div className="mt-6 space-y-3 border-t border-neutral-100 pt-6 text-sm text-neutral-600">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">WhatsApp Concierge</span>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-neutral-950 hover:underline"
                  >
                    {WHATSAPP_DISPLAY_NUMBER}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">Instagram</span>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-neutral-950 hover:underline"
                  >
                    @gift_and_gear_
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href={GOOGLE_MAPS_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white py-2.5 text-xs font-semibold text-neutral-900 transition-colors hover:border-neutral-950"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white py-2.5 text-xs font-semibold text-neutral-900 transition-colors hover:border-neutral-950"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
