import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroShowcase from './components/HeroShowcase';
import MenuCatalog from './components/MenuCatalog';
import BagDrawer from './components/BagDrawer';
import { WHATSAPP_PHONE } from './data/slidesData';

const STORAGE_KEY = 'ruma_coffee_react_bag_v1';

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
  const [activeNav, setActiveNav] = useState('shop');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToBag = (item) => {
    const key = `${item.id}|${item.sweetness || ''}|${(item.addons || []).join(',')}`;
    setBag((prev) => {
      const idx = prev.findIndex((x) => x.key === key);
      if (idx > -1) {
        return prev.map((x, i) => (i === idx ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { ...item, key, qty: 1 }];
    });
    notify(`Added ${item.name} to bag.`);
  };

  const handleAddBundle = (bundle) => {
    handleAddToBag({
      id: bundle.bundleId,
      name: bundle.bundleName,
      price: bundle.bundlePrice,
      image: bundle.items[0].image,
      tint: '#F2EFEA',
      sweetness: bundle.items.map((i) => i.name).join(' + '),
      addons: [],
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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenWhatsApp={() => {
          const text = encodeURIComponent("Hi RUMA COFFEE! I'd like to ask about today's menu.");
          window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, '_blank', 'noopener,noreferrer');
        }}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
      />

      <main className="flex-1">
        <HeroShowcase onAddToBag={handleAddToBag} onAddBundle={handleAddBundle} />
        <MenuCatalog onAddToBag={handleAddToBag} onAddBundle={handleAddBundle} />
      </main>

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        bag={bag}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onNotify={notify}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[85] bg-[#141615] text-white px-5 py-2.5 text-[12.5px] font-semibold shadow-xl pointer-events-none"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
