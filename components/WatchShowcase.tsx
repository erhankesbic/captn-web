import Image from "next/image";

/**
 * 1:1 Umsetzung der v5.0 Apple-Watch-Oberfläche (watchOS 26 Liquid Glass × RonDesignLab)
 * direkt nach CaptnWatch/Design/WatchDesign.swift, TodayGlanceView.swift & FocusPageView.swift:
 *  - Graphite Velvet (#0B0C0F) / Smoked Obsidian (#15171C) / Elevated Slate Well (#1F222A)
 *  - #28E8C4 Accent, #F2C15B Gold, #4CE09B Nutrition, #57B8FF Water, #FF9F43 Streak
 *  - WatchArcGauge (240° & 360° Chronograph mit konzentrischen Ticks) & WatchSegmentedMeter
 */

function WatchArcSvg({
  progress,
  size = 64,
  strokeWidth = 4.5,
  color = "#28E8C4",
  openArc = false,
  ticks = 20,
}: {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  openArc?: boolean;
  ticks?: number;
}) {
  const c = size / 2;
  const r = size / 2 - strokeWidth / 2 - 2;
  const startDeg = openArc ? 150 : -90;
  const sweepDeg = openArc ? 240 : 360;
  const endDeg = startDeg + sweepDeg * progress;

  const polar = (deg: number, radius: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: c + Math.cos(rad) * radius, y: c + Math.sin(rad) * radius };
  };

  const arcPath = (from: number, to: number) => {
    const span = to - from;
    if (span >= 359.5) {
      const p1 = polar(from, r);
      const p2 = polar(from + 180, r);
      return `M ${p1.x} ${p1.y} A ${r} ${r} 0 1 1 ${p2.x} ${p2.y} A ${r} ${r} 0 1 1 ${p1.x} ${p1.y}`;
    }
    const p1 = polar(from, r);
    const p2 = polar(to, r);
    const largeArc = span > 180 ? 1 : 0;
    return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArc} 1 ${p2.x} ${p2.y}`;
  };

  const tip = polar(endDeg, r);
  const tickOuter = r - strokeWidth / 2 - 2.5;
  const intervals = openArc ? ticks - 1 : ticks;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {Array.from({ length: ticks }).map((_, i) => {
        const frac = i / intervals;
        const deg = startDeg + sweepDeg * frac;
        const major = i % 4 === 0 || (openArc && i === ticks - 1);
        const len = major ? 3.5 : 2;
        const pIn = polar(deg, tickOuter - len);
        const pOut = polar(deg, tickOuter);
        const filled = frac <= progress + 0.001;
        return (
          <line
            key={i}
            x1={pIn.x}
            y1={pIn.y}
            x2={pOut.x}
            y2={pOut.y}
            stroke={filled ? color : "rgba(255,255,255,0.18)"}
            strokeOpacity={filled ? (major ? 0.92 : 0.65) : 1}
            strokeWidth={major ? 1.2 : 0.8}
            strokeLinecap="round"
          />
        );
      })}
      <path
        d={arcPath(startDeg, startDeg + sweepDeg)}
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d={arcPath(startDeg, endDeg)}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx={tip.x} cy={tip.y} r={strokeWidth * 0.72} fill={color} fillOpacity={0.32} />
      <circle cx={tip.x} cy={tip.y} r={strokeWidth * 0.4} fill={color} />
    </svg>
  );
}

function WatchBezel({
  caption,
  ambient,
  children,
}: {
  caption: string;
  ambient: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="flex flex-col items-center">
      <div className="watch-chassis">
        <div className="watch-screen" style={{ background: ambient }}>
          <div className="relative z-[1] flex h-full flex-col justify-between px-4 pb-3.5 pt-3.5">
            {children}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-xs font-medium text-white/65">{caption}</figcaption>
    </figure>
  );
}

export default function WatchShowcase() {
  return (
    <div
      className="rail mt-12 px-4 pb-2 lg:grid lg:grid-cols-4 lg:justify-items-center lg:gap-6 lg:overflow-visible lg:px-0"
      aria-label="Apple-Watch-Ansichten im watchOS-26-Design"
    >
      {/* 1. TodayGlanceView: Briefing & Workout Start */}
      <WatchBezel
        caption="Heute & Start"
        ambient="radial-gradient(120% 70% at 50% 0%, rgba(25,153,148,0.42), rgba(11,12,15,0) 68%), #0B0C0F"
      >
        <div className="flex items-center justify-between px-1.5 text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FF9F43]/20 px-1.5 py-0.5 font-semibold text-[#FF9F43]">
              <span aria-hidden="true">●</span> 12
            </span>
            <span className="text-[10px] font-medium text-white/60">Meister</span>
          </div>
          <span className="metric font-semibold text-white/90">09:41</span>
        </div>

        {/* Lebendige Capt'n-Briefing-Pille */}
        <div className="flex items-center gap-1.5 rounded-full bg-[#15171C]/95 py-1 pl-1 pr-2.5 ring-1 ring-[#28E8C4]/25">
          <span className="flex h-5 w-5 flex-none items-center justify-center overflow-hidden rounded-full bg-[#1F222A]">
            <Image
              src="/brand/captain-sculpture-dark.webp"
              alt=""
              width={24}
              height={24}
              className="h-4 w-4 object-contain"
            />
          </span>
          <span className="truncate text-[10px] font-medium text-white/90">Bereit fürs Training</span>
        </div>

        {/* Hero-Workout-Card mit proportionalem Muskelband */}
        <div className="rounded-[15px] bg-[#15171C] p-2.5 shadow-[inset_0_0.5px_0_rgba(255,255,255,0.14)]">
          <div className="flex items-baseline justify-between">
            <span className="text-[9.5px] font-semibold text-[#28E8C4]">Heute</span>
            <span className="metric text-[9.5px] text-white/55">65 min</span>
          </div>
          <p className="mt-0.5 text-[12px] font-semibold leading-tight text-white">
            Push – Brust &amp; Schulter
          </p>
          <div className="mt-1.5 flex gap-0.5">
            <span className="h-1 flex-[5] rounded-full bg-[#28E8C4]" />
            <span className="h-1 flex-[3] rounded-full bg-[#57B8FF]" />
            <span className="h-1 flex-[2] rounded-full bg-[#8C9EFF]" />
          </div>
          <p className="metric mt-1 text-[9.5px] text-white/55">6 Übungen · 19 Sätze</p>
        </div>

        {/* Primärer CTA in #28E8C4 */}
        <div className="mx-1 flex h-8 items-center justify-center gap-1 rounded-full bg-[#28E8C4] text-[11.5px] font-semibold text-[#041512]">
          <span className="text-[9px]" aria-hidden="true">
            ▶
          </span>
          Starten
        </div>
      </WatchBezel>

      {/* 2. FocusPageView: Satz-Tracking mit Digital-Crown-Fokus */}
      <WatchBezel
        caption="Satz & Digital Crown"
        ambient="radial-gradient(120% 70% at 50% 0%, rgba(41,163,107,0.34), rgba(11,12,15,0) 68%), #0B0C0F"
      >
        <div>
          {/* WatchSegmentedMeter (steps) — klar innerhalb des OLED-Safe-Area-Kurvenradius */}
          <div className="flex gap-1 px-2.5">
            <span className="h-[3px] flex-1 rounded-full bg-[#28E8C4]" />
            <span className="h-[3px] flex-1 rounded-full bg-[#28E8C4]/40 ring-1 ring-[#28E8C4]" />
            <span className="h-[3px] flex-1 rounded-full bg-white/15" />
            <span className="h-[3px] flex-1 rounded-full bg-white/15" />
          </div>

          <div className="mt-2 flex items-center justify-between px-0.5">
            <div className="flex min-w-0 items-center gap-1">
              <span className="h-1.5 w-1.5 flex-none rounded-full bg-[#FF6B6B]" />
              <span className="truncate text-[11.5px] font-semibold text-white">Bankdrücken</span>
            </div>
            <span className="metric ml-1 flex-none text-[10px] font-medium text-white/80">09:48</span>
          </div>
          <div className="mt-0.5 flex items-center justify-between px-0.5 text-[9.5px]">
            <span className="metric text-white/55">Satz 2/4</span>
            <span className="metric font-semibold text-[#FF5A5F]">♥ 118</span>
          </div>
        </div>

        {/* Crown-Felder Gewicht × Wdh */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-1">
          <div className="relative rounded-[13px] bg-[#28E8C4]/15 px-1.5 py-2 text-center ring-1 ring-[#28E8C4]/80">
            <span className="block text-[8px] font-semibold tracking-wider text-[#28E8C4]">KG</span>
            <span className="metric block text-[17px] font-semibold leading-tight text-[#28E8C4]">
              107,5
            </span>
            <span className="absolute right-1 top-1/2 h-3 w-[2px] -translate-y-1/2 rounded-full bg-[#28E8C4]" />
          </div>
          <span className="text-[10px] font-semibold text-white/45">×</span>
          <div className="rounded-[13px] bg-[#1F222A] px-1.5 py-2 text-center shadow-[inset_0_0.5px_0_rgba(255,255,255,0.12)]">
            <span className="block text-[8px] font-semibold tracking-wider text-white/50">WDH</span>
            <span className="metric block text-[17px] font-medium leading-tight text-white">6</span>
          </div>
        </div>

        {/* Ghost-Pille + Aktion */}
        <div className="flex items-center justify-between gap-1 text-[9px]">
          <span className="metric rounded-full bg-[#1F222A] px-2 py-1 text-white/65">↺ 105 × 6</span>
          <span className="rounded-full bg-[#1F222A] px-2 py-1 text-white/75">+1 Satz</span>
        </div>

        <div className="mx-1 flex h-8 items-center justify-center gap-1 rounded-full bg-[#28E8C4] text-[11px] font-semibold text-[#041512]">
          ✓ Satz erledigt
        </div>
      </WatchBezel>

      {/* 3. FocusPageView Rest: Chronograph-Ring + RIR */}
      <WatchBezel
        caption="Pause & RIR"
        ambient="radial-gradient(120% 70% at 50% 0%, rgba(25,153,148,0.38), rgba(11,12,15,0) 68%), #0B0C0F"
      >
        <div className="flex items-center justify-between px-1.5 text-[10px]">
          <span className="font-semibold text-white/70">Pause</span>
          <span className="metric font-semibold text-white/90">09:49</span>
        </div>

        {/* WatchChronographRestRing */}
        <div className="relative mx-auto flex items-center justify-center">
          <WatchArcSvg progress={0.64} size={74} strokeWidth={4.5} color="#28E8C4" ticks={24} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="metric text-[17px] font-medium leading-none text-white">1:45</span>
            <span className="metric mt-0.5 text-[9px] font-semibold text-[#FF5A5F]">♥ 112</span>
          </div>
        </div>

        {/* RIR-Farbpillen */}
        <div>
          <p className="text-center text-[8px] font-semibold tracking-[0.08em] text-white/50">
            RESERVE (RIR)
          </p>
          <div className="mt-1 grid grid-cols-5 gap-1 text-center text-[10px] font-semibold">
            <span className="rounded-full bg-[#4CE09B]/15 py-1 text-[#4CE09B]">4+</span>
            <span className="rounded-full bg-[#28E8C4]/15 py-1 text-[#28E8C4]">3</span>
            <span className="rounded-full bg-[#F2C15B] py-1 text-[#041512]">2</span>
            <span className="rounded-full bg-[#FF9F43]/15 py-1 text-[#FF9F43]">1</span>
            <span className="rounded-full bg-[#FF5A5F]/15 py-1 text-[#FF5A5F]">0</span>
          </div>
        </div>

        <div className="mx-1 grid grid-cols-2 gap-1.5 text-center text-[10px] font-semibold">
          <span className="rounded-full bg-[#1F222A] py-1.5 text-white/85">+15s</span>
          <span className="rounded-full bg-[#1F222A] py-1.5 text-[#28E8C4]">Weiter</span>
        </div>
      </WatchBezel>

      {/* 4. MacroBarsView & WeekStripView: Ernährung & Wochen-Momentum */}
      <WatchBezel
        caption="Makros & Woche"
        ambient="radial-gradient(120% 70% at 50% 0%, rgba(61,158,102,0.34), rgba(11,12,15,0) 68%), #0B0C0F"
      >
        <div className="flex items-center justify-between px-1.5 text-[10px]">
          <span className="font-semibold text-[#4CE09B]">Tagesbilanz</span>
          <span className="metric font-semibold text-white/90">09:41</span>
        </div>

        {/* 240° Kalorien-Chronograph + Protein */}
        <div className="flex items-center gap-2 rounded-[15px] bg-[#15171C] p-2 shadow-[inset_0_0.5px_0_rgba(255,255,255,0.14)]">
          <div className="relative flex-none">
            <WatchArcSvg
              progress={0.59}
              size={54}
              strokeWidth={4}
              color="#28E8C4"
              openArc
              ticks={15}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-0.5">
              <span className="metric text-[11px] font-semibold leading-none text-white">1.734</span>
              <span className="text-[7px] font-semibold uppercase tracking-wider text-white/50">
                kcal
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div>
              <div className="flex justify-between text-[8px] text-white/55">
                <span className="font-semibold">KCAL</span>
                <span className="metric">/ 2.950</span>
              </div>
              <div className="mt-1 flex gap-0.5">
                <span className="h-[3px] flex-[4] rounded-full bg-[#57B8FF]" />
                <span className="h-[3px] flex-[5] rounded-full bg-[#F2C15B]" />
                <span className="h-[3px] flex-[2] rounded-full bg-[#8C9EFF]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[8.5px]">
                <span className="text-white/60">Protein</span>
                <span className="metric font-semibold text-[#57B8FF]">136 g</span>
              </div>
              <div className="mt-1 flex gap-0.5">
                {[1, 1, 1, 1, 0.4, 0].map((v, i) => (
                  <span
                    key={i}
                    className="h-[3.5px] flex-1 rounded-full"
                    style={{
                      background: v > 0.5 ? "#57B8FF" : v > 0 ? "rgba(87,184,255,0.45)" : "rgba(255,255,255,0.14)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 7-Tage-Kapsel-Momentum */}
        <div className="rounded-[15px] bg-[#15171C] p-2 shadow-[inset_0_0.5px_0_rgba(255,255,255,0.14)]">
          <div className="flex items-baseline justify-between text-[9.5px]">
            <span className="font-semibold text-white/70">Diese Woche</span>
            <span className="metric font-semibold text-[#28E8C4]">3/4</span>
          </div>
          <div className="mt-1.5 grid grid-cols-7 gap-1 text-center">
            {[
              { l: "M", done: true },
              { l: "D", done: false },
              { l: "M", done: true },
              { l: "D", done: false },
              { l: "F", done: true },
              { l: "S", done: false },
              { l: "S", done: false, today: true },
            ].map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-0.5">
                <span
                  className={`flex h-4 w-full items-center justify-center rounded-full text-[7px] font-bold ${
                    d.done
                      ? "bg-[#28E8C4] text-[#041512]"
                      : d.today
                        ? "bg-[#1F222A] ring-1 ring-[#28E8C4]"
                        : "bg-[#1F222A]"
                  }`}
                >
                  {d.done ? "✓" : ""}
                </span>
                <span className={`text-[7.5px] ${d.today ? "font-semibold text-white" : "text-white/45"}`}>
                  {d.l}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-1 pb-0.5 text-[8.5px] text-white/55">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4CE09B]" />
          Live synchronisiert
        </div>
      </WatchBezel>
    </div>
  );
}
