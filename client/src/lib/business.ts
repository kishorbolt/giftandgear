export const BUSINESS_NAME = 'GIFT AND GEAR';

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
