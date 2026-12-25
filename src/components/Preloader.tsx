import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND } from '../data/brand';

interface PreloaderProps {
  visible: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ visible }) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#080605]"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative flex flex-col items-center"
          >
            <div className="relative h-32 w-32 sm:h-40 sm:w-40">
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-gold/40" />
              <div className="absolute inset-2 overflow-hidden rounded-full border border-gold/30 bg-obsidian shadow-gold">
                <img
                  src={BRAND.logoUrl}
                  alt={BRAND.name}
                  className="logo-blend h-full w-full rounded-full object-cover"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-6 text-center"
            >
              <div className="font-royal text-lg tracking-[0.34em] text-gold-foil sm:text-xl">
                BRIGHT HENNA
              </div>
              <div className="mt-1.5 text-[10px] uppercase tracking-[0.32em] text-ivory-muted">
                Mehandi • Makeup • Organic Cones
              </div>
            </motion.div>

            <div className="mt-6 h-px w-40 overflow-hidden bg-gold/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-1/2 bg-gold-gradient"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
