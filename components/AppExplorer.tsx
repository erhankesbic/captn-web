"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { SlidingTabs, SpecularSurface, type SlidingTabItem } from "./LiquidMotion";
import { Arrow, Kicker, PhoneFrame } from "./ui";

type ScreenTabId =
  | "heute"
  | "training"
  | "workout"
  | "ernaehrung"
  | "zyklus"
  | "fortschritt"
  | "coach";

type ScreenTab = {
  id: ScreenTabId;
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
  cta?: { href: string; label: string };
  icon: ReactNode;
};

const TABS: ScreenTab[] = [
  {
    id: "heute",
    label: "Heute",
    kicker: "Tages-Briefing",
    title: "Morgens öffnen, sofort wissen, was ansteht.",
    description:
      "Heutige Trainingseinheit samt Zielmuskulatur, Wochen-Check-in und deine offenen Tagesziele – klar geordnet auf einen Blick, ohne Scroll-Labyrinth.",
    tone: "var(--accent-ink)",
    aura: "radial-gradient(62% 72% at 22% 18%, rgba(14, 155, 140, 0.28), transparent 72%), radial-gradient(54% 66% at 84% 22%, rgba(107, 99, 204, 0.21), transparent 72%), radial-gradient(46% 52% at 28% 78%, rgba(51, 122, 204, 0.14), transparent 70%)",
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
    title: "Ein Trainingsplan, der sich deinem Alltag anpasst.",
    description:
      "Abgestimmt auf Level, Equipment, Zeitbudget und körperliche Beschwerden. Kommt ein voller Tag dazwischen, verschiebst oder passt du Einheiten direkt an – jede Änderung bleibt nachvollziehbar.",
    tone: "var(--accent-ink)",
    aura: "radial-gradient(64% 72% at 22% 18%, rgba(18, 156, 148, 0.28), transparent 72%), radial-gradient(54% 66% at 84% 26%, rgba(46, 112, 189, 0.21), transparent 72%), radial-gradient(44% 52% at 26% 78%, rgba(14, 155, 140, 0.13), transparent 70%)",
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
    title: "Sätze abhaken, Pausen-Timer läuft automatisch.",
    description:
      "Im Gym zählt Tempo ohne Ablenkung: Gewicht und Wiederholungen über die präzise Skala einstellen und mit einem Tipp abhaken – dein Pausen-Timer startet direkt von selbst.",
    tone: "var(--nutrition-ink)",
    aura: "radial-gradient(64% 72% at 24% 18%, rgba(32, 166, 108, 0.27), transparent 72%), radial-gradient(54% 66% at 82% 24%, rgba(28, 146, 146, 0.20), transparent 72%), radial-gradient(44% 52% at 26% 78%, rgba(23, 143, 93, 0.13), transparent 70%)",
    src: "/screens/v5/workout.webp",
    alt: "Capt'n Live-Workout mit Bankdrücken, Satz-Tabelle, RIR, Vernier-Gewichtsregler und Pausen-Timer",
    highlights: [
      {
        title: "Präzisions-Skala & Scheibenrechner",
        text: "Feine Gewichts- und Wiederholungsregler plus integrierter Langhantel-Scheibenrechner.",
      },
      {
        title: "Pausen-Timer & Live Activity",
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
    title: "Kalorien und Makros in Sekunden erfasst.",
    description:
      "Schreib einfach, was du gegessen hast, fotografier deinen Teller oder scann den Barcode. Dein Tagesbudget reagiert automatisch darauf, ob heute ein Trainingstag oder Ruhetag ist.",
    tone: "var(--nutrition-ink)",
    aura: "radial-gradient(64% 72% at 22% 18%, rgba(46, 162, 102, 0.28), transparent 72%), radial-gradient(54% 66% at 84% 24%, rgba(36, 146, 114, 0.20), transparent 72%), radial-gradient(44% 52% at 26% 78%, rgba(27, 130, 201, 0.12), transparent 70%)",
    src: "/screens/v5/ernaehrung.webp",
    alt: "Capt'n Ernährungs-Tab mit 240-Grad-Kalorien-Chronograph, Makros, Wasser-Tracker und Mahlzeiten-Leiste",
    highlights: [
      {
        title: "Text, Foto oder Barcode mit einem Tipp",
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
    id: "zyklus",
    label: "Zyklus",
    kicker: "Zyklus-Studio",
    title: "Zyklus, Training und Ernährung greifen endlich ineinander.",
    description:
      "Kein isolierter Periodenkalender: Capt'n kombiniert ehrliche Empirical-Bayes-Prognosen und Sensiplan-Tiefe direkt mit Trainings-Autoregulation, Luteal-Ernährung, Face-ID-Schutz und A4-PDF-Arztbericht.",
    tone: "var(--cycle-rose)",
    aura: "radial-gradient(64% 72% at 22% 18%, rgba(184, 74, 98, 0.25), transparent 72%), radial-gradient(54% 66% at 84% 24%, rgba(109, 82, 184, 0.21), transparent 72%), radial-gradient(44% 52% at 26% 78%, rgba(8, 157, 133, 0.13), transparent 70%)",
    src: "/screens/v5/zyklus.webp",
    alt: "Capt'n Zyklus-Studio mit Zyklusring, Phasen-Legende, Blutungs-Log und Regenerationshinweis bei starker Blutung",
    highlights: [
      {
        title: "Empirical Bayes & Sensiplan-Temperaturkurve",
        text: "Realistische Zyklusfenster mit SkipTrack-Ausreißererkennung, Vollzyklus-Chart samt Hilfslinie, Störfaktoren, Bluetooth-Thermometer und lokalem LH-Scan.",
      },
      {
        title: "Trainings-Autoregulation & Luteal-Puffer",
        text: "Passt Belastung an reale Symptome statt starrer Phasen-Mythen an, ordnet Wassereinlagerungen ein und schützt nach IOC-2023-RED-S-Kriterien.",
      },
      {
        title: "Face ID, Diskret-Modus & A4-PDF-Arztbericht",
        text: "DSGVO-Art.-9-Schutz ohne Werbetracker, biometrische Sperre und ein druckfertiges 2-Seiten-PDF für die Gynäkologie.",
      },
    ],
    cta: {
      href: "/zyklus",
      label: "Zyklus-Studio & Wechsel-Guide entdecken",
    },
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.45" />
        <path
          d="M8 2.5a5.5 5.5 0 010 11V2.5z"
          fill="currentColor"
          fillOpacity="0.22"
        />
        <circle cx="8" cy="2.5" r="1.35" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "fortschritt",
    label: "Fortschritt",
    kicker: "Performance-Kompass & Zielkurs",
    title: "Sieh genau, wann du dein Ziel erreichst.",
    description:
      "Statt loser Zahlenreihen bündelt der Performance-Kompass Training, Ernährung und Zielkurs. Aus deinem realen Tempo berechnet Capt'n, wann Wunschgewicht oder Kraftziel erreicht sind.",
    tone: "var(--progress-ink)",
    aura: "radial-gradient(64% 72% at 24% 18%, rgba(199, 122, 66, 0.27), transparent 72%), radial-gradient(54% 66% at 84% 24%, rgba(158, 82, 117, 0.19), transparent 72%), radial-gradient(44% 52% at 26% 78%, rgba(181, 122, 0, 0.13), transparent 70%)",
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
    title: "Ein KI-Coach, der deine Trainingsdaten kennt.",
    description:
      "Stell Fragen zu Technik, Protein oder Regeneration – oder lass direkt deinen Plan anpassen. Der Capt'n liest dein Training, deine Makros und deine Erholung mit und handelt erst auf deinen Tipp.",
    tone: "var(--coach-ink)",
    aura: "radial-gradient(64% 72% at 24% 18%, rgba(114, 96, 206, 0.27), transparent 72%), radial-gradient(54% 66% at 84% 24%, rgba(56, 118, 204, 0.21), transparent 72%), radial-gradient(44% 52% at 26% 78%, rgba(14, 155, 140, 0.13), transparent 70%)",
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

const TAB_ITEMS: SlidingTabItem<ScreenTabId>[] = TABS.map((item) => ({
  id: item.id,
  label: item.label,
  icon: item.icon,
  tone: item.tone,
}));

type SecondaryMode = "primary" | "secondary";

export default function AppExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondaryMode, setSecondaryMode] = useState<SecondaryMode>("primary");

  const tab = TABS[activeIndex];
  const showSecondary = secondaryMode === "secondary";
  const currentSrc = showSecondary && tab.secondaryScreen ? tab.secondaryScreen.src : tab.src;
  const currentAlt = showSecondary && tab.secondaryScreen ? tab.secondaryScreen.alt : tab.alt;

  function selectTab(idx: number) {
    setActiveIndex(idx);
    setSecondaryMode("primary");
  }

  function selectTabById(id: ScreenTabId) {
    const idx = TABS.findIndex((t) => t.id === id);
    if (idx !== -1) {
      selectTab(idx);
    }
  }

  function step(delta: number) {
    setActiveIndex((prev) => (prev + delta + TABS.length) % TABS.length);
    setSecondaryMode("primary");
  }

  return (
    <div className="mt-12 md:mt-14">
      {/* Ebene 3: Schwebende Liquid-Glass-Tab-Leiste mit Apple-Spring-Sliding-Pill */}
      <div className="flex justify-center">
        <SlidingTabs
          items={TAB_ITEMS}
          value={tab.id}
          onChange={selectTabById}
          ariaLabel="App-Bereiche entdecken"
          variant="glass"
          idPrefix="explorer"
        />
      </div>

      {/* Hauptbühne: Links echtes iPhone auf adaptiver Aura, rechts skulpturale Info-Karte */}
      <div
        id={`explorer-panel-${tab.id}`}
        role="tabpanel"
        aria-labelledby={`explorer-tab-${tab.id}`}
        className="mt-8"
      >
        <SpecularSurface className="card relative overflow-hidden p-6 sm:p-10 lg:p-12">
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
                <div className="mb-5 flex justify-center">
                  <SlidingTabs<SecondaryMode>
                    items={[
                      { id: "primary", label: tab.secondaryScreen.primaryLabel },
                      { id: "secondary", label: tab.secondaryScreen.secondaryLabel },
                    ]}
                    value={secondaryMode}
                    onChange={setSecondaryMode}
                    ariaLabel="Fortschritt-Ansicht wechseln"
                    variant="well"
                    idPrefix="fortschritt-sub"
                  />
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

              {tab.cta && (
                <div className="mt-6">
                  <Link
                    href={tab.cta.href}
                    className="inline-flex items-center gap-2 text-[14.5px] font-semibold transition-opacity hover:opacity-80"
                    style={{ color: tab.tone }}
                  >
                    <span>{tab.cta.label}</span>
                    <Arrow size={15} />
                  </Link>
                </div>
              )}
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
                    className="h-1.5 rounded-full transition-[width,background-color] duration-300"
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
        </SpecularSurface>
      </div>
    </div>
  );
}
