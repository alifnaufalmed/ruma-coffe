import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';

export default function Navbar({ bagCount, onOpenBag, onOpenWhatsApp, activeNav, onSelectNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'shop', label: 'Shop now', href: '#collections' },
    { id: 'story', label: 'Our Story', href: '#story' },
    { id: 'bundles', label: 'Bundles', href: '#bundles' },
    { id: 'visit', label: 'Visit & Hours', href: '#visit' },
  ];

  const handleLinkClick = (id) => {
    onSelectNav(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F6F3EC]/95 backdrop-blur-md text-[#141815] border-b border-black/10'
          : 'bg-transparent text-white border-b border-transparent'
      }`}
    >
      <div className="w-[92%] max-w-[1360px] mx-auto h-16 md:h-20 grid grid-cols-2 md:grid-cols-3 items-center">
        {/* Left: Bold Condensed Brand Wordmark */}
        <a
          href="#hero"
          onClick={() => handleLinkClick('shop')}
          className="font-brand text-[1.65rem] md:text-[1.95rem] font-bold uppercase tracking-[0.06em] leading-none justify-self-start"
        >
          RUMA COFFEE
        </a>

        {/* Center: Minimalist Desktop Links */}
        <nav className="hidden md:flex items-center justify-center gap-9 text-[13px] font-medium tracking-[0.01em]">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-current" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: WhatsApp + Minimalist Bag + Mobile Menu Trigger */}
        <div className="justify-self-end flex items-center gap-4 sm:gap-6 text-[13px] font-medium">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="hidden sm:inline-block opacity-85 hover:opacity-100 hover:underline underline-offset-4 transition-opacity cursor-pointer"
          >
            WhatsApp
          </button>

          <button
            id="openBagBtn"
            type="button"
            onClick={onOpenBag}
            aria-label="Open shopping bag"
            className="relative inline-flex items-center gap-1.5 opacity-95 hover:opacity-75 transition-opacity cursor-pointer"
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.75} />
            {bagCount > 0 && (
              <span
                id="bagCountBadge"
                className={`min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-bold flex items-center justify-center ${
                  scrolled || mobileOpen ? 'bg-[#1D3B2A] text-white' : 'bg-white text-[#141815]'
                }`}
              >
                {bagCount}
              </span>
            )}
          </button>

          <button
            id="mobileMenuBtn"
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center p-1 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#F6F3EC] border-t border-black/10 text-[#141815]"
          >
            <div className="w-[92%] mx-auto py-5 flex flex-col divide-y divide-black/10">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  className="py-3.5 text-[15px] font-semibold flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-black/40">&rarr;</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWhatsApp();
                }}
                className="pt-4 pb-1 text-left text-[14px] font-bold text-[#1D3B2A] cursor-pointer"
              >
                Direct WhatsApp &middot; 016-675 8829 ↗
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
