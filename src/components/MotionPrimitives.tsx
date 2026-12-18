import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Pause, Play } from 'lucide-react';

/**
 * Top scroll-progress indicator powered by Framer Motion useScroll + useSpring
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#07183E] via-[#0F3D91] to-[#3B82F6]"
    />
  );
}

/**
 * React Bits-style BlurText word reveal
 */
export function BlurText({
  text,
  className = '',
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{
            duration: 0.45,
            delay: delay + idx * 0.05,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mr-[0.26em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Scroll-linked parallax container using useScroll + useTransform
 */
export function ParallaxFrame({
  children,
  className = '',
  yOffset = 40,
}: {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [yOffset, -yOffset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.99]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }}>{children}</motion.div>
    </div>
  );
}

/**
 * React Bits-style SpotlightCard with cursor-tracking radial glow
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(37, 99, 235, 0.14)',
}: {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 60%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Smooth count-up / slot reveal that triggers cleanly on both scroll-down and scroll-up
 */
export function AnimatedCounter({
  to,
  prefix = '',
  suffix = '',
  duration = 0.9,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setDisplay(0);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Infinite smooth horizontal marquee with soft edge fade, pause on hover/focus, and accessible pause/play control
 */
export function Marquee({
  children,
  speedSeconds = 30,
  reverse = false,
  className = '',
}: {
  children: ReactNode;
  speedSeconds?: number;
  reverse?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isPaused = Boolean(prefersReduced) || paused || hovered;

  return (
    <div className={`relative ${className}`}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        {isPaused ? (
          <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-1">
            {children}
          </div>
        ) : (
          <motion.div
            animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
            transition={{
              duration: speedSeconds,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="flex shrink-0 items-center gap-4"
          >
            <div className="flex shrink-0 items-center gap-4">{children}</div>
            <div className="flex shrink-0 items-center gap-4" aria-hidden="true">
              {children}
            </div>
          </motion.div>
        )}
      </div>

      {!prefersReduced && (
        <div className="mt-3 flex justify-end px-4">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play technology marquee' : 'Pause technology marquee'}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-semibold text-[#334155] transition-colors hover:border-[#0369A1] hover:text-[#0369A1]"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
