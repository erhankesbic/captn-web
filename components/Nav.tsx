"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { APP_STORE_URL } from "@/lib/site";
import { AppleLogo, BrandMark } from "./ui";

const LINKS = [
  { href: "/#ueberblick", label: "Überblick" },
  { href: "/#system", label: "Funktionen" },
  { href: "/zyklus", label: "Zyklus" },
  { href: "/#watch", label: "Apple Watch" },
  { href: "/#preise", label: "Preise" },
  { href: "/#faq", label: "FAQ" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const next = window.scrollY > 14;
      if (next !== last) {
        last = next;
        setScrolled(next);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("captn-theme", next);
    } catch {
      /* ignore storage restrictions */
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="wrap">
        <nav
          aria-label="Hauptnavigation"
          className={`pointer-events-auto flex h-14 items-center justify-between rounded-full px-3 pl-3.5 transition-[background-color,box-shadow,border-color] duration-200 sm:h-[58px] sm:px-4 ${
            scrolled || open ? "liquid-glass" : "nav-glass-idle"
          }`}
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 pr-2"
            aria-label="Capt'n – zur Startseite"
            onClick={() => setOpen(false)}
          >
            <BrandMark size={30} />
            <span className="display text-[17px] tracking-[-0.025em] text-[var(--ink)]">
              Capt&apos;n
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {LINKS.map((l) => {
              const isActive = l.href === pathname;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors lg:px-3.5 lg:text-[13.5px] ${
                      isActive
                        ? "bg-[color-mix(in_srgb,var(--cycle-rose)_12%,transparent)] font-semibold text-[var(--cycle-rose)]"
                        : "text-[var(--ink-2)] hover:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Darstellung zwischen Hell und Dunkel wechseln"
              title="Hell / Dunkel wechseln"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-2)] transition-colors hover:bg-[color-mix(in_srgb,var(--ink)_6%,transparent)] hover:text-[var(--ink)]"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="theme-light-only"
              >
                <path
                  d="M13.5 9.85A5.75 5.75 0 016.15 2.5a5.75 5.75 0 107.35 7.35z"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="theme-dark-only"
              >
                <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.45" />
                <path
                  d="M8 1.75v1.4M8 12.85v1.4M1.75 8h1.4M12.85 8h1.4M3.58 3.58l1 1M11.42 11.42l1 1M12.42 3.58l-1 1M4.58 11.42l-1 1"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary !min-h-9 !px-4 !text-[13.5px]"
            >
              <AppleLogo size={14} />
              <span>Laden</span>
            </a>

            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-2)] hover:bg-[color-mix(in_srgb,var(--ink)_6%,transparent)] md:hidden"
              aria-label={open ? "Menü schließen" : "Menü öffnen"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                {open ? (
                  <path
                    d="M5 5l10 10M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3.5 6.5h13M3.5 13.5h13"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* Schwebendes Liquid-Glass Mobile-Menü */}
        {open && (
          <div
            id="mobile-menu"
            className="liquid-glass pointer-events-auto mt-2.5 overflow-hidden rounded-[26px] p-2 md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center justify-between rounded-[18px] px-4 text-[16px] font-medium text-[var(--ink)] transition-colors hover:bg-[color-mix(in_srgb,var(--ink)_5%,transparent)]"
                  >
                    {l.label}
                    <span className="text-[var(--ink-3)]" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
