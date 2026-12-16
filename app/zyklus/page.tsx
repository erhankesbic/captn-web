import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { HeroStage, ScrollReveal, SpecularSurface } from "@/components/LiquidMotion";
import {
  AppStoreButton,
  Arrow,
  Check,
  ChevronDown,
  Kicker,
  PhoneFrame,
} from "@/components/ui";
import { APP_STORE_URL } from "@/lib/site";

const PAGE_TITLE = "Zyklus-Studio – Ganzheitlicher Zyklustracker mit Training & Ernährung";
const PAGE_DESCRIPTION =
  "Der Zyklustracker, der deinen ganzen Körper versteht: Zyklus, Krafttraining, Ernährung, Sensiplan-Kurve, On-Device LH-Scan, A4-PDF-Arztbericht, 40-Wochen-Schwangerschaftsbegleiter & Face ID – mit 10-Sekunden-Wechsel von Flo, Clue, Ovy, myNFP und Apple Health.";

export const metadata: Metadata = {
  title: "Zyklus-Studio",
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/zyklus" },
  openGraph: {
    title: `${PAGE_TITLE} – Capt'n`,
    description: PAGE_DESCRIPTION,
    type: "website",
    locale: "de_DE",
    siteName: "Capt'n",
    url: "/zyklus",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} – Capt'n`,
    description: PAGE_DESCRIPTION,
  },
};

const TRUST_PILLARS: { title: string; detail: string; tone: string; icon: ReactNode }[] = [
  {
    title: "10-Sekunden-Import",
    detail: "Flo, Clue, Ovy, myNFP, CSV & bis zu 5 Jahre Apple Health",
    tone: "var(--cycle-rose)",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2.25v7.5M5.25 7L8 9.75 10.75 7M3 12.75h10"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Zyklus × Training × Ernährung",
    detail: "Eine ruhige App statt drei widersprüchlicher Tracker",
    tone: "var(--accent-ink)",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M8 2.5a5.5 5.5 0 010 11V2.5z" fill="currentColor" fillOpacity="0.2" />
      </svg>
    ),
  },
  {
    title: "Sensiplan, BLE & LH-Scan",
    detail: "Vollzyklus-Kurve, Bluetooth-Thermometer & lokaler Streifen-Scan",
    tone: "var(--cycle-plum)",
    icon: (
      <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.25 11.25L5.5 8.5l2.5 1.75 3-4.75 2.75 1.25"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M2.25 7.25h11.5" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 2" opacity="0.65" />
      </svg>
    ),
  },
  {
    title: "DSGVO Art. 9 · Face ID",
    detail: "Entwickelt in Deutschland · 0 Werbetracker für Zyklusdaten",
    tone: "var(--accent-ink)",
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

type ComparisonStatus = "yes" | "partial" | "no" | "info";

type ComparisonCell = {
  status: ComparisonStatus;
  label: string;
  note?: string;
};

type ComparisonRow = {
  feature: string;
  captn: ComparisonCell;
  flo: ComparisonCell;
  clue: ComparisonCell;
  ovy: ComparisonCell;
  mynfp: ComparisonCell;
};

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Krafttraining, Muskel-Erholung & Live-Workout",
    captn: { status: "yes", label: "Voll integriert", note: "KI-Plan & Autoregulation" },
    flo: { status: "no", label: "Nein" },
    clue: { status: "no", label: "Nein" },
    ovy: { status: "no", label: "Nein" },
    mynfp: { status: "no", label: "Nein" },
  },
  {
    feature: "Ernährung, Luteal-Puffer & IOC-2023-RED-S-Schutz",
    captn: { status: "yes", label: "Voll integriert", note: "Makros, Mikros & Schutz" },
    flo: { status: "no", label: "Nein" },
    clue: { status: "no", label: "Nein" },
    ovy: { status: "no", label: "Nein" },
    mynfp: { status: "no", label: "Nein" },
  },
  {
    feature: "Sensiplan-Kurve (Hilfslinie, Störfaktoren, t/Ø/f/S/S+)",
    captn: { status: "yes", label: "Ja", note: "Wellness-Auswertung" },
    flo: { status: "partial", label: "Basis-BBT" },
    clue: { status: "partial", label: "Basis-BBT" },
    ovy: { status: "yes", label: "Symptothermal" },
    mynfp: { status: "yes", label: "Ja (NFP-Fokus)" },
  },
  {
    feature: "Bluetooth-Basalthermometer & Apple Watch Temp.",
    captn: { status: "yes", label: "BLE-Standard + Watch", note: "z. B. Ovy, Femometer, Beurer" },
    flo: { status: "partial", label: "Apple Health" },
    clue: { status: "partial", label: "Apple Health" },
    ovy: { status: "partial", label: "Ovy BLE" },
    mynfp: { status: "partial", label: "Manuell / Import" },
  },
  {
    feature: "On-Device LH-Streifen-Scan (ohne Cloud-Upload)",
    captn: { status: "yes", label: "100 % lokal", note: "T/C-Verhältnis per Kamera" },
    flo: { status: "no", label: "Manuell" },
    clue: { status: "no", label: "Manuell" },
    ovy: { status: "no", label: "Manuell" },
    mynfp: { status: "no", label: "Manuell" },
  },
  {
    feature: "40-Wochen-Schwangerschaftsbegleiter (Training + D-A-CH)",
    captn: { status: "yes", label: "SSW 1–42", note: "Training, Ernährung & Zähler" },
    flo: { status: "partial", label: "Inhalte", note: "Ohne Trainingsplan" },
    clue: { status: "partial", label: "Basis-Modus" },
    ovy: { status: "partial", label: "Basis-Modus" },
    mynfp: { status: "partial", label: "Kurven-Modus" },
  },
  {
    feature: "Druckfertiger A4-PDF-Arztbericht (Gynäkologie)",
    captn: { status: "yes", label: "2-Seiten-Vektor-PDF", note: "90-Tage-Symptome & Verlauf" },
    flo: { status: "partial", label: "Abo-Bericht" },
    clue: { status: "partial", label: "Datenexport" },
    ovy: { status: "partial", label: "Zyklus-Export" },
    mynfp: { status: "yes", label: "Kurven-PDF" },
  },
  {
    feature: "Face ID, Diskret-Modus & DSGVO Art. 9 (0 Werbe-SDKs)",
    captn: { status: "yes", label: "Ja (Made in DE)", note: "Auto-Lock & Diskret-UI" },
    flo: { status: "partial", label: "Anonym-Modus", note: "App-Sperre" },
    clue: { status: "yes", label: "DSGVO · Sperre" },
    ovy: { status: "yes", label: "DSGVO · Sperre" },
    mynfp: { status: "yes", label: "DSGVO · DE" },
  },
  {
    feature: "iOS-Widgets & eigene Apple-Watch-App (Quick-Log)",
    captn: { status: "yes", label: "Beides nativ", note: "Inkl. Diskret-Modus" },
    flo: { status: "yes", label: "Watch & Widgets" },
    clue: { status: "partial", label: "Eingeschränkt" },
    ovy: { status: "no", label: "Nein" },
    mynfp: { status: "no", label: "Nein" },
  },
  {
    feature: "Zertifiziertes Medizinprodukt zur Verhütung (SaMD)",
    captn: { status: "info", label: "Nein (Non-SaMD)", note: "Keine Verhütungs-App" },
    flo: { status: "no", label: "Nein" },
    clue: { status: "partial", label: "Clue BC (teilw.)" },
    ovy: { status: "yes", label: "Ja (CE Kl. IIa)" },
    mynfp: { status: "partial", label: "NFP-Regelwerk" },
  },
];

