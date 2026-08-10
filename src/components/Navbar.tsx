import { useEffect, useRef, useState } from 'react';
import { Shield, Sun, Moon, Menu, X, ChevronRight } from 'lucide-react';
import { CallCTAButton } from './CallCTAButton';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

const NAV_LINKS = [
  { name: 'Home',       href: '#home' },
  { name: 'Services',   href: '#services' },
  { name: 'Industries', href: '#industries' },
  { name: 'Process',    href: '#process' },
  { name: 'Branches',   href: '#branches' },
  { name: 'Contact',    href: '#contact' },
];

const DESKTOP_LINKS = NAV_LINKS.filter(l => l.name !== 'Branches');

export function Navbar() {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const { theme, toggleTheme }      = useTheme();
  const menuRef = useRef<HTMLDivElement>(null);

  /* Close on outside tap */
  useEffect(() => {
    if (!menuOpen) return;

    const handler = (e: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('mousedown', handler);
    document.addEventListener('touchstart', handler);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('touchstart', handler);
    };
  }, [menuOpen]);

  const handleNavClick = (name: string) => {
    setActiveLink(name);
    setMenuOpen(false);
  };

  return (
    <>
      {/* ── Full-screen scroll-blocking backdrop ─────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-black/60"
            style={{ touchAction: 'none' }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Navbar wrapper (above backdrop) ──────────────────── */}
      <div ref={menuRef} className="fixed top-0 left-0 right-0 z-50">

        {/* Top bar */}
        <div className="bg-background/95 backdrop-blur-md border-b border-border shadow-lg">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between py-4">

              {/* Logo */}
              <a href="#home" className="flex items-center gap-3" data-testid="link-home">
                <Shield className="w-8 h-8 text-primary" strokeWidth={2.5} />
                <div className="flex flex-col">
                  <span className="font-display uppercase font-black text-xl tracking-wider leading-none text-foreground">
                    Industrial Security
                  </span>
                  <span className="gold-text text-[10px] uppercase tracking-[0.2em] font-bold mt-1">
                    Security Services
                  </span>
                </div>
              </a>

              {/* Desktop links */}
              <div className="hidden md:flex items-center gap-8">
                <div className="flex items-center gap-6">
                  {DESKTOP_LINKS.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setActiveLink(link.name)}
                      className={`text-sm font-medium transition-colors ${
                        activeLink === link.name
                          ? 'text-primary'
                          : 'text-foreground hover:text-primary'
                      }`}
                      data-testid={`link-${link.name.toLowerCase()}`}
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
                <div className="flex items-center gap-4 ml-4 border-l border-border pl-6">
                  <CallCTAButton size="xs" />
                  <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>
                  <a
                    href="#cta-form"
                    onClick={(e) => { e.preventDefault(); import('../lib/scroll').then(m => m.scrollToForm()); }}
                    className="gold-bg px-6 py-2.5 rounded font-bold text-sm hover:opacity-90 transition-opacity uppercase tracking-wide"
                    style={{ color: '#050816' }}
                    data-testid="btn-consultation"
                  >
                    BOOK NOW
                  </a>
                </div>
              </div>

              {/* Mobile controls */}
              <div className="md:hidden flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="flex items-center justify-center w-10 h-10 rounded-lg border border-primary/40 bg-primary/10 hover:bg-primary/20 transition-colors text-foreground hover:text-primary"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setMenuOpen(v => !v)}
                  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={menuOpen}
                  className="flex items-center justify-center w-10 h-10 rounded-lg border border-primary/40 bg-primary/10 hover:bg-primary/20 transition-colors text-primary"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {menuOpen ? (
                      <motion.span key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0,   opacity: 1 }}
                        exit={{   rotate:  90,  opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <X className="w-5 h-5" />
                      </motion.span>
                    ) : (
                      <motion.span key="open"
                        initial={{ rotate: 90,  opacity: 0 }}
                        animate={{ rotate: 0,   opacity: 1 }}
                        exit={{   rotate: -90,  opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Menu className="w-5 h-5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ── Dropdown panel ──────────────────────────────────── */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1,  y: 0  }}
              exit={{   opacity: 0,  y: -8  }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-background/98 backdrop-blur-md border-b border-border shadow-xl"
            >
              {/* Nav links */}
              <nav className="px-4 pt-2 pb-3">
                {NAV_LINKS.map((link, i) => {
                  const isActive = activeLink === link.name;
                  return (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1,  x: 0  }}
                      transition={{ delay: i * 0.04, duration: 0.18 }}
                      onClick={() => handleNavClick(link.name)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-xl mb-1 transition-all group ${
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-foreground/70 hover:bg-foreground/5 hover:text-foreground'
                      }`}
                    >
                      <span className="font-display font-bold text-lg tracking-wide">
                        {link.name}
                      </span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${
                        isActive
                          ? 'text-primary translate-x-0.5'
                          : 'text-muted-foreground group-hover:translate-x-0.5'
                      }`} />
                    </motion.a>
                  );
                })}
              </nav>

              {/* Bottom strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.18 }}
                className="px-4 pb-5 pt-1 border-border flex flex-col gap-3"
              >
                <CallCTAButton size="sm" onClick={() => setMenuOpen(false)} />
                <a
                  href="#cta-form"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    import('../lib/scroll').then(m => m.scrollToForm());
                  }}
                  className="gold-bg w-full py-3.5 rounded-xl font-bold text-sm uppercase tracking-widest text-center hover:opacity-90 transition-opacity"
                  style={{ color: '#050816' }}
                >
                  Book Now
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}
