import { BRAND } from '../data/brand';

export interface CartItem {
  productId: string;
  name: string;
  variantLabel: string;
  price: number;
  quantity: number;
  image: string;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'UPI / GPay / PhonePe' | 'Cash on Delivery (Kolar Only)';
  notes: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export interface BookingDetails {
  bookingRef: string;
  name: string;
  phone: string;
  serviceCategory: string;
  packageName: string;
  priceEstimate: string;
  eventDate: string;
  timeSlot: string;
  city: string;
  venueAddress: string;
  guests: string;
  notes: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return `${BRAND.currency}${amount.toLocaleString('en-IN')}`;
}

export function generateRef(prefix: string): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = new Date().getDate().toString().padStart(2, '0') + (new Date().getMonth() + 1).toString().padStart(2, '0');
  return `${prefix}-${stamp}-${rand}`;
}

export function formatOrderWhatsAppMessage(order: OrderDetails): string {
  const lines = order.items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.variantLabel}) × ${item.quantity} = ${formatINR(item.price * item.quantity)}`
  );

  return [
    `✨ *NEW ORDER — ${BRAND.name.toUpperCase()}* ✨`,
    `Order ID: *${order.orderId}*`,
    `──────────────────`,
    `*Customer:* ${order.customerName}`,
    `*Phone:* ${order.phone}`,
    `*City:* ${order.city}`,
    `*Address:* ${order.address}`,
    `*Payment:* ${order.paymentMethod}`,
    `──────────────────`,
    `*Items Ordered:*`,
    ...lines,
    `──────────────────`,
    `Subtotal: ${formatINR(order.subtotal)}`,
    `Shipping: ${order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}`,
    `*Total Amount: ${formatINR(order.total)}*`,
    order.notes ? `\n*Note:* ${order.notes}` : '',
    `\nPlease confirm availability & dispatch time. Thank you! 🌿`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function formatBookingWhatsAppMessage(booking: BookingDetails): string {
  return [
    `👑 *NEW BOOKING INQUIRY — ${BRAND.name.toUpperCase()}* 👑`,
    `Reference: *${booking.bookingRef}*`,
    `──────────────────`,
    `*Name:* ${booking.name}`,
    `*Phone:* ${booking.phone}`,
    `*Category:* ${booking.serviceCategory}`,
    `*Package:* ${booking.packageName} (${booking.priceEstimate})`,
    `*Event Date:* ${booking.eventDate || 'Flexible / To be discussed'}`,
    `*Preferred Time:* ${booking.timeSlot}`,
    `*City:* ${booking.city}`,
    booking.venueAddress ? `*Venue:* ${booking.venueAddress}` : '',
    booking.guests ? `*Guests / Hands:* ${booking.guests}` : '',
    booking.notes ? `*Special Requests:* ${booking.notes}` : '',
    `──────────────────`,
    `Hi! I'd love to confirm date availability and booking details. ✨`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function openQuickWhatsApp(customMessage?: string) {
  const msg =
    customMessage ||
    `Hello ${BRAND.name}! ✨ I visited your website and would love to inquire about your Bridal Mehandi / Makeup services or Organic Henna Cones.`;
  window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
}
