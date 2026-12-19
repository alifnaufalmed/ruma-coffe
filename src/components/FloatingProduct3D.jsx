import { motion, useTransform } from 'framer-motion';

/**
 * 3D Floating Coffee Centerpiece + Multi-Depth Orbiting Studio Accents
 * Combines Framer Motion spring tilt (rotateX/Y), continuous weightless levitation,
 * studio backlight rim halo, animated grounded shadow, and smooth slide-arc entry.
 */
export default function FloatingProduct3D({ slide, direction, mx, my }) {
  const rotateY = useTransform(mx, [-0.5, 0.5], [-15, 15]);
  const rotateX = useTransform(my, [-0.5, 0.5], [11, -11]);
  const cupX = useTransform(mx, [-0.5, 0.5], [-16, 16]);
  const cupY = useTransform(my, [-0.5, 0.5], [-12, 12]);
  const shadowX = useTransform(mx, [-0.5, 0.5], [16, -16]);

  return (
    <div className="relative z-20 flex flex-col items-center justify-center perspective-stage select-none pointer-events-none">
      {/* Subtle Studio Rim Halo directly behind the cup for 3D depth separation */}
      <div
        aria-hidden="true"
        style={{ background: slide.spotlightColor }}
        className="absolute w-56 h-56 sm:w-72 sm:h-72 md:w-88 md:h-88 rounded-full blur-3xl opacity-80 -z-10"
      />

      {/* Smooth 3D Arc Entrance synced with Horizontal Curtain Wipe */}
      <motion.div
        initial={{
          x: direction * 125,
          y: 16,
          scale: 0.87,
          rotateY: direction * -20,
          opacity: 0.65,
        }}
        animate={{
          x: 0,
          y: 0,
          scale: 1,
          rotateY: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.96,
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
            y: [0, -13, 0],
            rotateZ: slide.isHeroCup ? [-0.9, 1.7, -0.9] : [-0.8, 0.8, -0.8],
          }}
          transition={{
            duration: 5.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transform: 'translateZ(56px)' }}
          className="relative z-20 flex items-center justify-center"
        >
          <img
            src={slide.productImage}
            alt={slide.productAlt}
            draggable={false}
            className={`w-auto object-contain drop-shadow-[0_34px_38px_rgba(8,10,12,0.38)] ${
              slide.isHeroCup
                ? 'h-[230px] sm:h-[295px] md:h-[365px] lg:h-[405px]'
                : 'h-[225px] sm:h-[285px] md:h-[350px] lg:h-[385px]'
            }`}
          />
        </motion.div>
      </motion.div>

      {/* Dynamic Breathing Grounded Contact Shadow */}
      <motion.div
        style={{ x: shadowX }}
        animate={{
          scaleX: [1, 0.82, 1],
          opacity: [0.38, 0.2, 0.38],
        }}
        transition={{
          duration: 5.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-36 sm:w-44 md:w-52 h-5 -mt-2 rounded-full bg-black/60 blur-xl"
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
        x: direction * (135 * el.depth),
        opacity: 0,
        scale: 0.7,
      }}
      animate={{
        x: 0,
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.96,
        delay: 0.08 + el.delay * 0.22,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ x, y, transform: `translateZ(${Math.round(el.depth * 42)}px)` }}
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
        className="w-full h-auto object-contain drop-shadow-[0_18px_22px_rgba(8,10,12,0.3)]"
      />
    </motion.div>
  );
}
