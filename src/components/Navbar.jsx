import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

export default function Navbar({ bagCount, onOpenBag, onOpenWhatsApp, activeNav, onSelectNav }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'shop', label: 'Shop now', href: '#collections' },
    { id: 'collections', label: 'Collections', href: '#collections' },
    { id: 'bundles', label: 'Bundles', href: '#bundles' },
    { id: 'about', label: 'About', href: '#about' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md text-[#141615] border-b border-black/10'
          : 'bg-transparent text-white border-b border-transparent'
      }`}
    >
      <div className="w-[92%] max-w-[1360px] mx-auto h-18 md:h-20 grid grid-cols-2 md:grid-cols-3 items-center">
        {/* Left: Bold Condensed Uppercase Brand Wordmark */}
        <a
          href="#hero"
          className="font-brand text-[1.75rem] md:text-[1.95rem] font-bold uppercase tracking-[0.06em] leading-none justify-self-start"
        >
          RUMA COFFEE
        </a>

        {/* Center: Minimalist Nav Links */}
        <nav className="hidden md:flex items-center justify-center gap-9 text-[13px] font-medium tracking-[0.01em]">
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => onSelectNav(item.id)}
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

        {/* Right: Account / WhatsApp + Minimalist Shopping Bag */}
        <div className="justify-self-end flex items-center gap-6 text-[13px] font-medium">
          <button
            type="button"
            onClick={onOpenWhatsApp}
            className="opacity-85 hover:opacity-100 hover:underline underline-offset-4 transition-opacity cursor-pointer"
          >
            Account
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
                  scrolled ? 'bg-[#141615] text-white' : 'bg-white text-[#141615]'
                }`}
              >
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
