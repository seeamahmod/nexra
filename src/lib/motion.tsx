import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";
import Lenis from "lenis";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) + one shared rAF loop for scroll-driven work  */
/* ------------------------------------------------------------------ */

type Subscriber = () => void;
const subscribers = new Set<Subscriber>();
let loopStarted = false;

function startLoop() {
  if (loopStarted) return;
  loopStarted = true;
  let lastY = -1;
  let lastH = -1;
  const tick = () => {
    const y = window.scrollY;
    const h = window.innerHeight;
    // Only do work when the viewport actually moved or resized.
    if (y !== lastY || h !== lastH) {
      lastY = y;
      lastH = h;
      subscribers.forEach((fn) => fn());
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function onScrollFrame(fn: Subscriber) {
  subscribers.add(fn);
  startLoop();
  fn();
  return () => {
    subscribers.delete(fn);
  };
}

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    let id = 0;
    const raf = (time: number) => {
      instance.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    setLenis(instance);
    return () => {
      cancelAnimationFrame(id);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* ------------------------------------------------------------------ */
/* Parallax                                                            */
/* ------------------------------------------------------------------ */

/**
 * Moves the element on Y relative to its distance from the viewport centre.
 * `speed` follows the Figma annotations ([parallax 0.1] etc.).
 * Positive speed = element drifts slower than the page (classic depth).
 */
export function useParallax<T extends HTMLElement>(speed: number, opts: { scale?: number; max?: number; fromTop?: boolean } = {}) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || speed === 0 || prefersReducedMotion()) return;
    const scale = opts.scale ?? 1;
    const max = opts.max ?? Infinity;
    el.dataset.parallax = "";
    return onScrollFrame(() => {
      let y: number;
      if (opts.fromTop) {
        // Above-the-fold elements: sit exactly at their designed position at scrollY = 0.
        const sy = window.scrollY;
        if (sy > window.innerHeight * 1.5) return;
        y = Math.max(-max, Math.min(max, -sy * speed));
      } else {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const centre = rect.top + rect.height / 2 - vh / 2;
        y = Math.max(-max, Math.min(max, -centre * speed));
      }
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)${scale !== 1 ? ` scale(${scale})` : ""}`;
    });
  }, [speed, opts.scale, opts.max, opts.fromTop]);
  return ref;
}

type ParallaxProps = {
  speed: number;
  /** measure from the top of the page instead of the viewport centre (use above the fold) */
  fromTop?: boolean;
  /** clamp the travel (px) so small floating elements stay inside their tile */
  max?: number;
  className?: string;
  children?: ReactNode;
  as?: ElementType;
  style?: CSSProperties;
};

export function Parallax({ speed, max = 64, fromTop, className, children, as: Tag = "div", style }: ParallaxProps) {
  const ref = useParallax<HTMLDivElement>(speed, { max, fromTop });
  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}

/**
 * Image that drifts inside its rounded frame. The image is over-scaled so
 * the travel never reveals the frame edge.
 */
export function ParallaxImage({
  src,
  alt,
  speed,
  className = "",
  imgClassName = "",
  eager = false,
  children,
}: {
  src: string;
  alt: string;
  speed: number;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  children?: ReactNode;
}) {
  const scale = 1 + Math.min(0.45, speed * 2.4);
  const ref = useParallax<HTMLImageElement>(speed, { scale });
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : "auto"}
        className={`absolute inset-0 size-full object-cover ${imgClassName}`}
        style={{ transform: `scale(${scale})` }}
        draggable={false}
      />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reveal + in-view                                                    */
/* ------------------------------------------------------------------ */

export function useInView<T extends Element>(options: IntersectionObserverInit = {}, once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0, ...options },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [once]);
  return [ref, inView] as const;
}

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      data-reveal={inView ? "in" : ""}
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Count-up                                                            */
/* ------------------------------------------------------------------ */

/** Animates the first number found in `value` (keeps prefix/suffix/format). */
export function CountUp({ value, duration = 1600, className }: { value: string; duration?: number; className?: string }) {
  const match = value.match(/^(.*?)(\d[\d,]*\.?\d*)(.*)$/);
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!match || prefersReducedMotion()) return;
    const [, pre, num, post] = match;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const useCommas = num.includes(",");
    const fmt = (n: number) => {
      const fixed = n.toFixed(decimals);
      return useCommas ? Number(fixed).toLocaleString("en-GB", { minimumFractionDigits: decimals }) : fixed;
    };
    if (!inView) {
      setDisplay(`${pre}${fmt(0)}${post}`);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(`${pre}${fmt(target * eased)}${post}`);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll progress of an element through the viewport (0 → 1)          */
/* ------------------------------------------------------------------ */

export function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>, onChange: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      onChange(1);
      return;
    }
    return onScrollFrame(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts when the top hits 85% of the viewport, ends when the bottom reaches 45%
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = rect.height + (start - end);
      const p = (start - rect.top) / total;
      onChange(Math.max(0, Math.min(1, p)));
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}
