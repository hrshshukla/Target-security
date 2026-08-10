import { useState, useRef, useEffect } from 'react';
import { Phone, User, Hash, Shield, ChevronDown, CheckCircle2, Loader2, AlertTriangle, X } from 'lucide-react';
import { CallCTAButton } from './CallCTAButton';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import ctaBg from '../assets/cta/background.jpeg';

const LOCATION_OPTIONS = [
  'Office Security',
  'Hotel Security',
  'Industrial Security',
  'Corporate Security',
  'Bungalow Security',
  'Building Security',
  'Plot & Flat Security',
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const fieldVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

/* ─── Floating-label input ───────────────────────────────── */
function FloatingInput({
  id, label, type = 'text', icon: Icon, value, onChange, required, prefix, maxLength, inputMode, labelIndent,
}: {
  id: string; label: string; type?: string; icon: React.ElementType;
  value: string; onChange: (v: string) => void; required?: boolean; prefix?: string;
  maxLength?: number; inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  labelIndent?: string;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;
  return (
    <div
      className="flex items-center rounded-xl border transition-all duration-300"
      style={{
        background: 'rgba(255,255,255,0.07)',
        backdropFilter: 'blur(8px)',
        borderColor: focused ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.18)',
        boxShadow: focused ? '0 0 0 3px hsl(var(--primary) / 0.2)' : 'none',
      }}
    >
      <div className="pl-4 pr-2 flex items-center self-stretch pointer-events-none">
        <Icon className="w-4 h-4 transition-colors duration-300"
          style={{ color: focused ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.5)' }} />
      </div>
      {/* Country-code prefix — sits outside the floating-label zone, always centred */}
      {prefix && (
        <>
          <span
            className="text-sm font-semibold select-none pr-3 shrink-0"
            style={{ color: focused ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.7)' }}
          >
            {prefix}
          </span>
          <div className="self-stretch w-px shrink-0" style={{ background: 'rgba(255,255,255,0.15)' }} />
        </>
      )}
      <div className="relative flex-1 pt-5 pb-2 pr-4">
        <label htmlFor={id}
          className="absolute pointer-events-none font-medium transition-all duration-200"
          style={{
            left: labelIndent ?? '0px',
            top: lifted ? '6px' : '50%',
            transform: lifted ? 'translateY(0) scale(0.78)' : 'translateY(-50%) scale(1)',
            transformOrigin: 'left center',
            color: focused ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.55)',
            fontSize: '0.9rem',
          }}
        >{label}</label>
        <input id={id} type={type} value={value} required={required}
          maxLength={maxLength}
          inputMode={inputMode}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent text-white text-sm outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          style={{ caretColor: 'hsl(var(--primary))', paddingLeft: labelIndent ?? '0px' }}
        />
      </div>
    </div>
  );
}

/* ─── Custom floating-label dropdown ────────────────────── */
function FloatingSelect({
  id, label, icon: Icon, value, onChange, options, required,
}: {
  id: string; label: string; icon: React.ElementType;
  value: string; onChange: (v: string) => void; options: string[]; required?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = `${id}-listbox`;
  const lifted = open || value.length > 0;

  // close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // sync activeIdx when opening
  const handleOpen = () => {
    const idx = options.indexOf(value);
    setActiveIdx(idx >= 0 ? idx : 0);
    setOpen(true);
  };

  // keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault(); handleOpen();
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx(i => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (activeIdx >= 0) { onChange(options[activeIdx]); setOpen(false); }
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false);
    }
  };

  // scroll active item into view
  useEffect(() => {
    if (!open || !listRef.current) return;
    const item = listRef.current.children[activeIdx] as HTMLElement | undefined;
    item?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIdx]);

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? setOpen(false) : handleOpen())}
        onKeyDown={handleKeyDown}
        className="w-full flex items-center rounded-xl border transition-all duration-300 text-left"
        style={{
          background: 'rgba(255,255,255,0.07)',
          backdropFilter: 'blur(8px)',
          borderColor: open ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.18)',
          boxShadow: open ? '0 0 0 3px hsl(var(--primary) / 0.2)' : 'none',
        }}
      >
        <div className="pl-4 pr-2 flex items-center pointer-events-none">
          <Icon className="w-4 h-4 transition-colors duration-300"
            style={{ color: open ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.5)' }} />
        </div>
        <div className="relative flex-1 pt-5 pb-2">
          <span
            className="absolute left-0 pointer-events-none font-medium transition-all duration-200"
            style={{
              top: lifted ? '6px' : '50%',
              transform: lifted ? 'translateY(0) scale(0.78)' : 'translateY(-50%) scale(1)',
              transformOrigin: 'left center',
              color: open ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.55)',
              fontSize: '0.9rem',
            }}
          >{label}</span>
          <span className="text-sm text-white block truncate min-h-[1.25rem]">{value || ''}</span>
        </div>
        <div className="pr-4">
          <ChevronDown className="w-4 h-4 transition-transform duration-300"
            style={{
              color: open ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.5)',
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            }} />
        </div>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute z-[200] left-0 right-0 mt-2 rounded-xl py-1 max-h-56 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            style={{
              background: 'rgba(8,14,32,0.98)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(56,189,248,0.25)',
              boxShadow: '0 16px 48px rgba(0,0,0,0.7)',
            }}
          >
            {options.map((opt, i) => {
              const selected = value === opt;
              const active = activeIdx === i;
              return (
                <li
                  key={opt}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => { onChange(opt); setOpen(false); }}
                  className="px-4 py-2.5 text-sm font-medium cursor-pointer transition-colors duration-100"
                  style={{
                    color: selected ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.85)',
                    background: active ? 'rgba(56,189,248,0.12)' : 'transparent',
                    borderLeft: selected ? '2px solid hsl(var(--primary))' : '2px solid transparent',
                  }}
                >
                  {opt}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Hidden input for form required validation */}
      {required && (
        <input tabIndex={-1} required value={value} onChange={() => {}}
          className="sr-only" aria-hidden="true"
          style={{ position: 'absolute', opacity: 0, height: 0, pointerEvents: 'none' }} />
      )}
    </div>
  );
}

