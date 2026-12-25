import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MessageCircle,
  Film,
  Maximize2,
  Instagram,
  ChevronDown,
} from 'lucide-react';
import {
  MEHENDI_PHOTOS,
  MEHENDI_VIDEOS,
  MehendiCategory,
  MehendiPhoto,
  MehendiVideo,
} from '../data/catalog';
import { BRAND } from '../data/brand';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { TiltCard3D } from './TiltCard3D';

const CATEGORIES: MehendiCategory[] = [
  'All',
  'Bridal',
  'Feet & Leg',
  'Indo-Arabic',
  'Portrait',
  'Engagement',
  'Festive',
];

const INITIAL_PHOTO_COUNT = 15;

interface VideoCardProps {
  video: MehendiVideo;
  onPlay: (hasRealVideo: boolean) => void;
}

/**
 * Instagram Reel-format vertical (9:16) auto-running card.
 * Plays muted automatically on the page; clicking opens the full vertical Reel modal WITH SOUND.
 */
const VideoReelCard: React.FC<VideoCardProps> = ({ video, onPlay }) => {
  const [videoExists, setVideoExists] = useState(false);

  return (
    <TiltCard3D intensity={7} className="group h-full rounded-[1.75rem]">
      <div
        onClick={() => onPlay(videoExists)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onPlay(videoExists)}
        className="relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-[1.75rem] border border-gold/25 bg-espresso shadow-luxury transition-colors hover:border-gold/60"
      >
        {/* Silent auto-running vertical reel preview when real /videos/1.mp4..4.mp4 exists */}
        <video
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          onCanPlay={() => setVideoExists(true)}
          onError={() => setVideoExists(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoExists ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Auto-running smooth vertical Ken Burns preview until real .mp4 is dropped in */}
        {!videoExists && (
          <img
            src={video.poster}
            alt={video.title}
            className="animate-kenburns absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/15 to-obsidian/35" />

        {/* Top Bar: Reel Pill + Duration */}
        <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
          <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-obsidian/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-light backdrop-blur-md sm:text-[10px]">
            <Film className="h-2.5 w-2.5 text-gold sm:h-3 sm:w-3" />
            {videoExists ? 'LIVE REEL' : video.tag}
          </span>
          <span className="rounded-full bg-obsidian/70 px-2 py-0.5 text-[10px] font-medium text-ivory/90 backdrop-blur-md">
            {video.duration}
          </span>
        </div>

        {/* Center Sound-On Tap Prompt */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 transition-transform duration-300 group-hover:scale-110">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/65 bg-obsidian/55 text-gold-light shadow-gold backdrop-blur-md transition-colors group-hover:bg-gold-gradient group-hover:text-obsidian sm:h-16 sm:w-16">
              <Play className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7" />
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-obsidian/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-light opacity-90 backdrop-blur-md">
              <Volume2 className="h-3 w-3 text-gold" />
              Tap for Sound
            </span>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
          <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-gold">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Auto Playing
          </div>
          <h3 className="font-display mt-1 text-xl font-semibold leading-tight text-ivory sm:text-2xl">
            {video.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-ivory/80">
            {video.subtitle}
          </p>
        </div>
      </div>
    </TiltCard3D>
  );
};

interface ReelModalPlayerProps {
  videos: MehendiVideo[];
  activeIndex: number;
  hasRealVideoMap: Record<string, boolean>;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
  onBookLook: (title: string) => void;
}

const ReelModalPlayer: React.FC<ReelModalPlayerProps> = ({
  videos,
  activeIndex,
  hasRealVideoMap,
  onChangeIndex,
  onClose,
  onBookLook,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false); // Unmuted by default when user clicks to watch!
  const [isPlaying, setIsPlaying] = useState(true);
  const [realLoaded, setRealLoaded] = useState(false);

  const current = videos[activeIndex];
  const existsLocally = Boolean(hasRealVideoMap[current.id] || realLoaded);

  useEffect(() => {
    setRealLoaded(false);
    setIsPlaying(true);
    setIsMuted(false);
  }, [activeIndex]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = isMuted;
    if (!isMuted) {
      el.volume = 1;
    }
    el.play().catch(() => {
      // Fallback if browser blocks unmuted autoplay on rapid switch
      setIsMuted(true);
      el.muted = true;
      el.play().catch(() => {});
    });
  }, [activeIndex, isMuted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        onChangeIndex((activeIndex + 1) % videos.length);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        onChangeIndex((activeIndex - 1 + videos.length) % videos.length);
      }
      if (e.key === ' ') {
        e.preventDefault();
        togglePlayPause();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, videos.length, onClose, onChangeIndex]);

  const togglePlayPause = () => {
    const el = videoRef.current;
    if (!el || !existsLocally) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (el) {
      el.muted = next;
      if (!next) el.volume = 1;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/95 p-3 backdrop-blur-2xl sm:p-6"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        aria-label="Close reel viewer"
        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-velvet/90 text-gold-light transition hover:bg-gold hover:text-obsidian"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Previous Reel Arrow */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((activeIndex - 1 + videos.length) % videos.length);
        }}
        aria-label="Previous reel"
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/35 bg-velvet/90 text-gold-light transition hover:bg-gold hover:text-obsidian sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Next Reel Arrow */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((activeIndex + 1) % videos.length);
        }}
        aria-label="Next reel"
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/35 bg-velvet/90 text-gold-light transition hover:bg-gold hover:text-obsidian sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* 9:16 Vertical Instagram Reel Shell */}
      <motion.div
        key={current.id}
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-[86vh] max-h-[820px] aspect-[9/16] max-w-[92vw] flex-col overflow-hidden rounded-[2rem] border border-gold/35 bg-black shadow-[0_0_90px_rgba(212,175,55,0.22)]"
      >
        {/* Top Progress Segments */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex gap-1.5">
          {videos.map((v, i) => (
            <div key={v.id} className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
              <div
                className={`h-full rounded-full bg-gold-gradient transition-all duration-300 ${
                  i === activeIndex ? 'w-full' : i < activeIndex ? 'w-full opacity-60' : 'w-0'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Video / Sound Controls Header */}
        <div className="absolute inset-x-4 top-7 z-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="logo-blend h-8 w-8 rounded-full border border-gold/50 bg-obsidian object-cover"
            />
            <div className="leading-tight">
              <div className="text-[11px] font-semibold tracking-wide text-white drop-shadow">
                {BRAND.instagramHandle}
              </div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-gold-light">
                {current.tag}
              </div>
            </div>
          </div>

          {/* Sound Toggle Button */}
          <button
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
            className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md transition ${
              isMuted
                ? 'border-white/30 bg-black/60 text-white'
                : 'border-gold/70 bg-gold-gradient text-obsidian shadow-gold'
            }`}
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            {isMuted ? 'Muted' : 'Sound On'}
          </button>
        </div>

        {/* Media Stage */}
        <div onClick={togglePlayPause} className="relative h-full w-full cursor-pointer">
          <video
            ref={videoRef}
            src={current.src}
            poster={current.poster}
            autoPlay
            loop
            playsInline
            muted={isMuted}
            onCanPlay={() => setRealLoaded(true)}
            onError={() => setRealLoaded(false)}
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              existsLocally ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Graceful fallback overlay until real .mp4 is placed in public/videos/ */}
          {!existsLocally && (
            <div className="absolute inset-0">
              <img
                src={current.poster}
                alt={current.title}
                className="animate-kenburns h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-obsidian/55 px-6 text-center backdrop-blur-[1px]">
                <span className="rounded-full border border-gold/45 bg-obsidian/80 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  9:16 Reel Ready
                </span>
                <h4 className="font-display mt-3 text-3xl text-ivory">{current.title}</h4>
                <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-ivory/85">
                  Drop your real Instagram reel as{' '}
                  <code className="rounded bg-obsidian/80 px-1.5 py-0.5 text-gold-light">
                    public{current.src}
                  </code>{' '}
                  to auto-play here &amp; open with full sound!
                </p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-obsidian shadow-gold"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Watch on Instagram
                </a>
              </div>
            </div>
          )}

          {/* Paused indicator on real video */}
          {existsLocally && !isPlaying && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/65 text-gold-light backdrop-blur-md">
                <Pause className="h-7 w-7" />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Caption & CTA Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pb-5 pt-14">
          <h3 className="font-display text-2xl font-semibold text-white">{current.title}</h3>
          <p className="mt-1 text-xs text-ivory/80">{current.subtitle}</p>

          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onClose();
                onBookLook(current.title);
              }}
              className="flex items-center justify-center gap-1.5 rounded-full bg-gold-gradient py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-obsidian shadow-gold"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Book Look
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hi ${BRAND.name}! ✨ I watched your "${current.title}" reel on the website. Can you share pricing & availability?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-950/75 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200 backdrop-blur-md"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

interface PortfolioSectionProps {
  onBookLook: (lookTitle: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onBookLook }) => {
  const [activeCategory, setActiveCategory] = useState<MehendiCategory>('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [hasRealVideoMap, setHasRealVideoMap] = useState<Record<string, boolean>>({});

  const filteredPhotos =
    activeCategory === 'All'
      ? MEHENDI_PHOTOS
      : MEHENDI_PHOTOS.filter((p) => p.category === activeCategory);

  const displayedPhotos =
    activeCategory === 'All' && !showAllPhotos
      ? filteredPhotos.slice(0, INITIAL_PHOTO_COUNT)
      : filteredPhotos;

  const currentPhoto: MehendiPhoto | null =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i !== null ? (i + 1) % filteredPhotos.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i !== null ? (i - 1 + filteredPhotos.length) % filteredPhotos.length : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const handleOpenLightbox = (photo: MehendiPhoto) => {
    const fullIndex = filteredPhotos.findIndex((p) => p.id === photo.id);
    setLightboxIndex(fullIndex >= 0 ? fullIndex : 0);
  };

  return (
    <section id="mehendi" className="relative overflow-hidden bg-obsidian py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gold/5 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-velvet/70 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
            <Sparkles className="h-3 w-3 text-gold" />
            Curated Mehendi Portfolio
          </span>
          <h2 className="font-display mt-5 text-4xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-6xl">
            Heirloom <span className="text-gold-foil italic">Mehendi</span> Artistry
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ivory-muted sm:text-base">
            Watch our 4 auto-playing Instagram-style Reels (tap any reel to watch full-screen with sound) and browse 30 signature bridal, leg, portrait &amp; Indo-Arabic masterpieces.
          </p>
        </motion.div>

        {/* 4 Auto-Running Instagram Reel-Sized Videos (9:16) */}
        <div className="mt-14">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold-gradient" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                Instagram Reels ({MEHENDI_VIDEOS.length} Auto-Playing • Tap for Sound)
              </span>
            </div>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-ivory-muted transition-colors hover:text-gold-light sm:inline-flex"
            >
              <Instagram className="h-3.5 w-3.5 text-gold" />
              More Reels on Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
            {MEHENDI_VIDEOS.map((video, idx) => (
              <VideoReelCard
                key={video.id}
                video={video}
                onPlay={(hasReal) => {
                  setHasRealVideoMap((prev) => ({ ...prev, [video.id]: hasReal }));
                  setActiveReelIndex(idx);
                }}
              />
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-20 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold-gradient" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-light">
              Signature Gallery ({filteredPhotos.length} Photos)
            </span>
          </div>

          <div className="no-scrollbar flex w-full gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:justify-end sm:pb-0">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const count =
                cat === 'All'
                  ? MEHENDI_PHOTOS.length
                  : MEHENDI_PHOTOS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                    active
                      ? 'bg-gold-gradient text-obsidian shadow-gold'
                      : 'border border-gold/20 bg-velvet/60 text-ivory/75 hover:border-gold/50 hover:text-gold-light'
                  }`}
                >
                  {cat} <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 30-Photo Editorial Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {displayedPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.02, 0.2) }}
              >
                <TiltCard3D intensity={8} className="h-full rounded-2xl">
                  <button
                    onClick={() => handleOpenLightbox(photo)}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl border border-gold/20 bg-espresso text-left shadow-luxury transition-colors hover:border-gold/55 focus:outline-none"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

                    <div className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-gold/35 bg-obsidian/70 font-royal text-[10px] text-gold-light backdrop-blur-md">
                      {String(photo.id).padStart(2, '0')}
                    </div>

                    <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 bg-obsidian/70 text-gold-light opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-gold">
                        {photo.category}
                      </span>
                      <h3 className="font-display mt-0.5 text-lg font-semibold leading-snug text-ivory sm:text-xl">
                        {photo.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-ivory-muted">
                        {photo.subtitle}
                      </p>
                    </div>
                  </button>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Expand / Collapse All 30 Photos */}
        {activeCategory === 'All' && filteredPhotos.length > INITIAL_PHOTO_COUNT && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAllPhotos((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-velvet/80 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light shadow-gold transition-all hover:scale-[1.03] hover:bg-gold-gradient hover:text-obsidian"
            >
              <span>
                {showAllPhotos
                  ? 'Show Featured 15 Designs'
                  : `View All ${filteredPhotos.length} Mehendi Designs`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  showAllPhotos ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal for All 30 Photos */}
      <AnimatePresence>
        {currentPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/94 p-4 backdrop-blur-xl sm:p-6"
          >
            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-velvet text-gold-light transition hover:bg-gold hover:text-obsidian"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/35 bg-velvet/90 p-3 text-gold-light transition hover:bg-gold hover:text-obsidian sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-gold/35 bg-velvet/90 p-3 text-gold-light transition hover:bg-gold hover:text-obsidian sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={currentPhoto.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-luxury grid w-full max-w-4xl overflow-hidden rounded-3xl md:grid-cols-12"
            >
              <div className="relative aspect-[3/4] max-h-[65vh] w-full bg-obsidian md:col-span-7 md:max-h-[82vh]">
                <img
                  src={currentPhoto.src}
                  alt={currentPhoto.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {currentPhoto.category} • Design #{String(currentPhoto.id).padStart(2, '0')} / {filteredPhotos.length}
                  </span>
                  <h3 className="font-display mt-4 text-3xl font-semibold text-ivory sm:text-4xl">
                    {currentPhoto.title}
                  </h3>
                  <p className="mt-2 text-sm text-ivory-muted">{currentPhoto.subtitle}</p>

                  <div className="mt-6 space-y-3 rounded-2xl border border-gold/15 bg-obsidian/50 p-4">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                      Stain &amp; Craft Detail
                    </div>
                    <p className="text-xs leading-relaxed text-ivory/85">{currentPhoto.stainNote}</p>
                    <p className="text-xs text-ivory-muted">
                      Available for customization across Kolar, Bangalore &amp; destination bridal venues.
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    onClick={() => {
                      const title = currentPhoto.title;
                      setLightboxIndex(null);
                      onBookLook(title);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:scale-[1.02]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Book This Look
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi ${BRAND.name}! ✨ I loved "${currentPhoto.title}" (Design #${currentPhoto.id}) from your website gallery. Can you share pricing & availability?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-950/50 py-3 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-900/60"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Ask on WhatsApp
                  </a>
                  <div className="flex items-center justify-between pt-1 text-[11px] text-ivory-muted sm:hidden">
                    <button
                      onClick={() =>
                        setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
                      }
                      className="flex items-center gap-1 text-gold-light"
                    >
                      <ChevronLeft className="h-4 w-4" /> Prev
                    </button>
                    <span>
                      {lightboxIndex + 1} / {filteredPhotos.length}
                    </span>
                    <button
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)}
                      className="flex items-center gap-1 text-gold-light"
                    >
                      Next <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen 9:16 Vertical Instagram Reel Modal Player (With Sound!) */}
      <AnimatePresence>
        {activeReelIndex !== null && (
          <ReelModalPlayer
            videos={MEHENDI_VIDEOS}
            activeIndex={activeReelIndex}
            hasRealVideoMap={hasRealVideoMap}
            onChangeIndex={setActiveReelIndex}
            onClose={() => setActiveReelIndex(null)}
            onBookLook={onBookLook}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
