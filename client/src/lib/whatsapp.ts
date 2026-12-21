import { CartItem } from '@/types/product';
import { buildProductUrl, WHATSAPP_NUMBER } from './business';

export { WHATSAPP_NUMBER, WHATSAPP_DISPLAY_NUMBER } from './business';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildSingleOrderMessage(params: {
  productSlug: string;
  productName: string;
  colorName: string;
  colorSlug?: string;
  quantity: number;
  unitPrice: number;
}): string {
  const total = params.unitPrice * params.quantity;
  const productLink = buildProductUrl(params.productSlug, params.colorSlug);
  return [
    'Hello GIFT AND GEAR!',
    '',
    'I would like to order:',
    '',
    `Product: ${params.productName}`,
    `${params.colorName === '10 Pieces – Mixed Designs' ? 'Pack' : 'Colour'}: ${params.colorName}`,
    `Quantity: ${params.quantity}`,
    `Price: ${formatINR(params.unitPrice)}`,
    `Product Link: ${productLink}`,
    `Total Product Amount: ${formatINR(total)}`,
    '',
    'Delivery is available all over India. Our team will contact you to confirm delivery details and applicable charges.',
    '',
    'Please confirm my order.',
  ].join('\n');
}

export function buildCheckoutOrderMessage(params: {
  customerName: string;
  phone: string;
  address: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
}): string {
  const { customerName, phone, address, notes, items, subtotal } = params;

  const itemLines = items.flatMap((item, idx) => {
    const productLink = buildProductUrl(item.productSlug, item.colorSlug);
    return [
      `${idx + 1}. ${item.productName}`,
      `${item.colorName === '10 Pieces – Mixed Designs' ? 'Pack' : 'Colour'}: ${item.colorName}`,
      `Quantity: ${item.quantity}`,
      `Price: ${formatINR(item.unitPrice)}`,
      `Product Link: ${productLink}`,
      '',
    ];
  });

  const lines = [
    'Hello GIFT AND GEAR!',
    '',
    'I would like to place an order.',
    '',
    'CUSTOMER DETAILS',
    `Name: ${customerName.trim()}`,
    `Phone: ${phone.trim()}`,
    `Delivery Location: ${address.trim()}`,
    ...(notes && notes.trim() ? [`Note: ${notes.trim()}`] : []),
    '',
    'ORDER DETAILS',
    '',
    ...itemLines,
    `Total Product Amount: ${formatINR(subtotal)}`,
    '',
    'Delivery is available all over India. Our team will contact you to confirm delivery details and applicable charges.',
    '',
    'Please confirm my order.',
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
