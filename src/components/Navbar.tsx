import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Instagram, MessageCircle, Calendar } from 'lucide-react';
import { BRAND } from '../data/brand';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenBooking: (presetCategory?: string) => void;
}

const NAV_LINKS = [
  { label: 'Craft', href: '#about' },
  { label: 'Mehendi', href: '#mehendi' },
  { label: 'Beauty & Bridal', href: '#services' },
  { label: 'Organic Cones', href: '#shop' },
  { label: 'Workshops', href: '#packages' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOpenBooking }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-gold/20 bg-obsidian/88 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl'
            : 'bg-gradient-to-b from-obsidian/85 via-obsidian/45 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo Brand */}
          <a href="#top" className="group flex items-center gap-3 focus:outline-none">
            <div className="relative h-11 w-11 overflow-hidden rounded-full border border-gold/40 bg-obsidian p-0.5 shadow-gold transition-transform duration-500 group-hover:scale-105 sm:h-12 sm:w-12">
              <img
                src={BRAND.logoUrl}
                alt={BRAND.fullName}
                className="logo-blend h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="font-royal block text-sm font-semibold tracking-[0.2em] text-gold-foil sm:text-base">
                BRIGHT HENNA
              </span>
              <span className="block text-[9px] uppercase tracking-[0.28em] text-ivory-muted sm:text-[10px]">
                Kolar • Bangalore
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/80 transition-colors hover:text-gold-light"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-gradient transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-velvet/70 text-gold-light transition-all hover:border-gold hover:bg-gold/15 sm:flex"
            >
              <Instagram className="h-4 w-4" />
            </a>

            <button
              onClick={onOpenCart}
              aria-label="Open shopping bag"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-velvet/80 text-gold-light transition-all hover:border-gold hover:bg-gold/15 sm:h-10 sm:w-10"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold-gradient px-1 text-[10px] font-bold text-obsidian shadow-gold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="hidden items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian shadow-gold transition-all hover:scale-[1.03] hover:shadow-gold-lg md:inline-flex"
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Now
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-velvet/80 text-gold-light lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-obsidian/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-gold/15 px-5 py-4">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND.logoUrl}
                  alt={BRAND.name}
                  className="logo-blend h-11 w-11 rounded-full border border-gold/40 object-cover"
                />
                <div>
                  <div className="font-royal text-sm tracking-[0.2em] text-gold-foil">BRIGHT HENNA</div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
                    {BRAND.locations}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold-light"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex h-[calc(100vh-80px)] flex-col justify-between px-6 py-10">
              <nav className="flex flex-col gap-5">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="font-display border-b border-gold/10 pb-3 text-3xl font-medium tracking-wide text-ivory transition-colors hover:text-gold-light"
                  >
                    <span className="mr-3 font-sans text-xs tracking-[0.25em] text-gold/70">
                      0{idx + 1}
                    </span>
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient py-4 text-xs font-bold uppercase tracking-[0.22em] text-obsidian shadow-gold"
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/50 py-3 text-xs font-medium text-emerald-200"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-velvet py-3 text-xs font-medium text-gold-light"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
