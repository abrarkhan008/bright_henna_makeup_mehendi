import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Clock, Award, ArrowUpRight, Calendar } from 'lucide-react';
import { BEAUTY_SHOWCASE, SERVICE_PACKAGES, ServicePackage } from '../data/catalog';
import { TiltCard3D } from './TiltCard3D';

interface BeautyServicesSectionProps {
  onSelectPackage: (pkg: ServicePackage) => void;
  onBookCategory: (category: string) => void;
}

const PACKAGE_TABS: Array<'All' | ServicePackage['category']> = [
  'All',
  'Mehandi',
  'Makeup',
  'Hairstyle',
  'Saree Draping',
  'Workshop',
];

export const BeautyServicesSection: React.FC<BeautyServicesSectionProps> = ({
  onSelectPackage,
  onBookCategory,
}) => {
  const [activeTab, setActiveTab] = useState<'All' | ServicePackage['category']>('All');

  const visiblePackages =
    activeTab === 'All'
      ? SERVICE_PACKAGES
      : SERVICE_PACKAGES.filter((p) => p.category === activeTab);

  return (
    <>
      {/* Editorial 4-Pillar Services Showcase */}
      <section id="services" className="relative overflow-hidden bg-espresso py-20 sm:py-28">
        <div className="pointer-events-none absolute right-0 top-1/4 h-[460px] w-[460px] rounded-full bg-henna/15 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-obsidian/70 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                <Award className="h-3 w-3 text-gold" />
                Complete Bridal Atelier
              </span>
              <h2 className="font-display mt-5 text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-6xl">
                Beyond <span className="text-gold-foil italic">Mehendi</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ivory-muted sm:text-base">
              A seamless luxury bridal house offering HD &amp; Airbrush Makeup, Floral Hairstyles, Precision Saree Draping, and Certified Artist Workshops in Kolar &amp; Bangalore.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BEAUTY_SHOWCASE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
              >
                <TiltCard3D intensity={8} className="h-full rounded-3xl">
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/20 bg-obsidian/85 shadow-luxury transition-colors hover:border-gold/50">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full border border-gold/35 bg-obsidian/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-ivory">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-ivory-muted">
                          {item.description}
                        </p>
                        <ul className="mt-4 space-y-1.5">
                          {item.highlights.map((h) => (
                            <li key={h} className="flex items-center gap-2 text-[11px] text-ivory/85">
                              <Sparkles className="h-3 w-3 shrink-0 text-gold" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        onClick={() => onBookCategory(item.category)}
                        className="mt-5 flex w-full items-center justify-between rounded-full border border-gold/30 bg-velvet/70 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light transition-all hover:bg-gold-gradient hover:text-obsidian"
                      >
                        <span>Book {item.category}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Packages & Workshops Section */}
      <section id="packages" className="relative overflow-hidden bg-obsidian py-20 sm:py-28">
        <div className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-gold/5 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-velvet/70 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              <Calendar className="h-3 w-3 text-gold" />
              Investment &amp; Booking Guide
            </span>
            <h2 className="font-display mt-5 text-4xl font-semibold text-ivory sm:text-5xl lg:text-6xl">
              Signature <span className="text-gold-foil italic">Packages</span> &amp; Workshops
            </h2>
            <p className="mt-4 text-sm text-ivory-muted sm:text-base">
              Select your preferred package to send a direct instant booking request straight to WhatsApp. Custom bridal combos available on request.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {PACKAGE_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all ${
                    active
                      ? 'bg-gold-gradient text-obsidian shadow-gold'
                      : 'border border-gold/20 bg-velvet/60 text-ivory/75 hover:border-gold/50 hover:text-gold-light'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Package Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePackages.map((pkg) => (
              <TiltCard3D key={pkg.id} intensity={6} className="h-full rounded-3xl">
                <div
                  className={`relative flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                    pkg.popular
                      ? 'border border-gold/55 bg-gradient-to-b from-[#211711] via-[#150f0c] to-obsidian shadow-gold-lg'
                      : 'glass-luxury'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3 right-6 rounded-full bg-gold-gradient px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold">
                      Most Requested
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                        {pkg.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-ivory-muted">
                        <Clock className="h-3 w-3 text-gold/80" />
                        {pkg.duration}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl font-semibold text-ivory sm:text-[26px]">
                      {pkg.title}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2 border-y border-gold/15 py-3">
                      <span className="font-display text-3xl font-semibold text-gold-foil">
                        {pkg.priceLabel}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.18em] text-ivory-muted">
                        guide price
                      </span>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-ivory-muted sm:text-sm">
                      {pkg.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5 text-xs text-ivory/90">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className={`mt-7 w-full rounded-full py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-all hover:scale-[1.02] ${
                      pkg.popular
                        ? 'bg-gold-gradient text-obsidian shadow-gold'
                        : 'border border-gold/40 bg-velvet text-gold-light hover:bg-gold-gradient hover:text-obsidian'
                    }`}
                  >
                    Reserve on WhatsApp
                  </button>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
