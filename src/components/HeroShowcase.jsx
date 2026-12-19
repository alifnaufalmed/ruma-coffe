import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { slidesData } from '../data/slidesData';
import FloatingProduct3D from './FloatingProduct3D';
import HeroAccordion from './HeroAccordion';

const WIPE_EASE = [0.77, 0, 0.175, 1];
const WIPE_DURATION = 0.92;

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
    // Stays solidly pinned underneath while incoming curtain wipes cleanly over it
    x: direction >= 0 ? -42 : 42,
    scale: 0.985,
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

export default function HeroShowcase({ onAddToBag, onAddBundle }) {
  const [[currentIndex, direction], setSlideState] = useState([0, 1]);
  const isTransitioningRef = useRef(false);
  const dragStartX = useRef(null);

  // Smooth spring mouse parallax shared by 3D cup, giant type, and floating accents
  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mx = useSpring(rawMx, { stiffness: 110, damping: 22, mass: 0.6 });
  const my = useSpring(rawMy, { stiffness: 110, damping: 22, mass: 0.6 });
  const typeX = useTransform(mx, [-0.5, 0.5], [14, -14]);
  const typeY = useTransform(my, [-0.5, 0.5], [8, -8]);

  const paginate = useCallback((newDirection) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    setSlideState(([prevIdx]) => {
      const nextIdx = (prevIdx + newDirection + slidesData.length) % slidesData.length;
      return [nextIdx, newDirection];
    });

    setTimeout(() => {
      isTransitioningRef.current = false;
    }, 620);
  }, []);

  const jumpToSlide = useCallback(
    (targetIdx) => {
      if (isTransitioningRef.current || targetIdx === currentIndex) return;
      const dir = targetIdx > currentIndex ? 1 : -1;
      isTransitioningRef.current = true;
      setSlideState([targetIdx, dir]);
      setTimeout(() => {
        isTransitioningRef.current = false;
      }, 620);
    },
    [currentIndex]
  );

  // Keyboard Left / Right navigation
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

  // Mouse parallax + drag/swipe gesture
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawMx.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMy.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawMx.set(0);
    rawMy.set(0);
    dragStartX.current = null;
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button, a, input')) return;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 55) {
      paginate(delta < 0 ? 1 : -1);
    }
  };

  const currentSlide = slidesData[currentIndex];

  return (
    <section
      id="hero"
      aria-label="RUMA COFFEE Featured Showcase"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative w-full min-h-[760px] lg:h-screen lg:min-h-[680px] overflow-hidden select-none"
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
          style={{ backgroundColor: currentSlide.bgColor }}
          className="absolute inset-0 w-full h-full flex flex-col justify-between"
        >
          {/* Main Hero Canvas (~83% viewport height) */}
          <div className="relative flex-1 w-[92%] max-w-[1340px] mx-auto pt-20 pb-4 flex flex-col justify-center">
            {/* Clickable subtle left / right edge hit zones for rapid browsing */}
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Edge swipe previous"
              className="hidden xl:block absolute left-0 top-24 bottom-8 w-14 z-30 cursor-w-resize"
            />
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Edge swipe next"
              className="hidden xl:block absolute right-0 top-24 bottom-8 w-14 z-30 cursor-e-resize"
            />

            {/* Giant Layered Display Typography BEHIND the 3D Coffee Cup */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-visible">
              <motion.div
                initial={{ x: direction * 70, opacity: 0.65 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: WIPE_DURATION, ease: WIPE_EASE }}
                style={{ x: typeX, y: typeY }}
                className="relative inline-flex items-center justify-center -mt-4 md:-mt-6"
              >
                {/* Slide Index (Top-Left of giant display word) */}
                <span
                  id="slideIndexLabel"
                  className="absolute -top-[0.34em] left-[0.02em] font-sans font-light text-white text-[clamp(2.4rem,5.4vw,4.8rem)] leading-none tracking-[-0.03em] z-20"
                >
                  {currentSlide.index}
                </span>

                {/* Massive Ultra-Bold Uppercase Headline */}
                <h1
                  id="slideHeadline"
                  style={{ color: currentSlide.accentTextColor }}
                  className="font-display font-black uppercase text-[clamp(4.4rem,16.8vw,14.8rem)] leading-[0.84] tracking-[-0.03em] whitespace-nowrap"
                >
                  {currentSlide.title}
                </h1>

                {/* Short Thin Horizontal White Line Underneath Index Side */}
                <span className="absolute left-[0.04em] -bottom-[0.06em] w-8 md:w-10 h-[2px] bg-white/90" />
              </motion.div>
            </div>

            {/* Foreground 3-Column Hero Grid: Left Copy | Center 3D Cup | Right Accordion */}
            <div className="relative z-20 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_270px] items-center gap-6 lg:gap-4 h-full">
              {/* Left Column: Short punchy 2-3 line copy + Slide controls */}
              <motion.div
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="order-2 lg:order-1 lg:self-end lg:pb-8 text-center lg:text-left"
              >
                <p className="text-[13.5px] md:text-[14px] leading-[1.6] font-normal text-white/90 max-w-[248px] mx-auto lg:mx-0">
                  {currentSlide.description}
                </p>

                <div className="mt-4 flex items-center justify-center lg:justify-start gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                  <span>{currentSlide.productName}</span>
                  <span className="opacity-50">&bull;</span>
                  <span>RM{currentSlide.price}</span>
                </div>

                {/* Slide Controls (Prev / Dots / Next) */}
                <div
                  className="mt-5 inline-flex items-center gap-3"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  <button
                    id="heroPrevBtn"
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-full border border-white/40 text-white inline-flex items-center justify-center hover:bg-white hover:text-[#141615] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2 px-1">
                    {slidesData.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => jumpToSlide(idx)}
                        aria-label={`Go to slide ${s.index} ${s.title}`}
                        className={`h-[3px] transition-all duration-300 cursor-pointer ${
                          idx === currentIndex
                            ? 'w-7 bg-white'
                            : 'w-2.5 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    id="heroNextBtn"
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-full border border-white/40 text-white inline-flex items-center justify-center hover:bg-white hover:text-[#141615] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>

              {/* Centerpiece: 3D Floating Coffee Cup + Orbiting Ingredients */}
              <div className="order-1 lg:order-2 flex items-center justify-center py-2">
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
                <HeroAccordion slide={currentSlide} onAddToBag={onAddToBag} />
              </motion.div>
            </div>
          </div>

          {/* Reserve exact bottom slot (~16-18vh) for the synchronized white teaser card */}
          <div className="h-[124px] sm:h-[136px] lg:h-[17vh] lg:min-h-[128px] lg:max-h-[168px] shrink-0" />
        </motion.div>
      </AnimatePresence>

      {/* ============================================================
          BOTTOM INSET WHITE TEASER CARD (~17% viewport height)
          Framed on left & right by the hero's vibrant background color,
          wiping horizontally in exact sync with the hero curtain wipe!
         ============================================================ */}
      <div className="absolute bottom-0 inset-x-0 z-30 px-4 sm:px-8 md:px-12 lg:px-16 pointer-events-none">
        <div className="relative max-w-[1280px] mx-auto h-[124px] sm:h-[136px] lg:h-[17vh] lg:min-h-[128px] lg:max-h-[168px] overflow-hidden shadow-[0_-14px_40px_rgba(0,0,0,0.12)] pointer-events-auto">
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={currentSlide.id}
              custom={direction}
              variants={bottomCardVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 bg-white text-[#141615] flex items-center justify-between overflow-hidden"
            >
              {currentSlide.bottomCard.type === 'ingredients' ? (
                <div className="w-full h-full grid grid-cols-1 sm:grid-cols-[38%_62%] items-center bg-[#F7F7F6]">
                  <div className="px-6 sm:px-9 md:px-11">
                    <h2 className="text-[1.2rem] sm:text-[1.45rem] md:text-[1.7rem] font-bold tracking-[-0.03em] leading-tight text-[#141615]">
                      {currentSlide.bottomCard.heading}
                    </h2>
                    <p className="hidden md:block text-[12px] text-[#5B605D] mt-1.5">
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
                <div className="w-full h-full px-6 sm:px-9 md:px-11 flex items-center justify-between gap-4 bg-white">
                  <div>
                    <h2 className="text-[1.2rem] sm:text-[1.45rem] md:text-[1.7rem] font-bold tracking-[-0.03em] leading-tight text-[#141615]">
                      {currentSlide.bottomCard.heading}
                    </h2>
                    <div className="mt-1.5 flex items-center gap-3">
                      <span className="text-[12px] text-[#5B605D] hidden sm:inline">
                        {currentSlide.bottomCard.subtext}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddBundle(currentSlide.bottomCard)}
                        className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#141615] underline underline-offset-4 hover:opacity-70 transition-opacity cursor-pointer"
                      >
                        Add Trio · RM{currentSlide.bottomCard.bundlePrice}
                      </button>
                    </div>
                  </div>

                  {/* Circular Bundle Thumbnails separated by + signs */}
                  <div className="flex items-center gap-2 sm:gap-3.5 md:gap-4 shrink-0">
                    {currentSlide.bottomCard.items.map((item, i) => (
                      <div key={item.name} className="flex items-center gap-2 sm:gap-3.5">
                        <div className="flex flex-col items-center">
                          <div
                            style={{ backgroundColor: item.tint }}
                            className="w-13 h-13 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center p-1.5 border border-black/5 overflow-hidden"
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
                          <Plus className="w-4 h-4 text-[#141615]/50 shrink-0" strokeWidth={2} />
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
