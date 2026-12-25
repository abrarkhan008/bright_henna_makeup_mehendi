import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  MapPin,
  Instagram,
  MessageCircle,
  Sparkles,
  Calendar,
  ShoppingBag,
  Phone,
  Star,
  ArrowDown,
  ShieldCheck,
  Leaf,
  Heart,
  CheckCircle2,
} from 'lucide-react';
import { BRAND } from './data/brand';
import { ConeProduct, ServicePackage, TESTIMONIALS } from './data/catalog';
import { CartItem, openQuickWhatsApp } from './lib/whatsapp';
import { HeroMandalaScene } from './components/HeroMandalaScene';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { BeautyServicesSection } from './components/BeautyServicesSection';
import { ConesShopSection } from './components/ConesShopSection';
import { CartDrawer } from './components/CartDrawer';
import { BookingModal } from './components/BookingModal';
import { FloatingConcierge } from './components/FloatingConcierge';
import { Preloader } from './components/Preloader';
import { TiltCard3D } from './components/TiltCard3D';

const CART_STORAGE_KEY = 'bright_henna_cart_v1';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPresetCategory, setBookingPresetCategory] = useState<string | undefined>();
  const [bookingPresetPkg, setBookingPresetPkg] = useState<ServicePackage | null>(null);
  const [bookingPresetNote, setBookingPresetNote] = useState<string | undefined>();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1250);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 2600);
  };

  const handleAddToCart = (product: ConeProduct, variantIndex: number) => {
    const variant = product.variants[variantIndex];
    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.productId === product.id && i.variantLabel === variant.label
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id && i.variantLabel === variant.label
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          variantLabel: variant.label,
          price: variant.price,
          quantity: 1,
          image: product.image,
        },
      ];
    });
    showToast(`Added ${product.name} (${variant.label}) to your bag`);
  };

  const handleUpdateQty = (productId: string, variantLabel: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.productId === productId && i.variantLabel === variantLabel
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, variantLabel: string) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variantLabel === variantLabel))
    );
  };

  const openBooking = (opts?: { category?: string; pkg?: ServicePackage; note?: string }) => {
    setBookingPresetCategory(opts?.category);
    setBookingPresetPkg(opts?.pkg ?? null);
    setBookingPresetNote(opts?.note);
    setBookingOpen(true);
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div id="top" className="min-h-screen bg-obsidian text-ivory selection:bg-gold/30 selection:text-gold-light">
      <Preloader visible={loading} />

      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenBooking={(category) => openBooking({ category })}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-24 z-[100] -translate-x-1/2 rounded-full border border-gold/45 bg-obsidian/92 px-5 py-2.5 text-xs font-medium text-gold-light shadow-gold backdrop-blur-xl">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {toast}
          </span>
        </div>
      )}

      {/* ==================== 3D LUXURY HERO SECTION ==================== */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0A0706] pt-20 pb-10 sm:pt-22 sm:pb-12">
        {/* Background Editorial Photography with Moody Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src={BRAND.heroImage}
            alt="Luxury Bridal Mehandi by Bright Henna"
            className="h-full w-full object-cover object-center opacity-55 sm:opacity-62"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090605]/95 via-[#0B0807]/76 to-[#0B0807]/38" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55" />
        </div>

        {/* Full Interactive 3D WebGL Mandala Scene */}
        <HeroMandalaScene />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            {/* Credentials Pill */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-gold/35 bg-obsidian/75 px-4 py-1.5 backdrop-blur-md"
            >
              <Award className="h-3.5 w-3.5 text-gold" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                Certified Artist
              </span>
              <span className="h-1 w-1 rounded-full bg-gold" />
              <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] text-ivory/85">
                <MapPin className="h-3 w-3 text-gold" />
                {BRAND.locations}
              </span>
            </motion.div>

            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="font-display mt-4 text-5xl font-semibold leading-[0.98] tracking-tight text-ivory sm:mt-5 sm:text-6xl md:text-7xl lg:text-[78px]"
            >
              Timeless <br />
              <span className="text-gold-shimmer italic">Bright Henna</span> <br />
              &amp; Bridal Couture
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15, duration: 0.7 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/85 sm:mt-5 sm:text-base"
            >
              Bespoke Bridal Mehandi, luminous HD &amp; Airbrush Makeup, Floral Hairstyles, Precision Saree Draping, Certified Workshops &amp; fresh hand-rolled Organic Henna Cones.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.28, duration: 0.7 }}
              className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7"
            >
              <button
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold transition-all hover:scale-[1.03] hover:shadow-gold-lg sm:px-7 sm:py-4"
              >
                <Calendar className="h-4 w-4" />
                Book Your Date
              </button>

              <a
                href="#shop"
                className="inline-flex items-center gap-2.5 rounded-full border border-gold/45 bg-obsidian/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md transition-all hover:border-gold hover:bg-gold/15 sm:px-7 sm:py-4"
              >
                <ShoppingBag className="h-4 w-4" />
                Shop Organic Cones
              </a>
            </motion.div>

            {/* Trust Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-7 grid max-w-lg grid-cols-3 gap-4 border-t border-gold/20 pt-4 sm:mt-10 sm:gap-5 sm:pt-5"
            >
              {[
                { val: '500+', label: 'Brides Styled' },
                { val: '100%', label: 'Organic Paste' },
                { val: '4.9★', label: 'Client Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-2xl font-semibold text-gold-foil sm:text-3xl">
                    {stat.val}
                  </div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Floating 3D Couture Logo Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.9 }}
            className="hidden justify-center lg:col-span-5 lg:flex"
          >
            <TiltCard3D intensity={12} className="rounded-full">
              <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-gold/35 bg-obsidian/65 p-5 shadow-[0_0_90px_-10px_rgba(212,175,55,0.45)] backdrop-blur-md xl:h-96 xl:w-96">
                <div className="pointer-events-none absolute -inset-4 animate-spin-slow rounded-full border border-dashed border-gold/30" />
                <img
                  src={BRAND.logoUrl}
                  alt="Bright Henna and Makeup Official Logo"
                  className="logo-blend h-full w-full rounded-full object-cover"
                />
              </div>
            </TiltCard3D>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          aria-label="Scroll down"
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-gold-light/70 transition hover:text-gold-light sm:flex"
        >
          <span>Explore</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </section>

      {/* ==================== MARQUEE RIBBON ==================== */}
      <div className="overflow-hidden border-y border-gold/20 bg-espresso py-3.5">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] items-center gap-10 whitespace-nowrap font-royal text-[11px] tracking-[0.3em] text-gold-light/85">
          {[...Array(2)].map((_, copyIdx) => (
            <React.Fragment key={copyIdx}>
              <span>BRIDAL MEHANDI</span>
              <span className="text-gold">✦</span>
              <span>HD &amp; AIRBRUSH MAKEUP</span>
              <span className="text-gold">✦</span>
              <span>COUTURE HAIRSTYLES</span>
              <span className="text-gold">✦</span>
              <span>PRECISION SAREE DRAPING</span>
              <span className="text-gold">✦</span>
              <span>ORGANIC HANDMADE CONES</span>
              <span className="text-gold">✦</span>
              <span>CERTIFIED WORKSHOPS</span>
              <span className="text-gold">✦</span>
              <span>KOLAR &amp; BANGALORE</span>
              <span className="text-gold">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ==================== ABOUT / SIGNATURE CRAFT ==================== */}
      <section id="about" className="relative overflow-hidden bg-espresso py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative lg:col-span-5">
            <TiltCard3D intensity={7} className="rounded-[2rem]">
              <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-obsidian p-3 shadow-luxury">
                <img
                  src="/images/hero-bridal-alt.png"
                  alt="Signature Bridal Artistry by Bright Henna"
                  className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                />
                <div className="glass-gold absolute bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl p-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gold/50 bg-obsidian">
                    <img
                      src={BRAND.logoUrl}
                      alt={BRAND.name}
                      className="logo-blend h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-royal text-xs tracking-[0.18em] text-gold-light">
                      CERTIFIED ARTIST
                    </div>
                    <div className="mt-0.5 text-xs text-ivory/90">
                      Professional Workshops • Kolar &amp; Bangalore
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-obsidian/65 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              <Sparkles className="h-3 w-3 text-gold" />
              The Bright Henna Promise
            </span>
            <h2 className="font-display mt-5 text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-6xl">
              Crafted Like <span className="text-gold-foil italic">Jewelry</span>, <br />
              Rooted in Pure Nature
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ivory-muted sm:text-base">
              At <strong className="text-ivory">Bright Henna</strong>, every bride is treated like an editorial muse. From hand-picking Rajasthan Sojat henna leaves and rolling silky organic cones fresh before your event, to sculpting glowing HD makeup, fresh jasmine bridal braids, and razor-sharp Kanjeevaram pleats — every detail is executed with calm, certified mastery.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Leaf,
                  title: 'Pure Botanical Formula',
                  desc: 'Zero PPD or black dyes — rich dark mahogany stain naturally.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Certified Expertise',
                  desc: 'Professionally trained & mentoring future artists via workshops.',
                },
                {
                  icon: Heart,
                  title: 'Bespoke Bridal Care',
                  desc: 'Punctual doorstep service across Kolar, Bangalore & beyond.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gold/20 bg-obsidian/60 p-5 transition hover:border-gold/45"
                >
                  <item.icon className="h-6 w-6 text-gold" />
                  <h3 className="font-display mt-3 text-xl font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => openQuickWhatsApp()}
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </button>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-obsidian/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light hover:bg-gold/15"
              >
                <Instagram className="h-4 w-4" />
                @{BRAND.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MEHENDI PORTFOLIO (2 VIDEOS + 10 PHOTOS) ==================== */}
      <PortfolioSection
        onBookLook={(lookTitle) =>
          openBooking({ category: 'Mehandi', note: `Design: ${lookTitle}` })
        }
      />

      {/* ==================== BEAUTY, HAIRSTYLE, SAREE & PACKAGES ==================== */}
      <BeautyServicesSection
        onBookCategory={(cat) => openBooking({ category: cat })}
        onSelectPackage={(pkg) => openBooking({ pkg })}
      />

      {/* ==================== 3D ORGANIC CONES BOUTIQUE & SHOP ==================== */}
      <ConesShopSection onAddToCart={handleAddToCart} />

      {/* ==================== CLIENT LOVE / TESTIMONIALS ==================== */}
      <section className="relative overflow-hidden bg-obsidian py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
              Words From Our Brides &amp; Students
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold text-ivory sm:text-5xl">
              Cherished <span className="text-gold-foil italic">Reviews</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t) => (
              <TiltCard3D key={t.id} intensity={6} className="h-full rounded-3xl">
                <div className="glass-luxury flex h-full flex-col justify-between rounded-3xl p-6">
                  <div>
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-ivory/85 italic">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-gold/15 pt-4">
                    <div className="font-display text-lg font-semibold text-ivory">{t.name}</div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-gold-light/80">
                      {t.service} • {t.city}
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONTACT & BOOKING BANNER ==================== */}
      <section id="contact" className="relative overflow-hidden bg-espresso py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-gold relative overflow-hidden rounded-[2.5rem] px-6 py-12 text-center shadow-gold-lg sm:px-12 sm:py-16">
            <div className="mx-auto mb-5 h-20 w-20 overflow-hidden rounded-full border border-gold/50 bg-obsidian p-1 shadow-gold">
              <img
                src={BRAND.logoUrl}
                alt={BRAND.name}
                className="logo-blend h-full w-full rounded-full object-cover"
              />
            </div>

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">
              Reserve Your Wedding Date Today
            </span>
            <h2 className="font-display mt-3 text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl">
              Let&apos;s Create Your <span className="text-gold-foil italic">Dream Look</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-ivory/85">
              Bridal slots fill quickly during wedding season across Kolar &amp; Bangalore. Message us directly on WhatsApp or Instagram DM to lock your date or order fresh organic henna cones.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:scale-105"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </button>
              <button
                onClick={() => openQuickWhatsApp()}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Now
              </button>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian/80 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold/15"
              >
                <Instagram className="h-4 w-4" />
                DM on Instagram
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-ivory/85">
              <a href={`tel:+91${BRAND.phoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-gold-light">
                <Phone className="h-3.5 w-3.5 text-gold" />
                {BRAND.phoneDisplay}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                Serving {BRAND.locations} &amp; Destination Weddings
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="border-t border-gold/20 bg-[#080605] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="logo-blend h-12 w-12 rounded-full border border-gold/35 object-cover"
            />
            <div>
              <div className="font-royal text-sm tracking-[0.22em] text-gold-foil">
                BRIGHT HENNA
              </div>
              <div className="text-[11px] text-ivory-muted">
                Certified Mehandi &amp; Makeup Artist • Organic Henna Cones
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-[11px] uppercase tracking-[0.2em] text-ivory-muted">
            <a href="#mehendi" className="hover:text-gold-light">Mehendi</a>
            <a href="#services" className="hover:text-gold-light">Makeup</a>
            <a href="#shop" className="hover:text-gold-light">Organic Cones</a>
            <a href="#packages" className="hover:text-gold-light">Workshops</a>
          </div>

          <div className="text-[11px] text-ivory-muted">
            © {new Date().getFullYear()} Bright Henna &amp; Makeup. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Interactive Drawers & Concierge */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <BookingModal
        open={bookingOpen}
        presetCategory={bookingPresetCategory}
        presetPackage={bookingPresetPkg}
        presetNote={bookingPresetNote}
        onClose={() => setBookingOpen(false)}
      />

      <FloatingConcierge />

      {/* Marquee keyframes helper */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
