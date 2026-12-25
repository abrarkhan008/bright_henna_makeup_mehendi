import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Calendar, Instagram, Sparkles, CheckCircle2 } from 'lucide-react';
import { SERVICE_PACKAGES, ServicePackage } from '../data/catalog';
import { BRAND } from '../data/brand';
import {
  BookingDetails,
  buildWhatsAppUrl,
  formatBookingWhatsAppMessage,
  generateRef,
} from '../lib/whatsapp';

interface BookingModalProps {
  open: boolean;
  presetCategory?: string;
  presetPackage?: ServicePackage | null;
  presetNote?: string;
  onClose: () => void;
}

const CATEGORIES = ['Mehandi', 'Makeup', 'Hairstyle', 'Saree Draping', 'Workshop'] as const;

export const BookingModal: React.FC<BookingModalProps> = ({
  open,
  presetCategory,
  presetPackage,
  presetNote,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<string>('Mehandi');
  const [selectedPkgId, setSelectedPkgId] = useState<string>(SERVICE_PACKAGES[0].id);
  const [eventDate, setEventDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Morning (8 AM – 12 PM)');
  const [city, setCity] = useState('Kolar');
  const [venueAddress, setVenueAddress] = useState('');
  const [guests, setGuests] = useState('1 Bride');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState<BookingDetails | null>(null);

  useEffect(() => {
    if (!open) return;
    setSubmitted(null);
    if (presetPackage) {
      setCategory(presetPackage.category);
      setSelectedPkgId(presetPackage.id);
    } else if (presetCategory) {
      const normalized = CATEGORIES.find((c) => c.toLowerCase() === presetCategory.toLowerCase());
      if (normalized) {
        setCategory(normalized);
        const first = SERVICE_PACKAGES.find((p) => p.category === normalized);
        if (first) setSelectedPkgId(first.id);
      }
    }
    if (presetNote) {
      setNotes(`Inspired by: ${presetNote}`);
    }
  }, [open, presetCategory, presetPackage, presetNote]);

  const categoryPackages = SERVICE_PACKAGES.filter((p) => p.category === category);
  const activePackage =
    SERVICE_PACKAGES.find((p) => p.id === selectedPkgId) || categoryPackages[0] || SERVICE_PACKAGES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const booking: BookingDetails = {
      bookingRef: generateRef('BKB'),
      name: name.trim(),
      phone: phone.trim(),
      serviceCategory: category,
      packageName: activePackage.title,
      priceEstimate: activePackage.priceLabel,
      eventDate,
      timeSlot,
      city,
      venueAddress: venueAddress.trim(),
      guests: guests.trim(),
      notes: notes.trim(),
    };
    setSubmitted(booking);
    window.open(buildWhatsAppUrl(formatBookingWhatsAppMessage(booking)), '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-obsidian/88 p-4 backdrop-blur-lg"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-luxury relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] p-6 sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close booking"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-obsidian/70 text-gold-light hover:bg-gold hover:text-obsidian"
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <>
                <div className="pr-10">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    <Sparkles className="h-3 w-3 text-gold" />
                    Direct WhatsApp Reservation
                  </span>
                  <h2 className="font-display mt-3 text-3xl font-semibold text-ivory sm:text-4xl">
                    Book Your <span className="text-gold-foil italic">Appointment</span>
                  </h2>
                  <p className="mt-1 text-xs text-ivory-muted">
                    Fill your event details below — your booking inquiry opens instantly on WhatsApp ({BRAND.phoneDisplay}).
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {/* Category Chips */}
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Select Service
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setCategory(cat);
                            const match = SERVICE_PACKAGES.find((p) => p.category === cat);
                            if (match) setSelectedPkgId(match.id);
                          }}
                          className={`rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition ${
                            category === cat
                              ? 'bg-gold-gradient text-obsidian shadow-gold'
                              : 'border border-gold/25 bg-obsidian/70 text-ivory-muted hover:text-ivory'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Package Select */}
                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Choose Package
                    </label>
                    <select
                      value={selectedPkgId}
                      onChange={(e) => setSelectedPkgId(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {categoryPackages.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title} — {p.priceLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile"
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-3">
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-3.5 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Time Slot
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-3 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                      >
                        <option>Morning (8 AM – 12 PM)</option>
                        <option>Afternoon (12 PM – 4 PM)</option>
                        <option>Evening (4 PM – 8 PM)</option>
                        <option>Full Day / Early Muhurtham</option>
                      </select>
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
                        {BRAND.serviceAreas.map((area) => (
                          <option key={area}>{area}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Guests / Hands
                      </label>
                      <input
                        type="text"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        placeholder="e.g. 1 Bride + 5 Family"
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Venue / Area
                      </label>
                      <input
                        type="text"
                        value={venueAddress}
                        onChange={(e) => setVenueAddress(e.target.value)}
                        placeholder="Kalyana Mantapa / Home area"
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                      Design Inspiration / Special Requests
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Portrait request, bridal theme, saree color, workshop batch timing..."
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-obsidian/90 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:scale-[1.01]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Booking to WhatsApp
                    </button>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-full border border-gold/30 bg-velvet px-6 py-3.5 text-xs font-semibold text-gold-light hover:bg-gold/15"
                    >
                      <Instagram className="h-4 w-4" />
                      DM on Insta
                    </a>
                  </div>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-obsidian shadow-gold">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <span className="mt-4 block text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                  Reference {submitted.bookingRef}
                </span>
                <h3 className="font-display mt-2 text-3xl text-ivory sm:text-4xl">
                  Booking Inquiry Ready!
                </h3>
                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-ivory-muted sm:text-sm">
                  WhatsApp has been launched with your full booking details for <strong className="text-gold-light">{submitted.packageName}</strong> on <strong className="text-gold-light">{submitted.eventDate || 'your selected date'}</strong>.
                </p>

                <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3">
                  <a
                    href={buildWhatsAppUrl(formatBookingWhatsAppMessage(submitted))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Re-Open WhatsApp Chat
                  </a>
                  <button
                    onClick={onClose}
                    className="flex items-center justify-center gap-2 rounded-full border border-gold/30 py-3 text-xs font-medium text-gold-light"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Back to Studio
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