/* ─── Main section ───────────────────────────────────────── */
export function CTASection() {
  const [form, setForm] = useState({ name: '', guards: '', location: '', phone: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const set = (key: keyof typeof form) => (val: string) => {
    if (status === 'error') setStatus('idle');
    setForm(prev => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/send-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          guards: form.guards,
          location: form.location,
          phone: form.phone,
        }),
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(error ?? 'Server error');
      }
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section className="relative py-32 z-10">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img src={ctaBg} alt="Industrial Security Team"
          className="w-full h-full object-cover object-center" />
      </div>
      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-black/80" />

      <div className="container relative z-20 mx-auto px-4 md:px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — headline + call button */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6">
              Industrial Security<br />
              <span className="gold-text">In Action</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-lg mx-auto lg:mx-0">
              Ready to protect your business, event, or property? Fill in your requirements and we'll get back to you within 24 hours.
            </p>
          </motion.div>

          {/* Right — requirements form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div
              id="cta-form"
              className="rounded-2xl"
              style={{
                background: 'rgba(5,8,22,0.6)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(56,189,248,0.2)',
                boxShadow: '0 8px 48px rgba(0,0,0,0.5)',
              }}
            >
              {/* Gold accent bar — own overflow clip so corners are respected */}
              <div className="h-1 w-full gold-bg rounded-t-2xl" />

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center justify-center py-20 px-8 text-center gap-5"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
                    >
                      <CheckCircle2 className="w-16 h-16" style={{ color: 'hsl(var(--primary))' }} />
                    </motion.div>
                    <h3 className="text-2xl font-display font-black text-white">Request Received!</h3>
                    <p className="text-gray-300 max-w-xs">
                      Thank you <span className="font-semibold text-white">{form.name}</span>. Our team
                      will call you on <span className="font-semibold text-white">{form.phone}</span> within 24 hours.
                    </p>
                    <button
                      onClick={() => { setForm({ name: '', guards: '', location: '', phone: '' }); setStatus('idle'); }}
                      className="mt-2 text-sm font-semibold underline underline-offset-4 hover:opacity-70 transition-opacity"
                      style={{ color: 'hsl(var(--primary))' }}
                    >
                      Submit another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    onSubmit={handleSubmit}
                    className="p-8 md:p-10 grid grid-cols-1 gap-5"
                  >
                    <motion.div variants={fieldVariants}>
                      <p className="text-white font-display font-bold text-xl mb-1">Get a Free Quote</p>
                      <p className="text-gray-400 text-sm">Tell us your security requirements below.</p>
                    </motion.div>

                    <motion.div variants={fieldVariants}>
                      <FloatingInput id="cta-name" label="Your Full Name" icon={User}
                        value={form.name} onChange={set('name')} required />
                    </motion.div>

                    <motion.div variants={fieldVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FloatingInput id="cta-guards" label="Number of Guards" type="number" icon={Hash}
                        value={form.guards} onChange={set('guards')} required />
                      <FloatingSelect id="cta-location" label="Security Type" icon={Shield}
                        value={form.location} onChange={set('location')}
                        options={LOCATION_OPTIONS} required />
                    </motion.div>

                    <motion.div variants={fieldVariants}>
                      <FloatingInput id="cta-phone" label="Phone Number" type="tel" icon={Phone}
                        value={form.phone.length > 5
                          ? form.phone.slice(0, 5) + ' ' + form.phone.slice(5)
                          : form.phone}
                        onChange={v => set('phone')(v.replace(/\D/g, '').slice(0, 10))}
                        required prefix="+91" maxLength={11} inputMode="numeric"
                        labelIndent="10px" />
                    </motion.div>

                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.div
                          key="error-banner"
                          initial={{ opacity: 0, y: -8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.97 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className="flex items-start gap-3 rounded-xl px-4 py-3"
                          style={{
                            background: 'rgba(239,68,68,0.1)',
                            border: '1px solid rgba(239,68,68,0.35)',
                          }}
                        >
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#f87171' }} />
                          <p className="text-sm leading-snug flex-1" style={{ color: '#fca5a5' }}>
                            Failed to send your request. Please try again or{' '}
                            <a
                              href="tel:+919325375179"
                              className="font-semibold underline underline-offset-2 hover:opacity-80 transition-opacity"
                              style={{ color: '#f87171' }}
                            >
                              call us directly
                            </a>.
                          </p>
                          <button
                            type="button"
                            onClick={() => setStatus('idle')}
                            className="shrink-0 hover:opacity-70 transition-opacity"
                            aria-label="Dismiss"
                          >
                            <X className="w-4 h-4" style={{ color: '#f87171' }} />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.div variants={fieldVariants}>
                      <motion.button
                        type="submit"
                        disabled={status === 'loading'}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="gold-bg w-full py-4 rounded-xl font-display font-bold text-base uppercase tracking-widest disabled:opacity-70 flex items-center justify-center gap-2"
                        style={{ color: '#050816' }}
                      >
                        {status === 'loading'
                          ? <><Loader2 className="w-5 h-5 animate-spin" />Sending…</>
                          : 'Book now'}
                      </motion.button>
                    </motion.div>

                    <motion.p variants={fieldVariants}
                      className="text-center text-xs text-gray-500">
                      🔒 Your information is secure and will never be shared.
                    </motion.p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Call CTA — animated contact card */}
            <div className="mt-4 flex lg:justify-center">
              <CallCTAButton size="md" className="w-full lg:w-auto" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
