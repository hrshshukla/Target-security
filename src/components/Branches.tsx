import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { CallCTAButton } from './CallCTAButton';
import { scrollToForm } from '@/lib/scroll';

import nagpurImg   from '../assets/branches/nagpur.png';
import mumbaiImg   from '../assets/branches/mumbai.png';
import puneImg     from '../assets/branches/pune.png';
import jabalpurImg from '../assets/branches/jabalpur.png';
import bhopalImg   from '../assets/branches/bhopal.png';
import raipurImg   from '../assets/branches/raipur.png';

const branches = [
  {
    city: 'Nagpur',
    state: 'Maharashtra',
    image: nagpurImg,
    isHQ: true,
  },
  {
    city: 'Mumbai',
    state: 'Maharashtra',
    image: mumbaiImg,
    isHQ: false,
  },
  {
    city: 'Pune',
    state: 'Maharashtra',
    image: puneImg,
    isHQ: false,
  },
  {
    city: 'Jabalpur',
    state: 'Madhya Pradesh',
    image: jabalpurImg,
    isHQ: false,
  },
  {
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    image: bhopalImg,
    isHQ: false,
  },
  {
    city: 'Raipur',
    state: 'Chhattisgarh',
    image: raipurImg,
    isHQ: false,
  },
];

const SLIDE_INTERVAL = 3500;

export function Branches() {
  const [active, setActive]       = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (index: number, dir: 1 | -1) => {
    setDirection(dir);
    setActive(index);
  };

  const next = () => goTo((active + 1) % branches.length, 1);
  const prev = () => goTo((active - 1 + branches.length) % branches.length, -1);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDirection(1);
      setActive(i => (i + 1) % branches.length);
    }, SLIDE_INTERVAL);
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const current = branches[active];

  const variants = {
    enter:  (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:   (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <section id="branches" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="gold-text font-bold tracking-widest uppercase text-sm mb-4 inline-block">
            Our Presence
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground">
            Our Branches
          </h2>
          <div className="gold-bg w-24 h-1 mx-auto mt-6" />
        </div>

        {/* Carousel */}
        <div className="max-w-5xl mx-auto relative">

          {/* HQ crown banner — only visible when Nagpur is active */}
          <AnimatePresence>
            {current.isHQ && (
              <motion.div
                key="hq-banner"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="mb-3 flex items-center justify-center gap-2"
              >
                <div className="flex items-center gap-1.5 gold-bg px-3 sm:px-5 py-1.5 rounded-full shadow-lg">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#050816] text-[#050816] shrink-0" />
                  <span className="text-[#050816] text-[10px] sm:text-xs font-black uppercase tracking-wider">
                    Headquarters
                  </span>
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#050816] text-[#050816] shrink-0" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Slide area */}
          <div
            className={`relative overflow-hidden rounded-2xl h-[448px] md:h-[560px] shadow-2xl border-2 transition-colors duration-500 bg-muted ${
              current.isHQ ? 'border-primary shadow-[0_0_40px_rgba(56,189,248,0.25)]' : 'border-border'
            }`}
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={active}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0"
              >
                <img
                  src={current.image}
                  alt={`${current.city} branch`}
                  className="w-full h-full object-contain"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/15 to-transparent" />

                {/* City label */}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.4 }}
                  className="absolute top-0 left-0 right-0 px-8 pt-8"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <span className="gold-text text-xs font-bold uppercase tracking-[0.2em]">
                      {current.state}
                    </span>
                    {current.isHQ && (
                      <span className="ml-2 gold-bg text-[#050816] text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                        HQ
                      </span>
                    )}
                  </div>
                  <h3 className="text-4xl md:text-5xl font-display font-black text-white">
                    {current.city}
                  </h3>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Arrows */}
            <button
              onClick={() => { prev(); startTimer(); }}
              aria-label="Previous branch"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 bg-black/40 backdrop-blur flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => { next(); startTimer(); }}
              aria-label="Next branch"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-white/20 bg-black/40 backdrop-blur flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots + city pills */}
          <div className="flex flex-col items-center gap-4 mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {branches.map((b, i) => (
                <button
                  key={i}
                  onClick={() => { goTo(i, i > active ? 1 : -1); startTimer(); }}
                  aria-label={`Go to ${b.city}`}
                  className="relative h-2 rounded-full overflow-hidden transition-all duration-300"
                  style={{
                    width: i === active ? 32 : 8,
                    background: i === active ? 'transparent' : 'rgba(56,189,248,0.3)',
                  }}
                >
                  {i === active && (
                    <motion.span
                      className="absolute inset-0 rounded-full gold-bg"
                      layoutId="active-dot"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* City pills */}
            <div className="grid grid-cols-3 gap-2 w-full max-w-[280px] sm:max-w-none sm:flex sm:flex-wrap sm:justify-center mx-auto">
              {branches.map((b, i) => (
                <div key={b.city} className="relative">
                  <button
                    onClick={() => { goTo(i, i > active ? 1 : -1); startTimer(); }}
                    className={`w-full px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-200 ${
                      i === active
                        ? 'gold-bg border-transparent text-[#050816]'
                        : 'border-border text-muted-foreground hover:border-primary hover:text-primary'
                    }`}
                  >
                    {b.city}
                  </button>
                  {b.isHQ && (
                    <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full gold-bg flex items-center justify-center z-10 pointer-events-none">
                      <Star className="w-2 h-2 fill-[#050816] text-[#050816]" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 flex flex-col items-center gap-5"
          >
            <p className="text-lg text-muted-foreground text-center max-w-xl">
              Need security services near one of our branches? Get in touch today.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#cta-form"
                onClick={(e) => { e.preventDefault(); scrollToForm(); }}
                className="gold-bg px-7 py-3.5 rounded tracking-wide transition-all hover:opacity-90 text-[16px] font-extrabold"
                style={{ color: '#050816' }}
              >
                BOOK NOW
              </a>
              <CallCTAButton size="sm" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