const SWITCH_STEPS = [
  {
    num: "01",
    title: "Exportieren – oder direkt Apple Health wählen",
    text: "Exportiere deine bisherigen Daten als JSON oder CSV in Flo, Clue, Ovy oder myNFP. Wenn du Apple Health nutzt, entfällt sogar der Export: Capt'n übernimmt bis zu 5 Jahre Historie direkt auf deinem iPhone.",
  },
  {
    num: "02",
    title: "In Capt'n importieren & Vorschau prüfen",
    text: "Aktiviere das Zyklus-Studio (optional mit Direkt-Import im Setup) oder öffne Fortschritt › Zyklus › Daten importieren. Capt'n erkennt das Format automatisch und zeigt alle gefundenen Perioden, Symptome und Temperaturen vorab an.",
  },
  {
    num: "03",
    title: "Historie & Prognosen sofort startklar",
    text: "Mit einem Tipp übernimmst du Jahre deiner Zyklusdaten ohne Verlust. Empirical Bayes und SkipTrack berechnen sofort deinen persönlichen Zyklusring, erkennen Ausreißer und verknüpfen alles mit Training & Ernährung.",
  },
];

const IMPORT_SOURCES = [
  "Flo (JSON / CSV)",
  "Clue (JSON / CSV)",
  "Ovy (CSV)",
  "myNFP (CSV)",
  "Apple Health (bis 5 Jahre)",
  "Generisches CSV",
];

