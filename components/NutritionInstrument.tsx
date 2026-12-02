"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { SlidingTabs, SpecularSurface } from "./LiquidMotion";
import { Kicker } from "./ui";

type CaptureModeId = "text" | "photo" | "barcode";

type CaptureMode = {
  id: CaptureModeId;
  label: string;
  eyebrow: string;
  metaBadge: string;
  mealTitle: string;
  inputPreview: string;
  tags: string[];
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  icon: ReactNode;
};

const DAILY_GOAL_KCAL = 2950;
const BASE_REMAINING_KCAL = 1806;
const BASE_EATEN_KCAL = DAILY_GOAL_KCAL - BASE_REMAINING_KCAL; // 1.144 kcal

const MACRO_BASE = {
  protein: 84,
  carbs: 144,
  fat: 30,
};

const MACRO_TARGETS = {
  protein: 190,
  carbs: 340,
  fat: 80,
};

const CAPTURE_MODES: CaptureMode[] = [
  {
    id: "text",
    label: "Text-KI",
    eyebrow: "Eingabe · Text-KI",
    metaBadge: "~1,8 s",
    mealTitle: "Hähnchenbrust, Reis & Brokkoli",
    inputPreview: "200 g Hähnchenbrust, 150 g Reis, Brokkoli",
    tags: ["Hähnchen 200 g", "Basmatireis 150 g", "Brokkoli 120 g"],
    kcal: 590,
    protein: 52,
    carbs: 66,
    fat: 9,
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M8 2l1.15 3.35L12.5 6.5 9.15 7.65 8 11 6.85 7.65 3.5 6.5l3.35-1.15L8 2zM12.5 10.5l.55 1.45 1.45.55-1.45.55-.55 1.45-.55-1.45-1.45-.55 1.45-.55.55-1.45z"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "photo",
    label: "Foto-Analyse",
    eyebrow: "Kamera · Foto-Analyse",
    metaBadge: "98 % Konfidenz",
    mealTitle: "Lachs-Bowl mit Avocado & Edamame",
    inputPreview: "Lachs-Bowl mit Avocado & Edamame",
    tags: ["Lachs 160 g", "Avocado ½", "Edamame & Reis"],
    kcal: 680,
    protein: 44,
    carbs: 54,
    fat: 28,
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.5 5.5V4a1.5 1.5 0 011.5-1.5h1.5M10.5 2.5H12A1.5 1.5 0 0113.5 4v1.5M13.5 10.5V12a1.5 1.5 0 01-1.5 1.5h-1.5M5.5 13.5H4A1.5 1.5 0 012.5 12v-1.5"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <circle cx="8" cy="8" r="2.25" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: "barcode",
    label: "Barcode-Scan",
    eyebrow: "Scanner · Open Food Facts",
    metaBadge: "EAN verifiziert",
    mealTitle: "Skyr Natur 450 g",
    inputPreview: "Skyr Natur 450 g · Open Food Facts",
    tags: ["Open Food Facts", "450 g Becher", "0,2 % Fett"],
    kcal: 290,
    protein: 49,
    carbs: 18,
    fat: 1,
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.5 3.5v9M5 3.5v9M7.25 3.5v9M9.5 3.5v9M11.25 3.5v9M13.5 3.5v9"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const BARCODE_BARS = [
  { x: 4, w: 2.2 },
  { x: 8, w: 1.1 },
  { x: 11, w: 2.8 },
  { x: 16, w: 1.2 },
  { x: 19, w: 2.0 },
  { x: 23, w: 1.1 },
  { x: 26, w: 3.1 },
  { x: 31, w: 1.4 },
  { x: 35, w: 1.1 },
  { x: 38, w: 2.4 },
  { x: 43, w: 1.2 },
  { x: 46, w: 2.9 },
  { x: 51, w: 1.5 },
  { x: 54.5, w: 1.1 },
  { x: 58, w: 2.6 },
  { x: 63, w: 1.2 },
  { x: 66, w: 2.0 },
  { x: 70, w: 1.1 },
  { x: 73, w: 2.8 },
  { x: 78, w: 1.2 },
  { x: 81, w: 1.8 },
  { x: 85, w: 2.5 },
  { x: 90, w: 1.1 },
  { x: 93, w: 2.3 },
];

function formatDeInt(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * 1:1 Web-Umsetzung von CaptnArcGauge (.openArc, 240° offener Bogen mit 25 konzentrischen Ticks,
 * weichem stroke-dashoffset-Verlauf und synchron mitwanderndem Endpunkt).
 */
function PrecisionArcGauge({
  progress,
  percent,
}: {
  progress: number;
  percent: number;
}) {
  const size = 114;
  const strokeWidth = 7.5;
  const c = size / 2;
  const r = size / 2 - strokeWidth / 2 - 4.5;
  const startDeg = 150;
  const sweepDeg = 240;
  const clamped = Math.min(Math.max(progress, 0), 1);

  const polar = (deg: number, radius: number) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x: c + Math.cos(rad) * radius,
      y: c + Math.sin(rad) * radius,
    };
  };

  const pStart = polar(startDeg, r);
  const pEnd = polar(startDeg + sweepDeg, r);
  const fullArcPath = `M ${pStart.x.toFixed(2)} ${pStart.y.toFixed(2)} A ${r} ${r} 0 1 1 ${pEnd.x.toFixed(2)} ${pEnd.y.toFixed(2)}`;
  const arcLength = r * ((sweepDeg * Math.PI) / 180);
  const dashOffset = arcLength * (1 - clamped);
  const tipAngle = startDeg + sweepDeg * clamped;

  const tickCount = 25;
  const intervals = tickCount - 1;
  const tickOuter = r - strokeWidth / 2 - 4;

  return (
    <div className="relative h-[114px] w-[114px] flex-none">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="block overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="captn-nutrition-arc" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--nutrition-ink)" stopOpacity="0.62" />
            <stop offset="55%" stopColor="var(--nutrition-ink)" stopOpacity="0.92" />
            <stop offset="100%" stopColor="var(--nutrition-ink)" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* 1. Konzentrische graduierte Skala (25 Ticks, 6 Sektoren) */}
        {Array.from({ length: tickCount }).map((_, i) => {
          const frac = i / intervals;
          const deg = startDeg + sweepDeg * frac;
          const isMajor = i % 4 === 0 || i === tickCount - 1;
          const len = isMajor ? 5.2 : 2.8;
          const pIn = polar(deg, tickOuter - len);
          const pOut = polar(deg, tickOuter);
          const filled = frac <= clamped + 0.004;

          return (
            <line
              key={i}
              x1={pIn.x.toFixed(2)}
              y1={pIn.y.toFixed(2)}
              x2={pOut.x.toFixed(2)}
              y2={pOut.y.toFixed(2)}
              stroke={filled ? "var(--nutrition-ink)" : "var(--ink-3)"}
              strokeOpacity={filled ? (isMajor ? 0.92 : 0.62) : isMajor ? 0.34 : 0.2}
              strokeWidth={isMajor ? 1.45 : 1}
              strokeLinecap="round"
              className="transition-[stroke,stroke-opacity] duration-300 ease-out motion-reduce:transition-none"
            />
          );
        })}

        {/* 2. Hintergrund-Spur */}
        <path
          d={fullArcPath}
          fill="none"
          stroke="var(--well-strong)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* 3. Aktiver 240°-Bogen mit weichem stroke-dashoffset-Sweep */}
        <path
          d={fullArcPath}
          fill="none"
          stroke="url(#captn-nutrition-arc)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        />

        {/* 4. Synchron mitwandernder Endpunkt mit Leucht-Halo & Ausstanz-Ring */}
        <g
          className="transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={
            {
              transform: `rotate(${tipAngle}deg)`,
              transformOrigin: `${c}px ${c}px`,
              transformBox: "view-box",
            } as CSSProperties
          }
        >
          <circle
            cx={c + r}
            cy={c}
            r={6.8}
            fill="var(--nutrition-ink)"
            fillOpacity={0.26}
          />
          <circle cx={c + r} cy={c} r={4.6} fill="var(--well)" />
          <circle cx={c + r} cy={c} r={3.05} fill="var(--nutrition-ink)" />
        </g>
      </svg>

      {/* Zentrierte Prozent-Telemetrie (optisch +3px für offenen 240°-Bogen) */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-1.5">
        <span className="metric text-[22px] font-semibold leading-none text-[var(--ink)]">
          {percent}
          <span className="ml-0.5 text-[12px] font-medium text-[var(--ink-3)]">%</span>
        </span>
        <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-3)]">
          erfasst
        </span>
      </div>
    </div>
  );
}

