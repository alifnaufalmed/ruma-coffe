import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { slidesData } from '../data/slidesData';
import FloatingProduct3D from './FloatingProduct3D';
import HeroAccordion from './HeroAccordion';

const WIPE_EASE = [0.76, 0, 0.24, 1];
const WIPE_DURATION = 0.94;
const AUTO_ADVANCE_MS = 7500;

const curtainVariants = {
  enter: (direction) => ({
    clipPath: direction >= 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
    zIndex: 20,
  }),
  center: {
    clipPath: 'inset(0% 0% 0% 0%)',
    zIndex: 20,
    transition: {
      clipPath: { duration: WIPE_DURATION, ease: WIPE_EASE },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -52 : 52,
    scale: 0.975,
    zIndex: 10,
    transition: {
      duration: WIPE_DURATION,
      ease: WIPE_EASE,
    },
  }),
};

const bottomCardVariants = {
  enter: (direction) => ({
    clipPath: direction >= 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)',
    zIndex: 20,
  }),
  center: {
    clipPath: 'inset(0% 0% 0% 0%)',
    zIndex: 20,
    transition: {
      clipPath: { duration: WIPE_DURATION, ease: WIPE_EASE },
    },
  },
  exit: {
    zIndex: 10,
    transition: { duration: WIPE_DURATION, ease: WIPE_EASE },
  },
};

