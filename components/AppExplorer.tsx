"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { Kicker, PhoneFrame } from "./ui";

type ScreenTab = {
  id: string;
  label: string;
  kicker: string;
  title: string;
  description: string;
  tone: string;
  aura: string;
  src: string;
  alt: string;
  secondaryScreen?: {
    primaryLabel: string;
    secondaryLabel: string;
    src: string;
    alt: string;
  };
  highlights: { title: string; text: string }[];
  icon: ReactNode;
};

const TABS: ScreenTab[] = [
  {
    id: "heute",
    label: "Heute",
    kicker: "Tages-Briefing",
    title: "Dein Tag, fertig durchdacht.",
    description:
      "Morgens öffnen, sofort wissen, was ansteht: heutige Einheit samt Zielmuskulatur, Wochen-Check-in und deine offenen Tagesziele – klar geordnet ohne Scroll-Labyrinth.",
    tone: "var(--accent-ink)",
    aura: "radial-gradient(65% 70% at 24% 16%, rgba(36, 158, 168, 0.22), transparent 72%), radial-gradient(55% 65% at 84% 24%, rgba(112, 102, 204, 0.16), transparent 72%)",
    src: "/screens/v5/heute.webp",
    alt: "Capt'n Heute-Ansicht mit Briefing, Push-Workout, Anatomiekarte und Wochen-Check-in",
    highlights: [
      {
        title: "Ein Tipp bis zum Start",
        text: "Deine nächste geplante Session steht mit Dauer, Übungen und Muskelkarte direkt bereit.",
      },
      {
        title: "Sonntags-Check-in KW für KW",
        text: "Der Capt'n fasst Volumen, Konstanz und neue Bestleistungen zusammen und schlägt Anpassungen vor.",
      },
      {
        title: "Dein Tag im Blick",
        text: "Training, offenes Kalorienbudget und Protein auf einen Blick – live synchronisiert.",
      },
    ],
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
    id: "training",
    label: "Training",
    kicker: "KI-Trainingsplan",
    title: "Ein Plan, der mit dir wächst.",
    description:
      "Abgestimmt auf Level, Equipment, Zeitbudget und körperliche Beschwerden. Kommt ein voller Tag dazwischen, verschiebst oder passt du Einheiten direkt an – jede Änderung bleibt nachvollziehbar.",
    tone: "var(--accent-ink)",
    aura: "radial-gradient(65% 70% at 22% 18%, rgba(25, 153, 148, 0.22), transparent 72%), radial-gradient(55% 65% at 84% 28%, rgba(46, 112, 189, 0.16), transparent 72%)",
    src: "/screens/v5/training.webp",
    alt: "Capt'n Trainings-Tab mit KI-Plan, Anatomie Vorder- und Rückseite, Übungsliste und Wochenkalender",
    highlights: [
      {
        title: "Übungen, die zu deinem Körper passen",
        text: "Beschwerden an Schulter, Rücken oder Knie werden bei der Übungsauswahl automatisch berücksichtigt.",
      },
      {
        title: "Vorschau & flexibles Verschieben",
        text: "Prüfe Sätze und Zielmuskeln vorab oder leg das Training auf einen anderen Tag der Woche.",
      },
      {
        title: "Wochen-Momentum im Blick",
        text: "Sieh sofort, welche Tage erledigt sind und wie dein Pensum im Wochenverlauf steht.",
      },
    ],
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
    id: "workout",
    label: "Workout",
    kicker: "Live-Workout",
    title: "Jeder Satz. Jede Pause.",
    description:
      "Im Gym zählt Tempo ohne Ablenkung: Gewicht und Wiederholungen über die taktile Skala feinjustieren, mit einem Tipp abhaken – der Pausen-Chronograph startet sofort von selbst.",
    tone: "var(--nutrition-ink)",
    aura: "radial-gradient(65% 70% at 24% 18%, rgba(41, 163, 107, 0.21), transparent 72%), radial-gradient(55% 65% at 82% 25%, rgba(36, 143, 143, 0.16), transparent 72%)",
    src: "/screens/v5/workout.webp",
    alt: "Capt'n Live-Workout mit Bankdrücken, Satz-Tabelle, RIR, Vernier-Gewichtsregler und Pausen-Timer",
    highlights: [
      {
        title: "Vernier-Skala & Scheibenrechner",
        text: "Präzise Gewichts- und Wiederholungsregler plus integrierter Langhantel-Scheibenrechner.",
      },
      {
        title: "Pausen-Chronograph & Live Activity",
        text: "Automatischer Countdown mit +15s-Schnellwahl – auch im Sperrbildschirm und in der Dynamic Island.",
      },
      {
        title: "RIR-Steuerung & Übungstausch",
        text: "Capt'n merkt sich, wie schwer ein Satz war, erkennt Bestleistungen und tauscht besetzte Geräte per KI.",
      },
    ],
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 6.5V9l1.75 1M6.25 2h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "ernaehrung",
    label: "Ernährung",
    kicker: "Ernährung & Hydration",
    title: "Kalorien & Makros in Sekunden.",
    description:
      "Schreib einfach, was du gegessen hast, fotografier deinen Teller oder scann den Barcode. Dein Tagesbudget reagiert automatisch darauf, ob heute ein harter Trainingstag oder Ruhetag ist.",
    tone: "var(--nutrition-ink)",
    aura: "radial-gradient(65% 70% at 22% 18%, rgba(61, 158, 102, 0.22), transparent 72%), radial-gradient(55% 65% at 84% 25%, rgba(46, 143, 107, 0.15), transparent 72%)",
    src: "/screens/v5/ernaehrung.webp",
    alt: "Capt'n Ernährungs-Tab mit 240-Grad-Kalorien-Chronograph, Makros, Wasser-Tracker und Mahlzeiten-Leiste",
    highlights: [
      {
        title: "Schwebende Liquid-Glass-Erfassung",
        text: "Text-KI, Kamera-Fotoanalyse und Barcode-Scan immer griffbereit direkt über der Tab-Leiste.",
      },
      {
        title: "Dynamisches Trainings-Budget",
        text: "Kalorien und Makros passen sich automatisch an Trainingstage, Ruhetage und dein Ziel an.",
      },
      {
        title: "Wasser & KI-Wochenpläne",
        text: "Hydration mit +250/+500-ml-Schnelltipp und auf Wunsch komplette Wochenpläne mit Rezepten.",
      },
    ],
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
    id: "fortschritt",
    label: "Fortschritt",
    kicker: "Performance-Kompass & Zielkurs",
    title: "Sieh, wann du dein Ziel erreichst.",
    description:
      "Statt loser Zahlenreihen bündelt der Performance-Kompass Training, Ernährung und Zielkurs. Aus deinem realen Tempo berechnet Capt'n, wann Wunschgewicht oder Kraftziel erreicht sind.",
    tone: "var(--progress-ink)",
    aura: "radial-gradient(65% 70% at 24% 18%, rgba(199, 122, 66, 0.21), transparent 72%), radial-gradient(55% 65% at 84% 24%, rgba(158, 82, 117, 0.14), transparent 72%)",
    src: "/screens/v5/fortschritt.webp",
    alt: "Capt'n Fortschritt mit Performance-Kompass, Level 9, Kniebeugen-Rekord und Zielkurs-Prognose",
    secondaryScreen: {
      primaryLabel: "Kompass & Zielkurs",
      secondaryLabel: "Muskel-Erholung",
      src: "/screens/v5/erholung.webp",
      alt: "Capt'n Muskel-Erholung mit 15 von 15 bereiten Muskelgruppen und Anatomiekarte",
    },
    highlights: [
      {
        title: "Ehrliche Zielkurs-Prognose",
        text: "Soll und Ist für Körpergewicht, Bankdrücken, Kniebeugen oder Körpermaße mit realistischem Zieldatum.",
      },
      {
        title: "Interaktive Muskel-Erholung",
        text: "Die Anatomiekarte zeigt pro Muskelgruppe, was regeneriert ist und wo dein Wochenvolumen liegt.",
      },
      {
        title: "Level, Streaks & Bestleistungen",
        text: "Automatisch erkannte PRs, XP-Fortschritt und über 35 Auszeichnungen halten dich langfristig dran.",
      },
    ],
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
  {
    id: "coach",
    label: "Capt'n",
    kicker: "Capt'n KI-Coach",
    title: "Ein Coach, der deine Daten kennt.",
    description:
      "Stell Fragen zu Technik, Protein oder Regeneration – oder lass direkt deinen Plan anpassen. Der Capt'n liest dein Training, deine Makros und deine Erholung mit und handelt auf deinen Tipp.",
    tone: "var(--coach-ink)",
    aura: "radial-gradient(65% 70% at 24% 18%, rgba(122, 97, 199, 0.20), transparent 72%), radial-gradient(55% 65% at 84% 24%, rgba(77, 112, 204, 0.16), transparent 72%)",
    src: "/screens/v5/coach.webp",
    alt: "Capt'n KI-Coach Ansicht mit Kontext-Impulsen, Trainings-Coach, Plan-Tuning und Wochen-Check-in",
    highlights: [
      {
        title: "Impulse passend zu heute",
        text: "Offenes Protein, anstehende Session oder Erholungs-Hinweis – direkt als Ein-Tipp-Startpunkt.",
      },
      {
        title: "Direktes Plan-Tuning mit Rückgängig",
        text: "Änderungen an Übungen, Volumen oder Split übernimmst du sofort und machst sie jederzeit rückgängig.",
      },
      {
        title: "Alles protokolliert im Logbuch",
        text: "Wochen-Check-ins, KI-Anpassungen und verdiente Meilensteine sauber nachvollziehbar an einem Ort.",
      },
    ],
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2.25l1.35 3.4 3.4 1.35-3.4 1.35L8 11.75l-1.35-3.4-3.4-1.35 3.4-1.35L8 2.25zM12.5 11l.55 1.45L14.5 13l-1.45.55L12.5 15l-.55-1.45L10.5 13l1.45-.55L12.5 11z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function AppExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showSecondary, setShowSecondary] = useState(false);

  const tab = TABS[activeIndex];
  const currentSrc = showSecondary && tab.secondaryScreen ? tab.secondaryScreen.src : tab.src;
  const currentAlt = showSecondary && tab.secondaryScreen ? tab.secondaryScreen.alt : tab.alt;

  function selectTab(idx: number) {
    setActiveIndex(idx);
    setShowSecondary(false);
  }

  function step(delta: number) {
    setActiveIndex((prev) => (prev + delta + TABS.length) % TABS.length);
    setShowSecondary(false);
  }

  return (
    <div className="mt-12 md:mt-14">
      {/* Ebene 3: Schwebende Liquid-Glass-Tab-Leiste (spiegelt iOS 26 4+1 Navigation) */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="App-Bereiche entdecken"
          className="liquid-glass inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5"
          style={{ scrollbarWidth: "none" }}
        >
          {TABS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={active}
                aria-controls={`panel-${item.id}`}
                onClick={() => selectTab(idx)}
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

      {/* Hauptbühne: Links echtes iPhone auf adaptiver Aura, rechts skulpturale Info-Karte */}
      <div
        id={`panel-${tab.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab.id}`}
        className="card relative mt-8 overflow-hidden p-6 sm:p-10 lg:p-12"
      >
        {/* Adaptiver Ambient-Aura-Hintergrund (1:1 CaptnAmbient) */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{ background: tab.aura }}
          aria-hidden="true"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Linke Spalte: Original-App-Screenshot im Titanium-Rahmen */}
          <div className="flex flex-col items-center">
            {tab.secondaryScreen && (
              <div className="well mb-5 inline-flex items-center gap-1 !rounded-full p-1">
                <button
                  type="button"
                  onClick={() => setShowSecondary(false)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    !showSecondary ? "pill-active" : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab.secondaryScreen.primaryLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSecondary(true)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    showSecondary ? "pill-active" : "text-[var(--ink-2)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab.secondaryScreen.secondaryLabel}
                </button>
              </div>
            )}

            <div key={currentSrc} className="animate-screen-in">
              <PhoneFrame src={currentSrc} alt={currentAlt} width={282} />
            </div>
          </div>

          {/* Rechte Spalte: Strukturierte RonDesignLab-Detailkarte */}
          <div
            key={tab.id}
            className="animate-screen-in flex flex-col justify-between"
            style={{ "--tone": tab.tone } as CSSProperties}
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <Kicker tone={tab.tone}>{tab.kicker}</Kicker>
                <span className="instrument-label text-[var(--ink-3)]">
                  0{activeIndex + 1} / 0{TABS.length}
                </span>
              </div>

              <h3 className="display mt-5 text-[clamp(1.85rem,3.4vw,2.65rem)] text-[var(--ink)]">
                {tab.title}
              </h3>

              <p className="lead mt-4">{tab.description}</p>

              {/* Ebene 0: Eingelassene Highlight-Wells */}
              <div className="mt-8 space-y-3">
                {tab.highlights.map((h, i) => (
                  <div
                    key={h.title}
                    className="well flex items-start gap-3.5 p-4 transition-colors"
                  >
                    <span
                      className="metric mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-[11px] font-semibold"
                      style={{
                        background: `color-mix(in srgb, ${tab.tone} 13%, var(--surface))`,
                        color: tab.tone,
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                        {h.title}
                      </h4>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--ink-2)]">
                        {h.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ruhige Schritt-Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-[var(--hairline)] pt-5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {TABS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => selectTab(idx)}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: idx === activeIndex ? 24 : 6,
                      background: idx === activeIndex ? tab.tone : "var(--hairline-strong)",
                    }}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Vorheriger App-Bereich"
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
                  aria-label="Nächster App-Bereich"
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
    </div>
  );
}
