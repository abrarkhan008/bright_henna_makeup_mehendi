import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Leaf,
  ShoppingBag,
  Star,
  ShieldCheck,
  Droplets,
  Sparkles,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { CONE_PRODUCTS, ConeProduct } from '../data/catalog';
import { BRAND } from '../data/brand';
import { buildWhatsAppUrl, formatINR } from '../lib/whatsapp';
import { HennaCone3D } from './HennaCone3D';
import { TiltCard3D } from './TiltCard3D';

interface ConesShopSectionProps {
  onAddToCart: (product: ConeProduct, variantIndex: number) => void;
}

const ProductCard: React.FC<{
  product: ConeProduct;
  onAddToCart: (product: ConeProduct, variantIndex: number) => void;
}> = ({ product, onAddToCart }) => {
  const [selectedIdx, setSelectedIdx] = useState(
    product.variants.length > 2 ? 2 : 0
  );
  const [addedPulse, setAddedPulse] = useState(false);

  const variant = product.variants[selectedIdx];

  const handleAdd = () => {
    onAddToCart(product, selectedIdx);
    setAddedPulse(true);
    setTimeout(() => setAddedPulse(false), 1200);
  };

  return (
    <TiltCard3D intensity={6} className="h-full rounded-3xl">
      <div className="glass-luxury group flex h-full flex-col overflow-hidden rounded-3xl transition-colors hover:border-gold/50">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-obsidian">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold">
              {product.badge}
            </span>
          )}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-ivory">
            <span className="inline-flex items-center gap-1 rounded-full bg-obsidian/75 px-2.5 py-1 backdrop-blur-md">
              <Star className="h-3 w-3 fill-gold text-gold" />
              {product.rating} ({product.reviews})
            </span>
            <span className="rounded-full bg-obsidian/75 px-2.5 py-1 text-gold-light backdrop-blur-md">
              {product.stainTime}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <h3 className="font-display text-2xl font-semibold leading-snug text-ivory">
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-gold-light/85">{product.subtitle}</p>
            <p className="mt-3 text-xs leading-relaxed text-ivory-muted">{product.description}</p>

            {/* Key Ingredients Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {product.ingredients.slice(0, 3).map((ing) => (
                <span
                  key={ing}
                  className="rounded-full border border-gold/15 bg-obsidian/60 px-2.5 py-1 text-[10px] text-ivory/80"
                >
                  {ing}
                </span>
              ))}
            </div>

            {/* Pack Selector */}
            <div className="mt-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory-muted">
                Choose Pack
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2">
                {product.variants.map((v, i) => {
                  const active = i === selectedIdx;
                  return (
                    <button
                      key={v.label}
                      onClick={() => setSelectedIdx(i)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                        active
                          ? 'border-gold bg-gold/15 text-ivory shadow-[0_0_20px_-8px_rgba(212,175,55,0.6)]'
                          : 'border-gold/15 bg-obsidian/45 text-ivory-muted hover:border-gold/35 hover:text-ivory'
                      }`}
                    >
                      <div>
                        <div className="font-medium text-ivory">{v.label}</div>
                        <div className="text-[10px] text-gold-light/75">{v.note}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gold-light">{formatINR(v.price)}</div>
                        {v.compareAt && (
                          <div className="text-[10px] text-ivory-muted line-through">
                            {formatINR(v.compareAt)}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 space-y-2.5">
            <button
              onClick={handleAdd}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-obsidian shadow-gold transition-all hover:scale-[1.02]"
            >
              <ShoppingBag className="h-4 w-4" />
              {addedPulse ? 'Added to Bag ✓' : `Add to Bag • ${formatINR(variant.price)}`}
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hello ${BRAND.name}! 🌿 I'd like to directly order:\n• ${product.name} (${variant.label}) — ${formatINR(variant.price)}\nPlease share delivery details & UPI payment info!`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-950/40 py-2.5 text-[11px] font-medium text-emerald-200 transition hover:bg-emerald-900/50"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Instant Order via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </TiltCard3D>
  );
};

export const ConesShopSection: React.FC<ConesShopSectionProps> = ({ onAddToCart }) => {
  return (
    <section id="shop" className="relative overflow-hidden bg-espresso py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-32 top-24 h-[520px] w-[520px] rounded-full bg-gold/8 blur-[150px]" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-henna/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero 3D Interactive Organic Cone Showcase */}
        <div className="glass-luxury grid items-center gap-8 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-obsidian/75 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              <Leaf className="h-3 w-3 text-emerald-400" />
              100% Handmade Organic Atelier
            </span>
            <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
              Fresh Rolled <br />
              <span className="text-gold-foil italic">Organic Henna</span> Cones
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory-muted sm:text-base">
              Handcrafted in small fresh batches using triple-sifted Rajasthan Sojat henna, pure steam-distilled eucalyptus &amp; clove oils. Zero chemicals, zero PPD, zero artificial dyes — safe for brides, kids &amp; expecting mothers.
            </p>

            {/* 4 Purity Pillars */}
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-4">
              {[
                { icon: ShieldCheck, title: 'Zero Chemicals', sub: 'No PPD or black dye' },
                { icon: Droplets, title: 'Silky 0.3mm Tip', sub: 'Smooth clog-free flow' },
                { icon: Sparkles, title: 'Deep Dark Stain', sub: 'Rich mahogany 10–14 days' },
                { icon: Truck, title: 'Fresh Dispatch', sub: 'Kolar, Bangalore & India' },
              ].map((feat) => (
                <div
                  key={feat.title}
                  className="flex items-start gap-3 rounded-2xl border border-gold/15 bg-obsidian/55 p-3.5"
                >
                  <feat.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <div className="text-xs font-semibold text-ivory">{feat.title}</div>
                    <div className="mt-0.5 text-[11px] text-ivory-muted">{feat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gold/10 blur-[90px]" />
            <HennaCone3D />
          </div>
        </div>

        {/* Shop Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Order Directly Online
            </span>
            <h3 className="font-display mt-2 text-3xl font-semibold text-ivory sm:text-4xl lg:text-5xl">
              The Organic <span className="text-gold-foil italic">Boutique</span>
            </h3>
          </div>
          <p className="max-w-md text-xs text-ivory-muted sm:text-right sm:text-sm">
            Free delivery on orders above <span className="font-semibold text-gold-light">₹{BRAND.freeShippingThreshold}</span>. Pay securely via UPI / GPay / PhonePe or Cash on Delivery (Kolar). Orders confirm instantly via WhatsApp.
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CONE_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