/**
 * Segmentierter Makro-Balken (10 präzise Kapsel-Segmente, fließend per scaleX animiert).
 */
function SegmentedMacroBar({
  label,
  current,
  target,
  delta,
  tone,
}: {
  label: string;
  current: number;
  target: number;
  delta: number;
  tone: string;
}) {
  const segments = 10;
  const ratio = Math.min(Math.max(current / target, 0), 1);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-2)]">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: tone }}
            aria-hidden="true"
          />
          {label}
        </span>
        <div className="flex items-baseline gap-1.5">
          <span
            className="metric text-[11px] font-semibold"
            style={{ color: tone }}
          >
            +{delta} g
          </span>
          <span className="metric text-[12.5px] font-semibold text-[var(--ink)]">
            {current}
            <span className="font-normal text-[var(--ink-3)]">&thinsp;/&thinsp;{target}&nbsp;g</span>
          </span>
        </div>
      </div>

      <div
        className="mt-1.5 grid grid-cols-10 gap-1"
        role="progressbar"
        aria-label={`${label}: ${current} von ${target} Gramm`}
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={target}
      >
        {Array.from({ length: segments }).map((_, idx) => {
          const segFill = Math.min(1, Math.max(0, ratio * segments - idx));
          return (
            <span
              key={idx}
              className="relative h-[6px] overflow-hidden rounded-full bg-[var(--well-strong)]"
            >
              <span
                className="block h-full w-full origin-left rounded-full transition-transform duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  background: tone,
                  transform: `scaleX(${segFill})`,
                }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Vier optische Viewfinder-Ecken für Foto-Analyse & Barcode-Scanner. */
function ViewfinderCorners({
  color = "rgba(255,255,255,0.92)",
  insetClass = "inset-2.5",
}: {
  color?: string;
  insetClass?: string;
}) {
  const cornerStyle: CSSProperties = { borderColor: color };
  return (
    <div className={`pointer-events-none absolute ${insetClass}`} aria-hidden="true">
      <span
        className="absolute left-0 top-0 h-3 w-3 rounded-tl-[3px] border-l-2 border-t-2"
        style={cornerStyle}
      />
      <span
        className="absolute right-0 top-0 h-3 w-3 rounded-tr-[3px] border-r-2 border-t-2"
        style={cornerStyle}
      />
      <span
        className="absolute bottom-0 left-0 h-3 w-3 rounded-bl-[3px] border-b-2 border-l-2"
        style={cornerStyle}
      />
      <span
        className="absolute bottom-0 right-0 h-3 w-3 rounded-br-[3px] border-b-2 border-r-2"
        style={cornerStyle}
      />
    </div>
  );
}

export function NutritionInstrument({ className = "" }: { className?: string }) {
  const [modeId, setModeId] = useState<CaptureModeId>("text");
  const active = CAPTURE_MODES.find((m) => m.id === modeId) ?? CAPTURE_MODES[0];

  const remainingKcal = BASE_REMAINING_KCAL - active.kcal;
  const eatenKcal = BASE_EATEN_KCAL + active.kcal;
  const progress = eatenKcal / DAILY_GOAL_KCAL;
  const percent = Math.round(progress * 100);

  const proteinTotal = MACRO_BASE.protein + active.protein;
  const carbsTotal = MACRO_BASE.carbs + active.carbs;
  const fatTotal = MACRO_BASE.fat + active.fat;

  return (
    <article className={`h-full min-w-0 lg:col-span-7 ${className}`}>
      <SpecularSurface className="card flex h-full min-w-0 flex-col justify-between p-5 sm:p-8 lg:p-9">
        {/* Kopfzeile */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Kicker tone="var(--nutrition-ink)">Ernährung in 5 Sekunden</Kicker>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--ink-3)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--nutrition-ink)]"
                aria-hidden="true"
              />
              Live testen
            </span>
          </div>

          <h3 className="display mt-4 text-[clamp(1.6rem,2.8vw,2.15rem)] text-[var(--ink)]">
            So erfassen, wie es gerade passt.
          </h3>

          <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-2)]">
            Kein Zutatensuchen nach jedem Essen – wähle deinen Modus und sieh direkt, wie
            Kalorienbudget und Makros reagieren.
          </p>

          {/* Ebene 0/2: Interaktiver Modus-Switcher mit gleitender Liquid-Glass-Pille */}
          <div className="mt-5 min-w-0 max-w-full">
            <SlidingTabs
              items={CAPTURE_MODES.map((m) => ({
                id: m.id,
                label: m.label,
                icon: m.icon,
                tone: "var(--nutrition-ink)",
              }))}
              value={modeId}
              onChange={setModeId}
              ariaLabel="Erfassungsmodus für Ernährung testen"
              variant="well"
              idPrefix="nutrition"
              className="max-w-full min-w-0 max-sm:gap-0.5 max-sm:[&_[role=tab]]:gap-1 max-sm:[&_[role=tab]]:px-2.5 max-sm:[&_[role=tab]]:text-[11.5px] max-sm:[&_svg]:h-3 max-sm:[&_svg]:w-3"
            />
          </div>
        </div>

        {/* Interaktive Instrumenten-Bühne (Ebene 0 Recessed Well) */}
        <div
          id={`nutrition-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`nutrition-tab-${active.id}`}
          className="mt-5 min-w-0 space-y-3"
          aria-live="polite"
          aria-atomic="false"
        >
          {/* 1. Aktiver Erfassungs-Preview (feste Zielhöhe auf sm+ für 0px Layout-Shift) */}
          <div className="well flex min-w-0 flex-col justify-between p-4 sm:min-h-[222px] sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="instrument-label text-[var(--nutrition-ink)]">{active.eyebrow}</span>
              <span className="metric rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-2)] shadow-[0_0_0_0.5px_var(--hairline)]">
                {active.metaBadge}
              </span>
            </div>

            <div className="mt-3 flex flex-1 flex-col justify-center sm:min-h-[112px]">
              {active.id === "text" && (
                <div key="text" className="animate-screen-in">
                  <div className="flex min-h-[106px] items-center gap-2.5 rounded-[13px] bg-[var(--surface)] px-3.5 py-3 shadow-[var(--card-specular),0_1px_4px_rgba(17,19,23,0.05)] ring-1 ring-[var(--hairline)] sm:min-h-[112px]">
                    <span
                      className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[var(--nutrition-ink)]/12 text-[var(--nutrition-ink)]"
                      aria-hidden="true"
                    >
                      {active.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14.5px] font-medium leading-snug text-[var(--ink)]">
                        &bdquo;{active.inputPreview}&ldquo;
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {active.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[var(--well)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--ink-2)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {active.id === "photo" && (
                <div
                  key="photo"
                  className="animate-screen-in grid items-center gap-3.5 sm:grid-cols-[172px_1fr]"
                >
                  <div className="relative h-[132px] w-full overflow-hidden rounded-[13px] bg-[#16181d] ring-1 ring-black/10 sm:h-[112px]">
                    <Image
                      src="/visuals/meal-bowl-scan.webp"
                      alt="Lachs-Bowl mit Avocado, Edamame und Reis im Foto-Analyse-Sucher"
                      width={960}
                      height={536}
                      sizes="(max-width: 640px) 88vw, 180px"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/52 via-transparent to-black/20"
                      aria-hidden="true"
                    />
                    <ViewfinderCorners color="rgba(76,224,155,0.92)" insetClass="inset-2" />
                    <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4CE09B]" aria-hidden="true" />
                      3 Zutaten
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold leading-snug text-[var(--ink)]">
                      {active.mealTitle}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {active.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--ink-2)] shadow-[0_0_0_0.5px_var(--hairline)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {active.id === "barcode" && (
                <div
                  key="barcode"
                  className="animate-screen-in grid items-center gap-3.5 sm:grid-cols-[172px_1fr]"
                >
                  <div className="relative flex h-[106px] flex-col items-center justify-center rounded-[13px] bg-[var(--surface)] px-4 shadow-[var(--card-specular),0_1px_4px_rgba(17,19,23,0.05)] ring-1 ring-[var(--hairline)] sm:h-[112px]">
                    <ViewfinderCorners color="var(--nutrition-ink)" insetClass="inset-2" />
                    <div className="relative w-full max-w-[116px]">
                      <svg
                        viewBox="0 0 100 40"
                        className="h-10 w-full text-[var(--ink)]"
                        aria-hidden="true"
                      >
                        {BARCODE_BARS.map((bar, idx) => (
                          <rect
                            key={idx}
                            x={bar.x}
                            y={2}
                            width={bar.w}
                            height={idx % 7 === 0 ? 36 : 31}
                            rx="0.5"
                            fill="currentColor"
                            fillOpacity={0.82}
                          />
                        ))}
                      </svg>
                      <span
                        className="pointer-events-none absolute inset-x-[-6px] top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[var(--nutrition-ink)] shadow-[0_0_10px_var(--nutrition-ink)]"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="metric mt-1.5 text-[10px] tracking-[0.14em] text-[var(--ink-3)]">
                      4 056489 142081
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold leading-snug text-[var(--ink)]">
                      {active.inputPreview}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {active.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--ink-2)] shadow-[0_0_0_0.5px_var(--hairline)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Erkannte Nährwert-Zeile */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] pt-2.5 text-[12.5px]">
              <span className="metric font-semibold text-[var(--nutrition-ink)]">
                +{active.kcal}&nbsp;kcal
              </span>
              <span className="metric text-[var(--ink-2)]">
                {active.protein}&nbsp;g Protein · {active.carbs}&nbsp;g Carbs · {active.fat}&nbsp;g Fett
              </span>
            </div>
          </div>

          {/* 2. Live Precision Telemetry: 240°-Chronograph + 3 Segmentierte Makro-Balken */}
          <div className="well grid min-w-0 items-center gap-5 p-4 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-5">
            {/* Links: 240° Precision Arc Gauge + verbleibende kcal */}
            <div className="flex items-center gap-4">
              <PrecisionArcGauge progress={progress} percent={percent} />

              <div className="min-w-0">
                <span className="instrument-label text-[var(--ink-3)]">Übrig heute</span>
                <p className="metric mt-1 text-[28px] font-semibold leading-none text-[var(--ink)] sm:text-[31px]">
                  {formatDeInt(remainingKcal)}
                  <span className="ml-1 text-[13px] font-medium text-[var(--ink-3)]">kcal</span>
                </p>
                <p className="metric mt-1.5 text-[12px] text-[var(--ink-2)]">
                  <span className="text-[var(--ink-3)]">{formatDeInt(BASE_REMAINING_KCAL)}</span>
                  <span className="mx-1 text-[var(--nutrition-ink)]" aria-hidden="true">
                    →
                  </span>
                  <strong className="font-semibold text-[var(--ink)]">
                    {formatDeInt(remainingKcal)}&nbsp;kcal
                  </strong>
                </p>
                <p className="metric mt-0.5 text-[11.5px] text-[var(--ink-3)]">
                  von {formatDeInt(DAILY_GOAL_KCAL)}&nbsp;kcal · {formatDeInt(eatenKcal)} gegessen
                </p>
              </div>
            </div>

            {/* Rechts: 3 animierte segmentierte Makro-Balken */}
            <div className="space-y-3 border-t border-[var(--hairline)] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <SegmentedMacroBar
                label="Protein"
                current={proteinTotal}
                target={MACRO_TARGETS.protein}
                delta={active.protein}
                tone="var(--water-ink)"
              />
              <SegmentedMacroBar
                label="Carbs"
                current={carbsTotal}
                target={MACRO_TARGETS.carbs}
                delta={active.carbs}
                tone="var(--progress-ink)"
              />
              <SegmentedMacroBar
                label="Fett"
                current={fatTotal}
                target={MACRO_TARGETS.fat}
                delta={active.fat}
                tone="var(--coach-ink)"
              />
            </div>
          </div>
        </div>

        {/* Ruhige Abschlusszeile */}
        <p className="mt-5 text-[13px] leading-relaxed text-[var(--ink-3)]">
          Inklusive dynamischem Trainings- &amp; Ruhetags-Budget, Wasser-Tracker und
          KI-Wochenplänen mit Rezepten.
        </p>
      </SpecularSurface>
    </article>
  );
}

export default NutritionInstrument;