export default function HeroShowcase({ onAddToBag, onAddBundle, onOpenCustomizer }) {
  const [[currentIndex, direction], setSlideState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const isTransitioningRef = useRef(false);
  const dragStartX = useRef(null);

  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mx = useSpring(rawMx, { stiffness: 105, damping: 22, mass: 0.65 });
  const my = useSpring(rawMy, { stiffness: 105, damping: 22, mass: 0.65 });
  const typeX = useTransform(mx, [-0.5, 0.5], [14, -14]);
  const typeY = useTransform(my, [-0.5, 0.5], [8, -8]);

  const paginate = useCallback((newDirection) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setSlideState(([prevIdx]) => [
      (prevIdx + newDirection + slidesData.length) % slidesData.length,
      newDirection,
    ]);
    setTimeout(() => {
      isTransitioningRef.current = false;
    }, 640);
  }, []);

  const jumpToSlide = useCallback(
    (targetIdx) => {
      if (isTransitioningRef.current || targetIdx === currentIndex) return;
      const dir = targetIdx > currentIndex ? 1 : -1;
      isTransitioningRef.current = true;
      setSlideState([targetIdx, dir]);
      setTimeout(() => {
        isTransitioningRef.current = false;
      }, 640);
    },
    [currentIndex]
  );

  // Subtle auto-advance (pauses automatically on hover/focus/interaction)
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => paginate(1), AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused, paginate]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paginate]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawMx.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMy.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawMx.set(0);
    rawMy.set(0);
    dragStartX.current = null;
    setPaused(false);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button, a, input')) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 50) {
      paginate(delta < 0 ? 1 : -1);
    }
  };

  const currentSlide = slidesData[currentIndex];

  return (
    <section
      id="hero"
      aria-label="RUMA COFFEE Featured Showcase"
      onMouseEnter={() => setPaused(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative w-full min-h-[820px] sm:min-h-[860px] lg:h-screen lg:min-h-[680px] overflow-hidden select-none"
      style={{ backgroundColor: currentSlide.bgColor }}
    >
      {/* ============================================================
          FULL-BLEED HORIZONTAL CURTAIN-WIPE SLIDE LAYER
         ============================================================ */}
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={currentSlide.id}
          custom={direction}
          variants={curtainVariants}
          initial="enter"
          animate="center"
          exit="exit"
          style={{
            backgroundColor: currentSlide.bgColor,
            backgroundImage: `radial-gradient(circle at 50% 42%, ${currentSlide.spotlightColor} 0%, transparent 56%), radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.22) 100%)`,
          }}
          className="absolute inset-0 w-full h-full flex flex-col justify-between"
        >
          {/* Subtle Photographic Studio Grain Texture */}
          <div className="absolute inset-0 studio-grain opacity-[0.035] pointer-events-none" />

          {/* Main Hero Canvas (~83% viewport height on desktop) */}
          <div className="relative flex-1 w-[92%] max-w-[1340px] mx-auto pt-20 pb-4 flex flex-col justify-center">
            {/* Subtle edge hit zones on wide desktop screens (never occluding hero controls) */}
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Edge swipe previous"
              className="hidden 2xl:block absolute left-0 top-24 bottom-8 w-10 z-10 cursor-w-resize"
            />
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Edge swipe next"
              className="hidden 2xl:block absolute right-0 top-24 bottom-8 w-10 z-10 cursor-e-resize"
            />

            {/* Giant Layered Display Typography BEHIND the 3D Coffee Cup */}
            <div className="absolute inset-x-0 top-18 sm:top-20 lg:inset-0 flex items-start lg:items-center justify-center pointer-events-none z-10 overflow-visible pt-12 lg:pt-0">
              <motion.div
                initial={{ x: direction * 80, opacity: 0.6 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: WIPE_DURATION, ease: WIPE_EASE }}
                style={{ x: typeX, y: typeY }}
                className="relative inline-flex items-center justify-center lg:-mt-6"
              >
                {/* Slide Index (Top-Left of giant word) */}
                <span
                  id="slideIndexLabel"
                  className="absolute -top-[0.38em] left-[0.02em] font-sans font-light text-white text-[clamp(2rem,5vw,4.6rem)] leading-none tracking-[-0.03em] z-20"
                >
                  {currentSlide.index}
                </span>

                {/* Massive Ultra-Bold Uppercase Display Headline */}
                <h1
                  id="slideHeadline"
                  style={{ color: currentSlide.accentTextColor }}
                  className="font-display font-black uppercase text-[clamp(3.8rem,15.8vw,14.2rem)] leading-[0.84] tracking-[-0.03em] whitespace-nowrap"
                >
                  {currentSlide.title}
                </h1>

                {/* Short Thin Horizontal White Line Underneath Index Side */}
                <span className="absolute left-[0.04em] -bottom-[0.08em] w-7 md:w-10 h-[2px] bg-white/90" />
              </motion.div>
            </div>

            {/* Foreground 3-Column Hero Grid */}
            <div className="relative z-20 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_270px] items-center gap-5 lg:gap-4 h-full">
              {/* Left Column: Short punchy copy + Slide controls */}
              <motion.div
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="order-2 lg:order-1 lg:self-end lg:pb-8 text-center lg:text-left"
              >
                <p className="text-[13px] md:text-[14px] leading-[1.6] font-normal text-white/90 max-w-[260px] mx-auto lg:mx-0">
                  {currentSlide.description}
                </p>

                <div className="mt-3.5 flex items-center justify-center lg:justify-start gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                  <span>{currentSlide.productName}</span>
                  <span className="opacity-50">&bull;</span>
                  <span>RM{currentSlide.price}</span>
                  <button
                    type="button"
                    onClick={() => onOpenCustomizer(currentSlide.drinkId)}
                    className="ml-1 underline underline-offset-4 hover:opacity-75 cursor-pointer"
                  >
                    Customize
                  </button>
                </div>

                {/* Slide Controls (Prev / Animated Progress Indicators / Next) */}
                <div
                  className="mt-4 lg:mt-5 inline-flex items-center gap-3"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <button
                    id="heroPrevBtn"
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-full border border-white/40 text-white inline-flex items-center justify-center hover:bg-white hover:text-[#141815] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2 px-1">
                    {slidesData.map((s, idx) => {
                      const active = idx === currentIndex;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => jumpToSlide(idx)}
                          aria-label={`Go to slide ${s.index} ${s.title}`}
                          className={`relative h-[3px] overflow-hidden transition-all duration-300 cursor-pointer ${
                            active ? 'w-8 bg-white/35' : 'w-2.5 bg-white/35 hover:bg-white/70'
                          }`}
                        >
                          {active && (
                            <motion.span
                              key={`${s.id}-${paused ? 'paused' : 'run'}`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: paused ? 1 : 1 }}
                              transition={
                                paused
                                  ? { duration: 0.2 }
                                  : { duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }
                              }
                              style={{ transformOrigin: 'left' }}
                              className="absolute inset-0 bg-white"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    id="heroNextBtn"
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-full border border-white/40 text-white inline-flex items-center justify-center hover:bg-white hover:text-[#141815] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>

              {/* Centerpiece: 3D Floating Coffee Cup + Orbiting Studio Ingredients */}
              <div className="order-1 lg:order-2 flex items-center justify-center pt-4 lg:pt-0">
                <FloatingProduct3D
                  slide={currentSlide}
                  direction={direction}
                  mx={mx}
                  my={my}
                />
              </div>

              {/* Right Column: Minimalist Interactive Accordion */}
              <motion.div
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="order-3 flex justify-center lg:justify-end lg:self-end lg:pb-8"
              >
                <HeroAccordion
                  slide={currentSlide}
                  onAddToBag={onAddToBag}
                  onToggleOpen={(open) => setPaused(open)}
                />
              </motion.div>
            </div>
          </div>

          {/* Reserved Bottom Teaser Card Height (~16-17vh) */}
          <div className="h-[116px] sm:h-[130px] lg:h-[16.5vh] lg:min-h-[126px] lg:max-h-[162px] shrink-0" />
        </motion.div>
      </AnimatePresence>

      {/* ============================================================
          SYNCHRONIZED BOTTOM INSET WHITE TEASER CARD
         ============================================================ */}
      <div className="absolute bottom-0 inset-x-0 z-30 px-4 sm:px-8 md:px-12 lg:px-16 pointer-events-none">
        <div className="relative max-w-[1280px] mx-auto h-[116px] sm:h-[130px] lg:h-[16.5vh] lg:min-h-[126px] lg:max-h-[162px] overflow-hidden shadow-[0_-14px_40px_rgba(0,0,0,0.16)] pointer-events-auto">
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={bottomCardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 bg-[#FAF9F6] text-[#141815] flex items-center justify-between overflow-hidden"
            >
              {currentSlide.bottomCard.type === 'ingredients' ? (
                <div className="w-full h-full grid grid-cols-1 sm:grid-cols-[40%_60%] items-center bg-[#F7F6F3]">
                  <div className="px-5 sm:px-9 md:px-11">
                    <h2 className="font-serif text-[1.2rem] sm:text-[1.45rem] md:text-[1.7rem] font-bold tracking-[-0.025em] leading-tight text-[#141815]">
                      {currentSlide.bottomCard.heading}
                    </h2>
                    <p className="text-[11.5px] sm:text-[12px] text-[#5B605D] mt-1">
                      {currentSlide.bottomCard.subtext}
                    </p>
                  </div>

                  <div className="hidden sm:flex h-full items-center justify-end overflow-hidden">
                    <img
                      src={currentSlide.bottomCard.image}
                      alt={currentSlide.bottomCard.imageAlt}
                      className="w-full h-full object-cover object-right ingredients-mask"
                    />
                  </div>
                </div>
              ) : (
                <div className="w-full h-full px-5 sm:px-9 md:px-11 flex items-center justify-between gap-4 bg-[#FAF9F6]">
                  <div>
                    <h2 className="font-serif text-[1.15rem] sm:text-[1.45rem] md:text-[1.7rem] font-bold tracking-[-0.025em] leading-tight text-[#141815]">
                      {currentSlide.bottomCard.heading}
                    </h2>
                    <div className="mt-1.5 flex items-center gap-3">
                      <span className="text-[12px] text-[#5B605D] hidden md:inline">
                        {currentSlide.bottomCard.subtext}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddBundle(currentSlide.bottomCard)}
                        className="text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#1D3B2A] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer"
                      >
                        Add Trio &middot; RM{currentSlide.bottomCard.bundlePrice}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4 shrink-0">
                    {currentSlide.bottomCard.items.map((item, i) => (
                      <div key={item.name} className="flex items-center gap-1.5 sm:gap-3">
                        <div className="flex flex-col items-center">
                          <div
                            style={{ backgroundColor: item.tint }}
                            className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center p-1.5 border border-black/5 overflow-hidden"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-auto object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.16)]"
                            />
                          </div>
                          <span className="hidden lg:block text-[10px] font-semibold text-[#4E5350] mt-1 tracking-tight">
                            {item.name}
                          </span>
                        </div>
                        {i < currentSlide.bottomCard.items.length - 1 && (
                          <Plus className="w-3.5 h-3.5 text-[#141815]/45 shrink-0" strokeWidth={2} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
