export interface ProductVariant {
  colorName: string;
  colorSlug: string;
  colorHex: string;
  imageUrl: string;
  relativePath: string;
  filename: string;
  price: number;
  width: number;
  height: number;
  available: boolean;
  stock: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface HeroShowcaseImage {
  src: string;
  width: number;
  height: number;
}

export interface ProductGalleryImage {
  imageUrl: string;
  width: number;
  height: number;
  label: string;
}

export interface Product {
  slug: string;
  modelKey: string;
  name: string;
  category: string;
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  currency: string;
  hasMultipleVariants: boolean;
  defaultVariantColor: string;
  packInfo?: string;
  galleryImages?: ProductGalleryImage[];
  isHotSale?: boolean;
  isFastMoving?: boolean;
  shortDescription: string;
  description: string;
  specs: ProductSpec[];
  variants: ProductVariant[];
  featuredOrder: number;
}

export interface CategoryCount {
  name: string;
  count: number;
}

export interface CartItem {
  productSlug: string;
  productName: string;
  category: string;
  colorName: string;
  colorSlug: string;
  colorHex: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
}
