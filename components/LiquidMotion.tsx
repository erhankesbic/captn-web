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
 * Tactile cursor-tracking specular sheen surface.
 * Updates `--mx` and `--my` directly on the DOM node (0 React re-renders, mouse pointers only).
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

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${(event.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty("--my", `${(event.clientY - rect.top).toFixed(1)}px`);
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={className ? `specular-surface ${className}` : "specular-surface"}
      style={style}
    >
      {children}
    </div>
  );
}

/**
 * Apple-curve scroll reveal choreographer.
 * Adds `.reveal-visible` directly via ref on IntersectionObserver entry (0 React re-renders,
 * 0 hydration mismatch, immediately visible when `prefers-reduced-motion: reduce`).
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

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 20) {
      el.classList.add("reveal-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            el.classList.add("reveal-visible");
            obs.unobserve(el);
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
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
 * Spatial depth wrapper for the Hero 3-phone & Liquid Glass telemetry lens composition.
 * Drives `--hx`, `--hy` (-1..1) and `--scroll-shift` (0..1) via requestAnimationFrame
 * with exponential smoothing and automatic 0 Hz idle rest. Disabled on touch / reduced motion.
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
      el.style.setProperty("--scroll-shift", "0");
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let targetScroll = 0;
    let currentScroll = 0;
    let rafId: number | null = null;

    const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

    const tick = () => {
      rafId = null;

      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      currentScroll += (targetScroll - currentScroll) * 0.16;

      if (Math.abs(targetX - currentX) < 0.001) currentX = targetX;
      if (Math.abs(targetY - currentY) < 0.001) currentY = targetY;
      if (Math.abs(targetScroll - currentScroll) < 0.001) currentScroll = targetScroll;

      el.style.setProperty("--hx", currentX.toFixed(4));
      el.style.setProperty("--hy", currentY.toFixed(4));
      el.style.setProperty("--scroll-shift", currentScroll.toFixed(4));

      if (currentX !== targetX || currentY !== targetY || currentScroll !== targetScroll) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -40 || rect.top > window.innerHeight + 40) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const normX = (event.clientX - centerX) / Math.max(window.innerWidth * 0.45, 280);
      const normY = (event.clientY - centerY) / Math.max(window.innerHeight * 0.45, 240);

      targetX = clamp(normX, -1, 1);
      targetY = clamp(normY, -1, 1);
      schedule();
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const handleScroll = () => {
      const range = Math.max(window.innerHeight * 0.85, 520);
      targetScroll = clamp(window.scrollY / range, 0, 1);
      schedule();
    };

    if (window.scrollY > 0) {
      handleScroll();
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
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
 * sliding pill capsule measured via useLayoutEffect + ResizeObserver (0 setState in effects).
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

  const itemsSignature = items.map((item) => `${item.id}:${item.label}:${item.badge ?? ""}`).join("|");

  const measureIndicator = useCallback((targetId: T, instant: boolean) => {
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    const activeButton = tabRefs.current.get(targetId);
    if (!track || !indicator || !activeButton) return;

    // Use un-transformed CSS layout coordinates (offsetLeft/offsetWidth) so ancestor
    // CSS transforms (e.g. ScrollReveal's initial scale(0.988)) never shrink the pill.
    const width = activeButton.offsetWidth;
    const height = activeButton.offsetHeight;
    if (width <= 0 || height <= 0) return;

    const left = activeButton.offsetLeft;
    const top = activeButton.offsetTop;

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
      void indicator.offsetWidth;
      indicator.removeAttribute("data-instant");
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

    const snap = () => {
      if (!cancelled) {
        measureIndicator(activeIdRef.current, true);
      }
    };

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (skipInitialResize) {
          skipInitialResize = false;
          return;
        }
        snap();
      });
      resizeObserver.observe(track);
      tabRefs.current.forEach((button) => resizeObserver?.observe(button));
    }

    window.addEventListener("resize", snap, { passive: true });
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(snap).catch(() => {
        /* ignore font readiness failures */
      });
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      window.removeEventListener("resize", snap);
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
