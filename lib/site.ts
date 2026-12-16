/**
 * Zentrale Quelle für Links, Preise, Funktionsmatrix und App-Daten.
 * Preise und Limits passen zur App:
 *  - Preise: App Store Connect (Gruppe „Abos“, Deutschland)
 *  - Limits: Captn/Views/Subscription/SubscriptionFeatureMatrix.swift
 *  - Plattform: iPhone ab iOS 26, Apple Watch ab watchOS 10
 */
export const APP_STORE_URL =
  "https://apps.apple.com/de/app/captn-ki-fitness-ern%C3%A4hrung/id6759269133";

export const SUPPORT_EMAIL = "support@getcaptn.de";

export const SITE_URL = "https://getcaptn.de";

export type Billing = "monthly" | "yearly";

export type Plan = {
  id: "free" | "premium";
  name: string;
  tagline: string;
  /** Preis je Abrechnungszeitraum; null = kostenlos */
  price: Record<Billing, string> | null;
  /** Nur Jahresabo: umgerechnet je Monat und Ersparnis wie in der App */
  perMonth?: string;
  savings?: string;
  /** Kostenlose Testphase am Jahresabo (Einführungsangebot in App Store Connect) */
  yearlyTrial?: string;
  highlights: string[];
  recommended?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    tagline: "Für dein Training und dein Tagebuch",
    price: null,
    highlights: [
      "Ein KI-Startplan für 7 Tage, wahlweise für Training oder Ernährung",
      "Eine KI-Anpassung und zwei Essensfotos zum Ausprobieren",
      "5 Fragen an den Coach pro Woche",
      "Training und Mahlzeiten selbst eintragen",
      "Gespeicherte Pläne und Verlauf behalten",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Für alle, die ihre Pläne regelmäßig anpassen",
    price: { monthly: "9,99 €", yearly: "79,99 €" },
    perMonth: "6,67 €",
    savings: "39,89 € im Jahr sparen",
    yearlyTrial: "7 Tage gratis bei Berechtigung",
    recommended: true,
    highlights: [
      "5 KI-Pläne pro Tag mit bis zu 8 Wochen Laufzeit",
      "30 KI-Anpassungen pro Tag",
      "60 Fragen an den Coach pro Tag",
      "5 Essensfotos pro Tag analysieren",
      "10 KI-Analysen pro Tag zu Fortschritt und Ernährung",
    ],
  },
];

export type FeatureCell = string | boolean;

export const FEATURE_MATRIX: {
  label: string;
  free: FeatureCell;
  premium: FeatureCell;
}[] = [
  { label: "Tagebuch und bisherige Pläne", free: true, premium: true },
  { label: "KI-Pläne für Training oder Ernährung", free: "1 × 7 Tage", premium: "5 pro Tag" },
  { label: "KI-Anpassungen", free: "1 einmalig", premium: "30 pro Tag" },
  { label: "Essensfotos", free: "2 einmalig", premium: "5 pro Tag" },
  { label: "Coach-Chat", free: "5 pro Woche", premium: "60 pro Tag" },
  { label: "KI-Fortschrittsanalyse", free: "Vorschau", premium: "10 pro Tag" },
  { label: "Datenexport und Kontolöschung", free: true, premium: true },
];
