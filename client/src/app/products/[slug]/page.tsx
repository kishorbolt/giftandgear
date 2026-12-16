import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS, getProductBySlug, getRelatedProducts } from '@/data/catalogue';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd, buildProductJsonLd } from '@/lib/seo';
import { formatINR } from '@/lib/whatsapp';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found | GIFT AND GEAR' };

  const defaultVariant =
    product.variants.find((v) => v.colorSlug === product.defaultVariantColor) ||
    product.variants[0];
  const colorSummary =
    product.variants.length > 1
      ? ` (${product.variants.map((v) => v.colorName).join(', ')})`
      : '';
  const priceLabel =
    product.minPrice === product.maxPrice
      ? formatINR(product.minPrice)
      : `${formatINR(product.minPrice)}–${formatINR(product.maxPrice)}`;

  const seoTitle = `${product.name}${colorSummary} – ${priceLabel} | GIFT AND GEAR Nellimoodu`;
  const seoDesc = `${product.shortDescription} Available in ${product.variants.length > 1 ? `${product.variants.length} colours` : 'studio finish'} at GIFT AND GEAR, Nellimoodu, Thiruvananthapuram, Kerala. Order via WhatsApp.`;
  const ogImage = encodeURI(defaultVariant.imageUrl);

  return {
    title: seoTitle,
    description: seoDesc,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDesc,
      url: `/products/${product.slug}`,
      type: 'website',
      images: [
        {
          url: ogImage,
          width: defaultVariant.width,
          height: defaultVariant.height,
          alt: `${product.name} ${defaultVariant.colorName} – ${product.category} at GIFT AND GEAR Nellimoodu`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDesc,
      images: [ogImage],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(slug, 4);

  return (
    <>
      <JsonLd data={buildProductJsonLd(product)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: product.category, path: `/?category=${encodeURIComponent(product.category)}` },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
