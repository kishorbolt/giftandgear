import Link from 'next/link';
import { ArrowLeft, Compass, MessageCircle } from 'lucide-react';
import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_NUMBER } from '@/lib/business';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:py-32">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-600">
        The collectible or gift page you requested may have moved. Browse our full collection at
        GIFT AND GEAR in Nellimoodu, Thiruvananthapuram.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-neutral-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Storefront
        </Link>
        <Link
          href="/toy-shop-nellimoodu"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-900 transition-colors hover:border-neutral-950"
        >
          <Compass className="h-4 w-4" />
          Toy Shop Nellimoodu
        </Link>
      </div>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-neutral-500 hover:text-neutral-950"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        Need help? WhatsApp {WHATSAPP_DISPLAY_NUMBER}
      </a>
    </div>
  );
}
