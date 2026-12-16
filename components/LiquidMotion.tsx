"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

export type SlidingTabItem<T extends string = string> = {
  id: T;
  label: string;
  badge?: string;
  icon?: ReactNode;
  tone?: string;
};

export type SlidingTabsVariant = "glass" | "dark-glass" | "well";

/**
 * Shared passive scroll & resize tracker for all motion primitives.
 * - Pauses pointer parallax & specular sheen updates while the user scrolls (0ms scroll overhead)
 * - Bumps `layoutEpoch` on scroll/resize so cached DOMRects refresh lazily on next pointer interaction
 */
let sharedRefs = 0;
let sharedScrolling = false;
let sharedLayoutEpoch = 0;
let sharedScrollTimer: number | null = null;

function onSharedScroll(): void {
  sharedScrolling = true;
  sharedLayoutEpoch += 1;
  if (sharedScrollTimer !== null) {
    window.clearTimeout(sharedScrollTimer);
  }
  sharedScrollTimer = window.setTimeout(() => {
    sharedScrollTimer = null;
    sharedScrolling = false;
    sharedLayoutEpoch += 1;
  }, 140);
}

function onSharedResize(): void {
  sharedLayoutEpoch += 1;
}

function retainSharedScrollMonitor(): () => void {
  sharedRefs += 1;
  if (sharedRefs === 1 && typeof window !== "undefined") {
    window.addEventListener("scroll", onSharedScroll, { passive: true });
    window.addEventListener("resize", onSharedResize, { passive: true });
  }
  return () => {
    sharedRefs = Math.max(0, sharedRefs - 1);
    if (sharedRefs === 0 && typeof window !== "undefined") {
      window.removeEventListener("scroll", onSharedScroll);
      window.removeEventListener("resize", onSharedResize);
      if (sharedScrollTimer !== null) {
        window.clearTimeout(sharedScrollTimer);
        sharedScrollTimer = null;
      }
      sharedScrolling = false;
    }
  };
}

/**
 * Tactile cursor-tracking specular sheen surface.
 * - Caches `DOMRect` on `pointerenter` (re-reads lazily only after scroll/resize, never per pixel)
 * - Throttles `--mx` / `--my` CSS var updates via `requestAnimationFrame`
 * - Completely pauses while scrolling, on touch pointers, or with reduced motion
 */
export function SpecularSurface({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rectEpochRef = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);
  const pendingCoordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const release = retainSharedScrollMonitor();
    return () => {
      release();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const handlePointerEnter = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotionRef.current || sharedScrolling) return;
    const el = ref.current;
    if (!el) return;
    rectRef.current = el.getBoundingClientRect();
    rectEpochRef.current = sharedLayoutEpoch;
  }, []);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotionRef.current || sharedScrolling) return;
    const el = ref.current;
    if (!el) return;

    if (!rectRef.current || rectEpochRef.current !== sharedLayoutEpoch) {
      rectRef.current = el.getBoundingClientRect();
      rectEpochRef.current = sharedLayoutEpoch;
    }

    const rect = rectRef.current;
    pendingCoordsRef.current.x = event.clientX - rect.left;
    pendingCoordsRef.current.y = event.clientY - rect.top;

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const node = ref.current;
        if (!node || sharedScrolling) return;
        node.style.setProperty("--mx", `${pendingCoordsRef.current.x.toFixed(1)}px`);
        node.style.setProperty("--my", `${pendingCoordsRef.current.y.toFixed(1)}px`);
      });
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  return (
    <div
      ref={ref}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className ? `specular-surface ${className}` : "specular-surface"}
      style={style}
    >
      {children}
    </div>
  );
}