const ZYKLUS_FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Kann ich meine Historie aus Flo, Clue, Ovy, myNFP oder Apple Health mitnehmen?",
    a: "Ja. Capt'n bringt einen geführten Importer für Exporte aus Flo (JSON/CSV), Clue (JSON/CSV), Ovy (CSV), myNFP (CSV) sowie generische CSV-Dateien mit – und kann zusätzlich bis zu 5 Jahre Zyklus- und Temperaturhistorie direkt aus Apple Health lesen. Vor dem Speichern siehst du immer eine klare Vorschau.",
  },
  {
    q: "Eignet sich Capt'n als Verhütungsmethode?",
    a: "Nein – hier sind wir bewusst 100 % klar. Capt'n ist kein Medizinprodukt (Non-SaMD) und keine zertifizierte Verhütungs-App. Sensiplan-Temperaturkurve, Schleim-Kürzel und LH-Streifen-Scan dienen deinem Körperverständnis, der Trainings- und Ernährungssteuerung sowie der Vorbereitung auf Arztgespräche – nicht zur Verhütung oder Bestimmung sicherer Tage. Wenn du eine zertifizierte Verhütungs-App suchst, ist z. B. eine als CE-Medizinprodukt zugelassene Lösung wie Ovy dafür vorgesehen.",
  },
  {
    q: "Muss ich mein Training in bestimmten Zyklusphasen drosseln oder pausieren?",
    a: "Nein. Aktuelle Sportwissenschaft zeigt, dass die Leistungsfähigkeit stark individuell schwankt – pauschale Verbote nach Zyklustag helfen den wenigsten Frauen. Capt'n setzt deshalb auf ehrliche Symptom-Autoregulation: Dein Plan orientiert sich an deiner tatsächlichen Energie, Schlafqualität, HRV und deinen Symptomen, statt dich pauschal in Schubladen zu stecken.",
  },
  {
    q: "Welche Bluetooth-Basalthermometer und Wearables werden unterstützt?",
    a: "Capt'n unterstützt Bluetooth-Basalthermometer mit dem offenen Bluetooth-Health-Thermometer-Standard (Service 1809) – darunter verbreitete Modelle wie Ovy Bluetooth, Femometer oder Beurer. Zusätzlich liest Capt'n auf Wunsch Handgelenkstemperaturen deiner Apple Watch (ab Series 8 / Ultra) und Basaltemperaturen direkt über Apple Health.",
  },
  {
    q: "Werden Fotos beim LH-Teststreifen-Scan in die Cloud hochgeladen?",
    a: "Nein, niemals. Die Auswertung der Kontroll- und Testlinie (T/C-Verhältnis) läuft zu 100 % lokal per CoreImage auf deinem iPhone. Das Foto verlässt weder dein Gerät noch wird es dauerhaft gespeichert – übernommen wird nur das bestätigte Testergebnis.",
  },
  {
    q: "Wie begleitet mich Capt'n während einer Schwangerschaft oder Zykluspause?",
    a: "Im Modus Schwangerschaftspause wechselt das Zyklus-Studio zum ruhigen 40-Wochen-Begleiter (SSW 1–42): Zyklusprognosen und jedes Kaloriendefizit werden automatisch pausiert. Du erhältst wöchentliche Entwicklungseinblicke, D-A-CH/ACOG-Energieorientierung (+0 / +250 / +450 kcal je Trimester), Nährstoff-Fokus (Folat, Cholin, Jod, Eisen, Calcium, Omega-3), Beckenboden- und RIR-Trainingsempfehlungen (ohne Rückenlage ab SSW 20) sowie einen ruhigen Kindsbewegungs-Zähler.",
  },
  {
    q: "Wie schützt Capt'n meine Zyklusdaten – und was kostet das Zyklus-Studio?",
    a: (
      <>
        Das Zyklus-Studio ist freiwillig (Art. 9 Abs. 2 lit. a DSGVO), lässt sich per Face ID / Touch
        ID sperren und nutzt auf Wunsch den Diskret-Modus auf Screen, Widgets, Apple Watch und in
        Mitteilungen. Zyklusdaten werden niemals an Werbe- oder Analyse-SDKs (PostHog, RevenueCat)
        übertragen; KI-Coaching mit Zykluskontext erfordert eine separate Einwilligung.
        Dein Tagebuch bleibt kostenlos. Die aktuellen Preise und den Leistungsumfang findest du im{" "}
        <Link href="/#preise" className="font-medium underline underline-offset-2">Tarifvergleich</Link>. Details findest du in der{" "}
        <Link
          href="/app-datenschutz"
          className="font-medium text-[var(--accent-ink)] underline underline-offset-2"
        >
          Datenschutzerklärung der App
        </Link>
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
      <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.1rem)] text-[var(--ink)]">{title}</h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </div>
  );
}

function StatusGlyph({ status }: { status: ComparisonStatus }) {
  if (status === "yes") {
    return (
      <span
        className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--nutrition-ink)_14%,transparent)] text-[var(--nutrition-ink)]"
        aria-hidden="true"
      >
        <Check size={11} />
      </span>
    );
  }
  if (status === "partial") {
    return (
      <span
        className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--gold-ink)_14%,transparent)] text-[11px] font-bold text-[var(--gold-ink)]"
        aria-hidden="true"
      >
        ~
      </span>
    );
  }
  if (status === "info") {
    return (
      <span
        className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--cycle-plum)_14%,transparent)] text-[11px] font-bold text-[var(--cycle-plum)]"
        aria-hidden="true"
      >
        i
      </span>
    );
  }
  return (
    <span
      className="inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[var(--well)] text-[12px] font-semibold text-[var(--ink-3)]"
      aria-hidden="true"
    >
      –
    </span>
  );
}

function ComparisonCellContent({
  cell,
  emphasize = false,
}: {
  cell: ComparisonCell;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-start gap-2">
      <StatusGlyph status={cell.status} />
      <div className="min-w-0 leading-snug">
        <p
          className={`text-[13px] ${
            emphasize ? "font-semibold text-[var(--ink)]" : "font-medium text-[var(--ink-2)]"
          }`}
        >
          {cell.label}
        </p>
        {cell.note && <p className="mt-0.5 text-[11.5px] text-[var(--ink-3)]">{cell.note}</p>}
      </div>
    </div>
  );
}

