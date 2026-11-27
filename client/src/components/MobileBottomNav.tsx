'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Home, MapPin, Search, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function MobileBottomNav() {
  const { cartCount, wishlist, setIsCartOpen, setIsWishlistOpen } = useStore();

  const handleSearchJump = () => {
    const searchEl = document.getElementById('catalogue-search') as HTMLInputElement | null;
    if (searchEl) {
      searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => searchEl.focus(), 350);
    } else {
      window.location.href = '/#catalogue';
    }
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200/90 bg-white/95 backdrop-blur-xl md:hidden"
    >
      <div className="grid h-16 grid-cols-5 items-center px-2">
        <Link
          href="/"
          className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-neutral-600 hover:text-neutral-950"
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </Link>

        <button
          type="button"
          onClick={handleSearchJump}
          className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-neutral-600 hover:text-neutral-950"
        >
          <Search className="h-5 w-5" />
          <span>Search</span>
        </button>

        <button
          type="button"
          onClick={() => setIsWishlistOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-neutral-600 hover:text-neutral-950"
        >
          <div className="relative">
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-950 px-1 text-[9px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </div>
          <span>Wishlist</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-neutral-600 hover:text-neutral-950"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-950 px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </div>
          <span>Bag</span>
        </button>

        <Link
          href="/#visit-store"
          className="flex flex-col items-center justify-center gap-1 text-[10px] font-medium text-neutral-600 hover:text-neutral-950"
        >
          <MapPin className="h-5 w-5" />
          <span>Store</span>
        </Link>
      </div>
    </nav>
  );
}
