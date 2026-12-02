"use client";

import { useState, type ReactNode } from "react";
import LiquidGlassCanvas, { type LiquidGlassPalette } from "./LiquidGlassCanvas";
import { SlidingTabs, SpecularSurface } from "./LiquidMotion";
import { DuoFrame } from "./ui";

type DuoViewId = "cockpit" | "training" | "ernaehrung" | "heute" | "fortschritt";

type DuoView = {
  id: DuoViewId;
  palette: LiquidGlassPalette;
  label: string;
  kicker: string;
  title: string;
  description: string;
  leftPane: string;
  rightPane: string;
  /** WCAG-AA-kalibrierter Dark-Stage-Akzent */
  accent: string;
  /** Exakte Smoked-Editorial-Jewel-Mesh-Aura aus CaptnGlass.swift (CSS-Tiefe + WebGL-Fallback) */
  meshAura: string;
  /** Dezentes Rücklicht hinter dem Titanium-iPhone-Duo */
  deviceHalo: string;
  src: string;
  alt: string;
  icon: ReactNode;
};

const DUO_VIEWS: DuoView[] = [
  {
    id: "cockpit",
    palette: "success",
    label: "Workout-Cockpit",
    kicker: "Workout-Cockpit",
    title: "Links die Session. Rechts dein Satz.",
    description:
      "Genau am Falz geteilt – links bleiben alle Übungen deiner Session im Blick, rechts steuerst du Gewicht, Wiederholungen und Live-Timer mit einem Tipp.",
    leftPane: "Session & Übungsfolge",
    rightPane: "Aktiver Satz & Vernier-Skala",
    accent: "#5BF2D4",
    meshAura:
      "radial-gradient(52% 46% at 24% 12%, rgba(28, 94, 66, 0.36), transparent 64%), radial-gradient(48% 44% at 78% 22%, rgba(36, 143, 143, 0.22), transparent 62%), radial-gradient(54% 42% at 50% 60%, rgba(41, 163, 107, 0.16), transparent 66%)",
    deviceHalo:
      "radial-gradient(closest-side, rgba(76, 224, 155, 0.22), rgba(36, 153, 122, 0.06) 56%, transparent 100%)",
    src: "/duo/cockpit.webp",
    alt: "Capt'n Workout-Cockpit auf dem aufgeklappten iPhone Duo: links Push-Session mit allen Übungen, rechts Bankdrücken Satz 1 von 4 mit Vernier-Regler und Timer",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
    palette: "training",
    label: "Training & Plan",
    kicker: "Training & 8-Wochen-Plan",
    title: "Workout und Plan nebeneinander.",
    description:
      "Aufgeklappt siehst du dein heutiges Training samt Muskel-Anatomie direkt neben deinem 8-Wochen-KI-Plan und den anstehenden Einheiten der Woche.",
    leftPane: "Heutige Einheit & Muskelkarte",
    rightPane: "8-Wochen-KI-Plan & Woche",
    accent: "#5BF2D4",
    meshAura:
      "radial-gradient(52% 46% at 24% 12%, rgba(23, 87, 94, 0.38), transparent 64%), radial-gradient(48% 44% at 78% 22%, rgba(46, 112, 189, 0.24), transparent 62%), radial-gradient(54% 42% at 50% 60%, rgba(25, 153, 148, 0.18), transparent 66%)",
    deviceHalo:
      "radial-gradient(closest-side, rgba(40, 232, 196, 0.22), rgba(46, 112, 189, 0.08) 56%, transparent 100%)",
    src: "/duo/training.webp",
    alt: "Capt'n Training auf dem aufgeklappten iPhone Duo: links heutige Push-Einheit mit Muskel-Anatomie, rechts 8-Wochen-KI-Plan und Wochenübersicht",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
    palette: "nutrition",
    label: "Ernährung",
    kicker: "Ernährung & Hydration",
    title: "Budget links. Mahlzeiten rechts.",
    description:
      "Kalorien-Chronograph, Makros und Wasser bleiben links dauerhaft sichtbar, während du rechts dein Tagesprotokoll pflegst und neue Mahlzeiten per KI erfasst.",
    leftPane: "Budget, Makros & Wasser",
    rightPane: "Tagesprotokoll & Quick-Capture",
    accent: "#6AF2B1",
    meshAura:
      "radial-gradient(52% 46% at 24% 12%, rgba(43, 89, 64, 0.36), transparent 64%), radial-gradient(48% 44% at 78% 22%, rgba(61, 158, 102, 0.22), transparent 62%), radial-gradient(54% 42% at 50% 60%, rgba(46, 143, 107, 0.16), transparent 66%)",
    deviceHalo:
      "radial-gradient(closest-side, rgba(76, 224, 155, 0.22), rgba(61, 158, 102, 0.07) 56%, transparent 100%)",
    src: "/duo/ernaehrung.webp",
    alt: "Capt'n Ernährung auf dem aufgeklappten iPhone Duo: links Kalorien-Chronograph, Makros und Wasser, rechts Mahlzeiten-Karten und schwebende Erfassungsleiste",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
    palette: "aurora",
    label: "Heute",
    kicker: "Tages-Briefing",
    title: "Dein ganzer Tag auf einer Seite.",
    description:
      "Workout-Briefing, Wochen-Check-in und Tagesbilanz zweispaltig nebeneinander – morgens aufklappen und sofort ohne Scrollen im Bilde sein.",
    leftPane: "Briefing & Trainingsstart",
    rightPane: "Wochen-Check-in & Tagesbilanz",
    accent: "#74C8FF",
    meshAura:
      "radial-gradient(52% 46% at 24% 12%, rgba(26, 89, 97, 0.38), transparent 64%), radial-gradient(48% 44% at 78% 22%, rgba(112, 102, 204, 0.28), transparent 62%), radial-gradient(54% 42% at 50% 60%, rgba(51, 128, 204, 0.18), transparent 66%)",
    deviceHalo:
      "radial-gradient(closest-side, rgba(87, 184, 255, 0.22), rgba(112, 102, 204, 0.09) 56%, transparent 100%)",
    src: "/duo/heute.webp",
    alt: "Capt'n Heute-Ansicht auf dem aufgeklappten iPhone Duo: links Push-Workout mit Anatomiekarte, rechts Wochen-Check-in KW 48 und Tagesbilanz",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
    palette: "progress",
    label: "Fortschritt",
    kicker: "Kompass & Zielkurs",
    title: "Kompass und Zielkurs zusammen.",
    description:
      "Sieh auf einen Blick, wo du stehst und wann du ankommst – Performance-Kompass und Bestleistungen links, konkrete Zielprognosen rechts.",
    leftPane: "Performance-Kompass & PRs",
    rightPane: "Zielkurs-Prognose & Volumen",
    accent: "#FFB16E",
    meshAura:
      "radial-gradient(52% 46% at 24% 12%, rgba(107, 64, 46, 0.38), transparent 64%), radial-gradient(48% 44% at 78% 22%, rgba(158, 82, 117, 0.24), transparent 62%), radial-gradient(54% 42% at 50% 60%, rgba(199, 122, 66, 0.18), transparent 66%)",
    deviceHalo:
      "radial-gradient(closest-side, rgba(245, 155, 86, 0.22), rgba(158, 82, 117, 0.08) 56%, transparent 100%)",
    src: "/duo/fortschritt.webp",
    alt: "Capt'n Fortschritt auf dem aufgeklappten iPhone Duo: links Performance-Kompass und Kniebeugen-PR, rechts Zielkurs für Gewicht, Bankdrücken und Muskelvolumen",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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

export function DuoShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const view = DUO_VIEWS[activeIndex];

  function handleSelect(id: DuoViewId) {
    const idx = DUO_VIEWS.findIndex((item) => item.id === id);
    if (idx !== -1) setActiveIndex(idx);
  }

  function step(delta: number) {
    setActiveIndex((prev) => (prev + delta + DUO_VIEWS.length) % DUO_VIEWS.length);
  }

  return (
    <div className="dark-stage-duo relative overflow-hidden rounded-[34px] px-5 py-12 text-[#F5F7FA] sm:px-10 sm:py-16 md:px-14 md:py-20">
      {/* Dynamisch überblendende Smoked-Editorial-Jewel-Auren (1:1 CaptnGlass.swift) */}
      {DUO_VIEWS.map((item, idx) => (
        <div
          key={item.id}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
            idx === activeIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: item.meshAura }}
        />
      ))}

      {/* Echtzeit Three.js WebGL Liquid-Glass-Lichtfeld mit nahtloser Paletten-Interpolation */}
      <LiquidGlassCanvas
        variant="duo"
        palette={view.palette}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      {/* Tiefes Smoked-Obsidian-Randvignette für maximale Typografie-Schärfe & Ecken-Tiefe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(76% 68% at 50% 52%, transparent 38%, rgba(7, 9, 13, 0.62) 100%)",
        }}
      />

      <div className="relative z-[1]">
        {/* Bühnen-Kopfzeile direkt auf dem Smoked Obsidian */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090B0F]/65 px-3.5 py-1.5 text-xs font-semibold text-[#5BF2D4] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5BF2D4]" aria-hidden="true" />
            Gemacht für das iPhone Duo
          </span>

          <h2
            id="duo-heading"
            className="display mt-5 text-[clamp(2rem,4.4vw,3.15rem)] text-white"
          >
            Zwei Hälften. Ein flüssiges Cockpit.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-white/80">
            Jede Ansicht von Capt&apos;n ist nativ für das aufgeklappte iPhone Duo entworfen –
            exakt am Falz geteilt, zweispaltig und ohne überflüssiges Scrollen.
          </p>
        </div>

        {/* Ebene 3: Schwebende dunkle Liquid-Glass-Tabs über dem leuchtenden Jewel-Mesh */}
        <div className="mt-9 flex min-w-0 justify-center sm:mt-11">
          <SlidingTabs
            items={DUO_VIEWS.map((item) => ({
              id: item.id,
              label: item.label,
              icon: item.icon,
              tone: item.accent,
            }))}
            value={view.id}
            onChange={handleSelect}
            ariaLabel="iPhone Duo Ansichten"
            variant="dark-glass"
            idPrefix="duo"
            className="max-w-full min-w-0"
          />
        </div>

        {/* Aktive Ansicht: Editorial-Caption + Aufgeklapptes Titanium iPhone Duo */}
        <div
          id={`duo-panel-${view.id}`}
          role="tabpanel"
          aria-labelledby={`duo-tab-${view.id}`}
          className="mt-9 sm:mt-11"
        >
          <div key={view.id} className="animate-screen-in mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span
                className="instrument-label transition-colors duration-300"
                style={{ color: view.accent }}
              >
                {view.kicker}
              </span>
              <span className="h-1 w-1 rounded-full bg-white/35" aria-hidden="true" />
              <span className="instrument-label text-white/65">
                0{activeIndex + 1} / 0{DUO_VIEWS.length}
              </span>
            </div>

            <h3 className="display mt-3 text-[clamp(1.5rem,3vw,2.25rem)] text-white">
              {view.title}
            </h3>

            <p className="mx-auto mt-2.5 max-w-xl text-[15px] leading-relaxed text-white/80">
              {view.description}
            </p>
          </div>

          {/* Aufgeklapptes Natural-Titanium iPhone Duo mit dynamischem Jewel-Rücklicht */}
          <div className="relative mt-8 sm:mt-10">
            {DUO_VIEWS.map((item, idx) => (
              <div
                key={item.id}
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-x-4 inset-y-2 rounded-full blur-3xl transition-opacity duration-700 motion-reduce:transition-none sm:inset-x-6 ${
                  idx === activeIndex ? "opacity-100" : "opacity-0"
                }`}
                style={{ background: item.deviceHalo }}
              />
            ))}

            <div key={view.src} className="animate-screen-in relative">
              <DuoFrame src={view.src} alt={view.alt} maxWidth={880} />
            </div>
          </div>

          {/* Gefrostete Dark-Glass Split-View-Legende & Schritt-Navigation */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <div className="liquid-glass-dark inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full px-4 py-2 text-[12.5px] text-white/74">
              <span>
                <strong className="font-semibold text-white">Links:</strong> {view.leftPane}
              </span>
              <span className="text-white/25" aria-hidden="true">
                |
              </span>
              <span>
                <strong className="font-semibold text-white">Rechts:</strong> {view.rightPane}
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
                      background: idx === activeIndex ? view.accent : "rgba(255, 255, 255, 0.24)",
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Vorherige iPhone-Duo-Ansicht"
                  className="liquid-glass-dark flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-transform hover:text-white active:scale-95"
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
                  className="liquid-glass-dark flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-transform hover:text-white active:scale-95"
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

        {/* 3-spaltige Architektur-Spezifikation in Smoked Obsidian */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {DUO_SPECS.map((spec) => (
            <SpecularSurface key={spec.eyebrow} className="dark-stage-card p-6">
              <span className="instrument-label text-[#5BF2D4]">{spec.eyebrow}</span>
              <h4 className="mt-2 text-[15.5px] font-semibold tracking-[-0.012em] text-white">
                {spec.title}
              </h4>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/76">{spec.text}</p>
            </SpecularSurface>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DuoShowcase;
