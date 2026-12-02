import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import AppExplorer from "@/components/AppExplorer";
import DuoShowcase from "@/components/DuoShowcase";
import WatchShowcase from "@/components/WatchShowcase";
import NutritionInstrument from "@/components/NutritionInstrument";
import LiquidGlassCanvas from "@/components/LiquidGlassCanvas";
import { HeroStage, ScrollReveal, SpecularSurface } from "@/components/LiquidMotion";
import {
  AppStoreButton,
  Arrow,
  CaptainSculpture,
  ChevronDown,
  Kicker,
  PhoneFrame,
} from "@/components/ui";
import { APP_STORE_URL, SUPPORT_EMAIL } from "@/lib/site";

const TRUST_PILLARS: { title: string; detail: string; icon: ReactNode }[] = [
  {
    title: "iOS 26 Liquid Glass",
    detail: "Nativ für iPhone & iPhone Duo entwickelt",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="3.25" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5.5 5.5h5M5.5 8h3.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "120 Hz ProMotion",
    detail: "Flüssige Gesten & taktile Präzisions-Instrumente",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.5 10.75A5.75 5.75 0 1113.5 10.75M8 8l2.6-2.6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="1.15" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Apple Health & Watch",
    detail: "Zwei-Wege-Sync, Live Activities & Widgets",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="4.25" y="3.25" width="7.5" height="9.5" rx="2.4" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M6.25 1.75h3.5M6.25 14.25h3.5M6.3 8.15l1.1 1.15 2.3-2.55"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "DSGVO · Made in Germany",
    detail: "Ohne Werbung, ohne ungefragtes Tracking",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2L3.25 3.9v3.8c0 3.05 2.02 5.45 4.75 6.3 2.73-.85 4.75-3.25 4.75-6.3V3.9L8 2z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M6.1 8.15l1.3 1.3 2.5-2.7"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const WATCH_CAPABILITIES = [
  {
    title: "Apple Health Zwei-Wege-Sync",
    text: "Liest Schritte, aktive Kalorien, Schlaf, Ruhepuls und HRV für deine Trainingsbereitschaft – und schreibt Workouts sowie Gewicht automatisch zurück.",
  },
  {
    title: "Live Activities & Dynamic Island",
    text: "Laufender Pausen-Chronograph und aktueller Satz bleiben auf dem Sperrbildschirm und in der Dynamic Island sichtbar, ohne die App erneut zu öffnen.",
  },
  {
    title: "Liquid-Glass-Widgets",
    text: "Nächstes Workout, Tages-Dashboard und deine aktuelle Streak direkt auf dem Homescreen und als Apple-Watch-Komplikation.",
  },
];

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Was unterscheidet Capt'n von normalen Fitness- und Kalorien-Apps?",
    a: "Bei Capt'n greifen Trainingsplan, Live-Workout, Ernährung und Erholung direkt ineinander. Dein Kalorienbudget reagiert auf Trainingstage, dein Plan berücksichtigt Muskel-Erholung und Beschwerden, und Änderungen übernimmst du im Coach-Chat mit einem Tipp – statt in drei getrennten Apps alles doppelt zu pflegen.",
  },
  {
    q: "Auf welchen Geräten läuft Capt'n?",
    a: "Auf dem iPhone ab iOS 26 – gestaltet im neuen Liquid-Glass-Design, inklusive nativem Split-View-Layout für das aufgeklappte iPhone Duo – sowie mit eigener App für die Apple Watch (ab watchOS 10), Homescreen-Widgets und Live Activities. Die App gibt es vollständig auf Deutsch und Englisch.",
  },
  {
    q: "Was kostet Capt'n und wie funktioniert die Testwoche?",
    a: "Laden und alle Kernfunktionen sind dauerhaft kostenlos. Basic kostet 4,99 € im Monat oder 44,99 € im Jahr, Premium 7,99 € im Monat oder 69,99 € im Jahr. Beide Jahresabos beinhalten 7 Tage kostenloses Testen für Neukunden.",
  },
  {
    q: "Wie kündige ich ein Abo?",
    a: "Abrechnung und Kündigung laufen vollständig transparent über Apple: iPhone-Einstellungen › dein Name › Abonnements › Capt'n. Du kannst jederzeit kündigen; dein Zugriff bleibt bis zum Ende des bezahlten Zeitraums aktiv.",
  },
  {
    q: "Berücksichtigt Capt'n Beschwerden oder Verletzungen?",
    a: "Ja, beim Erstellen und Anpassen des Plans schließt Capt'n ungeeignete Übungen aus und schlägt schonende Alternativen vor. Capt'n stellt jedoch keine medizinischen Diagnosen und ersetzt keine ärztliche oder physiotherapeutische Behandlung.",
  },
  {
    q: "Wie werden meine Daten geschützt?",
    a: (
      <>
        Alle Verbindungen sind TLS-verschlüsselt. Deine App-Daten liegen bei Convex; für Pläne,
        Coach und Mahlzeiten-Erkennung nutzen wir KI-Dienste von OpenAI. Apple Health ist optional,
        und Nutzungsanalyse erfolgt ausschließlich nach deiner ausdrücklichen Einwilligung. Dein
        Konto samt aller Daten löschst du jederzeit selbst unter Profil › Account löschen. Alle
        Details findest du in der{" "}
        <a
          href="/app-datenschutz"
          className="font-medium text-[var(--accent-ink)] underline underline-offset-2"
        >
          Datenschutzerklärung der App
        </a>
        .
      </>
    ),
  },
  {
    q: "Wie erreiche ich den Support?",
    a: (
      <>
        Schreib uns jederzeit direkt an{" "}
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-medium text-[var(--accent-ink)] underline underline-offset-2"
        >
          {SUPPORT_EMAIL}
        </a>
        .
      </>
    ),
  },
];

