import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { FloatingActions } from '@/components/FloatingActions';
import { MobileBottomNav } from '@/components/MobileBottomNav';

export const metadata: Metadata = {
  title: 'GIFT AND GEAR — Curated Collectibles, Diecast & Framed Art',
  description:
    'Frontend-only e-commerce storefront for GIFT AND GEAR featuring diecast cars, shadow-box frames, keepsake gifts, custom hampers, and WhatsApp checkout.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-950 antialiased">
        <StoreProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <WishlistDrawer />
          <FloatingActions />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
