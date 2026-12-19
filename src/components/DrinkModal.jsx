import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Minus, Plus, X } from 'lucide-react';
import { allDrinksData } from '../data/slidesData';

const ADDONS = [
  { name: 'Extra Espresso Shot', label: 'Extra Shot', price: 2 },
  { name: 'Cream Cheese Foam', label: 'Cheese Foam', price: 2 },
  { name: 'Biscuit Crumble', label: 'Crumble', price: 1.5 },
];

export default function DrinkModal({ drinkId, onClose, onSelectDrink, onAddToBag }) {
  const drink = allDrinksData.find((d) => d.id === drinkId) || null;
  const [sweetness, setSweetness] = useState('Regular Sweet');
  const [ice, setIce] = useState('Regular Ice');
  const [addons, setAddons] = useState([]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSweetness('Regular Sweet');
    setIce('Regular Ice');
    setAddons([]);
    setQty(1);
  }, [drinkId]);

  useEffect(() => {
    if (!drink) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [drink, onClose]);

  const toggleAddon = (name) => {
    setAddons((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const stepDrink = (delta) => {
    if (!drink) return;
    const idx = allDrinksData.findIndex((d) => d.id === drink.id);
    const next = allDrinksData[(idx + delta + allDrinksData.length) % allDrinksData.length];
    onSelectDrink(next.id);
  };

  const addonsTotal = addons.reduce((sum, name) => {
    const found = ADDONS.find((a) => a.name === name);
    return sum + (found ? found.price : 0);
  }, 0);

  const unitPrice = drink ? drink.price + addonsTotal : 0;
  const grandTotal = unitPrice * qty;

  return (
    <AnimatePresence>
      {drink && (
        <motion.div
          id="drinkModalOverlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[940px] max-h-[92vh] bg-[#FAF8F4] text-[#141815] grid grid-cols-1 md:grid-cols-[44%_56%] overflow-hidden shadow-2xl my-auto"
          >
            {/* Left Color-Blocked 3D Cup Showcase */}
            <div
              style={{
                backgroundColor: drink.tint,
                backgroundImage:
                  'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.18) 0%, transparent 60%)',
              }}
              className="relative flex flex-col items-center justify-center px-6 py-7 md:py-10 text-white overflow-hidden"
            >
              <div className="absolute top-4 inset-x-5 flex items-center justify-between">
                <span className="text-xl font-light tracking-tight opacity-85">{drink.num}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepDrink(-1)}
                    aria-label="Previous drink"
                    className="w-8 h-8 rounded-full border border-white/35 inline-flex items-center justify-center hover:bg-white hover:text-[#141815] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepDrink(1)}
                    aria-label="Next drink"
                    className="w-8 h-8 rounded-full border border-white/35 inline-flex items-center justify-center hover:bg-white hover:text-[#141815] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="absolute font-display font-black uppercase text-[4.5rem] md:text-[5.2rem] tracking-[-0.03em] text-white/14 pointer-events-none select-none whitespace-nowrap"
              >
                {drink.word}
              </span>

              <motion.img
                key={drink.id}
                src={drink.image}
                alt={drink.name}
                initial={{ y: 12, opacity: 0, scale: 0.94 }}
                animate={{ y: [0, -8, 0], opacity: 1, scale: 1 }}
                transition={{
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.35 },
                  y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative z-10 h-[210px] sm:h-[260px] md:h-[320px] w-auto object-contain drop-shadow-[0_26px_28px_rgba(8,10,12,0.34)] mt-4"
              />

              {/* Live Option Summary Chips */}
              <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-1.5">
                <span className="px-2.5 py-1 text-[10.5px] font-semibold border border-white/35 bg-black/15">
                  {sweetness}
                </span>
                <span className="px-2.5 py-1 text-[10.5px] font-semibold border border-white/35 bg-black/15">
                  {ice}
                </span>
                {addons.map((a) => (
                  <span
                    key={a}
                    className="px-2.5 py-1 text-[10.5px] font-semibold bg-white text-[#141815]"
                  >
                    + {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Warm Cream Customizer Panel */}
            <div className="p-6 md:p-8 overflow-y-auto flex flex-col gap-5">
              <div className="flex items-center justify-between pb-3 border-b border-black/10">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1D3B2A]">
                  {drink.series === 'cheese' ? 'RUMA Cheese Series' : 'Classic Series'} &middot; 12oz
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close customizer"
                  className="inline-flex items-center gap-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-black/55 hover:text-black cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-[-0.02em]">
                    {drink.name}
                  </h2>
                  <span className="font-serif text-xl sm:text-2xl font-bold text-[#1D3B2A] shrink-0">
                    RM{drink.price}
                  </span>
                </div>
                <p className="text-[13.5px] text-[#555A57] leading-relaxed mt-1.5">{drink.desc}</p>
              </div>

              {/* Tasting Profile Strip */}
              <div className="grid grid-cols-3 gap-3 py-3 border-y border-black/10">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/45">
                    Base
                  </div>
                  <div className="text-[12.5px] font-bold mt-0.5">{drink.notes.base}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/45">
                    Flavor
                  </div>
                  <div className="text-[12.5px] font-bold text-[#9E5624] mt-0.5">
                    {drink.notes.flavor}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-black/45">
                    Texture
                  </div>
                  <div className="text-[12.5px] font-bold text-[#1D3B2A] mt-0.5">
                    {drink.notes.texture}
                  </div>
                </div>
              </div>

              {/* Sweetness */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-black/60 mb-2">
                  Sweetness Level
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['Regular Sweet', 'Less Sweet', 'Lightly Sweet'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSweetness(opt)}
                      className={`py-2 px-2 text-[12px] font-semibold border transition-colors cursor-pointer ${
                        sweetness === opt
                          ? 'bg-[#1D3B2A] border-[#1D3B2A] text-white'
                          : 'bg-white border-black/15 text-[#141815] hover:border-[#1D3B2A]'
                      }`}
                    >
                      {opt.replace(' Sweet', '')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ice Level */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-black/60 mb-2">
                  Ice Level
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {['Regular Ice', 'Less Ice'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setIce(opt)}
                      className={`py-2 px-3 text-[12px] font-semibold border transition-colors cursor-pointer ${
                        ice === opt
                          ? 'bg-[#1D3B2A] border-[#1D3B2A] text-white'
                          : 'bg-white border-black/15 text-[#141815] hover:border-[#1D3B2A]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-Ons */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-black/60 mb-2">
                  Optional Add-Ons
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {ADDONS.map((addon) => {
                    const checked = addons.includes(addon.name);
                    return (
                      <button
                        key={addon.name}
                        type="button"
                        onClick={() => toggleAddon(addon.name)}
                        className={`p-2.5 text-left border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#1D3B2A]/8 border-[#1D3B2A]'
                            : 'bg-white border-black/15 hover:border-black/40'
                        }`}
                      >
                        <div className="text-[12px] font-bold leading-tight">{addon.label}</div>
                        <div className="text-[11px] font-semibold text-[#9E5624] mt-1">
                          +RM{addon.price.toFixed(2)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Add to Bag */}
              <div className="mt-auto pt-4 border-t border-black/10 flex items-center gap-3">
                <div className="inline-flex items-center border border-black/20 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-11 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="min-w-[28px] text-center text-[13.5px] font-bold">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-11 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  id="modalConfirmAddBtn"
                  type="button"
                  onClick={() => {
                    onAddToBag({
                      id: drink.id,
                      name: drink.name,
                      price: unitPrice,
                      image: drink.image,
                      tint: drink.tint,
                      sweetness,
                      ice,
                      addons,
                      qty,
                    });
                    onClose();
                  }}
                  className="flex-1 h-11 px-5 bg-[#1D3B2A] hover:bg-[#14291D] text-white text-[12.5px] font-bold tracking-wide flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Add to Bag</span>
                  <span>RM{grandTotal.toFixed(2)}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
