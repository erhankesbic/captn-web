import Link from "next/link";
import { APP_STORE_URL, SUPPORT_EMAIL } from "@/lib/site";
import { BrandMark } from "./ui";

const LEGAL = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz (Website)" },
  { href: "/app-datenschutz", label: "Datenschutz (App)" },
  { href: "/app-nutzungsbedingungen", label: "Nutzungsbedingungen (App)" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--canvas-subtle)] px-[var(--gutter)] pb-12 pt-16 md:px-8">
      <div className="wrap grid gap-12 md:grid-cols-[1.45fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label="Capt'n – zur Startseite"
          >
            <BrandMark size={38} />
            <span className="display text-[21px] text-[var(--ink)]">Capt&apos;n</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--ink-2)]">
            Dein KI-Personal-Trainer für maßgeschneidertes Training, smarte Ernährung und
            nachvollziehbaren Fortschritt – für iPhone und Apple Watch.
          </p>
          <p className="mt-4 text-xs text-[var(--ink-3)]">
            Entwickelt in Deutschland · DSGVO-konform
          </p>
        </div>

        <div>
          <h2 className="instrument-label text-[var(--ink-3)]">App</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]" href="/#ueberblick">
                Überblick
              </Link>
            </li>
            <li>
              <Link className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]" href="/#system">
                Funktionen
              </Link>
            </li>
            <li>
              <Link className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]" href="/zyklus">
                Zyklus-Studio
              </Link>
            </li>
            <li>
              <Link className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]" href="/#watch">
                Apple Watch &amp; Health
              </Link>
            </li>
            <li>
              <Link className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]" href="/#preise">
                Preise
              </Link>
            </li>
            <li>
              <Link className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]" href="/#faq">
                Häufige Fragen
              </Link>
            </li>
            <li>
              <a
                className="font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-80"
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Im App Store laden →
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="instrument-label text-[var(--ink-3)]">Kontakt &amp; Rechtliches</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                href={`mailto:${SUPPORT_EMAIL}`}
              >
                {SUPPORT_EMAIL}
              </a>
            </li>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link
                  className="text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
                  href={l.href}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap mt-14 flex flex-col gap-2 border-t border-[var(--hairline)] pt-6 text-xs text-[var(--ink-3)] md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} Erhan Kesbic · Capt&apos;n</p>
        <p>Apple, iPhone, Apple Watch und App Store sind Marken der Apple Inc.</p>
      </div>
    </footer>
  );
}
