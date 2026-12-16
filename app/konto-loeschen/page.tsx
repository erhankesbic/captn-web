import LegalPage from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Capt’n-Konto und Daten löschen",
  description: "So beantragst du die Löschung deines Capt’n-Kontos und der zugehörigen Daten, auch ohne App.",
  alternates: { canonical: "/konto-loeschen" },
};

function requestLink(subject: string) {
  return "mailto:" + SUPPORT_EMAIL + "?subject=" + encodeURIComponent(subject);
}

export default function DeleteAccountPage() {
  return (
    <LegalPage>
      <h1>Capt’n-Konto und Daten löschen</h1>
      <p>Capt’n für iPhone und Android · PrAx Digital Solutions · <a href="#en">English</a></p>
      <h2>Ohne App per E-Mail</h2>
      <p>
        Schreibe uns möglichst von der Adresse deines Capt’n-Kontos. Bitte ausdrücklich um
        die Löschung deines Kontos und der zugehörigen Daten. Wir prüfen, dass das Konto
        dir gehört. Schicke keine Passwörter, Bestätigungscodes oder Gesundheitsdaten.
      </p>
      <p><a href={requestLink("Bitte mein Capt’n-Konto und meine Daten löschen")}>
        Kontolöschung bei {SUPPORT_EMAIL} beantragen
      </a></p>
      <h2>Direkt in der App</h2>
      <p>Öffne dein Profil, wähle „Konto löschen“ oder „Account löschen“ und bestätige die Löschung.</p>
      <h2>Was wird gelöscht?</h2>
      <p>
        Die Löschung gilt für alle Geräte. Sie entfernt dein Konto und die damit verbundenen
        Daten wie Profil, Trainings, Ernährungsprotokolle, Essensfotos, Coach-Verläufe und
        Zyklusdaten. Bitte erwähne in deiner E-Mail, falls du auch die Löschung
        optionaler Nutzungsereignisse bei PostHog wünschst. Daten in Apple Health
        verwaltest du dort selbst. Gesetzlich aufzubewahrende Belege bleiben bis zum
        Ablauf der jeweiligen Aufbewahrungsfrist erhalten.
      </p>
      <p>
        <strong>Ein laufendes Abo kündigst du separat</strong> in der Aboverwaltung des Stores,
        über den du es abgeschlossen hast. Du kannst dein Konto unabhängig davon löschen lassen.
      </p>
      <p><a href="/app-datenschutz">Datenschutzerklärung der App</a></p>
      <h2 id="en">Delete your Capt’n account and data</h2>
      <p>
        You can request deletion without reinstalling Capt’n. Email us from the address
        associated with your account if possible and request deletion of your account and data.
        We verify account ownership. Please leave out passwords, verification codes and health data.
      </p>
      <p><a href={requestLink("Please delete my Capt’n account and data")}>
        Request account deletion at {SUPPORT_EMAIL}
      </a></p>
      <p>
        In the app, open your profile, choose “Delete account” and confirm.
        Deletion applies across devices and removes your account, profile, workouts, meals,
        food photos, coaching history and cycle records. Mention optional PostHog analytics
        events in your email if you want those deleted too. Manage Apple Health records
        in Apple Health. Receipts subject to legal retention requirements are kept until
        the applicable period expires.
      </p>
      <p>
        Cancel an active subscription separately in the store where you purchased it.
        You can request deletion regardless of your subscription status.
      </p>
      <p><a href="/app-datenschutz#en">App Privacy Policy</a></p>
    </LegalPage>
  );
}
