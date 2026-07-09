import { motion } from 'framer-motion';

export function Stats() {
  const stats = [
    { number: "500+", label: "Clients Protected" },
    { number: "10,000+", label: "Hours of Service" },
    { number: "1,000+", label: "Events Secured" },
    { number: "24/7", label: "Coverage Available" }
  ];

  return (
    <section className="bg-muted py-16 border-y border-border relative z-30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-border/50">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <span className="gold-text text-4xl md:text-5xl font-display font-black mb-2">
                {stat.number}
              </span>
              <span className="text-sm md:text-base font-semibold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