export default function ZyklusPage() {
  return (
    <>
      <Nav />
      <main>
        {/* ══════════════════ 1. HERO (Editorial Terracotta Rose × Plum Liquid Glass) ══════════════════ */}
        <section className="zyklus-hero-aura relative overflow-x-clip px-[var(--gutter)] pb-14 pt-28 md:px-8 md:pb-20 md:pt-32">
          <div className="wrap relative z-10 grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
            {/* Linke Spalte: Ruhige, ehrliche Positionierung */}
            <div className="min-w-0 text-center lg:text-left">
              <Kicker tone="var(--cycle-rose)" className="!text-[11.5px] sm:!text-[12px]">
                Zyklus-Studio · iPhone &amp; Apple Watch
              </Kicker>

              <h1 className="display-tight mt-5 text-[clamp(2.55rem,6.4vw,4.35rem)] text-[var(--ink)]">
                Der Zyklustracker, der deinen{" "}
                <span className="text-[var(--cycle-rose)]">ganzen Körper versteht.</span>
              </h1>

              <p className="lead mx-auto mt-6 max-w-xl lg:mx-0">
                Zyklus, Krafttraining, Ernährung und Erholung in einer ruhigen, werbefreien App –
                mit ehrlichen Empirical-Bayes-Prognosen, Sensiplan-Kurve, Face-ID-Schutz und
                10-Sekunden-Wechsel aus Flo, Clue, Ovy, myNFP oder Apple Health.
              </p>

              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <AppStoreButton label="Kostenlos im App Store" />
                <a href="#wechsel-guide" className="btn btn-glass">
                  Wechsel-Guide ansehen <Arrow />
                </a>
              </div>

              {/* Ruhige Fakten-Leiste */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-3)] lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--cycle-rose)]"
                    aria-hidden="true"
                  />
                  Werbefrei · DSGVO Art. 9
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--cycle-plum)]"
                    aria-hidden="true"
                  />
                  Face ID &amp; Diskret-Modus
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-ink)]"
                    aria-hidden="true"
                  />
                  10-Sekunden-Import
                </span>
              </div>
            </div>

            {/* Rechte Spalte: Echter Zyklus-Studio-Screen im Titanium-Rahmen + 2 Liquid-Glass-Linsen */}
            <HeroStage className="relative mx-auto flex w-full max-w-[480px] items-center justify-center px-4 pb-6 pt-2 sm:px-8 lg:px-4 lg:pb-8 lg:pt-8">
              <div
                className="pointer-events-none absolute inset-x-0 inset-y-4 rounded-full"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(184, 74, 98, 0.16) 0%, rgba(109, 82, 184, 0.12) 48%, rgba(8, 157, 133, 0.04) 76%, transparent 100%)",
                }}
                aria-hidden="true"
              />

              <div className="hero-center-layer relative z-10">
                <div className="float-gentle">
                  <PhoneFrame
                    src="/screens/v5/zyklus.webp"
                    alt="Capt'n Zyklus-Studio mit 4-Phasen-Zyklusring, Blutung aktiv, Phasen-Legende und Hinweis auf starke Blutung"
                    width={276}
                    priority
                  />
                </div>
              </div>

              {/* Liquid-Glass-Telemetrie-Linse 1: Oberer rechter Außenrand */}
              <div
                className="hero-lens-layer pointer-events-none absolute -right-1 top-8 z-20 hidden sm:block lg:-right-4"
                aria-hidden="true"
              >
                <div className="glass-lens inline-flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                  <span className="relative flex h-2.5 w-2.5 flex-none items-center justify-center">
                    <span className="absolute inline-flex h-4 w-4 rounded-full bg-[var(--cycle-plum)] opacity-25" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--cycle-plum)]" />
                  </span>
                  <div className="leading-tight">
                    <p className="instrument-label text-[10px] text-[var(--ink-3)]">
                      Prognose &amp; Kurve
                    </p>
                    <p className="metric mt-0.5 text-[13.5px] font-semibold text-[var(--ink)]">
                      Empirical Bayes · Sensiplan
                    </p>
                  </div>
                </div>
              </div>

              {/* Liquid-Glass-Telemetrie-Linse 2: Unterer linker Außenrand */}
              <div
                className="hero-lens-layer pointer-events-none absolute -left-1 bottom-10 z-20 hidden sm:block lg:-left-4"
                aria-hidden="true"
              >
                <div className="glass-lens inline-flex items-center gap-3 rounded-2xl px-3.5 py-2.5">
                  <span className="flex h-7 w-7 flex-none items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--cycle-rose)_14%,transparent)] text-[var(--cycle-rose)] ring-1 ring-[color-mix(in_srgb,var(--cycle-rose)_24%,transparent)]">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M8 2L3.25 3.9v3.8c0 3.05 2.02 5.45 4.75 6.3 2.73-.85 4.75-3.25 4.75-6.3V3.9L8 2z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <p className="instrument-label text-[10px] text-[var(--ink-3)]">
                      DSGVO Art. 9
                    </p>
                    <p className="metric mt-0.5 text-[13.5px] font-semibold text-[var(--ink)]">
                      Face ID · 0 Werbetracker
                    </p>
                  </div>
                </div>
              </div>
            </HeroStage>
          </div>
        </section>

        {/* ══════════════════ VERTRAUENSLEISTE (4-Spalten-Band direkt unter dem Hero) ══════════════════ */}
        <section
          aria-label="Kernvorteile Zyklus-Studio"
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
                  className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-xl"
                  style={{
                    background: `color-mix(in srgb, ${pillar.tone} 11%, var(--surface))`,
                    color: pillar.tone,
                    boxShadow: `0 0 0 1px color-mix(in srgb, ${pillar.tone} 18%, transparent)`,
                  }}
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

        {/* ══════════════════ 2. HOLISTIC ADVANTAGE BENTO (Warum Frauen wechseln) ══════════════════ */}
        <section
          id="vorteile"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="vorteile-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <SectionHead
                kicker="Warum Frauen wechseln"
                tone="var(--cycle-rose)"
                title={<span id="vorteile-heading">Mehr als rote Punkte im Kalender.</span>}
                lead="Klassische Perioden-Apps stoppen bei der Blutung. Capt'n verbindet deinen Zyklus evidenzbasiert mit Krafttraining, Ernährung, Regeneration und ärztlicher Vorbereitung."
              />
            </ScrollReveal>

            <div className="mt-14 grid gap-5 lg:grid-cols-12">
              {/* Bento 1 (7 Spalten): Training & Ernährung statt isolierter Kalender */}
              <ScrollReveal className="flex min-w-0 lg:col-span-7" delayMs={0}>
                <article className="flex min-w-0 flex-1">
                  <SpecularSurface
                    className="card-tinted flex min-w-0 flex-1 flex-col justify-between p-7 sm:p-9"
                    style={{ "--tone": "var(--cycle-rose)" } as CSSProperties}
                  >
                    <div>
                      <Kicker tone="var(--cycle-rose)">Ganzheitliche Steuerung</Kicker>
                      <h3 className="display mt-4 text-[clamp(1.6rem,2.8vw,2.2rem)] text-[var(--ink)]">
                        Training &amp; Ernährung statt isolierter Kalender.
                      </h3>
                      <p className="mt-3.5 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        Statt starrer „In Woche 3 kein schweres Training“-Mythen nutzt Capt&apos;n
                        deine echten Tagesdaten aus Zyklus, Schlaf, HRV, Training und Makros –
                        zusammenhängend und wissenschaftlich fundiert.
                      </p>
                    </div>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {[
                        {
                          title: "Symptom-Autoregulation",
                          text: "Gewicht, Volumen und RIR reagieren auf reale Beschwerden, Krämpfe oder Müdigkeit – nicht auf pauschale Verbote.",
                        },
                        {
                          title: "Luteal-Puffer & Mikros",
                          text: "Optionaler moderater Kalorien-Puffer in der späten Lutealphase plus Fokus auf Eisen, Magnesium, Omega-3 & Hydration.",
                        },
                        {
                          title: "Wassereinlagerungs-Einordnung",
                          text: "Zyklusbedingte Gewichtssprünge werden direkt im 14-Tage-Trend erklärt – weniger Stress auf der Waage.",
                        },
                        {
                          title: "IOC-2023-RED-S-Schutz",
                          text: "Erkennt Warnsignale relativer Energieverfügbarkeit (z. B. ausbleibende Blutungen im Defizit) und bremst rechtzeitig.",
                        },
                      ].map((item) => (
                        <div key={item.title} className="well p-4">
                          <p className="text-[14px] font-semibold text-[var(--ink)]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-2)]">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </SpecularSurface>
                </article>
              </ScrollReveal>

              {/* Bento 2 (5 Spalten): Ehrliche Algorithmen & Sensiplan-Tiefe */}
              <ScrollReveal className="flex min-w-0 lg:col-span-5" delayMs={70}>
                <article className="flex min-w-0 flex-1">
                  <SpecularSurface
                    className="card-tinted flex min-w-0 flex-1 flex-col justify-between p-7 sm:p-9"
                    style={{ "--tone": "var(--cycle-plum)" } as CSSProperties}
                  >
                    <div>
                      <Kicker tone="var(--cycle-plum)">Biomarker &amp; Sensorik</Kicker>
                      <h3 className="display mt-4 text-[clamp(1.55rem,2.6vw,2.05rem)] text-[var(--ink)]">
                        Ehrliche Algorithmen &amp; Sensiplan-Tiefe.
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        Für alle, die ihren Zyklus wirklich verstehen wollen – mit statistischer
                        Ehrlichkeit und offener Hardware-Unterstützung.
                      </p>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      {[
                        {
                          label: "Empirical Bayes + SkipTrack",
                          sub: "Lernt aus deiner Historie, filtert Ausreißer & vergessene Einträge und zeigt transparente Konfidenzfenster.",
                        },
                        {
                          label: "Vollzyklus-Temperaturkurve & t/Ø/f/S/S+",
                          sub: "Basaltemperatur mit Hilfslinie, dokumentierbaren Störfaktoren, Zervixschleim-Kürzeln und Muttermund-Notizen.",
                        },
                        {
                          label: "On-Device LH-Streifen-Scan",
                          sub: "Misst das T/C-Verhältnis per Kamera 100 % lokal auf dem iPhone – kein Foto-Upload, keine Cloud-Speicherung.",
                        },
                        {
                          label: "Bluetooth-Thermometer & Apple Watch",
                          sub: "Direkte BLE-Kopplung (Health-Thermometer-Standard wie Ovy, Femometer, Beurer) plus Apple-Watch-Handgelenkstemperatur.",
                        },
                      ].map((item) => (
                        <div key={item.label} className="well px-4 py-3">
                          <p className="text-[13.5px] font-semibold text-[var(--ink)]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-[12.5px] leading-relaxed text-[var(--ink-2)]">
                            {item.sub}
                          </p>
                        </div>
                      ))}
                    </div>
                  </SpecularSurface>
                </article>
              </ScrollReveal>

              {/* Bento 3 (6 Spalten): Arztbericht als A4-PDF & 40-Wochen-Schwangerschaftsbegleiter */}
              <ScrollReveal className="flex min-w-0 lg:col-span-6" delayMs={110}>
                <article className="flex min-w-0 flex-1">
                  <SpecularSurface className="card flex min-w-0 flex-1 flex-col justify-between p-7 sm:p-9">
                    <div>
                      <Kicker tone="var(--gold-ink)">Medizinische Vorbereitung &amp; Lebensphasen</Kicker>
                      <h3 className="display mt-4 text-[clamp(1.55rem,2.6vw,2.05rem)] text-[var(--ink)]">
                        Arztbericht als A4-PDF &amp; 40-Wochen-Schwangerschaftsbegleiter.
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        Vom strukturierten Gynäkologie-Termin bis durch alle drei Trimester – Capt&apos;n
                        wächst ruhig mit deiner Lebensphase mit.
                      </p>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="well p-4">
                        <p className="text-[14px] font-semibold text-[var(--ink)]">
                          Druckfertiges 2-Seiten-A4-PDF für die Gynäkologie
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-2)]">
                          Zykluslängen-Verlauf, 90-Tage-Symptomverteilung, Blutungsstärke,
                          Temperatur- &amp; Biomarker-Übersicht sauber aufbereitet – im Diskret-Modus
                          automatisch ohne Intimitäts-Einträge.
                        </p>
                      </div>
                      <div className="well p-4">
                        <p className="text-[14px] font-semibold text-[var(--ink)]">
                          40-Wochen-Schwangerschaftsbegleiter (SSW 1–42)
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-2)]">
                          Pausiert Zyklusprognosen &amp; jedes Kaloriendefizit, bietet
                          D-A-CH/ACOG-Energieorientierung (+0 / +250 / +450 kcal), Fokus-Nährstoffe
                          (Folat, Cholin, Jod, Eisen, Calcium, Omega-3), Beckenboden- &amp;
                          RIR-Training (ohne Rückenlage ab SSW 20) sowie einen Kindsbewegungs-Zähler.
                        </p>
                      </div>
                      <div className="well p-4">
                        <p className="text-[14px] font-semibold text-[var(--ink)]">
                          Partner-Check-in ohne TMI
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-2)]">
                          Teile bei Bedarf eine ruhige Statuskarte mit Phase, Energie-Kontext und
                          hilfreichen Alltagstipps – niemals intime Notizen oder Rohdaten.
                        </p>
                      </div>
                    </div>
                  </SpecularSurface>
                </article>
              </ScrollReveal>

              {/* Bento 4 (6 Spalten): DSGVO Art. 9, Face ID & Diskret-Modus */}
              <ScrollReveal className="flex min-w-0 lg:col-span-6" delayMs={150}>
                <article className="flex min-w-0 flex-1">
                  <SpecularSurface
                    className="card-tinted flex min-w-0 flex-1 flex-col justify-between p-7 sm:p-9"
                    style={{ "--tone": "var(--accent-ink)" } as CSSProperties}
                  >
                    <div>
                      <Kicker tone="var(--accent-ink)">Privatsphäre ohne Kompromisse</Kicker>
                      <h3 className="display mt-4 text-[clamp(1.55rem,2.6vw,2.05rem)] text-[var(--ink)]">
                        DSGVO Art. 9, Face ID &amp; Diskret-Modus.
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-2)]">
                        Zyklusdaten gehören zu den sensibelsten Gesundheitsdaten überhaupt. In
                        Capt&apos;n bleiben sie unter deiner vollen Kontrolle – ohne Werbenetzwerke,
                        ohne verstecktes Tracking.
                      </p>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {[
                        {
                          title: "0 Werbe- & Analyse-Tracker",
                          text: "Zyklusdaten werden niemals an PostHog, RevenueCat oder Werbepartner übermittelt.",
                        },
                        {
                          title: "Face ID & Auto-Lock",
                          text: "Sperrt das Zyklus-Studio biometrisch und verriegelt automatisch beim App-Wechsel.",
                        },
                        {
                          title: "Diskret-Modus überall",
                          text: "Neutrale Formulierungen auf Screen, iOS-Widgets, Apple Watch, Push-Mitteilungen & Voice.",
                        },
                        {
                          title: "Lokale Auswertung & 1-Tap-Löschung",
                          text: "LH-Streifen-Scans und Sprachdiktate laufen lokal; Export & Komplettlöschung per einem Tipp.",
                        },
                      ].map((item) => (
                        <div key={item.title} className="well p-4">
                          <p className="text-[14px] font-semibold text-[var(--ink)]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-2)]">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--hairline)] pt-4 text-[13px] text-[var(--ink-3)]">
                      <span>KI-Zykluskontext nur mit separater Freigabe</span>
                      <Link
                        href="/app-datenschutz"
                        className="font-semibold text-[var(--accent-ink)] underline underline-offset-2"
                      >
                        Datenschutz →
                      </Link>
                    </div>
                  </SpecularSurface>
                </article>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ══════════════════ 3. FAIR COMPARISON TABLE (Capt'n vs. Flo, Clue, Ovy & myNFP) ══════════════════ */}
        <section
          id="vergleich"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="vergleich-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <SectionHead
                kicker="Ehrlicher Vergleich"
                tone="var(--cycle-plum)"
                title={<span id="vergleich-heading">Capt&apos;n vs. Flo, Clue, Ovy &amp; myNFP</span>}
                lead="Faktisch, fair und ohne Kleingedrucktes: Wo Capt'n als ganzheitliche App vorausgeht – und wo zertifizierte Verhütungs-Apps bewusst einen anderen Zweck erfüllen."
              />

              <div className="card mt-12 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[var(--hairline)]">
                        <th
                          scope="col"
                          className="sticky left-0 z-10 w-[26%] bg-[var(--surface)] px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.07em] text-[var(--ink-3)] sm:px-6"
                        >
                          Funktion
                        </th>
                        <th
                          scope="col"
                          className="w-[18%] bg-[color-mix(in_srgb,var(--cycle-rose)_8%,var(--surface))] px-4 py-4"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="h-2 w-2 rounded-full bg-[var(--cycle-rose)]"
                              aria-hidden="true"
                            />
                            <span className="display text-[15px] text-[var(--ink)]">Capt&apos;n</span>
                          </div>
                        </th>
                        <th scope="col" className="w-[14%] px-4 py-4 text-[14px] font-semibold text-[var(--ink-2)]">
                          Flo
                        </th>
                        <th scope="col" className="w-[14%] px-4 py-4 text-[14px] font-semibold text-[var(--ink-2)]">
                          Clue
                        </th>
                        <th scope="col" className="w-[14%] px-4 py-4 text-[14px] font-semibold text-[var(--ink-2)]">
                          Ovy
                        </th>
                        <th scope="col" className="w-[14%] px-4 py-4 text-[14px] font-semibold text-[var(--ink-2)]">
                          myNFP
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--hairline)]">
                      {COMPARISON_ROWS.map((row) => (
                        <tr
                          key={row.feature}
                          className="transition-colors hover:bg-[color-mix(in_srgb,var(--ink)_2%,transparent)]"
                        >
                          <th
                            scope="row"
                            className="sticky left-0 z-10 bg-[var(--surface)] px-5 py-4 text-[13.5px] font-semibold leading-snug text-[var(--ink)] sm:px-6"
                          >
                            {row.feature}
                          </th>
                          <td className="bg-[color-mix(in_srgb,var(--cycle-rose)_5%,var(--surface))] px-4 py-4 align-top">
                            <ComparisonCellContent cell={row.captn} emphasize />
                          </td>
                          <td className="px-4 py-4 align-top">
                            <ComparisonCellContent cell={row.flo} />
                          </td>
                          <td className="px-4 py-4 align-top">
                            <ComparisonCellContent cell={row.clue} />
                          </td>
                          <td className="px-4 py-4 align-top">
                            <ComparisonCellContent cell={row.ovy} />
                          </td>
                          <td className="px-4 py-4 align-top">
                            <ComparisonCellContent cell={row.mynfp} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Ehrlicher Non-SaMD-Hinweis direkt am Vergleich */}
                <div className="border-t border-[var(--hairline)] bg-[var(--well)] px-5 py-4 text-[12.5px] leading-relaxed text-[var(--ink-2)] sm:px-6">
                  <strong className="font-semibold text-[var(--ink)]">
                    Fairness- &amp; Non-SaMD-Hinweis:
                  </strong>{" "}
                  Funktionsumfänge anderer Anbieter können sich je nach Version und Abo-Stufe ändern.
                  Wenn du gezielt eine als Medizinprodukt zertifizierte Verhütungsmethode suchst, ist
                  z. B. Ovy (CE Klasse IIa) speziell dafür zugelassen. Capt&apos;n ist bewusst kein
                  Medizinprodukt (Non-SaMD), sondern deine ganzheitliche App für Zyklusverständnis,
                  Krafttraining, Ernährung, Regeneration und Arztvorbereitung.
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 4. 10-SECOND SWITCHER GUIDE (Smoked Dark-Glass Stage) ══════════════════ */}
        <section
          id="wechsel-guide"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="wechsel-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <div className="dark-stage dark-stage-zyklus overflow-hidden px-6 py-14 sm:px-10 sm:py-16 md:px-14 md:py-20">
                <div className="mx-auto max-w-2xl text-center">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#EB8AA0] ring-1 ring-white/15">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#EB8AA0]"
                      aria-hidden="true"
                    />
                    10-Sekunden-Wechsel · Ohne Datenverlust
                  </span>
                  <h2
                    id="wechsel-heading"
                    className="display mt-5 text-[clamp(1.95rem,4.2vw,3rem)] text-white"
                  >
                    In 10 Sekunden von Flo, Clue, Ovy, myNFP oder Apple Health wechseln.
                  </h2>
                  <p className="mt-4 text-[clamp(1rem,1.25vw,1.125rem)] leading-relaxed text-white/74">
                    Du fängst nicht bei null an. Nimm Jahre deiner Zyklus-Historie direkt mit –
                    damit deine Prognosen und dein Coaching ab dem ersten Tag zu dir passen.
                  </p>
                </div>

                <div className="mt-12 grid gap-4 md:grid-cols-3">
                  {SWITCH_STEPS.map((step) => (
                    <SpecularSurface key={step.num} className="dark-stage-card p-6 sm:p-7">
                      <span className="instrument-label text-[#EB8AA0]">Schritt {step.num}</span>
                      <h3 className="mt-3 text-[17px] font-semibold leading-snug text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-white/70">
                        {step.text}
                      </p>
                    </SpecularSurface>
                  ))}
                </div>

                {/* Unterstützte Quellen */}
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  {IMPORT_SOURCES.map((source) => (
                    <span
                      key={source}
                      className="rounded-full bg-white/[0.07] px-3.5 py-1.5 text-[12.5px] font-medium text-white/84 ring-1 ring-white/12"
                    >
                      {source}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <AppStoreButton label="Kostenlos laden & wechseln" />
                  <Link
                    href="/#preise"
                    className="btn border border-white/16 bg-white/[0.07] text-white hover:bg-white/[0.12]"
                  >
                    Preise ansehen <Arrow />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 5. NON-SAMD & PRIVACY TRANSPARENCY ══════════════════ */}
        <section
          id="datenschutz"
          className="section border-t border-[var(--hairline)]"
          aria-labelledby="datenschutz-heading"
        >
          <div className="wrap">
            <ScrollReveal>
              <SectionHead
                kicker="Sicherheit & Verantwortung"
                tone="var(--accent-ink)"
                title={<span id="datenschutz-heading">Klare Grenzen. Echter Datenschutz.</span>}
                lead="Gesundheitsdaten verdienen radikale Transparenz – medizinisch genauso wie datenschutzrechtlich."
              />

              <div className="mt-12 grid gap-5 md:grid-cols-2">
                <SpecularSurface className="card p-7 sm:p-9">
                  <Kicker tone="var(--cycle-rose)">Kein Medizinprodukt (Non-SaMD)</Kicker>
                  <h3 className="display mt-4 text-[1.45rem] text-[var(--ink)]">
                    Wissen &amp; Orientierung – niemals Ersatz für Ärzt:innen.
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--cycle-rose)]"
                        aria-hidden="true"
                      />
                      <span>
                        Capt&apos;n ist <strong className="font-semibold text-[var(--ink)]">kein Medizinprodukt</strong>,
                        stellt keine Diagnosen und ersetzt keine gynäkologische Untersuchung oder
                        Blutabnahme.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--cycle-rose)]"
                        aria-hidden="true"
                      />
                      <span>
                        Zyklusprognosen, Sensiplan-Kurve und LH-Scan dienen ausschließlich dem
                        persönlichen Verständnis und <strong className="font-semibold text-[var(--ink)]">nicht zur Verhütung</strong> oder
                        Bestimmung unfruchtbarer Tage.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--cycle-rose)]"
                        aria-hidden="true"
                      />
                      <span>
                        Bei wiederholt sehr starken Blutungen, ausbleibender Periode, starken
                        Schmerzen oder nachlassenden Kindsbewegungen verweist Capt&apos;n ruhig auf
                        deine Ärztin, deinen Arzt oder deine Hebamme.
                      </span>
                    </li>
                  </ul>
                </SpecularSurface>

                <SpecularSurface className="card p-7 sm:p-9">
                  <Kicker tone="var(--accent-ink)">DSGVO Art. 9 · Entwickelt in Deutschland</Kicker>
                  <h3 className="display mt-4 text-[1.45rem] text-[var(--ink)]">
                    Deine intimsten Daten bleiben deine Entscheidung.
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-[var(--ink-2)]">
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent-ink)]"
                        aria-hidden="true"
                      />
                      <span>
                        Verarbeitung ausschließlich nach ausdrücklicher Einwilligung (Art. 9 Abs. 2
                        lit. a DSGVO); KI-Coaching mit Zykluskontext benötigt eine zweite, separate
                        Freigabe.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent-ink)]"
                        aria-hidden="true"
                      />
                      <span>
                        Null Weitergabe von Zyklus- oder Apple-Health-Daten an Analyse- oder
                        Werbe-SDKs (PostHog, RevenueCat). LH-Scans und Sprachdiktate bleiben lokal
                        auf deinem iPhone.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[var(--accent-ink)]"
                        aria-hidden="true"
                      />
                      <span>
                        Jederzeit per 1-Tap exportierbar oder unwiderruflich löschbar – alle Details
                        in der{" "}
                        <Link
                          href="/app-datenschutz"
                          className="font-medium text-[var(--accent-ink)] underline underline-offset-2"
                        >
                          Datenschutzerklärung der App
                        </Link>
                        .
                      </span>
                    </li>
                  </ul>
                </SpecularSurface>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ══════════════════ 6. FAQ ZUM ZYKLUS-STUDIO ══════════════════ */}
        <section
          id="faq"
          className="section border-t border-[var(--hairline)] bg-[var(--canvas-subtle)]"
          aria-labelledby="zyklus-faq-heading"
        >
          <div className="wrap max-w-3xl">
            <ScrollReveal>
              <SectionHead
                kicker="FAQ Zyklus-Studio"
                tone="var(--cycle-rose)"
                title={<span id="zyklus-faq-heading">Häufige Fragen zum Wechsel</span>}
                lead="Klar und ohne Ausflüchte beantwortet – zu Import, Sensiplan, Hardware, Schwangerschaft und Datenschutz."
              />

              <div className="card mt-12 divide-y divide-[var(--hairline)] overflow-hidden">
                {ZYKLUS_FAQ.map((item) => (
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

        {/* ══════════════════ 7. ABSCHLUSS-CTA ══════════════════ */}
        <section className="section border-t border-[var(--hairline)]">
          <div className="wrap">
            <ScrollReveal>
              <div className="dark-stage dark-stage-zyklus px-6 py-16 text-center sm:px-12 sm:py-20">
                <div className="mx-auto max-w-xl">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#B39CF5] ring-1 ring-white/15">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#B39CF5]"
                      aria-hidden="true"
                    />
                    Zyklus × Training × Ernährung
                  </span>
                  <h2 className="display-tight mt-5 text-[clamp(2rem,4.6vw,3.25rem)] text-white">
                    Bereit für eine App, die alles zusammenbringt?
                  </h2>
                  <p className="mt-4 text-[clamp(1rem,1.25vw,1.12rem)] leading-relaxed text-white/74">
                    Lade Capt&apos;n kostenlos, importiere deine Zyklus-Historie in 10 Sekunden und
                    erlebe Training, Ernährung und Zyklus an einem ruhigen Ort.
                  </p>
                  <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <AppStoreButton label="Kostenlos im App Store" />
                    <Link
                      href="/"
                      className="btn border border-white/16 bg-white/[0.07] text-white hover:bg-white/[0.12]"
                    >
                      Alle Capt&apos;n-Funktionen <Arrow />
                    </Link>
                  </div>
                  <p className="mt-7 text-[13px] text-white/58">
                    Für iPhone ab iOS 26 · mit Apple-Watch-App ·{" "}
                    <a
                      className="text-white/80 underline decoration-white/35 underline-offset-2 transition-colors hover:text-[#EB8AA0]"
                      href={APP_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Im App Store ansehen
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
