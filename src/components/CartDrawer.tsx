import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Truck,
  Instagram,
  Sparkles,
} from 'lucide-react';
import {
  CartItem,
  OrderDetails,
  buildWhatsAppUrl,
  formatINR,
  formatOrderWhatsAppMessage,
  generateRef,
} from '../lib/whatsapp';
import { BRAND } from '../data/brand';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantLabel: string, delta: number) => void;
  onRemove: (productId: string, variantLabel: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Kolar');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<OrderDetails['paymentMethod']>(
    'UPI / GPay / PhonePe'
  );
  const [notes, setNotes] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderDetails | null>(null);
  const [error, setError] = useState('');

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );
  const shipping = subtotal === 0 || subtotal >= BRAND.freeShippingThreshold ? 0 : BRAND.standardShippingFee;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, BRAND.freeShippingThreshold - subtotal);
  const freeProgress = Math.min(100, (subtotal / BRAND.freeShippingThreshold) * 100);

  const handleClose = () => {
    onClose();
    if (step === 'confirmed') {
      setTimeout(() => setStep('bag'), 300);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setError('Please enter your name, phone number, and delivery address.');
      return;
    }
    setError('');
    const order: OrderDetails = {
      orderId: generateRef('BH'),
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim() || 'Kolar',
      address: address.trim(),
      paymentMethod,
      notes: notes.trim(),
      items: [...items],
      subtotal,
      shipping,
      total,
    };
    setConfirmedOrder(order);
    setStep('confirmed');
    const waUrl = buildWhatsAppUrl(formatOrderWhatsAppMessage(order));
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClearCart();
  };

  const copyUpi = () => {
    navigator.clipboard?.writeText(BRAND.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 1800);
  };

  const copyOrderSummary = () => {
    if (!confirmedOrder) return;
    navigator.clipboard?.writeText(formatOrderWhatsAppMessage(confirmedOrder));
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[90] bg-obsidian/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-[95] flex w-full max-w-md flex-col border-l border-gold/25 bg-[#100C0A] shadow-luxury"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gold/15 px-5 py-4">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    onClick={() => setStep('bag')}
                    className="mr-1 rounded-full border border-gold/25 p-1.5 text-gold-light hover:bg-gold/10"
                    aria-label="Back to bag"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <ShoppingBag className="h-5 w-5 text-gold" />
                <h2 className="font-royal text-sm tracking-[0.2em] text-ivory">
                  {step === 'bag' && `YOUR BAG (${items.reduce((s, i) => s + i.quantity, 0)})`}
                  {step === 'checkout' && 'CHECKOUT & ORDER'}
                  {step === 'confirmed' && 'ORDER CONFIRMED'}
                </h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-gold-light hover:bg-gold/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {step === 'bag' && (
                <>
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/25 bg-velvet text-gold/70">
                        <ShoppingBag className="h-8 w-8" />
                      </div>
                      <h3 className="font-display mt-5 text-2xl text-ivory">Your bag is empty</h3>
                      <p className="mt-2 max-w-xs text-xs text-ivory-muted">
                        Explore our hand-rolled organic henna cones, bridal gift boxes, and botanical stain-lock care essentials.
                      </p>
                      <button
                        onClick={() => {
                          handleClose();
                          document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="mt-6 rounded-full bg-gold-gradient px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold"
                      >
                        Shop Organic Cones
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {/* Free Shipping Bar */}
                      <div className="rounded-2xl border border-gold/20 bg-velvet/70 p-3.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="flex items-center gap-1.5 text-ivory">
                            <Truck className="h-3.5 w-3.5 text-gold" />
                            {remainingForFree === 0 ? (
                              <span className="text-emerald-300">Unlocked FREE Delivery!</span>
                            ) : (
                              <>
                                Add <strong className="text-gold-light">{formatINR(remainingForFree)}</strong> for FREE Delivery
                              </>
                            )}
                          </span>
                          <span className="text-gold-light">{Math.round(freeProgress)}%</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-obsidian">
                          <div
                            className="h-full rounded-full bg-gold-gradient transition-all duration-500"
                            style={{ width: `${freeProgress}%` }}
                          />
                        </div>
                      </div>

                      {/* Cart Items */}
                      <div className="space-y-3.5">
                        {items.map((item) => (
                          <div
                            key={`${item.productId}-${item.variantLabel}`}
                            className="flex gap-3.5 rounded-2xl border border-gold/15 bg-espresso/90 p-3"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-20 w-20 shrink-0 rounded-xl object-cover"
                            />
                            <div className="flex flex-1 flex-col justify-between">
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h4 className="font-display text-lg font-semibold leading-tight text-ivory">
                                    {item.name}
                                  </h4>
                                  <p className="text-[11px] text-gold-light/80">{item.variantLabel}</p>
                                </div>
                                <button
                                  onClick={() => onRemove(item.productId, item.variantLabel)}
                                  className="text-ivory-muted transition hover:text-rose-400"
                                  aria-label="Remove item"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>

                              <div className="mt-2 flex items-center justify-between">
                                <div className="flex items-center gap-2 rounded-full border border-gold/25 bg-obsidian px-1 py-0.5">
                                  <button
                                    onClick={() => onUpdateQty(item.productId, item.variantLabel, -1)}
                                    className="flex h-6 w-6 items-center justify-center rounded-full text-gold-light hover:bg-gold/15"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="min-w-[20px] text-center text-xs font-semibold text-ivory">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQty(item.productId, item.variantLabel, 1)}
                                    className="flex h-6 w-6 items-center justify-center rounded-full text-gold-light hover:bg-gold/15"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <span className="text-sm font-semibold text-gold-light">
                                  {formatINR(item.price * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="rounded-2xl border border-gold/20 bg-velvet/60 p-3.5 text-xs text-ivory-muted">
                    Your itemized order invoice will be generated instantly and opened directly in WhatsApp (<strong className="text-gold-light">{BRAND.phoneDisplay}</strong>) for quick confirmation &amp; dispatch.
                  </div>

                  {error && (
                    <div className="rounded-xl border border-rose-500/40 bg-rose-950/50 px-3.5 py-2.5 text-xs text-rose-200">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Aishwarya Reddy"
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit number"
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-3.5 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        City *
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                      >
                        <option>Kolar</option>
                        <option>Bangalore</option>
                        <option>KGF</option>
                        <option>Malur</option>
                        <option>Other City (India)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Delivery Address &amp; Pincode *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Street / Landmark / Pincode"
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Payment Preference
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2">
                      {(['UPI / GPay / PhonePe', 'Cash on Delivery (Kolar Only)'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                            paymentMethod === method
                              ? 'border-gold bg-gold/15 text-gold-light'
                              : 'border-gold/20 bg-obsidian/70 text-ivory-muted'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>

                    {paymentMethod === 'UPI / GPay / PhonePe' && (
                      <div className="mt-2.5 flex items-center justify-between rounded-xl border border-gold/25 bg-velvet/70 px-3.5 py-2.5">
                        <div>
                          <div className="text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
                            Studio UPI ID
                          </div>
                          <div className="text-xs font-semibold text-gold-light">{BRAND.upiId}</div>
                        </div>
                        <button
                          type="button"
                          onClick={copyUpi}
                          className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-obsidian px-3 py-1 text-[10px] font-semibold text-gold-light"
                        >
                          {copiedUpi ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          {copiedUpi ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Event Date / Gift Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Need by Friday for wedding"
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                    />
                  </div>
                </form>
              )}

              {step === 'confirmed' && confirmedOrder && (
                <div className="space-y-5 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-obsidian shadow-gold">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                      Order Reference {confirmedOrder.orderId}
                    </div>
                    <h3 className="font-display mt-2 text-3xl text-ivory">Thank You, {confirmedOrder.customerName}!</h3>
                    <p className="mt-2 text-xs leading-relaxed text-ivory-muted">
                      Your order has been formatted and sent to WhatsApp. If WhatsApp didn't open automatically, tap the button below to complete confirmation.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-gold/25 bg-velvet/70 p-4 text-left text-xs">
                    <div className="flex justify-between border-b border-gold/15 pb-2 text-gold-light">
                      <span>Order Total</span>
                      <span className="font-bold">{formatINR(confirmedOrder.total)}</span>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-ivory/85">
                      {confirmedOrder.items.map((it) => (
                        <div key={`${it.productId}-${it.variantLabel}`} className="flex justify-between gap-2">
                          <span className="truncate">
                            {it.name} ({it.variantLabel}) × {it.quantity}
                          </span>
                          <span className="shrink-0">{formatINR(it.price * it.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={buildWhatsAppUrl(formatOrderWhatsAppMessage(confirmedOrder))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Open Order in WhatsApp
                    </a>
                    <button
                      onClick={copyOrderSummary}
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/30 bg-velvet py-3 text-xs font-semibold text-gold-light"
                    >
                      {copiedSummary ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      {copiedSummary ? 'Order Summary Copied!' : 'Copy Invoice Summary'}
                    </button>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full border border-gold/20 bg-obsidian py-2.5 text-[11px] text-ivory-muted hover:text-gold-light"
                    >
                      <Instagram className="h-3.5 w-3.5 text-gold" />
                      Also DM on Instagram
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {step !== 'confirmed' && items.length > 0 && (
              <div className="border-t border-gold/20 bg-obsidian/95 px-5 py-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-ivory-muted">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ivory-muted">
                    <span>Delivery</span>
                    <span className={shipping === 0 ? 'text-emerald-300' : ''}>
                      {shipping === 0 ? 'FREE' : formatINR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-gold/15 pt-2 text-base font-semibold text-gold-light">
                    <span>Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    onClick={() => setStep('checkout')}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:scale-[1.01]"
                  >
                    Proceed to Order
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:scale-[1.01]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Place Order via WhatsApp
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
