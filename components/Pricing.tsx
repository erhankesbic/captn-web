"use client";

import { useState, type CSSProperties } from "react";
import { APP_STORE_URL, FEATURE_MATRIX, PLANS, type Billing } from "@/lib/site";
import { SlidingTabs, SpecularSurface, type SlidingTabItem } from "./LiquidMotion";
import { Check, ChevronDown } from "./ui";

const BILLING_ITEMS: SlidingTabItem<Billing>[] = [
  { id: "monthly", label: "Monatlich" },
  { id: "yearly", label: "Jährlich", badge: "· −33 %" },
];

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <>
      {/* Ebene 0 / Ebene 3: Segmented Pill Billing Switch mit Apple-Spring-Physik */}
      <div className="mt-10 flex justify-center">
        <SlidingTabs
          items={BILLING_ITEMS}
          value={billing}
          onChange={setBilling}
          ariaLabel="Abrechnungszeitraum"
          variant="well"
          idPrefix="billing"
        />
      </div>

      {/* Free und Premium */}
      <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2 md:items-stretch">
        {PLANS.map((plan) => {
          const yearly = billing === "yearly";
          return (
            <article key={plan.id} className="flex">
              <SpecularSurface
                className={`flex flex-1 flex-col p-7 sm:p-8 ${
                  plan.recommended ? "card-tinted" : "card"
                }`}
                style={
                  plan.recommended
                    ? ({ "--tone": "var(--accent-ink)" } as CSSProperties)
                    : undefined
                }
              >
              <div className="flex items-center justify-between gap-3">
                <h3
                  className="display text-[22px]"
                  style={{ color: plan.recommended ? "var(--accent-ink)" : "var(--ink)" }}
                >
                  {plan.name}
                </h3>
                {plan.recommended && (
                  <span className="instrument-label rounded-full bg-[color-mix(in_srgb,var(--accent-ink)_12%,var(--surface))] px-3 py-1 text-[var(--accent-ink)] ring-1 ring-[color-mix(in_srgb,var(--accent-ink)_22%,transparent)]">
                    Empfohlen
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm text-[var(--ink-2)]">{plan.tagline}</p>

              {/* Preisblock */}
              <div className="mt-6 min-h-[96px] border-b border-[var(--hairline)] pb-6">
                {plan.price ? (
                  <>
                    <p className="flex items-baseline gap-1.5">
                      <span className="metric text-[42px] font-medium leading-none text-[var(--ink)]">
                        {plan.price[billing]}
                      </span>
                      <span className="text-sm font-medium text-[var(--ink-3)]">
                        {yearly ? "/ Jahr" : "/ Monat"}
                      </span>
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-[var(--ink-2)]">
                      {yearly ? (
                        <>
                          <span className="metric">≈ {plan.perMonth} / Monat</span>
                          <span className="rounded-full bg-[color-mix(in_srgb,var(--nutrition-ink)_12%,transparent)] px-2.5 py-0.5 text-xs font-semibold text-[var(--nutrition-ink)]">
                            {plan.savings}
                          </span>
                          {plan.yearlyTrial && (
                            <span className="well !rounded-full px-2.5 py-0.5 text-xs font-semibold text-[var(--ink)]">
                              {plan.yearlyTrial}
                            </span>
                          )}
                        </>
                      ) : (
                        <span>Monatlich flexibel kündbar</span>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="metric text-[42px] font-medium leading-none text-[var(--ink)]">
                      0 €
                    </p>
                    <p className="mt-3 text-[13px] text-[var(--ink-2)]">
                      Dauerhaft kostenlos nutzen
                    </p>
                  </>
                )}
              </div>

              {/* Highlights */}
              <ul className="mt-6 flex-1 space-y-3.5">
                {plan.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[14.5px] leading-snug text-[var(--ink)]">
                    <span
                      className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full"
                      style={{
                        background: plan.recommended
                          ? "color-mix(in srgb, var(--accent-ink) 14%, transparent)"
                          : "var(--well)",
                        color: plan.recommended ? "var(--accent-ink)" : "var(--ink-2)",
                      }}
                    >
                      <Check size={12} />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn mt-8 w-full ${plan.recommended ? "btn-primary" : "btn-glass"}`}
              >
                {plan.price
                  ? yearly && plan.yearlyTrial
                    ? "Testwoche im App Store prüfen"
                    : `${plan.name} wählen`
                  : "Kostenlos laden"}
              </a>
              </SpecularSurface>
            </article>
          );
        })}
      </div>

      <div className="mx-auto mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-[var(--ink-2)]">
        <p>
          <strong>Du nutzt Capt’n schon kostenlos?</strong> Deine bisherigen Gratislimits gelten
          noch 30 Tage ab dem ersten Hinweis in der App. Du behältst deine Pläne, Einträge und
          deinen Verlauf. Das 14-Tage-Geschenk für berechtigte Konten endet automatisch und kostet nichts.
        </p>
        <p>
          Startplan, Anpassung und die beiden Fotos gelten einmal pro Free-Konto.
          Jeden Montag um 0 Uhr UTC bekommst du wieder fünf Fragen für den Chat.
          In älteren App-Versionen siehst du deine aktuellen Limits im Profil.
        </p>
      </div>

      {/* Funktionsvergleich (inspiriert von SubscriptionFeatureMatrix.swift) */}
      <details className="faq card mt-7 overflow-hidden">
        <summary className="flex min-h-[68px] items-center justify-between gap-4 px-6 py-4 sm:px-8">
          <div>
            <span className="block text-[16px] font-semibold text-[var(--ink)]">
              Was ist enthalten?
            </span>
            <span className="mt-0.5 block text-xs text-[var(--ink-3)]">
              Free und Premium ab App-Version 2.5
            </span>
          </div>
          <span className="chevron flex h-9 w-9 flex-none items-center justify-center rounded-full bg-[var(--well)] text-[var(--ink-2)]">
            <ChevronDown size={17} />
          </span>
        </summary>

        <div className="border-t border-[var(--hairline)] px-4 py-4 sm:px-8 sm:py-5">
          {/* Desktop-Spaltenköpfe */}
          <div className="hidden grid-cols-[1.5fr_1fr_1fr] items-center gap-3 pb-3 sm:grid">
            <span className="instrument-label text-[var(--ink-3)]">Funktion</span>
            <span className="instrument-label text-center text-[var(--ink-3)]">Free</span>
            <span className="instrument-label text-center text-[var(--accent-ink)]">Premium</span>
          </div>

          <div className="divide-y divide-[var(--hairline)]">
            {FEATURE_MATRIX.map((row) => (
              <div
                key={row.label}
                className="grid gap-2.5 py-3.5 sm:grid-cols-[1.5fr_1fr_1fr] sm:items-center sm:gap-3"
              >
                <div className="text-[14.5px] font-medium text-[var(--ink)]">{row.label}</div>

                {/* Tarifvergleich auf kleinen Bildschirmen */}
                <div className="well grid grid-cols-2 gap-1 p-1 sm:contents">
                  {(
                    [
                      ["Free", row.free, false],
                      ["Premium", row.premium, true],
                    ] as const
                  ).map(([tierName, val, highlight]) => (
                    <div
                      key={tierName}
                      className={`flex flex-col items-center justify-center rounded-[12px] py-2 sm:py-1.5 ${
                        highlight
                          ? "bg-[var(--surface)] shadow-[0_1px_3px_rgba(17,19,23,0.06)] sm:bg-[color-mix(in_srgb,var(--accent-ink)_7%,transparent)] sm:shadow-none"
                          : ""
                      }`}
                    >
                      <span
                        className={`instrument-label mb-1 text-[9.5px] sm:hidden ${
                          highlight ? "text-[var(--accent-ink)]" : "text-[var(--ink-3)]"
                        }`}
                      >
                        {tierName}
                      </span>
                      {val === true ? (
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${
                            highlight
                              ? "bg-[color-mix(in_srgb,var(--accent-ink)_14%,transparent)] text-[var(--accent-ink)]"
                              : "bg-[color-mix(in_srgb,var(--nutrition-ink)_14%,transparent)] text-[var(--nutrition-ink)]"
                          }`}
                          aria-label="enthalten"
                        >
                          <Check size={12} />
                        </span>
                      ) : val === false ? (
                        <span className="text-sm text-[var(--ink-3)]" aria-label="nicht enthalten">
                          –
                        </span>
                      ) : (
                        <span
                          className={`metric text-[13.5px] font-semibold ${
                            highlight ? "text-[var(--accent-ink)]" : "text-[var(--ink)]"
                          }`}
                        >
                          {val}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </details>

      <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-[var(--ink-3)]">
        Preise für Deutschland inklusive MwSt. Bis einschließlich 17. Dezember 2026 kostet Premium
        7,99 € monatlich oder 69,99 € jährlich. Laufende Abos behalten ihren Preis.
        Die Ersparnis bezieht sich auf zwölf Monatszahlungen zum neuen Preis.
        Die Testwoche gilt für berechtigte Jahresabos. Danach wird der volle Jahrespreis fällig.
        Abos verlängern sich automatisch, bis du sie bei Apple kündigst. Maßgeblich ist der Preis
        im App Store vor deiner Bestätigung.
      </p>
    </>
  );
}
