import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, MapPin, Plus, Search, SlidersHorizontal, Truck } from 'lucide-react';
import { allDrinksData, bundlesData, WHATSAPP_PHONE } from '../data/slidesData';

const REVEAL_TRANSITION = { duration: 0.65, ease: [0.22, 1, 0.36, 1] };

export default function MenuCatalog({ onAddToBag, onAddBundle, onOpenCustomizer }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [dmText, setDmText] = useState('');

  const filtered = allDrinksData.filter((d) => {
    const matchesTab =
      filter === 'all' ||
      (filter === 'best' && d.bestSeller) ||
      (filter === 'classic' && d.series === 'classic') ||
      (filter === 'cheese' && d.series === 'cheese') ||
      (filter === 'non-coffee' && d.tag === 'non-coffee');

    if (!matchesTab) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      d.name.toLowerCase().includes(q) ||
      d.notes.flavor.toLowerCase().includes(q) ||
      d.notes.base.toLowerCase().includes(q)
    );
  });

  const openWhatsApp = (msg) => {
    const encoded = encodeURIComponent(msg || "Hi RUMA COFFEE! I'd like to place an order.");
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#F6F3EC] text-[#141815]">
      {/* ============================================================
          INGREDIENTS 4-COLUMN HAIRLINE BAND (Bridges Hero to Roastery)
         ============================================================ */}
      <section className="w-[92%] max-w-[1280px] mx-auto bg-[#FAF9F6] border-t border-black/10">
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
          ].map((col, idx) => (
            <motion.div
              key={col.idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...REVEAL_TRANSITION, delay: idx * 0.06 }}
              className="p-7 md:p-8"
            >
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9E5624]">
                {col.idx}
              </span>
              <h3 className="font-serif text-[17px] font-bold tracking-[-0.015em] mt-2">
                {col.title}
              </h3>
              <p className="text-[13px] text-[#555A57] leading-relaxed mt-2">{col.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============================================================
          SLOW LIVING • ROASTERY EDITORIAL STORY
         ============================================================ */}
      <section id="story" className="w-[92%] max-w-[1280px] mx-auto py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Lifestyle Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={REVEAL_TRANSITION}
            className="lg:col-span-6 relative"
          >
            <div className="overflow-hidden bg-[#E9E3D7] aspect-[4/3]">
              <img
                src="/images/roastery-story.webp"
                alt="Barista pouring fresh espresso crema over iced milk on a warm stone and walnut coffee bar"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-black/45">
              <span>RUMA Bar &middot; Morning Extraction</span>
              <span>Est. 2024</span>
            </div>
          </motion.div>

          {/* Editorial Copy & Roastery Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ ...REVEAL_TRANSITION, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1D3B2A]">
              Slow Living &middot; Roastery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.8rem] font-bold tracking-[-0.025em] leading-[1.08]">
              Crafted for unhurried <em className="italic font-medium text-[#1D3B2A]">mornings</em>{' '}
              and crisp afternoons.
            </h2>
            <p className="text-[15px] text-[#4E5550] leading-[1.72] max-w-xl">
              RUMA began with a simple idea: neighborhood cold coffee shouldn&rsquo;t have to choose
              between honest espresso craft and approachable daily pricing. Every 12oz cup is pulled
              to order, paired with Malaysian Gula Apong and Gula Melaka, or whisked with first-harvest
              Uji matcha.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-5 border-t border-black/12">
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#1D3B2A]">17</div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/50 mt-1">
                  Cold Pours
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold">RM7–10</div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/50 mt-1">
                  Honest Pricing
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#9E5624]">12oz</div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/50 mt-1">
                  Poured Fresh
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Understated Editorial Regular-Guest Strip (No generic star-box cards) */}
        <div className="mt-16 pt-10 border-t border-black/10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote:
                'The Gula Apong Latte hits that smoky-creamy balance without drowning out the espresso. Easily my 2pm habit.',
              author: 'Aiman H.',
              drinkName: 'Gula Apong Latte',
              drinkId: 'gula-apong-latte',
            },
            {
              quote:
                'Ordered the Matcha Cheese and Caramel Cheese for our studio team — the salted cream cheese cap stays thick till the last sip.',
              author: 'Nurul S.',
              drinkName: 'Matcha Cheese Latte',
              drinkId: 'matcha-cheese-latte',
            },
            {
              quote:
                'Fast WhatsApp confirmation and every cup arrives properly chilled. Hard to beat RM7–RM10 for this roast quality.',
              author: 'Daniel K.',
              drinkName: 'Spanish Latte',
              drinkId: 'spanish-latte',
            },
          ].map((note, idx) => (
            <motion.blockquote
              key={note.author}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...REVEAL_TRANSITION, delay: idx * 0.08 }}
              className="flex flex-col justify-between gap-4"
            >
              <p className="font-serif italic text-[16px] leading-relaxed text-[#252B27]">
                &ldquo;{note.quote}&rdquo;
              </p>
              <footer className="flex items-center justify-between text-[12px] pt-3 border-t border-black/10">
                <span className="font-bold text-[#141815]">{note.author}</span>
                <button
                  type="button"
                  onClick={() => onOpenCustomizer(note.drinkId)}
                  className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#1D3B2A] hover:underline underline-offset-4 cursor-pointer"
                >
                  {note.drinkName} &rarr;
                </button>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      {/* ============================================================
          FULL 17-POUR COLLECTIONS CATALOG (With Search & Customizer)
         ============================================================ */}
      <section
        id="collections"
        className="w-[92%] max-w-[1280px] mx-auto pt-4 pb-20 border-t border-black/10"
      >
        <div className="pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-black/10">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1D3B2A]">
              12oz (&plusmn;350ml) &middot; Click Any Pour to Customize
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-[-0.025em] mt-1.5">
              All 17 Cold Pours
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Clean Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-black/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search flavor or drink..."
                aria-label="Search menu"
                className="w-full sm:w-52 pl-9 pr-3 py-2 bg-white border border-black/15 text-[12.5px] focus:outline-none focus:border-[#1D3B2A]"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-5 text-[13px]">
              {[
                { id: 'all', label: 'All (17)' },
                { id: 'best', label: 'Best Sellers' },
                { id: 'classic', label: 'Classic (12)' },
                { id: 'cheese', label: 'Cheese (5)' },
                { id: 'non-coffee', label: 'Matcha & Cocoa' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-1.5 transition-colors cursor-pointer ${
                    filter === tab.id
                      ? 'font-bold text-[#141815]'
                      : 'font-medium text-black/55 hover:text-black'
                  }`}
                >
                  {tab.label}
                  {filter === tab.id && (
                    <motion.span
                      layoutId="menuTabUnderline"
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#1D3B2A]"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center text-[#555A57]">
            <p className="font-serif text-xl text-[#141815]">No pours match &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
              className="mt-3 text-xs font-bold uppercase tracking-widest text-[#1D3B2A] underline underline-offset-4 cursor-pointer"
            >
              Reset menu filter
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filtered.map((drink) => (
              <motion.article
                key={drink.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpenCustomizer(drink.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenCustomizer(drink.id);
                    }
                  }}
                  style={{
                    backgroundColor: drink.tint,
                    backgroundImage:
                      'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.16) 0%, transparent 62%)',
                  }}
                  className="relative aspect-[4/4.65] flex items-center justify-center p-7 overflow-hidden cursor-pointer"
                >
                  <span className="absolute top-3.5 left-4 text-[11px] font-medium tracking-[0.12em] text-white/75">
                    {drink.num}
                  </span>

                  <div className="absolute top-3.5 right-4 flex items-center gap-1.5">
                    {drink.isNew && (
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white border border-white/55">
                        New
                      </span>
                    )}
                    {drink.bestSeller && !drink.isNew && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85 bg-black/20">
                        Popular
                      </span>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute font-display font-black uppercase text-[2.6rem] tracking-[-0.03em] text-white/10 pointer-events-none select-none whitespace-nowrap"
                  >
                    {drink.word}
                  </span>

                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="relative z-10 max-h-[86%] w-auto object-contain drop-shadow-[0_24px_24px_rgba(8,10,12,0.32)] transition-transform duration-500 ease-out group-hover:-translate-y-2.5 group-hover:scale-[1.045]"
                  />

                  {/* Desktop Hover Actions: Customize & Quick Add */}
                  <div className="hidden md:grid grid-cols-2 gap-2 absolute inset-x-3 bottom-3 z-20 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCustomizer(drink.id);
                      }}
                      className="py-2 bg-white text-[#141815] text-[11.5px] font-bold tracking-wide inline-flex items-center justify-center gap-1.5 hover:bg-[#141815] hover:text-white transition-colors cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      <span>Customize</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToBag({
                          id: drink.id,
                          name: drink.name,
                          price: drink.price,
                          image: drink.image,
                          tint: drink.tint,
                          sweetness: 'Regular Sweet',
                          ice: 'Regular Ice',
                          addons: [],
                          qty: 1,
                        });
                      }}
                      className="py-2 bg-black/55 backdrop-blur-xs text-white text-[11.5px] font-bold tracking-wide hover:bg-black/80 transition-colors cursor-pointer"
                    >
                      + Quick Add
                    </button>
                  </div>
                </div>

                <div className="pt-3.5 flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenCustomizer(drink.id)}
                    className="font-serif text-[16px] font-bold tracking-[-0.015em] text-left hover:text-[#1D3B2A] transition-colors cursor-pointer"
                  >
                    {drink.name}
                  </button>
                  <span className="text-[14px] font-bold text-[#1D3B2A] shrink-0">
                    RM{drink.price}
                  </span>
                </div>
                <p className="text-[12.5px] text-[#5B605D] mt-0.5">
                  {drink.notes.base} &middot; {drink.notes.flavor}
                </p>

                {/* Mobile Clean Actions */}
                <div className="mt-3 grid grid-cols-2 gap-2 md:hidden">
                  <button
                    type="button"
                    onClick={() => onOpenCustomizer(drink.id)}
                    className="py-2 border border-black/20 bg-white text-[12px] font-semibold cursor-pointer"
                  >
                    Customize
                  </button>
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
                        ice: 'Regular Ice',
                        addons: [],
                        qty: 1,
                      })
                    }
                    className="py-2 bg-[#1D3B2A] text-white text-[12px] font-bold cursor-pointer"
                  >
                    + Add &middot; RM{drink.price}
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* ============================================================
          CURATED DAILY BUNDLES
         ============================================================ */}
      <section id="bundles" className="w-[92%] max-w-[1280px] mx-auto pb-20">
        <div className="bg-[#FAF9F6] border border-black/10 p-7 sm:p-10 md:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-black/10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E5624]">
                Curated Value Sets
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-[-0.025em] mt-1.5">
                Daily Coffee Bundles
              </h2>
            </div>
            <p className="text-[13.5px] text-[#555A57] max-w-md">
              Built for desk sharing, studio mornings, or weekend meetups. Save automatically on
              three-cup trios and 6-cup studio trays.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {bundlesData.map((b) => (
              <div
                key={b.bundleId}
                className="border border-black/10 p-6 flex flex-col justify-between gap-5 bg-white"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      {b.items.map((it, idx) => (
                        <div key={`${b.bundleId}-${it.name}`} className="flex items-center gap-1.5">
                          <div
                            style={{ backgroundColor: it.tint }}
                            className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center p-1.5"
                          >
                            <img src={it.image} alt={it.name} className="h-full w-auto object-contain" />
                          </div>
                          {idx < b.items.length - 1 && (
                            <Plus className="w-3 h-3 text-black/40" />
                          )}
                        </div>
                      ))}
                    </div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#1D3B2A] bg-[#1D3B2A]/10 px-2 py-1">
                      {b.saveText}
                    </span>
                  </div>
                  <h3 className="font-serif text-[18px] font-bold">{b.bundleName}</h3>
                  <p className="text-[12.5px] text-[#5B605D] mt-1 leading-relaxed">{b.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onAddBundle(b)}
                  className="w-full py-2.5 px-4 bg-[#141815] text-white text-[12px] font-bold flex items-center justify-between hover:bg-[#1D3B2A] transition-colors cursor-pointer"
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
          VISIT, HOURS, PICKUP/COD GUIDE & DIRECT WHATSAPP FOOTER
         ============================================================ */}
      <footer id="visit" className="bg-[#14291D] text-[#F6F3EC] pt-16 pb-12">
        <div className="w-[92%] max-w-[1280px] mx-auto">
          {/* 3-Column Store Hours & Fulfillment Info Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-white/15">
            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#D4965D] shrink-0 mt-0.5" strokeWidth={1.75} />
              <div>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-white">
                  Daily Pour Hours
                </h3>
                <p className="text-[13.5px] text-white/75 mt-1">
                  Tuesday – Sunday &middot; 10:00 AM – 8:00 PM
                </p>
                <p className="text-[12px] text-white/50 mt-0.5">
                  Pre-orders accepted anytime via WhatsApp
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#D4965D] shrink-0 mt-0.5" strokeWidth={1.75} />
              <div>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-white">
                  Self-Pickup Bar
                </h3>
                <p className="text-[13.5px] text-white/75 mt-1">
                  Freshly pulled &amp; chilled in 15–20 minutes
                </p>
                <p className="text-[12px] text-white/50 mt-0.5">
                  Exact pickup pin shared on WhatsApp confirmation
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Truck className="w-5 h-5 text-[#D4965D] shrink-0 mt-0.5" strokeWidth={1.75} />
              <div>
                <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-white">
                  Local COD &amp; Event Trays
                </h3>
                <p className="text-[13.5px] text-white/75 mt-1">
                  Same-day chilled COD &amp; bulk office coffee orders
                </p>
                <p className="text-[12px] text-white/50 mt-0.5">
                  Message 016-675 8829 for custom event packages
                </p>
              </div>
            </div>
          </div>

          {/* Direct Roastery WhatsApp Desk */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4965D]">
                Direct Roastery Desk &middot; Est. 2024
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-[-0.02em] mt-2">
                Order directly on WhatsApp.
              </h2>
              <p className="text-[14px] text-white/75 leading-relaxed mt-3 max-w-lg">
                Have a custom milk request, bulk office order, or want to check today&rsquo;s live
                availability? Message our roastery bar straight at 016-675 8829.
              </p>

              <div className="mt-7 max-w-md border-t border-white/15">
                {[
                  {
                    label: "Check today's availability",
                    msg: "Hi RUMA COFFEE! Is today's menu available right now?",
                  },
                  {
                    label: 'Bulk & event coffee trays',
                    msg: 'Hi RUMA COFFEE! I would like to inquire about bulk coffee trays.',
                  },
                  {
                    label: 'Self-pickup pin & local COD areas',
                    msg: 'Hi RUMA COFFEE! What are your pickup pin & COD delivery areas?',
                  },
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
                  <span className="text-[11px] uppercase tracking-[0.16em] text-white/60">
                    Official WhatsApp
                  </span>
                  <span className="font-serif text-xl font-bold text-[#F2C2A2]">016-675 8829</span>
                </div>
                <label
                  htmlFor="quickDmInput"
                  className="block text-[11px] uppercase tracking-[0.16em] text-white/60 mb-2"
                >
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
                onClick={() =>
                  openWhatsApp(dmText.trim() || 'Hi RUMA COFFEE! I would like to place an order.')
                }
                className="mt-4 w-full py-3 bg-[#F6F3EC] text-[#14291D] text-[12.5px] font-bold uppercase tracking-[0.08em] hover:bg-white transition-colors cursor-pointer"
              >
                Send on WhatsApp &rarr;
              </button>
            </div>
          </div>

          <div className="pt-7 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/60">
            <div className="flex items-center gap-3">
              <span className="font-brand text-xl tracking-[0.08em] text-white">RUMA COFFEE</span>
              <span>Slow Living &middot; Roastery &middot; Coffee &amp; Space</span>
            </div>
            <span>&copy; 2026 RUMA COFFEE. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
