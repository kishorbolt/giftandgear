'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpDown, Search, Sparkles, X } from 'lucide-react';
import { CategoryCount, Product } from '@/types/product';
import { ProductCard } from './ProductCard';
import { QuickViewModal } from './QuickViewModal';
import { ColourSwatches } from './ColourSwatches';
import { OurStorySection } from './OurStorySection';
import { LocalSeoSections } from './LocalSeoSections';
import { VisitStoreSection } from './VisitStoreSection';
import { SmartImage } from './SmartImage';
import { formatINR } from '@/lib/whatsapp';

interface StorefrontCatalogueProps {
  initialProducts: Product[];
  categories: CategoryCount[];
}

export function StorefrontCatalogue({
  initialProducts,
  categories,
}: StorefrontCatalogueProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'name_asc'>(
    'featured'
  );
  const [quickViewState, setQuickViewState] = useState<{
    product: Product;
    colorSlug: string;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat) setSelectedCategory(cat);
  }, []);

  const heroProduct = useMemo(() => {
    return (
      initialProducts.find((p) => p.slug === 'dodge-challenger') ||
      initialProducts.find((p) => p.hasMultipleVariants) ||
      initialProducts[0]
    );
  }, [initialProducts]);

  const [heroColorSlug, setHeroColorSlug] = useState<string>(
    heroProduct?.defaultVariantColor || heroProduct?.variants[0]?.colorSlug || ''
  );

  useEffect(() => {
    if (heroProduct) {
      setHeroColorSlug(
        heroProduct.defaultVariantColor || heroProduct.variants[0]?.colorSlug || ''
      );
    }
  }, [heroProduct]);

  const heroVariant =
    heroProduct?.variants.find((v) => v.colorSlug === heroColorSlug) || heroProduct?.variants[0];

  const filteredProducts = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategory && selectedCategory !== 'All') {
      list = list.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.variants.some((v) => v.colorName.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price_asc') {
      list.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => b.basePrice - a.basePrice);
    } else if (sortBy === 'name_asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list.sort((a, b) => {
        if (a.featuredOrder !== b.featuredOrder) return a.featuredOrder - b.featuredOrder;
        return a.name.localeCompare(b.name);
      });
    }

    return list;
  }, [initialProducts, selectedCategory, searchQuery, sortBy]);

  return (
    <div>
      {/* Minimalist Editorial Hero */}
      <section className="border-b border-neutral-200/70 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-700">
              <Sparkles className="h-3 w-3" />
              Nellimoodu, Thiruvananthapuram · Kerala
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
              Toys, Diecast Models
              <br />
              &amp; Curated Gifts.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg">
              Visit GIFT AND GEAR in Nellimoodu, Trivandrum for scale diecast cars, RC drift
              models, framed motorsport art, and affordable gifts. Switch finishes instantly and
              order directly on WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#catalogue"
                className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-neutral-800"
              >
                Explore Collection
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {heroProduct && (
                <Link
                  href={`/products/${heroProduct.slug}?color=${heroVariant?.colorSlug || ''}`}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-900 transition-colors hover:border-neutral-950"
                >
                  Featured: {heroProduct.name}
                </Link>
              )}
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-neutral-200/80 pt-6">
              <div>
                <p className="font-display text-2xl font-semibold text-neutral-950">
                  {initialProducts.length}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">Curated Models</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-neutral-950">
                  {initialProducts.reduce((sum, p) => sum + p.variants.length, 0)}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">Colour Finishes</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-neutral-950">Direct</p>
                <p className="mt-0.5 text-xs text-neutral-500">WhatsApp Order</p>
              </div>
            </div>
          </div>

          {/* Interactive Hero Product Stage */}
          {heroProduct && heroVariant && (
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-neutral-50/70 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      Featured Model
                    </p>
                    <Link
                      href={`/products/${heroProduct.slug}?color=${heroVariant.colorSlug}`}
                      className="mt-1 block font-display text-lg font-semibold text-neutral-950 hover:underline"
                    >
                      {heroProduct.name}
                    </Link>
                  </div>
                  <span className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 font-display text-sm font-semibold tabular-nums text-neutral-950">
                    {formatINR(heroVariant.price)}
                  </span>
                </div>

                <Link
                  href={`/products/${heroProduct.slug}?color=${heroVariant.colorSlug}`}
                  className="mt-4 flex aspect-[4/3] w-full items-center justify-center rounded-2xl bg-white p-6"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={heroVariant.imageUrl}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full w-full items-center justify-center"
                    >
                      <SmartImage
                        src={heroVariant.imageUrl}
                        alt={`${heroProduct.name} ${heroVariant.colorName} – Diecast Model Car at GIFT AND GEAR Nellimoodu`}
                        width={heroVariant.width}
                        height={heroVariant.height}
                        sizes="(max-width: 1024px) 92vw, 46vw"
                        priority
                        quality={90}
                        className="h-full w-full object-contain"
                        fallbackLabel={heroProduct.name}
                      />
                    </motion.div>
                  </AnimatePresence>
                </Link>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <ColourSwatches
                      variants={heroProduct.variants}
                      selectedColorSlug={heroVariant.colorSlug}
                      onSelect={(variant) => setHeroColorSlug(variant.colorSlug)}
                      size="lg"
                    />
                    <span className="text-xs font-medium text-neutral-600">
                      {heroVariant.colorName}
                    </span>
                  </div>

                  <Link
                    href={`/products/${heroProduct.slug}?color=${heroVariant.colorSlug}`}
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-950 underline underline-offset-4 hover:text-neutral-600"
                  >
                    Shop Model
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Catalogue Controls & Product Grid */}
      <section id="catalogue" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Featured Catalogue
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </h2>
          </div>

          <p className="text-sm text-neutral-500">
            Showing <span className="font-semibold text-neutral-950">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'product' : 'products'}
          </p>
        </div>

        {/* Sticky Filter / Search / Sort Bar */}
        <div className="mt-7 flex flex-col gap-4 border-y border-neutral-200/80 py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Mobile-friendly horizontal scrollable category tabs */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {categories.map((cat) => {
              const active = selectedCategory.toLowerCase() === cat.name.toLowerCase();
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-neutral-950 text-white shadow-xs'
                      : 'border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950'
                  }`}
                >
                  {cat.name}{' '}
                  <span className={`ml-1 ${active ? 'text-neutral-300' : 'text-neutral-400'}`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
              <input
                id="catalogue-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search model or colour..."
                aria-label="Search products"
                className="w-full rounded-full border border-neutral-200 bg-neutral-50/70 py-2 pl-10 pr-9 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-950 focus:bg-white focus:outline-hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="relative">
              <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'featured' | 'price_asc' | 'price_desc' | 'name_asc'
                  )
                }
                aria-label="Sort products"
                className="w-full appearance-none rounded-full border border-neutral-200 bg-white py-2 pl-9 pr-8 text-xs font-semibold text-neutral-800 focus:border-neutral-950 focus:outline-hidden sm:w-auto"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Name: A – Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50/60 px-6 py-16 text-center">
            <p className="font-display text-lg font-semibold text-neutral-900">
              No matching products found
            </p>
            <p className="mt-1.5 max-w-md text-sm text-neutral-500">
              Try clearing your search term or switching to a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 rounded-full bg-neutral-950 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-neutral-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <ProductCard
                key={product.slug}
                product={product}
                index={idx}
                onQuickView={(prod, colorSlug) =>
                  setQuickViewState({ product: prod, colorSlug })
                }
              />
            ))}
          </div>
        )}
      </section>

      {/* Brand Story, Local Collections, FAQ and Store Location Sections */}
      <OurStorySection />
      <LocalSeoSections />
      <VisitStoreSection />

      <QuickViewModal
        product={quickViewState?.product || null}
        initialColorSlug={quickViewState?.colorSlug}
        onClose={() => setQuickViewState(null)}
      />
    </div>
  );
}
