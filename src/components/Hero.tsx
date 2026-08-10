import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Star, Shield as ShieldIcon, Clock, Zap } from 'lucide-react';
import { CallCTAButton } from './CallCTAButton';
import { motion, Variants } from 'framer-motion';

import hero1 from '../assets/hero/hero-1.jpg';
import hero2 from '../assets/hero/hero-2.jpg';
import hero3 from '../assets/hero/hero-3.jpeg';

const slides = [
  { image: hero1, alt: 'Armed security officers in formation' },
  { image: hero2, alt: 'Professional security guards on patrol' },
  { image: hero3, alt: 'Security control room' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const overlayGradient = 'linear-gradient(to right, rgba(5,8,22,0.97) 0%, rgba(5,8,22,0.88) 24%, rgba(5,8,22,0.60) 44%, rgba(5,8,22,0.20) 64%, transparent 80%)';
  const bottomFade      = 'linear-gradient(to top, rgba(5,8,22,0.95) 0%, transparent 100%)';

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-slide every 5 seconds; resets when user manually navigates
  React.useEffect(() => {
    if (!emblaApi) return;
    let timer: ReturnType<typeof setInterval>;

    const startTimer = () => {
      timer = setInterval(() => {
        emblaApi.scrollNext();
      }, 5000);
    };

    const resetTimer = () => {
      clearInterval(timer);
      startTimer();
    };

    startTimer();
    emblaApi.on('pointerDown', resetTimer);

    return () => {
      clearInterval(timer);
      emblaApi.off('pointerDown', resetTimer);
    };
  }, [emblaApi]);

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100vh' }}
    >
      {/* ── Background Carousel ─────────────────────────────── */}
      <div className="absolute inset-0 z-0" ref={emblaRef}>
        <div className="flex h-full touch-pan-y" style={{ height: '100vh' }}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 relative"
              style={{ height: '100vh' }}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: 'center right' }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Overlay: dark-left → transparent-right ──────────── */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: overlayGradient }}
      />
      {/* bottom fade for trust bar legibility */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 pointer-events-none"
        style={{ height: '180px', background: bottomFade }}
      />

      {/* ── Main Content ──────────────────────────────────────── */}
      <div
        className="relative z-20 flex flex-col justify-center"
        style={{ minHeight: '100vh', paddingTop: '90px', paddingBottom: '120px' }}
      >
        <div className="w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            className="max-w-[700px]"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 border border-white/20 bg-black/40 backdrop-blur-sm rounded-full px-4 py-1.5 mb-8"
            >
              <span className="relative flex-shrink-0 flex items-center justify-center w-4 h-4">
                {/* Ripple rings */}
                <span className="absolute inline-flex w-full h-full rounded-full bg-green-500 opacity-60 animate-[ping_1.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
                <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-30 animate-[ping_1.4s_cubic-bezier(0,0,0.2,1)_0.5s_infinite]" />
                {/* Core dot */}
                <span className="relative w-2.5 h-2.5 rounded-full bg-green-400 shadow-[0_0_6px_2px_rgba(74,222,128,0.7)]" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-white font-mono">
                ON THE GROUND
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-black text-white leading-[1.05] tracking-tight mb-3"
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: 'clamp(2.1rem, 3.6vw, 3.4rem)',
              }}
            >
              PROTECTING PEOPLE,
              <br />
              PROPERTY &amp;{' '}
              <span className="gold-text">PEACE OF MIND</span>
            </motion.h1>

            {/* Gold divider line */}
            <motion.div
              variants={itemVariants}
              className="gold-bg w-12 h-1 mb-6 rounded-full"
            />

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="md:text-lg text-[16px] mb-[30px]"
              style={{ color: '#c8cdd8', maxWidth: '520px' }}
            >
              Security Solutions for Businesses, Events, Residential and Commercial Properties Across India.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <a
                href="#cta-form"
                data-testid="btn-hero-consultation"
                onClick={(e) => { e.preventDefault(); import('../lib/scroll').then(m => m.scrollToForm()); }}
                className="gold-bg flex-shrink-0 px-7 py-3.5 rounded tracking-wide transition-all hover:opacity-90 text-[16px] font-extrabold"
                style={{ color: '#050816' }}
              >
                BOOK NOW
              </a>

              <CallCTAButton size="sm" className="flex-shrink-0" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Trust Badges (bottom strip) ──────────────────────── */}
      <div className="absolute bottom-0 inset-x-0 z-20">
        <div className="w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 pb-6">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <div className="flex items-center gap-2" data-testid="badge-star-rating">
              <Star className="w-4 h-4 flex-shrink-0" style={{ color: '#38bdf8' }} />
              <span className="gold-text text-sm font-semibold">4.6 Star Rating</span>
            </div>
            <div className="flex items-center gap-2" data-testid="badge-licensed">
              <ShieldIcon className="w-4 h-4 flex-shrink-0" style={{ color: '#38bdf8' }} />
              <span className="gold-text text-sm font-semibold">Licensed &amp; Insured</span>
            </div>
            <div className="flex items-center gap-2" data-testid="badge-coverage">
              <Clock className="w-4 h-4 flex-shrink-0" style={{ color: '#38bdf8' }} />
              <span className="gold-text text-sm font-semibold">24/7 Coverage</span>
            </div>
            <div className="flex items-center gap-2" data-testid="badge-response">
              <Zap className="w-4 h-4 flex-shrink-0" style={{ color: '#38bdf8' }} />
              <span className="gold-text text-sm font-semibold">Rapid Response</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
