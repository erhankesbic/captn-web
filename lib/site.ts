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
  id: "free" | "basic" | "premium";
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
    tagline: "Für den Start ohne Risiko",
    price: null,
    highlights: [
      "10 KI-Anfragen pro Tag",
      "KI-Trainingspläne bis 2 Wochen",
      "Live-Workout mit Pausen-Chronograph",
      "Ernährung per Text, Barcode oder manuell",
      "Apple Watch, Apple Health & Widgets",
    ],
  },
  {
    id: "basic",
    name: "Basic",
    tagline: "Adaptives Coaching für jeden Tag",
    price: { monthly: "4,99 €", yearly: "44,99 €" },
    perMonth: "3,75 €",
    savings: "−24 %",
    yearlyTrial: "7 Tage gratis",
    highlights: [
      "30 KI-Anfragen pro Tag",
      "3 Essens-Fotoanalysen pro Tag",
      "KI-Trainingspläne bis 6 Wochen",
      "Plan-Tuning & Trainingsbereitschaft",
      "Post-Workout-Anpassung & Übungstausch",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Die komplette Coaching-Suite",
    price: { monthly: "7,99 €", yearly: "69,99 €" },
    perMonth: "5,83 €",
    savings: "−27 %",
    yearlyTrial: "7 Tage gratis",
    recommended: true,
    highlights: [
      "60 KI-Anfragen pro Tag",
      "5 Essens-Fotoanalysen pro Tag",
      "KI-Trainingspläne bis 8 Wochen",
      "Vollständige KI-Fortschrittsanalyse",
      "Workouts bis zu 7 Tage flexibel verschieben",
    ],
  },
];

export type FeatureCell = string | boolean;

/** Spiegel von SubscriptionFeatureCatalog.rows in der App */
export const FEATURE_MATRIX: {
  label: string;
  free: FeatureCell;
  basic: FeatureCell;
  premium: FeatureCell;
}[] = [
  { label: "KI-Trainingspläne", free: "2 Wo.", basic: "6 Wo.", premium: "8 Wo." },
  { label: "KI-Fortschrittsanalyse", free: false, basic: false, premium: true },
  { label: "Essens-Fotoanalysen", free: false, basic: "3 / Tag", premium: "5 / Tag" },
  { label: "KI-Coach-Chat", free: "10 / Tag", basic: "30 / Tag", premium: "60 / Tag" },
  { label: "Training optimieren (Plan-Tuning)", free: false, basic: true, premium: true },
  { label: "Post-Workout-Anpassung", free: false, basic: true, premium: true },
  { label: "Trainingsbereitschaft & Erholung", free: false, basic: true, premium: true },
  { label: "KI-Übungsalternativen", free: false, basic: true, premium: true },
  { label: "Verpasste Sessions nachholen", free: false, basic: true, premium: true },
  { label: "Workouts flexibel verschieben", free: false, basic: "3 Tage", premium: "7 Tage" },
];
