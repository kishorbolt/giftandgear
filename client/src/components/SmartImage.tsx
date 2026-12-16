'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Package } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  unoptimized?: boolean;
}

export const SmartImage = React.memo(function SmartImage({
  src,
  alt,
  width = 1000,
  height = 1000,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw',
  priority = false,
  quality = 85,
  className = 'h-full w-full object-contain',
  containerClassName = 'relative flex h-full w-full items-center justify-center',
  fallbackLabel,
  unoptimized = false,
}: SmartImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const isLoaded = loadedSrc === src;
  const hasError = errorSrc === src || !src;

  useEffect(() => {
    setErrorSrc((prev) => (prev === src ? prev : null));
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`${containerClassName} flex-col gap-2 rounded-2xl bg-neutral-100/80 p-4 text-center text-neutral-400`}
        role="img"
        aria-label={alt}
      >
        <Package className="h-8 w-8 text-neutral-300" />
        <span className="line-clamp-2 text-[11px] font-medium text-neutral-500">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 animate-pulse rounded-2xl bg-neutral-100"
        />
      )}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        unoptimized={unoptimized}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setErrorSrc(src)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
});
