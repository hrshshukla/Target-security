import { useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { MapPin } from 'lucide-react';

import action1 from '@/assets/team-in-action/guard-action-1.jpeg';
import action2 from '@/assets/team-in-action/guard-action-2.jpeg';
import action3 from '@/assets/team-in-action/guard-action-3.jpeg';
import action4 from '@/assets/team-in-action/guard-action-4.jpeg';
import action5 from '@/assets/team-in-action/guard-action-5.jpeg';
import action6 from '@/assets/team-in-action/guard-action-6.jpeg';
import action7 from '@/assets/team-in-action/guard-action-7.jpeg';
import action8 from '@/assets/team-in-action/guard-action-8.jpeg';
import action9 from '@/assets/team-in-action/guard-action-9.jpeg';
import action10 from '@/assets/team-in-action/guard-action-10.jpeg';
import action11 from '@/assets/team-in-action/guard-action-11.jpeg';
import action12 from '@/assets/team-in-action/guard-action-12.jpeg';
import action13 from '@/assets/team-in-action/guard-action-13.jpeg';
import action14 from '@/assets/team-in-action/guard-action-14.jpeg';
import action15 from '@/assets/team-in-action/guard-action-15.jpeg';
import action16 from '@/assets/team-in-action/guard-action-16.jpeg';
import action17 from '@/assets/team-in-action/guard-action-17.jpeg';
import action18 from '@/assets/team-in-action/guard-action-18.jpeg';
import action19 from '@/assets/team-in-action/guard-action-19.jpg';

/* ─── Shining star ─────────────────────────────────────────────────── */
function Star({ delay = 0, uid }: { delay?: number; uid: string }) {
  const gradId = `sg-${uid}`;
  const filtId = `sf-${uid}`;
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      animate={{
        filter: [
          'drop-shadow(0 0 0px #fbbf24)',
          'drop-shadow(0 0 7px #fde68a) drop-shadow(0 0 14px #f59e0b)',
          'drop-shadow(0 0 0px #fbbf24)',
        ],
        scale: [1, 1.2, 1],
      }}
      transition={{ delay, duration: 1.3, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#92400e" />
          <stop offset="30%"  stopColor="#f59e0b" />
          <stop offset="55%"  stopColor="#fde68a" />
          <stop offset="80%"  stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <filter id={filtId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill={`url(#${gradId})`}
        stroke="#f59e0b"
        strokeWidth="0.5"
        strokeLinejoin="round"
        filter={`url(#${filtId})`}
      />
    </motion.svg>
  );
}

/* ─── Card data ─────────────────────────────────────────────────────── */
const cards = [
  {
    image: action1,
    location: 'Nagpur, Maharashtra',
    quote: 'Safety at our campus really improved. Ab in guards ko dekh kar parents bhi tension-free hain.',
    client: 'Anjali W. — School Trustee',
  },
  {
    image: action2,
    location: 'Surat, Gujarat',
    quote: 'Our wedding day went perfectly. Itni bhaari crowd mein bhi bodyguards ne bride-groom ko ek second bhi akela nahi chhoda.',
    client: 'Rohit J. — Groom\u2019s Family',
  },
  {
    image: action3,
    location: 'Nashik, Maharashtra',
    quote: 'This guard is always on time. Gate pe poori nazar rakhte hain, warehouse ka saaman ab bilkul safe feel hota hai.',
    client: 'Suresh P. — Warehouse Owner',
  },
  {
    image: action4,
    location: 'Kanpur, Uttar Pradesh',
    quote: 'Night security here is solid. Lathi lekar poora area cover karte hain, buzurgo ko bhi bharosa hai in par.',
    client: 'Meena T. — Resident',
  },
  {
    image: action5,
    location: 'Indore, Madhya Pradesh',
    quote: 'The team looked seriously professional. Unka look hi itna strong tha ki koi bhi galat harkat karne se pehle sau baar sochega.',
    client: 'Karan B. — Event Planner',
  },
  {
    image: action6,
    location: 'Pune, Maharashtra',
    quote: 'Reception security is very strict here. ID check kiye bina kisi ko andar nahi jaane dete, office secure feel hota hai.',
    client: 'Neha S. — Admin Manager',
  },
  {
    image: action7,
    location: 'Aurangabad, Maharashtra',
    quote: 'Their discipline is next level. Itni badi team ek line mein khadi thi jaise army parade ho.',
    client: 'Vishal R. — Site Supervisor',
  },
  {
    image: action8,
    location: 'Lucknow, Uttar Pradesh',
    quote: 'We felt completely safe that night. Farmhouse function ke liye armed guard bheja tha, unka attitude bhi bahut calm tha.',
    client: 'Ajay K. — Farmhouse Owner',
  },
  {
    image: action9,
    location: 'Ghaziabad, NCR',
    quote: 'Our gate is covered round the clock. Koi bhi visitor bina check kiye andar nahi aata.',
    client: 'Ritu M. — Homeowner',
  },
  {
    image: action10,
    location: 'Bhopal, Madhya Pradesh',
    quote: 'This is a small society, but the guard takes it seriously. Itni seriousness se duty karta hai jaise bade complex mein ho.',
    client: 'Deepak V. — Society Secretary',
  },
  {
    image: action11,
    location: 'Nagpur, Maharashtra',
    quote: 'Not a single theft since he joined. Construction site pe itna material rakha rehta hai, is guard ki wajah se chori ka ek bhi case nahi hua.',
    client: 'Farhan A. — Site Engineer',
  },
  {
    image: action12,
    location: 'Vadodara, Gujarat',
    quote: 'Security here is finally tight. Poori team shift ke hisaab se line up hoti hai, ek bhi gap nahi milta.',
    client: 'Sameer L. — Plant Head',
  },
  {
    image: action13,
    location: 'Thane, Maharashtra',
    quote: 'Every entry gets logged properly. Chhoti baat lagti hai par bahut fark padta hai safety mein.',
    client: 'Pooja D. — Facility Manager',
  },
  {
    image: action14,
    location: 'Kamptee, Maharashtra',
    quote: 'They patrol even late at night. Itni door jagah mein bhi security milna bade sukoon ki baat hai.',
    client: 'Ramesh G. — Local Resident',
  },
  {
    image: action15,
    location: 'Wardha, Maharashtra',
    quote: 'The team never skipped a shift. Dhoop mein bhi duty nahi chhodi, khaali plot ab bilkul safe hai.',
    client: 'Sunil K. — Land Owner',
  },
  {
    image: action16,
    location: 'Nagpur, Maharashtra',
    quote: 'This night shift team is great to deal with. Friendly hain par duty mein koi compromise nahi karte.',
    client: 'Abhay N. — Warehouse Manager',
  },
  {
    image: action17,
    location: 'Nagpur, Maharashtra',
    quote: 'Their training really shows. Officer inspection pe aaye toh poori team ne salute karke welcome kiya.',
    client: 'Vinod S. — Transport Contractor',
  },
  {
    image: action18,
    location: 'Kamptee, Nagpur',
    quote: 'Response time here is quick. Emergency numbers wale board ke paas hi khade rehte hain, kuch bhi ho jaaye turant contact ho jaata hai.',
    client: 'Harish T. — Plant Owner',
  },
  {
    image: action19,
    location: 'Nagpur, Maharashtra',
    quote: 'This supervisor handles guests really well. Politely guide bhi karte hain aur security bhi tight rakhte hain.',
    client: 'Kavita R. — Hotel Manager',
  },
];

const AUTO_DELAY = 3800;

/* ─── Component ─────────────────────────────────────────────────────── */
export function TeamInAction() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    dragFree: false,
  });

  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAuto = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => emblaApi?.scrollNext(), AUTO_DELAY);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    startAuto();
    emblaApi.on('pointerDown', startAuto);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [emblaApi, startAuto]);

  return (
    <section className="py-24 bg-background relative z-10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">

        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="block text-sm font-bold tracking-[0.22em] uppercase mb-3"
            style={{
              background: 'linear-gradient(90deg, #38bdf8, #60a5fa, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Our team in action
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground leading-tight">
            Client Reviews
          </h2>
          <div className="gold-bg w-24 h-1 mx-auto mt-6 rounded-full" />
        </motion.div>

      </div>

      {/* Carousel — full-width, bleeds past container */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-5 px-6 md:px-10">
          {cards.map((card, i) => (
            <div
              key={i}
              className="relative flex-none rounded-2xl overflow-hidden group"
              style={{ width: 'clamp(280px, 32vw, 420px)', height: '480px' }}
            >
              {/* Background image */}
              <img
                src={card.image}
                alt={card.location}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay: dark vignette stronger at top and bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/60" />

              {/* Top-left: location + stars */}
              <div className="absolute top-5 left-5 right-5">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: '#38bdf8' }} />
                  <span
                    className="text-xs font-semibold tracking-wider uppercase"
                    style={{ color: '#38bdf8' }}
                  >
                    {card.location}
                  </span>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} uid={`${i}-${s}`} delay={i * 0.25 + s * 0.1} />
                  ))}
                </div>
              </div>

              {/* Bottom-left: quote + client */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white text-sm leading-relaxed italic mb-3 line-clamp-3">
                  "{card.quote}"
                </p>
                <p className="text-xs font-bold tracking-wide" style={{ color: '#fbbf24' }}>
                  — {card.client}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
