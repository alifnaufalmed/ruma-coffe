import { motion, useTransform } from 'framer-motion';

/**
 * 3D Floating Coffee Centerpiece + Multi-Depth Orbiting Ingredients
 * Responds smoothly to mouse parallax springs (mx, my) with real 3D perspective tilt,
 * continuous weightless levitation, and an animated grounded studio shadow.
 */
export default function FloatingProduct3D({ slide, direction, mx, my }) {
  // 3D spring transforms driven by hero pointer position
  const rotateY = useTransform(mx, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(my, [-0.5, 0.5], [10, -10]);
  const cupX = useTransform(mx, [-0.5, 0.5], [-16, 16]);
  const cupY = useTransform(my, [-0.5, 0.5], [-12, 12]);
  const shadowX = useTransform(mx, [-0.5, 0.5], [14, -14]);

  return (
    <div className="relative z-20 flex flex-col items-center justify-center perspective-stage select-none pointer-events-none">
      {/* Smooth entrance glide synced with horizontal curtain wipe */}
      <motion.div
        initial={{
          x: direction * 95,
          scale: 0.9,
          rotateY: direction * -18,
          opacity: 0.75,
        }}
        animate={{
          x: 0,
          scale: 1,
          rotateY: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.95,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          rotateX,
          rotateY,
          x: cupX,
          y: cupY,
        }}
        className="relative preserve-3d flex items-center justify-center"
      >
        {/* Multi-depth Floating Studio Ingredients */}
        {slide.floatingElements.map((el) => (
          <FloatingAccent key={el.id} el={el} mx={mx} my={my} direction={direction} />
        ))}

        {/* Continuous Weightless 3D Floating Coffee Cup */}
        <motion.div
          animate={{
            y: [0, -14, 0],
            rotateZ: slide.isHeroCup ? [-1, 1.8, -1] : [-0.9, 0.9, -0.9],
          }}
          transition={{
            duration: 5.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transform: 'translateZ(50px)' }}
          className="relative z-20 flex items-center justify-center"
        >
          <img
            src={slide.productImage}
            alt={slide.productAlt}
            draggable={false}
            className={`w-auto object-contain drop-shadow-[0_32px_36px_rgba(10,12,18,0.34)] ${
              slide.isHeroCup
                ? 'h-[270px] sm:h-[330px] md:h-[385px] lg:h-[420px]'
                : 'h-[260px] sm:h-[315px] md:h-[365px] lg:h-[395px]'
            }`}
          />
        </motion.div>
      </motion.div>

      {/* Dynamic Breathing Grounded Shadow (shrinks & softens as cup levitates) */}
      <motion.div
        style={{ x: shadowX }}
        animate={{
          scaleX: [1, 0.84, 1],
          opacity: [0.34, 0.18, 0.34],
        }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-40 md:w-52 h-6 -mt-3 rounded-full bg-black/55 blur-xl"
      />
    </div>
  );
}

function FloatingAccent({ el, mx, my, direction }) {
  const x = useTransform(mx, [-0.5, 0.5], [-24 * el.depth, 24 * el.depth]);
  const y = useTransform(my, [-0.5, 0.5], [-18 * el.depth, 18 * el.depth]);

  return (
    <motion.div
      initial={{
        x: direction * (120 * el.depth),
        opacity: 0,
        scale: 0.72,
      }}
      animate={{
        x: 0,
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.95,
        delay: 0.08 + el.delay * 0.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ x, y, transform: `translateZ(${Math.round(el.depth * 38)}px)` }}
      className={`absolute z-30 ${el.className}`}
    >
      <motion.img
        src={el.src}
        alt={el.alt}
        draggable={false}
        animate={{
          y: [0, -el.floatY, 0],
          rotate: [el.rotate[0], el.rotate[1], el.rotate[0]],
        }}
        transition={{
          duration: el.duration,
          delay: el.delay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-full h-auto object-contain drop-shadow-[0_18px_22px_rgba(12,12,16,0.28)]"
      />
    </motion.div>
  );
}
