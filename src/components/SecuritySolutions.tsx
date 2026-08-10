import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, UserCheck } from 'lucide-react';
import armedImg from '@/assets/security-solutions/armed-officer.jpeg';
import unarmedImg from '@/assets/security-solutions/unarmed-officer.jpeg';
import bouncersImg from '@/assets/security-solutions/bouncer.jpeg';

const services = [
  {
    icon: ShieldAlert,
    title: 'Armed Security Officers',
    desc: 'Highly trained armed guards for high-risk environments and maximum deterrence.',
    image: armedImg,
  },
  {
    icon: ShieldCheck,
    title: 'Unarmed Security Officers',
    desc: 'Professional uniformed officers for visible deterrence and customer service.',
    image: unarmedImg,
  },
  {
    icon: UserCheck,
    title: 'Bouncers',
    desc: 'Experienced crowd-control professionals for clubs, events, and VIP venues.',
    image: bouncersImg,
  },
];

export function SecuritySolutions() {
  return (
    <section id="services" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">

        <div className="text-center mb-16">
          <span className="gold-text font-bold tracking-widest uppercase text-sm mb-4 inline-block">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-display font-black text-foreground">Security Solutions</h2>
          <div className="gold-bg w-24 h-1 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="relative rounded-xl overflow-hidden group cursor-pointer"
                style={{ height: '420px' }}
              >
                {/* Background image */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay gradient — stronger at bottom for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                {/* Hover tint */}
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Gold accent border on hover */}
                <div className="absolute inset-0 rounded-xl ring-1 ring-transparent group-hover:ring-primary/50 transition-all duration-300" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 backdrop-blur-sm">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-display font-black text-white mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
