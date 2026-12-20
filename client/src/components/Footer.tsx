import Link from 'next/link';
import Image from 'next/image';
import { Instagram, MapPin, MessageCircle, Navigation, Truck } from 'lucide-react';
import { BRAND_LOGO_PATH, DEVELOPER_LOGO_PATH } from '@/data/catalogue';
import {
  DELIVERY_ANNOUNCEMENT,
  GOOGLE_MAPS_SHARE_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PIYROWARE_URL,
  STORE_ADDRESS,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_NUMBER,
} from '@/lib/business';

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50/80 pb-16 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={BRAND_LOGO_PATH}
                alt="GIFT AND GEAR Logo"
                width={96}
                height={96}
                quality={85}
                className="h-12 w-12 rounded-full border border-neutral-200 bg-white object-contain p-0.5 shadow-2xs"
              />
              <span className="font-display text-base font-semibold uppercase tracking-[0.22em] text-neutral-950">
                GIFT AND GEAR
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600">
              Curated diecast collectibles, shadow-box motorsport frames, and luminous keepsake
              gifts crafted for enthusiasts and thoughtful occasions.
            </p>
          </div>

          {/* Shop Address Column */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Visit Our Store
            </p>
            <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-neutral-900" />
              <address className="not-italic">
                <span className="block font-semibold text-neutral-950">{STORE_ADDRESS.name}</span>
                <span>{STORE_ADDRESS.line1}</span>
                <br />
                <span>{STORE_ADDRESS.line2}</span>
                <br />
                <span>{STORE_ADDRESS.line3}</span>
              </address>
            </div>
            <a
              href={GOOGLE_MAPS_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold text-neutral-950 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
            >
              <Navigation className="h-3.5 w-3.5" />
              Get Directions
            </a>
          </div>

          {/* Follow Us & WhatsApp Contact */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Follow Us &amp; Order
            </p>
            <p className="mt-4 text-sm text-neutral-600">
              Stay updated with new diecast drops and gift editions on Instagram, or order directly
              via WhatsApp.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-800"
              >
                <Instagram className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                Follow Us on Instagram
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-950 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-950"
              >
                <MessageCircle className="h-4 w-4" />
                {WHATSAPP_DISPLAY_NUMBER}
              </a>
            </div>

            <p className="mt-3 text-xs text-neutral-500">Instagram: {INSTAGRAM_HANDLE}</p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-900 shadow-2xs">
              <Truck className="h-3.5 w-3.5 shrink-0 text-neutral-950" />
              <span>{DELIVERY_ANNOUNCEMENT}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GIFT AND GEAR. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/#catalogue" className="hover:text-neutral-900">
              Shop
            </Link>
            <Link href="/toy-shop-nellimoodu" className="hover:text-neutral-900">
              Toy Shop Nellimoodu
            </Link>
            <Link href="/gift-shop-nellimoodu" className="hover:text-neutral-900">
              Gift Shop Nellimoodu
            </Link>
            <Link href="/diecast-model-cars-trivandrum" className="hover:text-neutral-900">
              Diecast Cars Trivandrum
            </Link>
            <Link href="/collectible-toys-kerala" className="hover:text-neutral-900">
              Collectible Toys Kerala
            </Link>
            <Link href="/#our-story" className="hover:text-neutral-900">
              Our Story
            </Link>
            <Link href="/checkout" className="hover:text-neutral-900">
              Checkout
            </Link>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center gap-1 hover:text-neutral-950"
            >
              <Instagram className="h-3.5 w-3.5" />
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* PIYROWARE Developer Credit Section */}
      <div className="border-t border-neutral-200 bg-white px-4 py-7 text-center">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center">
          <p className="text-[11px] font-medium tracking-wide text-neutral-500">
            Designed &amp; Developed by
          </p>

          <a
            href={PIYROWARE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit PIYROWARE official website"
            className="group mt-2.5 inline-flex items-center justify-center gap-3 rounded-full px-3 py-1 transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-50"
          >
            <div
              style={{ borderRadius: '50%' }}
              className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-white shadow-2xs transition-transform duration-200 group-hover:scale-105"
            >
              <Image
                src={DEVELOPER_LOGO_PATH}
                alt="PIYROWARE Logo"
                width={96}
                height={96}
                quality={90}
                style={{ borderRadius: '50%' }}
                className="h-full w-full scale-105 rounded-full object-cover object-center"
              />
            </div>
            <span className="font-display text-sm font-semibold tracking-[0.2em] text-neutral-950 transition-colors group-hover:text-neutral-700">
              PIYROWARE
            </span>
          </a>

          <p className="mt-2.5 text-xs text-neutral-500">
            Contact Developer Team:{' '}
            <a
              href="tel:9488793023"
              className="font-semibold text-neutral-800 transition-colors hover:text-neutral-950 hover:underline"
            >
              9488793023
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