function SectionHead({
  kicker,
  title,
  lead,
  tone,
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  tone?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Kicker tone={tone}>{kicker}</Kicker>
      <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.15rem)] text-[var(--ink)]">{title}</h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* ══════════════════ 1. HERO (Elevated Editorial Spatial Glass + Three.js WebGL) ══════════════════ */}
        <section className="hero-aura relative overflow-x-clip px-[var(--gutter)] pb-14 pt-28 md:px-8 md:pb-20 md:pt-32">
          {/* Echtzeit-WebGL Liquid-Glass-Kaustiken & physische Glas-Skulpturen (0% GPU off-screen) */}
          <LiquidGlassCanvas
            variant="hero"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          <div className="wrap relative z-10 grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
            {/* Linke Spalte: Ruhige Editorial-Typografie */}
            <div className="min-w-0 text-center lg:text-left">
              <Kicker className="!gap-1.5 !px-2.5 !text-[10.5px] !tracking-[-0.015em] sm:!gap-[7px] sm:!px-[13px] sm:!text-[12px] sm:!tracking-[-0.005em]">
                iOS 26 Liquid Glass · iPhone, iPhone Duo &amp; Apple Watch
              </Kicker>

              <h1 className="display-tight mt-5 text-[clamp(2.85rem,7.8vw,4.75rem)] text-[var(--ink)]">
                <span className="block">Dein Coach.</span>
                <span className="block text-[var(--accent-ink)]">Immer an Bord.</span>
              </h1>

              <p className="lead mx-auto mt-6 max-w-xl lg:mx-0">
                Capt&apos;n plant dein Training nach Maß, begleitet jeden Satz im Gym, erfasst deine
                Ernährung in Sekunden und passt beides an, wenn dein Alltag sich ändert.
              </p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <AppStoreButton label="Kostenlos im App Store" />
                <a href="#ueberblick" className="btn btn-glass">
                  App entdecken <Arrow />
                </a>
              </div>

              {/* Ruhige Fakten-Leiste */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-3)] lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ink)]"
                    aria-hidden="true"
                  />
                  Kostenlos starten
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--nutrition-ink)]"
                    aria-hidden="true"
                  />
                  7 Tage gratis im Jahresabo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--coach-ink)]"
                    aria-hidden="true"
                  />
                  DSGVO-konform
                </span>
              </div>
            </div>

            {/* Rechte Spalte: 3 echte App-Screens im räumlichen Titanium-Arrangement + 2 Liquid-Glass-Linsen */}
            <HeroStage className="relative mx-auto flex w-full max-w-[552px] items-center justify-center px-3 pb-6 pt-2 sm:px-6 lg:px-2 lg:pb-10 lg:pt-12">
              {/* Weiches Mineral-Licht unter den Geräten */}
              <div
                className="pointer-events-none absolute inset-x-8 inset-y-12 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(8, 157, 133, 0.18), rgba(78, 95, 209, 0.1) 60%, transparent 100%)",
                }}
                aria-hidden="true"
              />

              {/* Linkes Begleitgerät: Live-Workout */}
              <div className="hero-left-layer pointer-events-none absolute left-2 top-20 z-0 hidden sm:block lg:left-0">
                <div className="-rotate-[5.5deg] opacity-[0.94]">
                  <PhoneFrame
                    src="/screens/v5/workout.webp"
                    alt="Capt'n Live-Workout mit Satz-Tracking und Pausen-Timer"
                    width={194}
                  />
                </div>
              </div>

              {/* Rechtes Begleitgerät: Ernährung */}
              <div className="hero-right-layer pointer-events-none absolute right-2 top-20 z-0 hidden sm:block lg:right-0">
                <div className="rotate-[5.5deg] opacity-[0.94]">
                  <PhoneFrame
                    src="/screens/v5/ernaehrung.webp"
                    alt="Capt'n Ernährung mit 240-Grad-Kalorien-Chronograph und Makros"
                    width={194}
                  />
                </div>
              </div>

              {/* Hauptgerät vorn: Heute-Briefing */}
              <div className="hero-center-layer relative z-10">
                <div className="float-gentle">
                  <PhoneFrame
                    src="/screens/v5/heute.webp"
                    alt="Capt'n Heute-Bildschirm mit Trainings-Briefing, Muskelkarte und Wochen-Check-in"
                    width={258}
                    priority
                  />
                </div>
              </div>

              {/* Liquid-Glass-Telemetrie-Linse 1: Oberer rechter Außenrand (über Begleitgerät, frei von Statusleiste) */}
              <div
                className="hero-lens-layer pointer-events-none absolute -right-2 -top-1.5 z-20 hidden lg:block xl:-right-8"
                aria-hidden="true"
              >
                <div className="glass-lens inline-flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                  <span className="relative flex h-2.5 w-2.5 flex-none items-center justify-center">
                    <span className="absolute inline-flex h-4 w-4 rounded-full bg-[var(--nutrition-ink)] opacity-25" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--nutrition-ink)]" />
                  </span>
                  <div className="leading-tight">
                    <p className="instrument-label text-[10px] text-[var(--ink-3)]">
                      Muskel-Erholung
                    </p>
                    <p className="metric mt-0.5 text-[13.5px] font-semibold text-[var(--ink)]">
                      15/15 bereit
                    </p>
                  </div>
                </div>
              </div>

              {/* Liquid-Glass-Telemetrie-Linse 2: Unterer linker Außenrand (frei unterhalb des linken Geräts) */}
              <div
                className="hero-lens-layer pointer-events-none absolute -bottom-1.5 -left-2 z-20 hidden lg:block xl:-left-8"
                aria-hidden="true"
              >
                <div className="glass-lens inline-flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-ink)_14%,transparent)] text-[var(--accent-ink)] ring-1 ring-[color-mix(in_srgb,var(--accent-ink)_24%,transparent)]">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M2.5 11.25L6.25 7.5l2.5 2.25L13.5 4.75M10.25 4.75h3.25V8"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <p className="instrument-label text-[10px] text-[var(--ink-3)]">
                      Bankdrücken
                    </p>
                    <p className="metric mt-0.5 flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--ink)]">
                      <span>107,5 kg × 6</span>
                      <span className="rounded-md bg-[color-mix(in_srgb,var(--gold-ink)_16%,transparent)] px-1.5 py-0.5 text-[10px] font-bold tracking-[0.04em] text-[var(--gold-ink)]">
                        PR
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </HeroStage>
          </div>
        </section>

        {/* ══════════════════ ARCHITEKTUR-VERTRAUENSLEISTE (4-Spalten-Band direkt unter dem Hero) ══════════════════ */}
        <section
          aria-label="Plattform & Architektur"
          className="relative z-10 border-t border-[var(--hairline)] bg-[color-mix(in_srgb,var(--surface)_62%,var(--canvas))] px-[var(--gutter)] md:px-8"
        >
          <div className="wrap grid grid-cols-1 divide-y divide-[var(--hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {TRUST_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`flex items-start gap-3.5 py-5 sm:px-5 sm:py-6 lg:px-6 ${
                  idx === 0 ? "lg:pl-0" : ""
                } ${idx === TRUST_PILLARS.length - 1 ? "lg:pr-0" : ""}`}
              >
                <span
                  className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-ink)_10%,var(--surface))] text-[var(--accent-ink)] ring-1 ring-[color-mix(in_srgb,var(--accent-ink)_16%,transparent)]"
                  aria-hidden="true"
                >
                  {pillar.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                    {pillar.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-[var(--ink-2)]">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════ 2. INTERAKTIVER APP-ÜBERBLICK (Light Alabaster) ══════════════════ */}
        <section
          id="ueberblick"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="ueberblick-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <SectionHead
                kicker="App-Überblick"
                title={<span id="ueberblick-heading">Sechs Bereiche. Ein klares System.</span>}
                lead="Klick dich durch die originalen Ansichten der App – von deinem Morgen-Briefing bis zum KI-Coach."
              />
              <AppExplorer />
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 3. IPHONE DUO SHOWCASE (DARK SMOKED-GLASS STAGE #1) ══════════════════ */}
        <section
          id="duo"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="duo-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <DuoShowcase />
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 4. ASYMMETRIC BENTO ARCHITECTURE (Light Alabaster Subtle) ══════════════════ */}
        <section
          id="system"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="system-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <SectionHead
                kicker="Präzision im Detail"
                title={
                  <span id="system-heading">
                    Durchdacht bis ins kleinste Instrument.
                  </span>
                }
                lead="Keine überladenen Menüs, keine widersprüchlichen Tracker – jedes Werkzeug ist auf schnelles Erfassen in Sekunden ausgelegt."
              />
            </ScrollReveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              {/* Bento 1 (7 Spalten): Muskel-Erholung & Anatomiekarte */}
              <ScrollReveal className="flex min-w-0 lg:col-span-7" delayMs={0}>
                <article className="flex min-w-0 flex-1">
                  <SpecularSurface className="card grid min-w-0 flex-1 items-center gap-8 overflow-hidden p-7 sm:p-9 lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="min-w-0">
                      <Kicker tone="var(--nutrition-ink)">Muskel-Erholung</Kicker>
                      <h3 className="display mt-4 text-[clamp(1.6rem,2.8vw,2.15rem)] text-[var(--ink)]">
                        Trainiere, wenn dein Körper bereit ist.
                      </h3>
                      <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        Die Anatomiekarte berechnet aus absolvierten Sätzen, Intensität (RIR) und
                        Pausenzeit, wie weit jede deiner 15 Muskelgruppen regeneriert ist –
                        inklusive Wochenvolumen auf Vorder- und Rückseite.
                      </p>
                      <div className="well mt-6 grid grid-cols-2 gap-3 p-3.5">
                        <div>
                          <span className="instrument-label text-[var(--ink-3)]">Bereitschaft</span>
                          <p className="metric mt-1 text-xl font-semibold text-[var(--nutrition-ink)]">
                            15 / 15
                          </p>
                          <span className="text-xs text-[var(--ink-3)]">Muskelgruppen erfasst</span>
                        </div>
                        <div>
                          <span className="instrument-label text-[var(--ink-3)]">Steuerung</span>
                          <p className="metric mt-1 text-xl font-semibold text-[var(--ink)]">
                            Vorder &amp; Rück
                          </p>
                          <span className="text-xs text-[var(--ink-3)]">Erholung &amp; Volumen</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 -mb-20 flex justify-center lg:mt-0 lg:-mb-24 lg:self-end">
                      <PhoneFrame
                        src="/screens/v5/erholung.webp"
                        alt="Capt'n Muskel-Erholungskarte mit 15 von 15 bereiten Muskelgruppen"
                        width={244}
                      />
                    </div>
                  </SpecularSurface>
                </article>
              </ScrollReveal>

              {/* Bento 2 (5 Spalten): Profil, Körper & Vernier-Trend */}
              <ScrollReveal className="flex min-w-0 lg:col-span-5" delayMs={80}>
                <article className="flex min-w-0 flex-1">
                  <SpecularSurface className="card flex min-w-0 flex-1 flex-col justify-between overflow-hidden p-7 sm:p-9">
                    <div className="min-w-0">
                      <Kicker tone="var(--coach-ink)">Körper &amp; Motivation</Kicker>
                      <h3 className="display mt-4 text-[clamp(1.5rem,2.4vw,1.95rem)] text-[var(--ink)]">
                        Klarer Verlauf statt Bauchgefühl.
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        Gewichts-Skala, 14-Tage-Trend, Körperfett, BMI sowie Level, XP und Streaks –
                        ruhig aufbereitet für langfristige Konstanz.
                      </p>
                    </div>

                    <div className="mt-7 -mb-16 flex justify-center sm:-mb-20">
                      <PhoneFrame
                        src="/screens/v5/profil.webp"
                        alt="Capt'n Profil mit Level 9, Gewichts-Skala und 14-Tage-Trend"
                        width={240}
                      />
                    </div>
                  </SpecularSurface>
                </article>
              </ScrollReveal>

              {/* Bento 3 (5 Spalten): 3D Liquid Glass Capt'n & Prinzipien */}
              <ScrollReveal className="flex min-w-0 lg:col-span-5" delayMs={120}>
                <article className="flex min-w-0 flex-1">
                  <SpecularSurface
                    className="card-tinted flex min-w-0 flex-1 flex-col justify-between p-7 sm:p-9"
                    style={{ "--tone": "var(--accent-ink)" } as CSSProperties}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center justify-between gap-4">
                        <Kicker tone="var(--accent-ink)">Dein KI-Coach</Kicker>
                        <div className="liquid-glass-subtle flex h-16 w-16 items-center justify-center rounded-[20px] p-2">
                          <CaptainSculpture size={48} />
                        </div>
                      </div>

                      <h3 className="display mt-5 text-[clamp(1.5rem,2.4vw,1.95rem)] text-[var(--ink)]">
                        Empfehlungen, die du kontrollierst.
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        Der Capt&apos;n kennt deinen Verlauf, schlägt aber nie blind vor – jede
                        Änderung übernimmst du bewusst mit einem Tipp.
                      </p>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      {[
                        {
                          label: "Beschwerden-sicher",
                          sub: "Knie, Schulter oder Rücken werden im Plan automatisch geschont.",
                        },
                        {
                          label: "Jederzeit rückgängig",
                          sub: "Transparente Historie aller KI-Anpassungen im Logbuch.",
                        },
                        {
                          label: "Sonntags-Check-in",
                          sub: "Wöchentlicher Rückblick auf Training, Ernährung & Körper.",
                        },
                      ].map((item) => (
                        <div key={item.label} className="well px-4 py-3">
                          <p className="text-[14px] font-semibold text-[var(--ink)]">{item.label}</p>
                          <p className="mt-0.5 text-[13px] text-[var(--ink-2)]">{item.sub}</p>
                        </div>
                      ))}
                    </div>
                  </SpecularSurface>
                </article>
              </ScrollReveal>

              {/* Bento 4 (7 Spalten): Interaktives 240°-Ernährungs-Präzisionsinstrument */}
              <ScrollReveal className="h-full min-w-0 lg:col-span-7" delayMs={180}>
                <NutritionInstrument className="min-w-0" />
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════════════ 5. APPLE WATCH & HEALTH (DARK SMOKED-GLASS STAGE #2) ══════════════════ */}
        <section
          id="watch"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="watch-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <div className="dark-stage overflow-hidden px-6 py-14 sm:px-10 sm:py-16 md:px-14 md:py-20">
                <div className="mx-auto max-w-2xl text-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#28E8C4] ring-1 ring-white/15">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#28E8C4]" aria-hidden="true" />
                    Apple Watch · Apple Health · Widgets
                  </span>
                  <h2
                    id="watch-heading"
                    className="display mt-5 text-[clamp(2rem,4.4vw,3.15rem)] text-white"
                  >
                    Auch am Handgelenk präzise.
                  </h2>
                  <p className="mt-4 text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-white/72">
                    Sätze per Digital Crown einstellen, Pausen-Chronograph verfolgen und RIR mit
                    einem Tipp bewerten – im abgestimmten watchOS-26-Design, während das iPhone in
                    der Tasche bleibt.
                  </p>
                </div>

                <WatchShowcase />

                <div className="mt-14 grid gap-4 md:grid-cols-3">
                  {WATCH_CAPABILITIES.map((cap, idx) => (
                    <SpecularSurface key={cap.title} className="dark-stage-card p-6">
                      <span className="instrument-label text-[#28E8C4]">0{idx + 1}</span>
                      <h3 className="mt-2.5 text-[16px] font-semibold text-white">{cap.title}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-white/68">{cap.text}</p>
                    </SpecularSurface>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 6. PREISE (Light Alabaster Subtle) ══════════════════ */}
        <section
          id="preise"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="preise-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <SectionHead
                kicker="Preise"
                title={<span id="preise-heading">Kostenlos starten. Fair skalieren.</span>}
                lead="Alle Kernfunktionen sind dauerhaft frei. Basic und Premium erweitern KI-Kontingente, Foto-Analysen und Planlaufzeit."
              />
              <Pricing />
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 7. FAQ (Light Alabaster) ══════════════════ */}
        <section
          id="faq"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="faq-heading"
        >
          <div className="wrap max-w-3xl">
            <ScrollReveal>
              <SectionHead
                kicker="FAQ"
                title={<span id="faq-heading">Häufige Fragen</span>}
                lead="Kurz und ehrlich beantwortet – zu Plattform, Abo, Gesundheit und Datenschutz."
              />

              <div className="card mt-12 divide-y divide-[var(--hairline)] overflow-hidden">
                {FAQ.map((item) => (
                  <details key={item.q} className="faq group">
                    <summary className="flex min-h-[68px] items-center justify-between gap-4 px-6 py-4 text-left text-[15.5px] font-semibold text-[var(--ink)] sm:px-8">
                      <span>{item.q}</span>
                      <span className="chevron flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[var(--well)] text-[var(--ink-2)]">
                        <ChevronDown size={16} />
                      </span>
                    </summary>
                    <div className="px-6 pb-6 text-[15px] leading-relaxed text-[var(--ink-2)] sm:px-8">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 8. ABSCHLUSS-CTA (DARK SMOKED-GLASS FINALE STAGE #3) ══════════════════ */}
        <section className="section border-t border-[var(--hairline)]">
          <div className="wrap">
            <ScrollReveal>
              <div className="dark-stage-cta relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-24">
                {/* Ebene 0: Live Three.js WebGL Aurora-Kaustiken & physischer Liquid-Glass-Halo */}
                <LiquidGlassCanvas
                  variant="finale"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                />

                {/* Ebene 1: Skulpturale Apple-Keynote-Glasbänder im Screen-Blend + sanfte Vignette */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <Image
                    src="/visuals/liquid-glass-studio.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1200px) 100vw, 1160px"
                    className="object-cover object-center opacity-[0.42] mix-blend-screen"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(62% 56% at 50% 48%, rgba(9, 11, 15, 0.22) 0%, rgba(9, 11, 15, 0.56) 72%, rgba(9, 11, 15, 0.88) 100%)",
                    }}
                  />
                </div>

                {/* Ebene 2: Zentriertes 3D-Liquid-Glass-Captain-Medaillon & Finale-CTA */}
                <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
                  <div className="relative mb-8">
                    <div
                      className="pointer-events-none absolute -inset-6 rounded-full blur-2xl"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(40, 232, 196, 0.34) 0%, rgba(51, 122, 204, 0.2) 50%, transparent 74%)",
                      }}
                      aria-hidden="true"
                    />
                    <div className="liquid-glass-dark relative flex h-28 w-28 items-center justify-center rounded-[30px] p-3.5 sm:h-32 sm:w-32">
                      <Image
                        src="/brand/captain-sculpture-dark.webp"
                        alt="Capt'n 3D-Liquid-Glass-Figur"
                        width={640}
                        height={560}
                        sizes="128px"
                        className="h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(40,232,196,0.34)]"
                      />
                    </div>
                  </div>

                  <h2 className="display-tight text-[clamp(2.2rem,5.2vw,3.55rem)] text-white">
                    Bereit für deinen Kurs?
                    <span className="mt-1 block text-[#28E8C4]">
                      Dein Capt&apos;n wartet an Bord.
                    </span>
                  </h2>

                  <p className="mt-4 max-w-md text-[clamp(1.02rem,1.3vw,1.15rem)] leading-relaxed text-white/74">
                    In wenigen Minuten eingerichtet – kostenlos testen und direkt mit deiner ersten
                    Einheit starten.
                  </p>

                  <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                    <AppStoreButton label="Kostenlos im App Store" />
                  </div>

                  <p className="mt-7 text-[13px] text-white/60">
                    Für iPhone ab iOS 26 · iPhone Duo · Apple Watch ·{" "}
                    <a
                      className="text-white/80 underline decoration-white/35 underline-offset-2 transition-colors hover:text-[#28E8C4]"
                      href={APP_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Bewertungen im App Store
                    </a>
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
