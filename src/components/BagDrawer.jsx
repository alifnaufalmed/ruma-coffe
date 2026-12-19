import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/slidesData';

export default function BagDrawer({ open, onClose, bag, onUpdateQty, onRemove, onNotify }) {
  const [customerName, setCustomerName] = useState('');
  const [orderMethod, setOrderMethod] = useState('Self-Pickup');
  const [orderNote, setOrderNote] = useState('');

  const total = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  const buildOrderMessage = () => {
    const lines = [
      '☕ *NEW ORDER — RUMA COFFEE (12oz)*',
      '━━━━━━━━━━━━━━━━━━━━',
      `👤 Name: ${customerName.trim() || 'RUMA Guest'}`,
      `📦 Method: ${orderMethod}`,
      '',
    ];

    bag.forEach((item, idx) => {
      lines.push(`${idx + 1}. *${item.name}* x${item.qty} — RM${(item.price * item.qty).toFixed(2)}`);
      const details = [item.sweetness, ...(item.addons || [])].filter(Boolean).join(', ');
      if (details) lines.push(`   ↳ ${details}`);
    });

    lines.push('');
    if (orderNote.trim()) lines.push(`📝 Note: ${orderNote.trim()}`);
    lines.push('━━━━━━━━━━━━━━━━━━━━');
    lines.push(`💰 *Total: RM${total.toFixed(2)}*`);
    lines.push('Thank you — RUMA COFFEE.');
    return lines.join('\n');
  };

  const handleCopy = async () => {
    if (!bag.length) return;
    const text = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Order summary copied to clipboard.');
    } catch {
      onNotify('Could not copy order.');
    }
  };

  const handleWhatsApp = () => {
    if (!bag.length) return;
    const encoded = encodeURIComponent(buildOrderMessage());
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`, '_blank', 'noopener,noreferrer');
    onNotify('Opening WhatsApp (016-675 8829)...');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-xs flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[430px] h-full bg-white text-[#141615] flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-[-0.02em]">Order Bag</h2>
                <p className="text-[11.5px] text-black/45">RUMA COFFEE &middot; 12oz Cold Pours</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="p-1.5 text-black/60 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-black/10">
              {bag.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="text-[15px] font-bold">Your bag is empty</p>
                  <p className="text-[13px] text-black/55 mt-1 max-w-[240px]">
                    Add any 12oz cold pour from the hero showcase or menu below.
                  </p>
                </div>
              ) : (
                bag.map((item) => (
                  <div key={item.key} className="py-4 flex gap-3.5 items-start">
                    <div
                      style={{ backgroundColor: item.tint || '#EFECE6' }}
                      className="w-15 h-18 shrink-0 flex items-center justify-center p-1.5"
                    >
                      <img src={item.image} alt={item.name} className="h-full w-auto object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-[14px] font-bold truncate">{item.name}</h3>
                        <span className="text-[13.5px] font-bold shrink-0">
                          RM{(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                      {item.sweetness && (
                        <p className="text-[12px] text-black/55 mt-0.5">{item.sweetness}</p>
                      )}
                      {item.addons?.length > 0 && (
                        <p className="text-[11.5px] font-semibold text-[#1D3B2A] mt-0.5">
                          + {item.addons.join(', ')}
                        </p>
                      )}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-black/20">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="min-w-[24px] text-center text-[12px] font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(item.key)}
                          className="text-[11.5px] text-black/45 underline underline-offset-4 hover:text-[#A8382B] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {bag.length > 0 && (
              <div className="p-6 border-t border-black/10 bg-[#F6F6F5] space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 bg-white border border-black/20 text-[12.5px] focus:outline-none focus:border-black"
                  />
                  <select
                    value={orderMethod}
                    onChange={(e) => setOrderMethod(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-black/20 text-[12.5px] focus:outline-none focus:border-black"
                  >
                    <option value="Self-Pickup">Self-Pickup</option>
                    <option value="Delivery (COD)">Delivery (COD)</option>
                  </select>
                </div>

                <input
                  type="text"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Notes (e.g. Pickup at 3:00 PM)"
                  className="w-full px-3 py-2 bg-white border border-black/20 text-[12.5px] focus:outline-none focus:border-black"
                />

                <div className="flex items-baseline justify-between pt-2">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-black/55">
                    Total
                  </span>
                  <span className="text-xl font-bold">RM{total.toFixed(2)}</span>
                </div>

                <div className="grid grid-cols-[0.8fr_1.2fr] gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="py-3 border border-[#141615] bg-white text-[11.5px] font-bold uppercase tracking-[0.08em] hover:bg-[#141615] hover:text-white transition-colors cursor-pointer"
                  >
                    Copy Order
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="py-3 bg-[#1D3B2A] text-white text-[11.5px] font-bold uppercase tracking-[0.08em] hover:bg-[#14291D] transition-colors cursor-pointer"
                  >
                    Order via WhatsApp
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
