import { CartItem } from '@/types/product';
import { WHATSAPP_NUMBER } from './business';

export { WHATSAPP_NUMBER, WHATSAPP_DISPLAY_NUMBER } from './business';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildSingleOrderMessage(params: {
  productName: string;
  colorName: string;
  quantity: number;
  unitPrice: number;
}): string {
  const total = params.unitPrice * params.quantity;
  return [
    'Hello GIFT AND GEAR!',
    '',
    'I would like to order:',
    '',
    `Product: ${params.productName}`,
    `Colour: ${params.colorName}`,
    `Quantity: ${params.quantity}`,
    `Price: ${formatINR(params.unitPrice)} each`,
    `Total: ${formatINR(total)}`,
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
  deliveryCharge: number;
  grandTotal: number;
}): string {
  const { customerName, phone, address, notes, items, subtotal, deliveryCharge, grandTotal } =
    params;

  const itemLines = items.flatMap((item, idx) => [
    `${idx + 1}. ${item.productName}`,
    `   Colour: ${item.colorName}`,
    `   Quantity: ${item.quantity}`,
    `   Price: ${formatINR(item.unitPrice)} each`,
    `   Item Total: ${formatINR(item.unitPrice * item.quantity)}`,
    '',
  ]);

  const lines = [
    'Hello GIFT AND GEAR!',
    '',
    'I would like to place an order:',
    '',
    '--- CUSTOMER DETAILS ---',
    `Name: ${customerName.trim()}`,
    `Phone: ${phone.trim()}`,
    `Delivery Address: ${address.trim()}`,
    ...(notes && notes.trim() ? [`Note: ${notes.trim()}`] : []),
    '',
    '--- ORDER ITEMS ---',
    ...itemLines,
    '--- ORDER SUMMARY ---',
    `Subtotal: ${formatINR(subtotal)}`,
    `Delivery Charge: ${deliveryCharge === 0 ? 'FREE' : formatINR(deliveryCharge)}`,
    `Final Total: ${formatINR(grandTotal)}`,
    '',
    'Please confirm my order.',
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
