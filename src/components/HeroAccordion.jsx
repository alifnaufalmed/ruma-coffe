import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';

/**
 * Right-Column Hero Interactive Accordion
 * 3 minimalist rows with thin white dividers (rgba(255,255,255,0.4)),
 * smooth + -> x rotation, and smooth height reveal that never breaks the 100vh layout.
 */
export default function HeroAccordion({ slide, onAddToBag }) {
  const [openKey, setOpenKey] = useState(null);
  const [sweetness, setSweetness] = useState('Regular');
  const [extraCheese, setExtraCheese] = useState(false);

  const toggle = (key) => setOpenKey((prev) => (prev === key ? null : key));
  const unitPrice = slide.price + (extraCheese ? 2 : 0);

  const rows = [
    {
      key: 'consume',
      label: 'How to consume',
      content: (
        <p className="text-[12.5px] leading-relaxed text-white/85 pb-3.5 pr-2">
          {slide.accordion.consume}
        </p>
      ),
    },
    {
      key: 'benefits',
      label: 'Benefits',
      content: (
        <p className="text-[12.5px] leading-relaxed text-white/85 pb-3.5 pr-2">
          {slide.accordion.benefits}
        </p>
      ),
    },
    {
      key: 'buying',
      label: 'Buying options',
      content: (
        <div className="pb-4 space-y-3 text-[12px] text-white/90">
          <p className="text-white/80 leading-relaxed">{slide.accordion.buyingNote}</p>

          <div className="flex flex-wrap gap-1.5">
            {['Regular', 'Less Sweet', 'Light'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSweetness(opt)}
                className={`px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                  sweetness === opt
                    ? 'bg-white text-[#141615] border-white'
                    : 'border-white/40 text-white hover:border-white'
                }`}
              >
                {opt}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setExtraCheese((v) => !v)}
              className={`px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                extraCheese
                  ? 'bg-white text-[#141615] border-white'
                  : 'border-white/40 text-white hover:border-white'
              }`}
            >
              +Cheese RM2
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              onAddToBag({
                id: slide.drinkId,
                name: slide.productName,
                price: unitPrice,
                image: slide.productImage,
                tint: slide.bgColor,
                sweetness: `${sweetness} Sweet`,
                addons: extraCheese ? ['Cream Cheese Foam'] : [],
              })
            }
            className="w-full py-2 px-3.5 bg-white text-[#141615] text-[12px] font-bold tracking-wide flex items-center justify-between hover:bg-white/90 transition-colors cursor-pointer"
          >
            <span>Add to Bag &middot; {slide.size}</span>
            <span>RM{unitPrice.toFixed(2)}</span>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div
      className="w-full max-w-[270px] border-t border-white/40"
      onPointerDown={(e) => e.stopPropagation()}
    >
      {rows.map((row) => {
        const isOpen = openKey === row.key;
        return (
          <div key={row.key} className="border-b border-white/40">
            <button
              type="button"
              onClick={() => toggle(row.key)}
              aria-expanded={isOpen}
              className="w-full py-3 flex items-center justify-between gap-4 text-left text-[13.5px] font-medium text-white hover:opacity-85 transition-opacity cursor-pointer"
            >
              <span>{row.label}</span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="shrink-0 inline-flex items-center justify-center"
              >
                <Plus className="w-4 h-4" strokeWidth={1.75} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  {row.content}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
