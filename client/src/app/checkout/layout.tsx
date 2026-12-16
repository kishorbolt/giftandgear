import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Checkout | GIFT AND GEAR Nellimoodu, Trivandrum',
  description:
    'Complete your GIFT AND GEAR order summary and send it directly via WhatsApp to +91 88911 88924.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
