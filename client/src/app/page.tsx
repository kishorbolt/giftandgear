import { CATEGORIES, PRODUCTS } from '@/data/catalogue';
import { StorefrontCatalogue } from '@/components/StorefrontCatalogue';

export default function HomePage() {
  return <StorefrontCatalogue initialProducts={PRODUCTS} categories={CATEGORIES} />;
}
