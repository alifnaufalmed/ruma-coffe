import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Minus, Plus, X } from 'lucide-react';
import { allDrinksData } from '../data/slidesData';
import floatBeansImg from '../assets/float-beans.webp';
import floatIceImg from '../assets/float-ice.webp';
import floatCaramelImg from '../assets/float-caramel.webp';
import floatMatchaImg from '../assets/float-matcha.webp';
import floatChocoImg from '../assets/float-choco.webp';

const ADDONS = [
  { name: 'Extra Espresso Shot', label: 'Extra Shot', price: 2 },
  { name: 'Cream Cheese Foam', label: 'Cheese Foam', price: 2 },
  { name: 'Biscuit Crumble', label: 'Crumble', price: 1.5 },
];

/**
 * Returns flavor-matched floating studio elements around the cup
 * for each of the 17 RUMA COFFEE drinks.
 */
function getFlavorAccents(drinkId) {
  if (['chocolate-latte', 'mocha', 'chocolate-cheese', 'tiramisu-latte'].includes(drinkId)) {
    return [
      {
        src: floatChocoImg,
        alt: 'Dark Belgian chocolate curls',
        className: 'w-20 sm:w-24 left-4 sm:left-6 bottom-16 sm:bottom-20',
        floatY: 11,
        rotate: [-10, 8],
        duration: 4.8,
      },
      {
        src: drinkId === 'chocolate-latte' || drinkId === 'chocolate-cheese' ? floatChocoImg : floatBeansImg,
        alt: 'Flavor accent',
        className: 'w-14 sm:w-20 right-4 sm:right-6 top-6 sm:top-16',
        floatY: 11,
        rotate: [12, -8],
        duration: 5.2,
      },
      {
        src: floatIceImg,
        alt: 'Crystal ice cube',
        className: 'w-10 sm:w-13 right-6 sm:right-8 bottom-6 sm:bottom-14 opacity-90',
        floatY: 9,
        rotate: [-8, 12],
        duration: 4.3,
      },
    ];
  }

  if (['matcha-latte', 'matcha-cheese-latte'].includes(drinkId)) {
    return [
      {
        src: floatMatchaImg,
        alt: 'Fresh Uji green tea leaves',
        className: 'w-18 sm:w-24 left-3 sm:left-6 bottom-8 sm:bottom-18',
        floatY: 12,
        rotate: [-12, 10],
        duration: 4.9,
      },
      {
        src: floatIceImg,
        alt: 'Crystal ice cube',
        className: 'w-12 sm:w-16 right-4 sm:right-7 top-6 sm:top-16',
        floatY: 11,
        rotate: [10, -10],
        duration: 4.5,
      },
      {
        src: floatMatchaImg,
        alt: 'Green tea leaf accent',
        className: 'w-11 sm:w-14 right-5 sm:right-6 bottom-6 sm:bottom-14 rotate-45 opacity-90',
        floatY: 9,
        rotate: [16, -6],
        duration: 4.1,
      },
    ];
  }

  if (
    [
      'caramel-macchiato',
      'butterscotch-latte',
      'gula-apong-latte',
      'gula-melaka-latte',
      'caramel-cheese-latte',
      'gula-melaka-cheese-latte',
    ].includes(drinkId)
  ) {
    return [
      {
        src: floatCaramelImg,
        alt: 'Golden caramel cube',
        className: 'w-14 sm:w-20 left-4 sm:left-7 bottom-8 sm:bottom-18',
        floatY: 12,
        rotate: [-10, 8],
        duration: 4.8,
      },
      {
        src: floatBeansImg,
        alt: 'Roasted espresso beans',
        className: 'w-14 sm:w-20 right-4 sm:right-6 top-6 sm:top-16',
        floatY: 11,
        rotate: [12, -8],
        duration: 5.1,
      },
      {
        src: floatIceImg,
        alt: 'Crystal ice cube',
        className: 'w-10 sm:w-13 right-6 sm:right-8 bottom-6 sm:bottom-14 opacity-90',
        floatY: 9,
        rotate: [-10, 10],
        duration: 4.4,
      },
    ];
  }

  // Classic espresso & creamy lattes (Spanish, Vanilla, Hazelnut, Americano, Cream Cheese)
  return [
    {
      src: floatIceImg,
      alt: 'Crystal ice cube',
      className: 'w-13 sm:w-18 left-4 sm:left-7 bottom-8 sm:bottom-18',
      floatY: 12,
      rotate: [-8, 10],
      duration: 4.7,
    },
    {
      src: floatBeansImg,
      alt: 'Roasted espresso beans',
      className: 'w-15 sm:w-21 right-4 sm:right-6 top-6 sm:top-16',
      floatY: 11,
      rotate: [10, -10],
      duration: 5.0,
    },
    {
      src: floatIceImg,
      alt: 'Crystal ice highlight',
      className: 'w-9 sm:w-12 right-6 sm:right-8 bottom-6 sm:bottom-14 opacity-85',
      floatY: 9,
      rotate: [14, -8],
      duration: 4.2,
    },
  ];
}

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
  const flavorAccents = drink ? getFlavorAccents(drink.id) : [];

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
          className="fixed inset-0 z-[75] bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <motion.div
            id="drinkModalSheet"
            initial={{ y: 28, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[960px] max-h-[92dvh] bg-[#FAF8F4] text-[#141815] flex flex-col md:grid md:grid-cols-[46%_54%] overflow-y-auto md:overflow-hidden overscroll-contain touch-pan-y shadow-2xl"
          >
            {/* Left Color-Blocked 3D Cup Showcase with Flavor Accents & Clear Product Name */}
            <div
              style={{
                backgroundColor: drink.tint,
                backgroundImage:
                  'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.20) 0%, transparent 58%), radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.22) 100%)',
              }}
              className="relative shrink-0 flex flex-col items-center justify-between px-5 pt-4 pb-5 md:px-6 md:py-7 text-white overflow-hidden min-h-[268px] sm:min-h-[310px] md:min-h-[520px]"
            >
              {/* Top Bar: Index + Clear Series/Flavor Header + Prev/Next */}
              <div className="relative z-20 w-full flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg font-light tracking-tight opacity-90">{drink.num}</span>
                  <span className="w-5 h-[1px] bg-white/40" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/85">
                    {drink.notes.flavor}
                  </span>
                </div>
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

              {/* Clear Bold Full Product Name Display in Visual Stage */}
              <div className="relative z-10 text-center mt-1.5 md:mt-2">
                <div className="font-display font-black uppercase text-[1.35rem] sm:text-[1.7rem] leading-[1.05] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.18)]">
                  {drink.name}
                </div>
              </div>

              {/* Background Watermark + Floating Flavor Accents + 3D Floating Cup */}
              <div className="relative flex-1 w-full flex items-center justify-center my-1">
                <span
                  aria-hidden="true"
                  className="absolute font-display font-black uppercase text-[3.8rem] md:text-[5rem] tracking-[-0.03em] text-white/12 pointer-events-none select-none whitespace-nowrap"
                >
                  {drink.word}
                </span>

                {/* Orbiting Flavor-Matched Real Studio Elements */}
                {flavorAccents.map((acc, i) => (
                  <motion.img
                    key={`${drink.id}-acc-${i}`}
                    src={acc.src}
                    alt={acc.alt}
                    initial={{ opacity: 0, scale: 0.78 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: [0, -acc.floatY, 0],
                      rotate: [acc.rotate[0], acc.rotate[1], acc.rotate[0]],
                    }}
                    transition={{
                      opacity: { duration: 0.35, delay: i * 0.08 },
                      scale: { duration: 0.4, delay: i * 0.08 },
                      y: { duration: acc.duration, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: acc.duration, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className={`absolute z-10 h-auto object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.3)] pointer-events-none select-none ${acc.className}`}
                  />
                ))}

                {/* Floating 3D Cup */}
                <div className="relative z-20 flex flex-col items-center">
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
                    className="h-[175px] sm:h-[225px] md:h-[295px] w-auto object-contain drop-shadow-[0_26px_28px_rgba(8,10,12,0.34)]"
                  />
                  <div className="w-28 md:w-32 h-3.5 md:h-4 -mt-1 rounded-full bg-black/45 blur-lg" />
                </div>
              </div>

              {/* Live Option Summary Chips */}
              <div className="relative z-20 mt-1.5 flex flex-wrap justify-center gap-1.5">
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
            <div className="shrink-0 md:shrink px-5 pt-5 pb-0 md:p-8 md:overflow-y-auto md:overscroll-contain flex flex-col gap-4 sm:gap-5">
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
                      className={`py-2.5 px-2 text-[12px] font-semibold border transition-colors cursor-pointer ${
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
                      className={`py-2.5 px-3 text-[12px] font-semibold border transition-colors cursor-pointer ${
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

              {/* Sticky bottom checkout bar on mobile so Add to Bag stays reachable while scrolling options */}
              <div className="sticky bottom-0 z-30 -mx-5 px-5 pt-3.5 pb-[max(1.25rem,env(safe-area-inset-bottom))] mt-2 bg-[#FAF8F4]/95 backdrop-blur-sm border-t border-black/10 md:static md:mx-0 md:px-0 md:pb-0 md:pt-4 md:mt-auto flex items-center gap-3">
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
