import { useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import img1 from '@/assets/office/office-exterior-1.jpeg';
import img2 from '@/assets/office/office-exterior-2.jpeg';
import { CallCTAButton } from './CallCTAButton';

const features = [
  "Licensed & Insured in Nagpur",
  "Highly Trained & Certified Officers",
  "Rapid Response Times",
  "Customized Security Plans",
  "24/7 Availability & Support"
];

const IMAGES = [img1, img2];
const AUTO_DELAY = 3500;

export function WhyChooseUs() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoPlay = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => emblaApi?.scrollNext(), AUTO_DELAY);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    startAutoPlay();
    emblaApi.on('pointerDown', startAutoPlay);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [emblaApi, startAutoPlay]);

  return (
    <section className="py-24 bg-muted relative z-10 border-y border-border">
      <div className="container mx-auto px-4 md:px-6 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-black text-foreground mb-8">
              Why Choose <br/>
              <span className="gold-text">Industrial Security</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed max-w-lg">
              We do more than provide guards. We build security plans made for your needs, with fast response when it matters.
            </p>

            <ul className="space-y-3 sm:space-y-6 mb-12">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                  <span className="text-foreground font-semibold text-lg">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a 
                href="#contact"
                className="gold-bg inline-block px-8 py-4 rounded font-bold hover:opacity-90 transition-opacity uppercase tracking-wider"
                style={{ color: '#050816' }}
                data-testid="btn-learn-more"
              >
                BOOK NOW
              </a>
              <CallCTAButton size="sm" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4 rounded-lg z-0" />

            {/* Office image slider */}
            <div
              ref={emblaRef}
              className="relative z-10 overflow-hidden rounded-lg shadow-2xl border border-border"
              style={{ height: '420px' }}
            >
              <div className="flex h-full">
                {IMAGES.map((src, i) => (
                  <div
                    key={i}
                    className="relative flex-shrink-0 w-full h-full"
                    style={{ flex: '0 0 100%' }}
                  >
                    <img
                      src={src}
                      alt={`Office photo ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative badge */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border p-6 rounded-lg shadow-xl z-20">
              <div className="gold-text text-4xl font-display font-black mb-1">10+</div>
              <div className="text-sm text-muted-foreground font-bold uppercase tracking-wider">Years of Excellence</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
