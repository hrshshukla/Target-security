import { useRef } from 'react';
import { motion, useInView, type Transition } from 'framer-motion';
import googleIcon from '@/assets/icons/google.svg';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] } as Transition,
  }),
};

export function OurOffice() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #050816 0%, #080d24 100%)' }}
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56,189,248,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <p
            className="text-sm font-semibold tracking-[0.25em] uppercase mb-3"
            style={{ color: '#38bdf8' }}
          >
            Visit Us
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Our <span className="gold-text">Office</span>
          </h2>
          <div
            className="mt-4 mx-auto h-px w-24 rounded-full"
            style={{
              background: 'linear-gradient(to right, transparent, #38bdf8, transparent)',
            }}
          />
        </motion.div>

        {/* Google Maps */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col gap-3"
        >
          <div
            className="overflow-hidden rounded-2xl"
            style={{
              border: '1px solid rgba(56,189,248,0.18)',
              boxShadow: '0 4px 32px rgba(0,0,0,0.5)',
              height: '460px',
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1783227591354!6m8!1m7!1sB9vqX7qE1ANI5TIqJV__KA!2m2!1d21.17256101534561!2d79.03460418274297!3f277.98616381030405!4f32.83998558868231!5f0.7820865974627469"
              width="100%"
              height="100%"
              style={{
                border: 0,
                display: 'block',
                filter: 'brightness(0.92) saturate(1.1)',
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Our Office Location"
            />
          </div>

          {/* Get Directions button */}
          <motion.a
            href="https://maps.app.goo.gl/Ty8vuTvSw5XM1t7F8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-bold text-sm self-center"
            style={{ background: '#fff', color: '#1a73e8', border: '1px solid #dadce0', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.05, y: -2, boxShadow: '0 8px 22px rgba(0,0,0,0.25)' }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.img
              src={googleIcon}
              alt="Google"
              className="w-5 h-5 flex-shrink-0"
              whileHover={{ rotate: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            />
            Location on Google Maps
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
