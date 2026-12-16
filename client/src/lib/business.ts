export const BUSINESS_NAME = 'GIFT AND GEAR';

export const DEFAULT_PRODUCTION_URL = 'https://giftandgear.vercel.app';
export const PIYROWARE_URL = 'https://www.piyroware.com/';

export const WHATSAPP_NUMBER = '918891188924';
export const WHATSAPP_DISPLAY_NUMBER = '+91 88911 88924';

export const INSTAGRAM_URL = 'https://www.instagram.com/gift_and_gear_/';
export const INSTAGRAM_HANDLE = '@gift_and_gear_';

export const GOOGLE_MAPS_SHARE_URL = 'https://share.google/NxkCZsyoPoxiuMqeR';
export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=GIFT%20AND%20GEAR%20New%20Higher%20Secondary%20School%20Road%20Nellimoodu%20Thiruvananthapuram%20Kerala%20695524&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const STORE_ADDRESS = {
  name: 'GIFT AND GEAR',
  line1: 'New Higher Secondary School Road,',
  line2: 'Nellimoodu, Thiruvananthapuram,',
  line3: 'Kerala – 695524, India.',
  full: 'New Higher Secondary School Road, Nellimoodu, Thiruvananthapuram, Kerala – 695524, India.',
};

export const DELIVERY_CHARGE = 79;
export const FREE_DELIVERY_THRESHOLD = 1499;

export function calculateDeliveryCharge(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
}

export function getSiteBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }

  if (typeof window !== 'undefined') {
    const { hostname, origin } = window.location;
    const isLocal =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0' ||
      hostname.endsWith('.local');
    if (!isLocal && origin) {
      return origin.replace(/\/+$/, '');
    }
  } else {
    const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
    if (vercelProd) {
      return `https://${vercelProd.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
    }
    const vercelUrl = process.env.VERCEL_URL?.trim();
    if (vercelUrl && !vercelUrl.includes('localhost')) {
      return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
    }
  }

  return DEFAULT_PRODUCTION_URL;
}

export function buildProductUrl(productSlug: string, colorSlug?: string): string {
  const base = getSiteBaseUrl();
  const path = `/products/${encodeURIComponent(productSlug)}`;
  if (colorSlug && colorSlug !== 'standard') {
    return `${base}${path}?color=${encodeURIComponent(colorSlug)}`;
  }
  return `${base}${path}`;
}
