'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HeroShowcaseImage } from '@/types/product';
import { SmartImage } from './SmartImage';

interface HeroShopCarouselProps {
  images: HeroShowcaseImage[];
}

export function HeroShopCarousel({ images }: HeroShopCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const gestureRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    lockedAxis: 'x' | 'y' | null;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    lockedAxis: null,
  });

  const total = images.length;
  const goTo = (nextIndex: number) => {
    if (total <= 1) return;
    setActiveIndex(Math.max(0, Math.min(total - 1, nextIndex)));
  };

  const handleNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const beginGesture = (x: number, y: number, target: EventTarget | null) => {
    if (total <= 1) return;
    if (target instanceof Element && target.closest('button')) return;
    gestureRef.current = {
      active: true,
      startX: x,
      startY: y,
      lockedAxis: null,
    };
  };

  const moveGesture = (x: number, y: number) => {
    const g = gestureRef.current;
    if (!g.active) return;

    const dx = x - g.startX;
    const dy = y - g.startY;

    if (!g.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      g.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (g.lockedAxis === 'y') {
      g.active = false;
      setDragOffset(0);
      return;
    }

    // Add gentle resistance when dragging past the first or last slide
    const atBoundary =
      (activeIndex === 0 && dx > 0) || (activeIndex === total - 1 && dx < 0);
    setDragOffset(atBoundary ? dx * 0.25 : dx);
  };

  const endGesture = (x: number) => {
    const g = gestureRef.current;
    if (!g.active) return;
    const dx = x - g.startX;
    const axis = g.lockedAxis;
    g.active = false;
    g.lockedAxis = null;
    setDragOffset(0);

    if (axis !== 'y' && Math.abs(dx) > 36) {
      if (dx < 0 && activeIndex < total - 1) {
        goTo(activeIndex + 1);
      } else if (dx > 0 && activeIndex > 0) {
        goTo(activeIndex - 1);
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-[2rem] border border-neutral-200/90 bg-white p-2.5 shadow-[0_8px_30px_rgba(10,10,10,0.04)] sm:p-3">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="GIFT AND GEAR shop photographs"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            handleNext();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            handlePrev();
          }
        }}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          beginGesture(e.clientX, e.clientY, e.target);
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') moveGesture(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          if (e.pointerType === 'mouse') endGesture(e.clientX);
        }}
        onPointerCancel={() => {
          gestureRef.current.active = false;
          setDragOffset(0);
        }}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) beginGesture(touch.clientX, touch.clientY, e.target);
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (touch) moveGesture(touch.clientX, touch.clientY);
        }}
        onTouchEnd={(e) => {
          const touch = e.changedTouches[0];
          if (touch) endGesture(touch.clientX);
        }}
        className="group relative aspect-square max-h-[560px] w-full touch-pan-y select-none overflow-hidden rounded-[1.5rem] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
      >
        {/* Sliding Track */}
        <motion.div
          animate={{ x: `calc(-${activeIndex * 100}% + ${dragOffset}px)` }}
          transition={
            dragOffset !== 0
              ? { duration: 0 }
              : { type: 'spring', stiffness: 320, damping: 34, mass: 0.9 }
          }
          className="flex h-full w-full"
        >
          {images.map((image, idx) => (
            <div
              key={image.src}
              aria-hidden={idx !== activeIndex}
              className="flex h-full w-full shrink-0 items-center justify-center p-1"
            >
              <SmartImage
                src={image.src}
                alt={`GIFT AND GEAR shop in Nellimoodu, Thiruvananthapuram — Photo ${idx + 1}`}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1024px) 92vw, 46vw"
                priority={idx === 0}
                quality={90}
                containerClassName="relative flex h-full w-full items-center justify-center overflow-hidden"
                className="pointer-events-none h-full w-full object-contain"
                fallbackLabel="GIFT AND GEAR Shop"
              />
            </div>
          ))}
        </motion.div>

        {/* Desktop Navigation Arrows */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous shop photo"
              className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200/90 bg-white/90 text-neutral-800 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:bg-neutral-950 hover:text-white md:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next shop photo"
              className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200/90 bg-white/90 text-neutral-800 shadow-sm backdrop-blur-sm transition-all hover:scale-105 hover:bg-neutral-950 hover:text-white md:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Subtle Pagination Dots */}
            <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center">
              <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/90 px-3 py-1.5 shadow-xs backdrop-blur-sm">
                {images.map((image, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={image.src}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`View shop photo ${idx + 1}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-5 bg-neutral-950'
                          : 'w-1.5 bg-neutral-300 hover:bg-neutral-500'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
