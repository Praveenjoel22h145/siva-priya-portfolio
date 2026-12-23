import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';

/**
 * Sticky editorial navigation matching the exact section order.
 * Uses subtle plum frosted glass after scrolling past the top edge.
 */
export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F6C6DC]/12 bg-[#1A0A14]/82 py-3 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          onClick={(e) => handleLink(e, 'home')}
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#F7EFF3]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#E0188F] to-[#A60E72] font-mono text-[11px] font-semibold tracking-wider text-white shadow-lg shadow-[#E0188F]/25 transition-transform duration-300 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span className="mono-label text-[11px] text-[#F6C6DC]/90 sm:text-xs">
            SIVA PRIYA
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLink(e, item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#F7EFF3]'
                    : 'text-[#F6C6DC]/65 hover:text-[#F7EFF3]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#E0188F]/45 bg-[#E0188F]/16"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6C6DC]/20 bg-[#2A0F1E]/80 text-[#F7EFF3] backdrop-blur-md transition hover:border-[#E0188F]/60 lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            aria-label="Mobile navigation"
            className="mx-4 mt-3 rounded-3xl border border-[#F6C6DC]/15 bg-[#1F0C18]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLink(e, item.id)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-[#F7EFF3] transition hover:bg-[#E0188F]/18"
                >
                  <span>
                    {item.label}
                    <span className="text-[#E0188F]">.</span>
                  </span>
                  <span className="mono-label text-[10px] text-[#F6C6DC]/55">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
