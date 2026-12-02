"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { DuoFrame, Kicker } from "./ui";

type DuoView = {
  id: string;
  label: string;
  kicker: string;
  title: string;
  description: string;
  leftPane: string;
  rightPane: string;
  tone: string;
  aura: string;
  src: string;
  alt: string;
  icon: ReactNode;
};

const DUO_VIEWS: DuoView[] = [
  {
    id: "cockpit",
    label: "Workout-Cockpit",
    kicker: "Workout-Cockpit",
    title: "Links die Session. Rechts dein Satz.",
    description:
      "Genau am Falz geteilt – links bleiben alle Übungen deiner Session im Blick, rechts steuerst du Gewicht, Wiederholungen und Live-Timer mit einem Tipp.",
    leftPane: "Session & Übungsfolge",
    rightPane: "Aktiver Satz & Vernier-Skala",
    tone: "var(--nutrition-ink)",
    aura: "radial-gradient(64% 68% at 22% 16%, rgba(41, 163, 107, 0.20), transparent 72%), radial-gradient(54% 62% at 84% 22%, rgba(36, 143, 143, 0.15), transparent 72%)",
    src: "/duo/cockpit.webp",
    alt: "Capt'n Workout-Cockpit auf dem aufgeklappten iPhone Duo: links Push-Session mit allen Übungen, rechts Bankdrücken Satz 1 von 4 mit Vernier-Regler und Timer",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M8 6.5V9l1.75 1M6.25 2h3.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "training",
    label: "Training & Plan",
    kicker: "Gemacht für das iPhone Duo",
    title: "Workout und Plan nebeneinander.",
    description:
      "Aufgeklappt siehst du dein heutiges Training samt Muskel-Anatomie direkt neben deinem 8-Wochen-KI-Plan und den anstehenden Einheiten der Woche.",
    leftPane: "Heutige Einheit & Muskelkarte",
    rightPane: "8-Wochen-KI-Plan & Woche",
    tone: "var(--accent-ink)",
    aura: "radial-gradient(64% 68% at 22% 16%, rgba(25, 153, 148, 0.21), transparent 72%), radial-gradient(54% 62% at 84% 24%, rgba(46, 112, 189, 0.15), transparent 72%)",
    src: "/duo/training.webp",
    alt: "Capt'n Training auf dem aufgeklappten iPhone Duo: links heutige Push-Einheit mit Muskel-Anatomie, rechts 8-Wochen-KI-Plan und Wochenübersicht",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2 6v4M4 4.5v7M12 4.5v7M14 6v4M4 8h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "ernaehrung",
    label: "Ernährung",
    kicker: "Ernährung & Hydration",
    title: "Budget links. Mahlzeiten rechts.",
    description:
      "Kalorien-Chronograph, Makros und Wasser bleiben links dauerhaft sichtbar, während du rechts dein Tagesprotokoll pflegst und neue Mahlzeiten per KI erfasst.",
    leftPane: "Budget, Makros & Wasser",
    rightPane: "Tagesprotokoll & Quick-Capture",
    tone: "var(--nutrition-ink)",
    aura: "radial-gradient(64% 68% at 22% 16%, rgba(61, 158, 102, 0.20), transparent 72%), radial-gradient(54% 62% at 84% 24%, rgba(46, 143, 107, 0.14), transparent 72%)",
    src: "/duo/ernaehrung.webp",
    alt: "Capt'n Ernährung auf dem aufgeklappten iPhone Duo: links Kalorien-Chronograph, Makros und Wasser, rechts Mahlzeiten-Karten und schwebende Erfassungsleiste",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M5 2.5v4.5a2 2 0 01-2 2v4.5M5 2.5v4.5m0 0a2 2 0 002-2V2.5M11.5 2.5v11M11.5 2.5c1.2 1.2 1.75 2.8 1.75 4.75h-1.75"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "heute",
    label: "Heute",
    kicker: "Tages-Briefing",
    title: "Dein ganzer Tag auf einer Seite.",
    description:
      "Workout-Briefing, Wochen-Check-in und Tagesbilanz zweispaltig nebeneinander – morgens aufklappen und sofort ohne Scrollen im Bilde sein.",
    leftPane: "Briefing & Trainingsstart",
    rightPane: "Wochen-Check-in & Tagesbilanz",
    tone: "var(--accent-ink)",
    aura: "radial-gradient(64% 68% at 24% 16%, rgba(36, 158, 168, 0.20), transparent 72%), radial-gradient(54% 62% at 84% 22%, rgba(112, 102, 204, 0.15), transparent 72%)",
    src: "/duo/heute.webp",
    alt: "Capt'n Heute-Ansicht auf dem aufgeklappten iPhone Duo: links Push-Workout mit Anatomiekarte, rechts Wochen-Check-in KW 48 und Tagesbilanz",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M12.42 3.58l-1.06 1.06M4.64 11.36l-1.06 1.06"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "fortschritt",
    label: "Fortschritt",
    kicker: "Kompass & Zielkurs",
    title: "Kompass und Zielkurs zusammen.",
    description:
      "Sieh auf einen Blick, wo du stehst und wann du ankommst – Performance-Kompass und Bestleistungen links, konkrete Zielprognosen rechts.",
    leftPane: "Performance-Kompass & PRs",
    rightPane: "Zielkurs-Prognose & Volumen",
    tone: "var(--progress-ink)",
    aura: "radial-gradient(64% 68% at 24% 16%, rgba(199, 122, 66, 0.19), transparent 72%), radial-gradient(54% 62% at 84% 24%, rgba(158, 82, 117, 0.13), transparent 72%)",
    src: "/duo/fortschritt.webp",
    alt: "Capt'n Fortschritt auf dem aufgeklappten iPhone Duo: links Performance-Kompass und Kniebeugen-PR, rechts Zielkurs für Gewicht, Bankdrücken und Muskelvolumen",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.5 11.5L6 8l2.5 2.5 5-6M10.5 4.5h3v3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const DUO_SPECS = [
  {
    eyebrow: "Split-View-Architektur",
    title: "Zwei Spalten, ein Arbeitsfluss",
    text: "Übersicht links, aktive Eingabe rechts – jede Ansicht nutzt die volle Breite statt gestreckter Listen.",
  },
  {
    eyebrow: "Falz-Optimierung",
    title: "Präzise an der Mittelachse ausgerichtet",
    text: "Karten, Vernier-Skalen und die seitliche Liquid-Glass-Navigation sitzen sauber links und rechts vom Falz.",
  },
  {
    eyebrow: "120-Hz-Fluidität",
    title: "Nahtlos zwischen außen und innen",
    text: "Im Gym einhändig auf dem Außen-Display starten oder aufgeklappt mit vollem Cockpit trainieren – ohne Kontextverlust.",
  },
];

export default function DuoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const view = DUO_VIEWS[activeIndex];

  function step(delta: number) {
    setActiveIndex((prev) => (prev + delta + DUO_VIEWS.length) % DUO_VIEWS.length);
  }

  return (
    <div className="mt-12 md:mt-14">
      {/* Ebene 3: Schwebende Liquid-Glass-Pill-Auswahl für die 5 Duo-Ansichten */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="iPhone Duo Ansichten"
          className="liquid-glass inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5"
          style={{ scrollbarWidth: "none" }}
        >
          {DUO_VIEWS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`duo-tab-${item.id}`}
                aria-selected={active}
                aria-controls={`duo-panel-${item.id}`}
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex flex-none items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-200 ${
                  active ? "pill-active" : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                }`}
                style={active ? { color: item.tone } : undefined}
              >
                <span className="flex-none">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hauptbühne: Aufgeklapptes Titanium iPhone Duo auf adaptiver Ambient-Aura */}
      <div
        id={`duo-panel-${view.id}`}
        role="tabpanel"
        aria-labelledby={`duo-tab-${view.id}`}
        className="card relative mt-8 overflow-hidden px-5 py-7 sm:px-10 sm:py-10 lg:px-14 lg:py-12"
      >
        {/* Adaptiver Ambient-Aura-Hintergrund */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{ background: view.aura }}
          aria-hidden="true"
        />

        <div className="relative">
          {/* Editorial-Kopfzeile über dem Gerät */}
          <div
            key={view.id}
            className="animate-screen-in mx-auto max-w-2xl text-center"
            style={{ "--tone": view.tone } as CSSProperties}
          >
            <div className="flex items-center justify-center gap-3">
              <Kicker tone={view.tone}>{view.kicker}</Kicker>
              <span className="instrument-label text-[var(--ink-3)]">
                0{activeIndex + 1} / 0{DUO_VIEWS.length}
              </span>
            </div>

            <h3 className="display mt-4 text-[clamp(1.75rem,3.3vw,2.5rem)] text-[var(--ink)]">
              {view.title}
            </h3>

            <p className="lead mx-auto mt-3 max-w-xl">{view.description}</p>
          </div>

          {/* Aufgeklapptes iPhone Duo mit weichem Rücklicht */}
          <div className="relative mt-8 sm:mt-10">
            <div
              className="pointer-events-none absolute inset-x-10 inset-y-6 rounded-full blur-3xl"
              style={{
                background: `radial-gradient(closest-side, color-mix(in srgb, ${view.tone} 16%, transparent), transparent 100%)`,
              }}
              aria-hidden="true"
            />
            <div key={view.src} className="animate-screen-in relative">
              <DuoFrame src={view.src} alt={view.alt} maxWidth={860} />
            </div>
          </div>

          {/* Ruhige Split-View-Legende & Schritt-Navigation */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[var(--hairline)] pt-5 sm:flex-row">
            <div className="well inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 !rounded-full px-4 py-2 text-[12.5px] text-[var(--ink-2)]">
              <span>
                <strong className="font-semibold text-[var(--ink)]">Links:</strong> {view.leftPane}
              </span>
              <span className="text-[var(--hairline-strong)]" aria-hidden="true">
                |
              </span>
              <span>
                <strong className="font-semibold text-[var(--ink)]">Rechts:</strong>{" "}
                {view.rightPane}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {DUO_VIEWS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => setActiveIndex(idx)}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: idx === activeIndex ? 24 : 6,
                      background: idx === activeIndex ? view.tone : "var(--hairline-strong)",
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Vorherige iPhone-Duo-Ansicht"
                  className="liquid-glass-subtle flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink)] transition-transform active:scale-95"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M10 3.5L5.5 8l4.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Nächste iPhone-Duo-Ansicht"
                  className="liquid-glass-subtle flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink)] transition-transform active:scale-95"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M6 3.5L10.5 8 6 12.5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ruhige 2-zeilige Architektur-Spezifikation */}
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {DUO_SPECS.map((spec) => (
          <div key={spec.eyebrow} className="card p-6">
            <span className="instrument-label text-[var(--accent-ink)]">{spec.eyebrow}</span>
            <h4 className="mt-2 text-[15.5px] font-semibold tracking-[-0.012em] text-[var(--ink)]">
              {spec.title}
            </h4>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ink-2)]">{spec.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
