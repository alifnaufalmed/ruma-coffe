import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroShowcase from './components/HeroShowcase';
import MenuCatalog from './components/MenuCatalog';
import DrinkModal from './components/DrinkModal';
import BagDrawer from './components/BagDrawer';
import { WHATSAPP_PHONE } from './data/slidesData';

const STORAGE_KEY = 'ruma_coffee_react_bag_v2';

export default function App() {
  const [bag, setBag] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [bagOpen, setBagOpen] = useState(false);
  const [activeDrinkModalId, setActiveDrinkModalId] = useState(null);
  const [activeNav, setActiveNav] = useState('shop');
  const [toast, setToast] = useState(null);
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowMobileBar(window.scrollY > 180);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota restrictions
    }
  }, [bag]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToBag = (item) => {
    const addQty = Math.max(1, Number(item.qty) || 1);
    const key = `${item.id}|${item.sweetness || ''}|${item.ice || ''}|${(item.addons || [])
      .slice()
      .sort()
      .join(',')}`;

    setBag((prev) => {
      const idx = prev.findIndex((x) => x.key === key);
      if (idx > -1) {
        return prev.map((x, i) => (i === idx ? { ...x, qty: x.qty + addQty } : x));
      }
      return [...prev, { ...item, key, qty: addQty }];
    });
    notify(`Added ${item.name} (x${addQty}) to bag.`);
  };

  const handleAddBundle = (bundle) => {
    handleAddToBag({
      id: bundle.bundleId,
      name: bundle.bundleName,
      price: bundle.bundlePrice,
      image: bundle.items[0].image,
      tint: '#E7EFEA',
      sweetness: bundle.items.map((i) => i.name).join(' + '),
      ice: '12oz Iced Trio',
      addons: [],
      qty: 1,
    });
  };

  const handleUpdateQty = (key, delta) => {
    setBag((prev) =>
      prev
        .map((x) => (x.key === key ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const handleRemove = (key) => {
    setBag((prev) => prev.filter((x) => x.key !== key));
  };

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const bagTotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenWhatsApp={() => {
          const text = encodeURIComponent("Hi RUMA COFFEE! I'd like to ask about today's menu.");
          window.open(
            `https://wa.me/${WHATSAPP_PHONE}?text=${text}`,
            '_blank',
            'noopener,noreferrer'
          );
        }}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
      />

      <main className="flex-1">
        <HeroShowcase
          onAddToBag={handleAddToBag}
          onAddBundle={handleAddBundle}
          onOpenCustomizer={setActiveDrinkModalId}
        />
        <MenuCatalog
          onAddToBag={handleAddToBag}
          onAddBundle={handleAddBundle}
          onOpenCustomizer={setActiveDrinkModalId}
        />
      </main>

      <DrinkModal
        drinkId={activeDrinkModalId}
        onClose={() => setActiveDrinkModalId(null)}
        onSelectDrink={setActiveDrinkModalId}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        bag={bag}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onNotify={notify}
      />

      {/* Mobile Sticky Quick-Bag Bar (appears smoothly once scrolled past hero) */}
      <AnimatePresence>
        {bagCount > 0 && showMobileBar && !bagOpen && !activeDrinkModalId && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed bottom-4 inset-x-4 z-50"
          >
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="w-full py-3.5 px-5 bg-[#1D3B2A] text-white shadow-2xl flex items-center justify-between text-[13px] font-bold cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {bagCount} item{bagCount === 1 ? '' : 's'} &middot; RM{bagTotal.toFixed(2)}
                </span>
              </span>
              <span className="uppercase tracking-[0.1em] text-[11.5px]">View Bag &rarr;</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[90] bg-[#141815] text-white px-5 py-2.5 text-[12.5px] font-semibold shadow-xl pointer-events-none whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
