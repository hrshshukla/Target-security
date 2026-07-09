import { motion } from 'framer-motion';

/* Filled phone icon */
function PhoneFilled({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/>
    </svg>
  );
}

const OWNER = 'Rajesh Shukla';
const PHONE_DISPLAY = '+91 93253 75179';
const PHONE_TEL = 'tel:919325375179';

/* ─── size="xs"  → navbar inline chip ───────────────────── */
/* ─── size="sm"  → hero / compact card ──────────────────── */
/* ─── size="md"  → CTA section card ─────────────────────── */

interface Props {
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  onClick?: () => void;
}

export function CallCTAButton({ size = 'md', className = '', onClick }: Props) {
  if (size === 'xs') {
    return (
      <motion.a
        href={PHONE_TEL}
        onClick={onClick}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={`flex items-center gap-2.5 group ${className}`}
      >
        {/* Pulsing dot */}
        <div className="relative shrink-0">
          <motion.div
            animate={{ scale: [1, 1.9, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full"
            style={{ background: 'hsl(var(--primary))' }}
          />
          <div
            className="relative w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: 'hsl(var(--primary) / 0.15)', border: '1.5px solid hsl(var(--primary) / 0.55)' }}
          >
            <PhoneFilled className="w-3 h-3" style={{ color: 'hsl(var(--primary))' }} />
          </div>
        </div>
        <motion.div
          className="flex flex-col leading-none gap-0.5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }}
        >
          <motion.span
            variants={{ hidden: { opacity: 0, y: 4 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
            className="text-[0.6rem] font-bold text-foreground"
          >
            {OWNER}
          </motion.span>
          <motion.span
            variants={{ hidden: { opacity: 0, y: 4 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
            className="text-[0.6rem] font-mono"
            style={{ color: 'hsl(var(--primary))' }}
          >
            {PHONE_DISPLAY}
          </motion.span>
        </motion.div>
      </motion.a>
    );
  }

  /* sm / md — card style */
  const isSmall = size === 'sm';

  return (
    <motion.a
      href={PHONE_TEL}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={`flex items-center gap-3 border border-primary/40 text-foreground rounded-xl hover:border-primary hover:bg-primary/10 transition-colors group ${
        isSmall ? 'px-3 py-2' : 'px-3.5 py-2.5'
      } ${className}`}
      style={{ background: 'hsl(var(--card) / 0.9)', backdropFilter: 'blur(8px)' }}
    >
      {/* Pulsing avatar */}
      <div className="relative shrink-0">
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full"
          style={{ background: 'hsl(var(--primary))', filter: 'blur(1px)' }}
        />
        <div
          className={`relative rounded-full flex items-center justify-center ${isSmall ? 'w-7 h-7' : 'w-8 h-8'}`}
          style={{ background: 'hsl(var(--primary) / 0.18)', border: '1.5px solid hsl(var(--primary) / 0.55)' }}
        >
          <PhoneFilled className={isSmall ? 'w-3 h-3' : 'w-3.5 h-3.5'} style={{ color: 'hsl(var(--primary))' }} />
        </div>
      </div>

      {/* Name + number — two lines, no label */}
      <motion.div
        className="flex flex-col min-w-0"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } } }}
      >
        <motion.span
          variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } }}
          className="text-sm font-bold text-foreground leading-tight truncate"
        >
          {OWNER}
        </motion.span>
        <motion.span
          variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } }}
          className="text-xs font-mono tracking-wide leading-tight text-muted-foreground"
        >
          {PHONE_DISPLAY}
        </motion.span>
      </motion.div>

      {/* Arrow */}
      <motion.div className="ml-auto shrink-0 opacity-40 group-hover:opacity-100" transition={{ duration: 0.2 }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          strokeLinecap="round" strokeLinejoin="round" style={{ color: 'hsl(var(--primary))' }}>
          <path d="M9 6l6 6-6 6" />
        </svg>
      </motion.div>
    </motion.a>
  );
}