/**
 * Lightweight once-only Apple-curve scroll reveal.
 * Uses asynchronous IntersectionObserver with zero synchronous layout reads on mount
 * and disconnects immediately upon reveal.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      el.classList.add("reveal-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight - 16) {
            el.classList.add("reveal-visible");
            obs.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.04,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className ? `reveal-block ${className}` : "reveal-block"}
      style={delayMs > 0 ? ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}

/**
 * Ultra-lightweight spatial depth wrapper for the Hero 3-phone composition.
 * - ZERO scroll-linked style mutations (never touches CSS vars during scroll)
 * - Subtle mouse-only parallax (`--hx`, `--hy`) throttled via rAF, paused while scrolling
 *   or scrolled off-screen, with zero `getBoundingClientRect()` reads.
 */
export function HeroStage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (reducedMotion || isCoarse) {
      el.style.setProperty("--hx", "0");
      el.style.setProperty("--hy", "0");
      return;
    }

    const releaseScrollMonitor = retainSharedScrollMonitor();

    let isVisible = true;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;

    const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

    const cancelTick = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      rafId = null;
      if (!isVisible || sharedScrolling) return;

      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      if (Math.abs(targetX - currentX) < 0.001) currentX = targetX;
      if (Math.abs(targetY - currentY) < 0.001) currentY = targetY;

      el.style.setProperty("--hx", currentX.toFixed(4));
      el.style.setProperty("--hy", currentY.toFixed(4));

      if (currentX !== targetX || currentY !== targetY) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (rafId === null && isVisible && !sharedScrolling) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (!isVisible) {
          cancelTick();
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(el);

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse" || !isVisible || sharedScrolling) return;

      const vw = Math.max(window.innerWidth, 320);
      const vh = Math.max(window.innerHeight, 320);
      targetX = clamp(((event.clientX / vw) * 2 - 1) * 1.05, -1, 1);
      targetY = clamp(((event.clientY / vh) * 2 - 1) * 1.05, -1, 1);
      schedule();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave, { passive: true });

    return () => {
      cancelTick();
      observer.disconnect();
      releaseScrollMonitor();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div ref={ref} className={className ? `hero-stage ${className}` : "hero-stage"}>
      {children}
    </div>
  );
}

/**
 * Accessible Liquid Glass / Recessed Well segmented tab control with a GPU-accelerated
 * sliding pill capsule measured via useLayoutEffect + coalesced ResizeObserver.
 */
