# Capt'n – Website

Landingpage für die App Capt'n (getcaptn.de, getcaptn.com leitet weiter). Next.js, TypeScript, Tailwind. Gehostet bei Vercel; jeder Push auf `main` geht live.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # ESLint prüfen
npm run build   # vor jedem Push
```

## Was wo steht

- `lib/site.ts` – App-Store-Link, Support-Adresse, **Preise und Abo-Limits**. Preise kommen aus App Store Connect, Limits aus `SubscriptionFeatureMatrix.swift` in der App. Ändert sich dort etwas, hier nachziehen.
- `app/page.tsx` – Startseite mit allen Texten, Hero, Bento-Features, Preis-Vergleich und FAQ.
- `components/AppExplorer.tsx`, `components/DuoShowcase.tsx`, `components/WatchShowcase.tsx` – interaktive iPhone-, iPhone-Duo- und Apple-Watch-Showcases (kalibrierte Titanium-Frames in `components/ui.tsx`).
- `components/LiquidGlassCanvas.tsx`, `components/LiquidMotion.tsx`, `components/NutritionInstrument.tsx` – Three.js-WebGL-Liquid-Glass-Optik, Spring-Motion-Primitives und interaktives 240°-Nährwert-Instrument.
- `app/app-datenschutz`, `app/app-nutzungsbedingungen` (sowie `app/datenschutz`, `app/impressum`) – die App-Rechtsseiten werden aus der App heraus verlinkt. Adressen nicht ändern.
- `public/screens/v5`, `public/duo`, `public/visuals`, `public/brand` – aktuelle v5.0-App-Screens (iPhone & iPhone Duo), Studio-Visuals und Marken-Assets als WebP (Quelle der Screens: `Captn/app_store_connect/liquid_glass_2026_11`).

## Design

Capt'n Design System v5.0 (Liquid Glass × RonDesignLab, Hell-/Dunkelmodus): Fläche `#F6F6F3` (Alabaster) / `#0B0C0F` (Graphite Velvet), Akzent `#089D85` / `#28E8C4`, Typografie in SF Pro (Fallback Inter). Tokens in `app/globals.css`.

Keine Cookies, kein Tracking, keine Drittanbieter-Einbindungen. Wer das ändert, muss Datenschutzerklärung und ggf. Einwilligung nachziehen.
