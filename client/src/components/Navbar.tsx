'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Instagram, Menu, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '@/context/StoreContext';
import { BRAND_LOGO_PATH } from '@/data/catalogue';
import { INSTAGRAM_URL } from '@/lib/business';

export function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsWishlistOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Shop', href: '/#catalogue' },
    { label: 'Our Story', href: '/#our-story' },
    { label: 'Visit Store', href: '/#visit-store' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:h-22 sm:px-6 lg:px-8">
        {/* Left Navigation (Desktop) */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-600 transition-colors hover:text-neutral-950"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-neutral-100 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Center Brand Wordmark + Original Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 font-display text-base font-semibold uppercase tracking-[0.2em] text-neutral-950 sm:text-lg"
        >
          <Image
            src={BRAND_LOGO_PATH}
            alt="GIFT AND GEAR Logo"
            width={128}
            height={128}
            priority
            quality={90}
            className="h-14 w-auto shrink-0 rounded-xl object-contain sm:h-16"
          />
          <span className="hidden sm:inline">GIFT AND GEAR</span>
          <span className="text-sm tracking-[0.16em] sm:hidden">GIFT &amp; GEAR</span>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow GIFT AND GEAR on Instagram"
            title="Follow us on Instagram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-neutral-100 hover:text-neutral-950"
          >
            <Instagram className="h-[18px] w-[18px]" />
          </a>

          <button
            type="button"
            onClick={() => setIsWishlistOpen(true)}
            aria-label="Open wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-neutral-800 transition-colors hover:bg-neutral-100"
          >
            <Heart className="h-[19px] w-[19px]" />
            {wishlist.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-950 px-1 text-[10px] font-semibold text-white">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping bag"
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 text-neutral-950 transition-all hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="text-xs font-semibold tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/30 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={BRAND_LOGO_PATH}
                    alt="GIFT AND GEAR"
                    width={88}
                    height={88}
                    className="h-11 w-auto rounded-lg object-contain"
                  />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.2em]">
                    GIFT AND GEAR
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-2xl px-3 py-3 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/checkout"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl px-3 py-3 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-100"
                >
                  Checkout
                </Link>
              </div>

              <div className="mt-auto space-y-3 border-t border-neutral-100 pt-5 text-xs text-neutral-500">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-neutral-900 hover:underline"
                >
                  <Instagram className="h-4 w-4" />
                  Follow @gift_and_gear_
                </a>
                <p>Nellimoodu, Thiruvananthapuram, Kerala</p>
                <p>WhatsApp: +91 88911 88924</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
