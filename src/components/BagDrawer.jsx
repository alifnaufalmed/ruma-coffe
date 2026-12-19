import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import { WHATSAPP_PHONE } from '../data/slidesData';

export default function BagDrawer({ open, onClose, bag, onUpdateQty, onRemove, onNotify }) {
  const [customerName, setCustomerName] = useState('');
  const [orderMethod, setOrderMethod] = useState('Self-Pickup');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [preferredTime, setPreferredTime] = useState('ASAP (20–30 mins)');
  const [orderNote, setOrderNote] = useState('');

  const total = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);

  const buildOrderMessage = () => {
    const lines = [
      '☕ *NEW ORDER — RUMA COFFEE (12oz)*',
      '━━━━━━━━━━━━━━━━━━━━',
      `👤 Name: ${customerName.trim() || 'RUMA Guest'}`,
      `📦 Method: ${orderMethod}`,
      `🕒 Timing: ${preferredTime}`,
    ];

    if (orderMethod === 'Delivery (COD)' && deliveryArea.trim()) {
      lines.push(`📍 Area / Address: ${deliveryArea.trim()}`);
    }

    lines.push('');

    bag.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. *${item.name}* x${item.qty} — RM${(item.price * item.qty).toFixed(2)}`
      );
      const details = [item.sweetness, item.ice, ...(item.addons || [])]
        .filter(Boolean)
        .join(', ');
      if (details) lines.push(`   ↳ ${details}`);
    });

    lines.push('');
    if (orderNote.trim()) lines.push(`📝 Note: ${orderNote.trim()}`);
    lines.push('━━━━━━━━━━━━━━━━━━━━');
    lines.push(`💰 *Total (${totalCount} item${totalCount === 1 ? '' : 's'}): RM${total.toFixed(2)}*`);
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
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onNotify('Order summary copied to clipboard.');
    }
  };

  const handleWhatsApp = () => {
    if (!bag.length) return;
    const encoded = encodeURIComponent(buildOrderMessage());
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`, '_blank', 'noopener,noreferrer');
    onNotify('Opening WhatsApp (018-388 6673)...');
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
          className="fixed inset-0 z-[80] bg-black/55 backdrop-blur-xs flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] h-[100dvh] bg-[#FAF8F4] text-[#141815] flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 bg-white border-b border-black/10 flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-serif text-xl font-bold tracking-[-0.02em]">Order Bag</h2>
                <p className="text-[11.5px] text-black/50">
                  RUMA COFFEE &middot; {totalCount} item{totalCount === 1 ? '' : 's'}
                </p>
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

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-4 divide-y divide-black/10">
              {bag.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-serif text-lg font-bold">Your bag is empty</p>
                  <p className="text-[13px] text-black/55 mt-1.5 max-w-[240px]">
                    Add any 12oz cold pour from the hero showcase or customize from our 17-drink menu.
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
                        <h3 className="font-serif text-[15px] font-bold truncate">{item.name}</h3>
                        <span className="text-[13.5px] font-bold text-[#1D3B2A] shrink-0">
                          RM{(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                      {(item.sweetness || item.ice) && (
                        <p className="text-[12px] text-black/55 mt-0.5">
                          {[item.sweetness, item.ice].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {item.addons?.length > 0 && (
                        <p className="text-[11.5px] font-semibold text-[#9E5624] mt-0.5">
                          + {item.addons.join(', ')}
                        </p>
                      )}
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-black/20 bg-white">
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
              <div className="p-6 border-t border-black/10 bg-white space-y-2.5">
                {/* Pickup vs Delivery Toggle */}
                <div className="grid grid-cols-2 border border-black/15">
                  {['Self-Pickup', 'Delivery (COD)'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setOrderMethod(method)}
                      className={`py-2 text-[11.5px] font-bold tracking-wide transition-colors cursor-pointer ${
                        orderMethod === method
                          ? 'bg-[#1D3B2A] text-white'
                          : 'bg-[#FAF8F4] text-[#141815] hover:bg-black/5'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3 py-2 bg-[#FAF8F4] border border-black/15 text-[12.5px] focus:outline-none focus:border-[#1D3B2A]"
                  />
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    aria-label="Preferred timing"
                    className="w-full px-2.5 py-2 bg-[#FAF8F4] border border-black/15 text-[12px] focus:outline-none focus:border-[#1D3B2A]"
                  >
                    <option value="ASAP (20–30 mins)">ASAP (20–30m)</option>
                    <option value="Today · Afternoon (2–5 PM)">Afternoon (2–5 PM)</option>
                    <option value="Today · Evening (5–8 PM)">Evening (5–8 PM)</option>
                    <option value="Schedule Custom Time">Custom Time</option>
                  </select>
                </div>

                <AnimatePresence initial={false}>
                  {orderMethod === 'Delivery (COD)' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <input
                        type="text"
                        value={deliveryArea}
                        onChange={(e) => setDeliveryArea(e.target.value)}
                        placeholder="Delivery area / building name"
                        className="w-full px-3 py-2 bg-[#FAF8F4] border border-black/15 text-[12.5px] focus:outline-none focus:border-[#1D3B2A]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <input
                  type="text"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Special notes (e.g. separate ice, extra cup)"
                  className="w-full px-3 py-2 bg-[#FAF8F4] border border-black/15 text-[12.5px] focus:outline-none focus:border-[#1D3B2A]"
                />

                <div className="flex items-baseline justify-between pt-2">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-black/55">
                    Total
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#1D3B2A]">
                    RM{total.toFixed(2)}
                  </span>
                </div>

                <div className="grid grid-cols-[0.8fr_1.2fr] gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="py-3 border border-[#141815] bg-white text-[11.5px] font-bold uppercase tracking-[0.08em] hover:bg-[#141815] hover:text-white transition-colors cursor-pointer"
                  >
                    Copy Order
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="py-3 bg-[#1D3B2A] text-white text-[11.5px] font-bold uppercase tracking-[0.08em] hover:bg-[#14291D] transition-colors cursor-pointer"
                  >
                    Send on WhatsApp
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
