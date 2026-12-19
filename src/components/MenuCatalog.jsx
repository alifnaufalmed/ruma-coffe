import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { allDrinksData, WHATSAPP_PHONE } from '../data/slidesData';

export default function MenuCatalog({ onAddToBag, onAddBundle }) {
  const [filter, setFilter] = useState('all');
  const [dmText, setDmText] = useState('');

  const filtered = allDrinksData.filter((d) => {
    if (filter === 'classic') return d.series === 'classic';
    if (filter === 'cheese') return d.series === 'cheese';
    if (filter === 'non-coffee') return d.tag === 'non-coffee';
    return true;
  });

  const openWhatsApp = (msg) => {
    const encoded = encodeURIComponent(msg || "Hi RUMA COFFEE! I'd like to place an order.");
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#F6F6F5] text-[#141615]">
      {/* ============================================================
          INGREDIENTS & CRAFT BAND (Continues seamlessly below hero)
         ============================================================ */}
      <section id="about" className="w-[92%] max-w-[1280px] mx-auto bg-white border-t border-black/10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
          {[
            {
              idx: '01',
              title: 'House Medium-Dark Roast',
              copy: 'Pulled fresh per cup for sweet dark crema that holds its body cleanly over crystal ice.',
            },
            {
              idx: '02',
              title: 'Ceremonial Uji Matcha',
              copy: 'Stone-milled Japanese green tea whisked smooth into cold milk, never bitter or chalky.',
            },
            {
              idx: '03',
              title: 'Gula Apong & Melaka',
              copy: 'Authentic Sarawak nipah palm sugar and slow-reduced Malacca palm sugar layered by hand.',
            },
            {
              idx: '04',
              title: 'Salted Cream Cheese',
              copy: 'Whipped thick in small batches to crown our five signature RUMA Cheese Series pours.',
            },
          ].map((col) => (
            <div key={col.idx} className="p-7 md:p-8">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-black/40">{col.idx}</span>
              <h3 className="text-[15px] font-bold tracking-[-0.015em] mt-2.5">{col.title}</h3>
              <p className="text-[13px] text-[#555A57] leading-relaxed mt-2">{col.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          FULL 17-POUR COLLECTIONS CATALOG
         ============================================================ */}
      <section id="collections" className="w-[92%] max-w-[1280px] mx-auto pt-20 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-black/10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/45">
              12oz (&plusmn;350ml) &middot; Crafted Cold Daily
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mt-1.5">
              All 17 Cold Pours
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13.5px]">
            {[
              { id: 'all', label: 'All (17)' },
              { id: 'classic', label: 'Classic Series (12)' },
              { id: 'cheese', label: 'Cheese Series (5)' },
              { id: 'non-coffee', label: 'Matcha & Cocoa (4)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative pb-1.5 transition-colors cursor-pointer ${
                  filter === tab.id ? 'font-bold text-[#141615]' : 'font-medium text-black/55 hover:text-black'
                }`}
              >
                {tab.label}
                {filter === tab.id && (
                  <motion.span
                    layoutId="menuTabUnderline"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#141615]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {filtered.map((drink) => (
            <article key={drink.id} className="group flex flex-col">
              <div
                style={{ backgroundColor: drink.tint }}
                className="relative aspect-[4/4.6] flex items-center justify-center p-7 overflow-hidden"
              >
                <span className="absolute top-3.5 left-4 text-[11px] font-medium tracking-[0.12em] text-white/75">
                  {drink.num}
                </span>
                {drink.isNew && (
                  <span className="absolute top-3.5 right-4 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white border border-white/50">
                    New
                  </span>
                )}

                <img
                  src={drink.image}
                  alt={drink.name}
                  className="relative z-10 max-h-[86%] w-auto object-contain drop-shadow-[0_22px_24px_rgba(0,0,0,0.28)] transition-transform duration-500 ease-out group-hover:-translate-y-2.5 group-hover:scale-[1.04]"
                />

                <button
                  type="button"
                  onClick={() =>
                    onAddToBag({
                      id: drink.id,
                      name: drink.name,
                      price: drink.price,
                      image: drink.image,
                      tint: drink.tint,
                      sweetness: 'Regular Sweet',
                      addons: [],
                    })
                  }
                  className="absolute inset-x-3 bottom-3 z-20 py-2.5 bg-white text-[#141615] text-[12px] font-bold tracking-wide opacity-100 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300 hover:bg-[#141615] hover:text-white cursor-pointer"
                >
                  + Quick Add &middot; RM{drink.price}
                </button>
              </div>

              <div className="pt-3.5 flex items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-bold tracking-[-0.015em]">{drink.name}</h3>
                <span className="text-[14px] font-semibold">RM{drink.price}</span>
              </div>
              <p className="text-[12.5px] text-[#5B605D] mt-0.5">{drink.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================================
          DAILY BUNDLES SECTION
         ============================================================ */}
      <section id="bundles" className="w-[92%] max-w-[1280px] mx-auto pb-20">
        <div className="bg-white border border-black/10 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/45">
              Curated Value Sets
            </p>
            <h2 className="text-3xl font-bold tracking-[-0.03em] mt-2">Daily Coffee Bundles</h2>
            <p className="text-[14px] text-[#555A57] leading-relaxed mt-3 max-w-md">
              Built for desk sharing, studio mornings, or weekend catch-ups. Pick a three-cup trio and save on every order.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                bundleId: 'morning-trio',
                bundleName: 'Morning Trio Bundle',
                bundlePrice: 20,
                desc: 'Spanish Latte + Gula Apong + Caramel Macchiato',
                items: [
                  { name: 'Spanish Latte', image: '/images/spanish-latte.webp' },
                  { name: 'Gula Apong', image: '/images/gula-apong-latte.webp' },
                  { name: 'Caramel Macchiato', image: '/images/caramel-macchiato.webp' },
                ],
              },
              {
                bundleId: 'cheese-trio',
                bundleName: 'Cheese Series Trio',
                bundlePrice: 26,
                desc: 'Cream Cheese + Matcha Cheese + Caramel Cheese',
                items: [
                  { name: 'Cream Cheese', image: '/images/cream-cheese-latte.webp' },
                  { name: 'Matcha Cheese', image: '/images/matcha-cheese-latte.webp' },
                  { name: 'Caramel Cheese', image: '/images/caramel-cheese-latte.webp' },
                ],
              },
            ].map((b) => (
              <div key={b.bundleId} className="border border-black/10 p-5 flex flex-col justify-between gap-4 bg-[#FAF9F7]">
                <div>
                  <div className="flex items-center gap-1.5 mb-4">
                    {b.items.map((it, idx) => (
                      <div key={it.name} className="flex items-center gap-1.5">
                        <div className="w-11 h-11 rounded-full bg-white border border-black/10 flex items-center justify-center p-1.5">
                          <img src={it.image} alt={it.name} className="h-full w-auto object-contain" />
                        </div>
                        {idx < b.items.length - 1 && <Plus className="w-3 h-3 text-black/40" />}
                      </div>
                    ))}
                  </div>
                  <h3 className="text-[15px] font-bold">{b.bundleName}</h3>
                  <p className="text-[12px] text-[#5B605D] mt-1">{b.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onAddBundle(b)}
                  className="w-full py-2.5 px-3.5 bg-[#141615] text-white text-[12px] font-bold flex items-center justify-between hover:bg-[#1D3B2A] transition-colors cursor-pointer"
                >
                  <span>Add Bundle</span>
                  <span>RM{b.bundlePrice}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          DIRECT WHATSAPP ROASTERY FOOTER
         ============================================================ */}
      <footer className="bg-[#14291D] text-white py-16">
        <div className="w-[92%] max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Direct Roastery Desk &middot; Est. 2024
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mt-2">
              Order directly on WhatsApp.
            </h2>
            <p className="text-[14px] text-white/75 leading-relaxed mt-3 max-w-lg">
              Single 12oz cups, self-pickup, local COD, or chilled coffee trays for office meetings and events — message our bar directly at 016-675 8829.
            </p>

            <div className="mt-7 max-w-md border-t border-white/15">
              {[
                { label: "Check today's availability", msg: "Hi RUMA COFFEE! Is today's menu available right now?" },
                { label: 'Bulk & event coffee trays', msg: 'Hi RUMA COFFEE! I would like to inquire about bulk coffee trays.' },
                { label: 'Self-pickup & local COD areas', msg: 'Hi RUMA COFFEE! What are your pickup & COD delivery areas?' },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => openWhatsApp(link.msg)}
                  className="w-full py-3 border-b border-white/15 flex items-center justify-between text-[13.5px] font-medium hover:pl-1.5 transition-all cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/15 p-6 md:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between pb-3.5 mb-4 border-b border-white/15">
                <span className="text-[11px] uppercase tracking-[0.16em] text-white/60">Official WhatsApp</span>
                <span className="text-lg font-bold">016-675 8829</span>
              </div>
              <label htmlFor="quickDmInput" className="block text-[11px] uppercase tracking-[0.16em] text-white/60 mb-2">
                Quick Message
              </label>
              <textarea
                id="quickDmInput"
                rows={3}
                value={dmText}
                onChange={(e) => setDmText(e.target.value)}
                placeholder="Hi RUMA COFFEE, I'd like to order 2x Gula Apong Latte (less sweet)..."
                className="w-full p-3 bg-white/10 border border-white/20 text-[13.5px] text-white placeholder-white/45 focus:outline-none focus:border-white resize-none"
              />
            </div>
            <button
              type="button"
              onClick={() => openWhatsApp(dmText.trim() || 'Hi RUMA COFFEE! I would like to place an order.')}
              className="mt-4 w-full py-3 bg-white text-[#14291D] text-[12.5px] font-bold uppercase tracking-[0.08em] hover:bg-white/90 transition-colors cursor-pointer"
            >
              Send on WhatsApp &rarr;
            </button>
          </div>
        </div>

        <div className="w-[92%] max-w-[1280px] mx-auto pt-7 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/60">
          <div className="flex items-center gap-3">
            <span className="font-brand text-xl tracking-[0.08em] text-white">RUMA COFFEE</span>
            <span>Slow Living &middot; Roastery &middot; Coffee &amp; Space</span>
          </div>
          <span>&copy; 2026 RUMA COFFEE. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
