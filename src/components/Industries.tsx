import { motion } from 'framer-motion';
import industrialImg from '@/assets/industries/industrial.jpeg';
import commercialImg from '@/assets/industries/commercial.jpeg';
import hotelImg from '@/assets/industries/hotel-hospital.jpeg';
import residentialImg from '@/assets/industries/residential.jpeg';
import eventsImg from '@/assets/industries/events.jpeg';
import { CallCTAButton } from './CallCTAButton';
import { scrollToForm } from '@/lib/scroll';

const industries = [
  {
    title: 'Industrial Security',
    image: industrialImg,
    services: ['Factory Security', 'Warehouse Security', 'Plant Security'],
  },
  {
    title: 'Commercial Properties',
    image: commercialImg,
    services: ['Office Security', 'Mall Security', 'Retail Store Security'],
  },
  {
    title: 'Hotels & Hospitals',
    image: hotelImg,
    services: ['Hotel & Resort Security', 'Hospital Security', 'Clinic Security'],
  },
  {
    title: 'Residential Property',
    image: residentialImg,
    services: ['Bungalow Security', 'Plot & Flat Security', 'Building Security'],
  },
  {
    title: 'Events',
    image: eventsImg,
    services: ['Event Security', 'Crowd Management', 'VIP Protection'],
  },
];

export function Industries() {
  return (
    <section id="industries" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">

        <div className="text-center mb-16">
          <span className="gold-text font-bold tracking-widest uppercase text-sm mb-4 inline-block">What We Cover</span>
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground">Industries We Protect</h2>
          <div className="gold-bg w-24 h-1 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {industries.map((ind, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
              style={{ minHeight: '380px' }}
            >
              {/* Background image */}
              <img
                src={ind.image}
                alt={ind.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient overlay — strong at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />

              {/* Gold accent border on hover */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-primary/60 transition-all duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                {/* Gold top rule */}
                <div className="gold-bg h-0.5 w-8 mb-3 rounded-full" />

                {/* Main heading */}
                <h3 className="text-xl font-display font-black text-white mb-3 group-hover:text-primary transition-colors duration-300 leading-tight">
                  {ind.title}
                </h3>

                {/* Sub-services */}
                <ul className="space-y-1.5">
                  {ind.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-gray-300 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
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
            Don't see your industry listed? We tailor security plans for any environment.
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
    </section>
  );
}
