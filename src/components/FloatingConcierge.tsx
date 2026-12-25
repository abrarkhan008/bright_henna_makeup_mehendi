import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Instagram, Phone, X } from 'lucide-react';
import { BRAND } from '../data/brand';
import { openQuickWhatsApp } from '../lib/whatsapp';

export const FloatingConcierge: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[75] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            className="glass-luxury w-64 overflow-hidden rounded-2xl p-3 shadow-luxury"
          >
            <div className="border-b border-gold/15 px-2 pb-2.5">
              <div className="font-royal text-[11px] tracking-[0.2em] text-gold-light">
                DIRECT CONCIERGE
              </div>
              <div className="text-[11px] text-ivory-muted">
                Chat live with Bright Henna
              </div>
            </div>

            <div className="mt-2.5 space-y-2">
              <button
                onClick={() => openQuickWhatsApp()}
                className="flex w-full items-center gap-3 rounded-xl bg-emerald-600/90 px-3.5 py-2.5 text-left text-xs font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <div>
                  <div>WhatsApp Chat</div>
                  <div className="text-[10px] font-normal text-emerald-100">Instant reply &amp; booking</div>
                </div>
              </button>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center gap-3 rounded-xl border border-gold/25 bg-gradient-to-r from-[#58223d]/60 to-[#2e1714]/80 px-3.5 py-2.5 text-left text-xs font-semibold text-ivory transition hover:border-gold/55"
              >
                <Instagram className="h-4 w-4 shrink-0 text-gold-light" />
                <div>
                  <div>Instagram DM</div>
                  <div className="text-[10px] font-normal text-ivory-muted">@{BRAND.instagramHandle}</div>
                </div>
              </a>

              <a
                href={`tel:+91${BRAND.phoneRaw}`}
                className="flex w-full items-center gap-3 rounded-xl border border-gold/20 bg-obsidian/80 px-3.5 py-2.5 text-left text-xs font-semibold text-gold-light transition hover:bg-gold/15"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <div>
                  <div>Call Studio</div>
                  <div className="text-[10px] font-normal text-ivory-muted">{BRAND.phoneDisplay}</div>
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle WhatsApp and Instagram chat"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient text-obsidian shadow-gold-lg transition-transform duration-300 hover:scale-105"
      >
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full bg-gold/40 opacity-60" />
        )}
        <span className="relative">
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </span>
      </button>
    </div>
  );
};