export function SlidingTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  variant = "glass",
  className = "",
  idPrefix,
}: {
  items: SlidingTabItem<T>[];
  value: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  variant?: SlidingTabsVariant;
  className?: string;
  idPrefix?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const activeIdRef = useRef<T>(value);
  const hasMeasuredRef = useRef(false);
  const instantRafRef = useRef<number | null>(null);

  const itemsSignature = items.map((item) => `${item.id}:${item.label}:${item.badge ?? ""}`).join("|");

  const measureIndicator = useCallback((targetId: T, instant: boolean) => {
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    const activeButton = tabRefs.current.get(targetId);
    if (!track || !indicator || !activeButton) return;

    const width = activeButton.offsetWidth;
    const height = activeButton.offsetHeight;
    if (width <= 0 || height <= 0) return;

    const left = activeButton.offsetLeft;
    const top = activeButton.offsetTop;

    if (instantRafRef.current !== null) {
      window.cancelAnimationFrame(instantRafRef.current);
      instantRafRef.current = null;
    }

    if (instant) {
      indicator.setAttribute("data-instant", "true");
    } else {
      indicator.removeAttribute("data-instant");
    }

    indicator.style.width = `${width}px`;
    indicator.style.height = `${height}px`;
    indicator.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    indicator.style.opacity = "1";
    track.setAttribute("data-ready", "true");

    if (instant) {
      // Clear data-instant on next animation frame (avoids synchronous forced layout reflow)
      instantRafRef.current = window.requestAnimationFrame(() => {
        instantRafRef.current = null;
        indicatorRef.current?.removeAttribute("data-instant");
      });
    }
  }, []);

  useLayoutEffect(() => {
    activeIdRef.current = value;
    const isInitial = !hasMeasuredRef.current;
    measureIndicator(value, isInitial);
    hasMeasuredRef.current = true;

    if (!isInitial) {
      const track = trackRef.current;
      const activeButton = tabRefs.current.get(value);
      if (track && activeButton && track.scrollWidth > track.clientWidth + 1) {
        const targetScrollLeft =
          activeButton.offsetLeft - (track.clientWidth - activeButton.offsetWidth) / 2;
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        track.scrollTo({
          left: Math.max(0, targetScrollLeft),
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
    }
  }, [value, itemsSignature, measureIndicator]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let cancelled = false;
    let skipInitialResize = true;
    let resizeRaf: number | null = null;

    const scheduleSnap = () => {
      if (cancelled || resizeRaf !== null) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = null;
        if (!cancelled) {
          measureIndicator(activeIdRef.current, true);
        }
      });
    };

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (skipInitialResize) {
          skipInitialResize = false;
          return;
        }
        scheduleSnap();
      });
      resizeObserver.observe(track);
      tabRefs.current.forEach((button) => resizeObserver?.observe(button));
    }

    window.addEventListener("resize", scheduleSnap, { passive: true });
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(scheduleSnap).catch(() => {
        /* ignore font readiness failures */
      });
    }

    return () => {
      cancelled = true;
      if (resizeRaf !== null) {
        window.cancelAnimationFrame(resizeRaf);
      }
      if (instantRafRef.current !== null) {
        window.cancelAnimationFrame(instantRafRef.current);
        instantRafRef.current = null;
      }
      resizeObserver?.disconnect();
      window.removeEventListener("resize", scheduleSnap);
    };
  }, [itemsSignature, measureIndicator]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (items.length <= 1) return;
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextItem = items[nextIndex];
    onChange(nextItem.id);
    tabRefs.current.get(nextItem.id)?.focus();
  };

  const trackVariantClass =
    variant === "dark-glass"
      ? "liquid-glass-dark p-1.5"
      : variant === "well"
        ? "well !rounded-full p-1"
        : "liquid-glass p-1.5";

  const indicatorVariantClass = variant === "dark-glass" ? "pill-active-dark" : "pill-active";

  const buttonSizeClass =
    variant === "well"
      ? "min-h-9 px-3 py-2 text-[12.5px] sm:px-4 sm:text-[13.5px]"
      : "px-3.5 py-2.5 text-[13px] sm:px-4 sm:text-[13.5px]";

  const prefix = idPrefix ? `${idPrefix}-` : "";

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel}
      data-variant={variant}
      data-ready="false"
      className={`sliding-tabs-track relative inline-flex max-w-full min-w-0 items-center gap-0.5 overflow-x-auto rounded-full sm:gap-1 ${trackVariantClass} ${className}`.trim()}
      style={{ scrollbarWidth: "none" }}
    >
      <span
        ref={indicatorRef}
        aria-hidden="true"
        className={`sliding-pill-indicator ${indicatorVariantClass}`}
        style={{ opacity: 0 }}
      />

      {items.map((item, idx) => {
        const active = item.id === value;
        const inactiveClass =
          variant === "dark-glass"
            ? "text-white/68 hover:text-white"
            : "text-[var(--ink-2)] hover:text-[var(--ink)]";
        const activeClass = variant === "dark-glass" ? "text-white" : "text-[var(--ink)]";

        return (
          <button
            key={item.id}
            ref={(node) => {
              if (node) {
                tabRefs.current.set(item.id, node);
              } else {
                tabRefs.current.delete(item.id);
              }
            }}
            type="button"
            role="tab"
            id={`${prefix}tab-${item.id}`}
            aria-selected={active}
            aria-controls={`${prefix}panel-${item.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative z-[1] inline-flex flex-none cursor-pointer items-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors duration-200 ${buttonSizeClass} ${
              active ? activeClass : inactiveClass
            }`}
            style={active && item.tone ? { color: item.tone } : undefined}
          >
            {item.icon && <span className="flex-none">{item.icon}</span>}
            <span>{item.label}</span>
            {item.badge && (
              <span
                className="text-[12px] font-semibold"
                style={{
                  color:
                    item.tone ??
                    (variant === "dark-glass" ? "#28E8C4" : "var(--accent-ink)"),
                }}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
