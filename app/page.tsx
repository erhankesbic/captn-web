import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import AppExplorer from "@/components/AppExplorer";
import DuoShowcase from "@/components/DuoShowcase";
import WatchShowcase from "@/components/WatchShowcase";
import {
  AppStoreButton,
  Arrow,
  CaptainSculpture,
  ChevronDown,
  Kicker,
  PhoneFrame,
} from "@/components/ui";
import { APP_STORE_URL, SUPPORT_EMAIL } from "@/lib/site";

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

const CAPTURE_PATHS = [
  {
    badge: "Text-KI",
    title: "Einfach aufschreiben",
    example: "„200 g Hähnchenbrust, 150 g Reis, Brokkoli“",
    text: "Capt'n erkennt Lebensmittel und Portionen automatisch und rechnet Kalorien samt Makros aus.",
  },
  {
    badge: "Foto-Analyse",
    title: "Teller fotografieren",
    example: "Ein Foto genügt",
    text: "Ideal unterwegs oder im Restaurant: Zutaten werden erkannt, geschätzt und bleiben vor dem Speichern anpassbar.",
  },
  {
    badge: "Barcode-Scan",
    title: "Scannen & fertig",
    example: "Open Food Facts & USDA",
    text: "Verpackte Produkte in einer Sekunde erfassen – mit exakten Nährwerten direkt aus offenen Datenbanken.",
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
        {/* ══════════════════ 1. HERO (Editorial Spatial Glass) ══════════════════ */}
        <section className="hero-aura relative overflow-x-clip px-[var(--gutter)] pb-20 pt-28 md:px-8 md:pb-28 md:pt-36">
          <div className="wrap grid items-center gap-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12">
            {/* Linke Spalte: Ruhige Editorial-Typografie */}
            <div className="text-center lg:text-left">
              <Kicker>iOS 26 Liquid Glass · iPhone, iPhone Duo &amp; Apple Watch</Kicker>

              <h1 className="display-tight mt-5 text-[clamp(2.75rem,8.5vw,4.65rem)] text-[var(--ink)]">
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
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ink)]" aria-hidden="true" />
                  Kostenlos starten
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--nutrition-ink)]" aria-hidden="true" />
                  7 Tage gratis im Jahresabo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--coach-ink)]" aria-hidden="true" />
                  DSGVO-konform
                </span>
              </div>
            </div>

            {/* Rechte Spalte: 3 echte App-Screens im räumlichen Titanium-Arrangement */}
            <div className="relative mx-auto flex w-full max-w-[548px] items-center justify-center px-3 pb-6 pt-2 sm:px-6 lg:px-2 lg:pt-4">
              {/* Weiches Mineral-Licht unter den Geräten */}
              <div
                className="pointer-events-none absolute inset-x-8 inset-y-12 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(8, 157, 133, 0.16), rgba(78, 95, 209, 0.08) 60%, transparent 100%)",
                }}
                aria-hidden="true"
              />

              {/* Linkes Begleitgerät: Live-Workout */}
              <div className="pointer-events-none absolute left-2 top-12 z-0 hidden -rotate-[5.5deg] opacity-[0.94] transition-transform duration-500 sm:block lg:left-0">
                <PhoneFrame
                  src="/screens/v5/workout.webp"
                  alt="Capt'n Live-Workout mit Satz-Tracking und Pausen-Timer"
                  width={202}
                />
              </div>

              {/* Rechtes Begleitgerät: Ernährung */}
              <div className="pointer-events-none absolute right-2 top-12 z-0 hidden rotate-[5.5deg] opacity-[0.94] transition-transform duration-500 sm:block lg:right-0">
                <PhoneFrame
                  src="/screens/v5/ernaehrung.webp"
                  alt="Capt'n Ernährung mit 240-Grad-Kalorien-Chronograph und Makros"
                  width={202}
                />
              </div>

              {/* Hauptgerät vorn: Heute-Briefing */}
              <div className="float-gentle relative z-10">
                <PhoneFrame
                  src="/screens/v5/heute.webp"
                  alt="Capt'n Heute-Bildschirm mit Trainings-Briefing, Muskelkarte und Wochen-Check-in"
                  width={266}
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════ 2. INTERAKTIVER APP-ÜBERBLICK ══════════════════ */}
        <section
          id="ueberblick"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="ueberblick-heading"
        >
          <div className="wrap">
            <SectionHead
              kicker="App-Überblick"
              title={<span id="ueberblick-heading">Sechs Bereiche. Ein klares System.</span>}
              lead="Klick dich durch die originalen Ansichten der App – von deinem Morgen-Briefing bis zum KI-Coach."
            />
            <AppExplorer />
          </div>
        </section>

        {/* ══════════════════ 3. IPHONE DUO SHOWCASE ══════════════════ */}
        <section
          id="duo"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="duo-heading"
        >
          <div className="wrap">
            <SectionHead
              kicker="iPhone Duo · Split-View"
              title={<span id="duo-heading">Aufgeklappt doppelt so klar.</span>}
              lead="Jede Ansicht von Capt'n ist nativ für das aufgeklappte iPhone Duo entworfen – exakt am Falz geteilt, zweispaltig und ohne überflüssiges Scrollen."
            />
            <DuoShowcase />
          </div>
        </section>

        {/* ══════════════════ 4. ASYMMETRIC BENTO ARCHITECTURE ══════════════════ */}
        <section
          id="system"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="system-heading"
        >
          <div className="wrap">
            <SectionHead
              kicker="Präzision im Detail"
              title={
                <span id="system-heading">
                  Durchdacht bis ins kleinste Instrument.
                </span>
              }
              lead="Keine überladenen Menüs, keine widersprüchlichen Tracker – jedes Werkzeug ist auf schnelles Erfassen in Sekunden ausgelegt."
            />

            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              {/* Bento 1 (7 Spalten): Muskel-Erholung & Anatomiekarte */}
              <article className="card grid items-center gap-8 overflow-hidden p-7 sm:p-9 lg:col-span-7 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <Kicker tone="var(--nutrition-ink)">Muskel-Erholung</Kicker>
                  <h3 className="display mt-4 text-[clamp(1.6rem,2.8vw,2.15rem)] text-[var(--ink)]">
                    Trainiere, wenn dein Körper bereit ist.
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--ink-2)]">
                    Die Anatomiekarte berechnet aus absolvierten Sätzen, Intensität (RIR) und
                    Pausenzeit, wie weit jede deiner 15 Muskelgruppen regeneriert ist – inklusive
                    Wochenvolumen auf Vorder- und Rückseite.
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
              </article>

              {/* Bento 2 (5 Spalten): Profil, Körper & Vernier-Trend */}
              <article className="card flex flex-col justify-between overflow-hidden p-7 sm:p-9 lg:col-span-5">
                <div>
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
              </article>

              {/* Bento 3 (5 Spalten): 3D Liquid Glass Capt'n & Prinzipien */}
              <article
                className="card-tinted flex flex-col justify-between p-7 sm:p-9 lg:col-span-5"
                style={{ "--tone": "var(--accent-ink)" } as React.CSSProperties}
              >
                <div>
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
              </article>

              {/* Bento 4 (7 Spalten): Ernährung — 3 Erfassungswege */}
              <article className="card flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                <div>
                  <Kicker tone="var(--nutrition-ink)">Ernährung in 5 Sekunden</Kicker>
                  <h3 className="display mt-4 text-[clamp(1.6rem,2.8vw,2.15rem)] text-[var(--ink)]">
                    So erfassen, wie es gerade passt.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
                    Kein mühsames Suchen einzelner Zutaten nach jedem Essen. Wähl je nach Situation
                    den schnellsten Weg – alles landet sauber in deinem Tagesbudget.
                  </p>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {CAPTURE_PATHS.map((p) => (
                    <div key={p.badge} className="well flex flex-col justify-between p-4">
                      <div>
                        <span className="instrument-label text-[var(--nutrition-ink)]">
                          {p.badge}
                        </span>
                        <h4 className="mt-2 text-[15px] font-semibold text-[var(--ink)]">
                          {p.title}
                        </h4>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-2)]">
                          {p.text}
                        </p>
                      </div>
                      <p className="mt-4 border-t border-[var(--hairline)] pt-2.5 text-[12px] font-medium text-[var(--ink-3)]">
                        {p.example}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[13px] text-[var(--ink-3)]">
                  Inklusive dynamischem Budget für Trainings- &amp; Ruhetage, Wasser-Tracker und
                  KI-Wochenplänen mit Rezepten.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ══════════════════ 5. APPLE WATCH & HEALTH (Smoked Dark Stage) ══════════════════ */}
        <section
          id="watch"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="watch-heading"
        >
          <div className="wrap">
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
                  Sätze per Digital Crown einstellen, Pausen-Chronograph verfolgen und RIR mit einem
                  Tipp bewerten – im abgestimmten watchOS-26-Design, während das iPhone in der
                  Tasche bleibt.
                </p>
              </div>

              <WatchShowcase />

              <div className="mt-14 grid gap-4 md:grid-cols-3">
                {WATCH_CAPABILITIES.map((cap, idx) => (
                  <div key={cap.title} className="dark-stage-card p-6">
                    <span className="instrument-label text-[#28E8C4]">0{idx + 1}</span>
                    <h3 className="mt-2.5 text-[16px] font-semibold text-white">{cap.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-white/68">{cap.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════ 6. PREISE ══════════════════ */}
        <section
          id="preise"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="preise-heading"
        >
          <div className="wrap">
            <SectionHead
              kicker="Preise"
              title={<span id="preise-heading">Kostenlos starten. Fair skalieren.</span>}
              lead="Alle Kernfunktionen sind dauerhaft frei. Basic und Premium erweitern KI-Kontingente, Foto-Analysen und Planlaufzeit."
            />
            <Pricing />
          </div>
        </section>

        {/* ══════════════════ 7. FAQ ══════════════════ */}
        <section
          id="faq"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="faq-heading"
        >
          <div className="wrap max-w-3xl">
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
          </div>
        </section>

        {/* ══════════════════ 8. ABSCHLUSS-CTA ══════════════════ */}
        <section className="section border-t border-[var(--hairline)]">
          <div className="wrap">
            <div
              className="card-tinted relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20"
              style={{ "--tone": "var(--accent-ink)" } as React.CSSProperties}
            >
              <div className="relative mx-auto flex max-w-xl flex-col items-center">
                <div className="liquid-glass mb-7 flex h-28 w-28 items-center justify-center rounded-[30px] p-4 sm:h-32 sm:w-32">
                  <CaptainSculpture size={98} />
                </div>

                <h2 className="display-tight text-[clamp(2.1rem,5vw,3.4rem)] text-[var(--ink)]">
                  Bereit für deinen Kurs?
                  <span className="block text-[var(--accent-ink)]">
                    Dein Capt&apos;n wartet an Bord.
                  </span>
                </h2>

                <p className="lead mt-4 max-w-md">
                  In wenigen Minuten eingerichtet – kostenlos testen und direkt mit deiner ersten
                  Einheit starten.
                </p>

                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                  <AppStoreButton label="Kostenlos im App Store" />
                </div>

                <p className="mt-6 text-[13px] text-[var(--ink-3)]">
                  Für iPhone, iPhone Duo &amp; Apple Watch · ab iOS 26 ·{" "}
                  <a
                    className="underline underline-offset-2 transition-colors hover:text-[var(--ink)]"
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Bewertungen im App Store
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
