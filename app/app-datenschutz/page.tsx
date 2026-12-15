import LegalPage from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Datenschutz (App)",
  description:
    "Datenschutzerklärung der Capt'n-App für iPhone und Apple Watch / Privacy Policy of the Capt'n app.",
  alternates: { canonical: "/app-datenschutz" },
};

const Mail = () => <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function AppDatenschutzPage() {
  return (
    <LegalPage>
      {/* ══════════════ DEUTSCH ══════════════ */}
      <div>
        <h1>Datenschutzerklärung der Capt&apos;n-App</h1>
        <p>Stand: 15. Dezember 2026 · <a href="#en">English version below</a></p>
        <p>
          Diese Erklärung gilt für die App Capt&apos;n für iPhone und Apple Watch. Für die Website gilt die{" "}
          <a href="/datenschutz">Datenschutzerklärung der Website</a>.
        </p>

        <h2>1. Verantwortlicher</h2>
        <p>
          Erhan Kesbic
          <br />
          Seckbacher Landstraße 74
          <br />
          60389 Frankfurt am Main, Deutschland
          <br />
          E-Mail: <Mail />
        </p>

        <h2>2. Welche Daten wir verarbeiten</h2>
        <ul>
          <li>
            <strong>Konto:</strong> E-Mail-Adresse, Passwort (nur als Hash gespeichert), optional dein Name. Bei
            „Mit Apple anmelden“ erhalten wir von Apple eine Kennung und die E-Mail-Adresse, die du freigibst
            (auf Wunsch eine anonyme Weiterleitungsadresse von Apple).
          </li>
          <li>
            <strong>Profil- und Gesundheitsdaten:</strong> Alter, Geschlecht, Größe, Gewicht, Körperfettanteil,
            Körpermaße, Fitnesslevel, Ziele, Equipment, Beschwerden und Schmerzregionen, Allergien,
            Ernährungsvorlieben, Schlaf- und Alltagsgewohnheiten.
          </li>
          <li>
            <strong>Trainings-, Ernährungs- und Mikronährstoffdaten:</strong> Trainings- und Ernährungspläne, Workouts
            mit Sätzen, Gewichten und Anstrengung (RIR), Mahlzeiten, Wasser, Ziele, Streaks und Erfolge sowie
            Mikronährstoffe (Vitamine, Mineralstoffe, Ballaststoffe, Fettsäuren) und Nahrungsergänzungsmittel
            (Supplement-Vorlagen und -Einträge) aus Barcode-Scans, Lebensmitteldatenbanken (Open Food Facts, USDA
            FoodData Central), manuellen Eingaben oder KI-Schätzungen.
          </li>
          <li>
            <strong>Optionales Zyklus-Tracking (Art. 9 Abs. 2 lit. a DSGVO):</strong> Nur wenn du das Zyklus-Tracking
            ausdrücklich aktivierst, verarbeiten wir freiwillige Angaben zu Blutungen, Zyklusphasen, Symptomen,
            Energie und Stimmung, Basaltemperatur oder Handgelenkstemperatur, optionalen Biomarkern (z. B. LH-Tests,
            Zervixschleim) sowie deinen Notizen. Ein Diskret-Modus schützt sensible Begriffe auf dem Bildschirm und bei
            der Sprachausgabe. Eine Weitergabe an das KI-Coaching gemäß Abschnitt 4 erfolgt ausschließlich mit deiner gesonderten
            Einwilligung in den Zyklus-Einstellungen. Zyklusdaten werden niemals an Analyse- oder Werbe-SDKs (PostHog,
            RevenueCat) übermittelt und lassen sich jederzeit per 1-Tap exportieren oder vollständig löschen.
          </li>
          <li>
            <strong>Inhalte, die du eingibst:</strong> Fragen an den Coach und Mahlzeiten-Beschreibungen. Essensfotos
            für die Bildanalyse werden hochgeladen und bei der Mahlzeit gespeichert. Fortschrittsfotos bleiben nur auf
            deinem Gerät.
          </li>
          <li>
            <strong>Mikrofon, Spracherkennung und Sprachausgabe (Capt&apos;n Voice):</strong> Spracheingaben und das
            App-weite Diktieren werden direkt auf deinem Gerät über Apples On-Device-Spracherkennung verarbeitet
            (insbesondere zwingend lokal für sensible Gesundheits- und Zyklusnotizen). Es werden keine
            Roh-Audiodateien auf unsere Server hochgeladen oder gespeichert. Wenn du im Capt&apos;n Voice-Modus
            sprichst oder Coach-Antworten vorlesen lässt, wird der generierte Antworttext zur natürlichen Vertonung an
            OpenAI übermittelt und ohne dauerhafte Speicherung abgespielt – alternativ kannst du in den
            App-Einstellungen jederzeit die rein lokale iOS-Gerätestimme wählen.
          </li>
          <li>
            <strong>Apple Health (optional):</strong> Mit deiner jeweiligen Einzel-Freigabe liest die App Schritte,
            aktive Kalorien, Gewicht, Ruhepuls, Herzfrequenzvariabilität (HRV), Schlaf sowie – sofern von dir aktiviert
            – Zyklusdaten (Menstruationsfluss, Symptome, Basaltemperatur und Handgelenkstemperatur) und
            Ernährungs-Mikronährstoffe. Die Apple-Watch-App liest während eines Workouts Herzfrequenz und aktive
            Kalorien. Mit deiner Schreib-Freigabe schreibt Capt&apos;n Gewicht, Workouts, aktive Kalorien sowie optional
            Zyklus-Einträge und bis zu 19 Ernährungs-Mikronährstoffe (Vitamine, Mineralstoffe, Ballaststoffe u. a.)
            zurück. Gelesene Werte werden mit deinem Konto synchronisiert, damit Briefing, Trainingsbereitschaft,
            Nährstoff-Übersichten und Pläne sie nutzen können. Daten aus Apple Health werden niemals für Werbung oder
            Nutzungsanalyse verwendet.
          </li>
          <li>
            <strong>Abo:</strong> Abo-Stufe, Laufzeit und Kaufbelege. Die Zahlung selbst wickelt Apple ab; wir
            erhalten keine Zahlungsdaten.
          </li>
          <li>
            <strong>Geräte- und Nutzungsdaten:</strong> Push-Token für Benachrichtigungen, App-Version, Gerätetyp,
            Sprache sowie Ereignisse in der App (zum Beispiel „Workout abgeschlossen“, „Mahlzeit eingetragen“,
            „Abo-Seite angesehen“).
          </li>
        </ul>

        <h2>3. Zwecke und Rechtsgrundlagen</h2>
        <ul>
          <li>
            <strong>App bereitstellen</strong> – Konto, Pläne, Tracking, Coach, Abo: Vertragserfüllung (Art. 6 Abs. 1
            lit. b DSGVO).
          </li>
          <li>
            <strong>Gesundheits- und Zyklusdaten</strong> – Angaben zu Körper, Beschwerden, Ernährung, Mikronährstoffen,
            Schlaf, optionale Zyklus- und Symptomdaten sowie Werte aus Apple Health sind besondere Kategorien
            personenbezogener Daten. Wir verarbeiten sie ausschließlich mit deiner ausdrücklichen Einwilligung
            (Art. 9 Abs. 2 lit. a DSGVO), die du bei der Registrierung, bei der Aktivierung des Zyklus-Trackings,
            gesondert für das Zyklus-KI-Coaching sowie mit der Freigabe in Apple Health erteilst. Du kannst jede
            Einwilligung jederzeit widerrufen: Zyklus-KI-Coaching oder Zyklus-Tracking direkt in den
            Zyklus-Einstellungen deaktivieren bzw. alle Zyklusdaten dort löschen, den Zugriff auf Apple Health in den
            iOS-Einstellungen entziehen oder dein Konto löschen.
          </li>
          <li>
            <strong>Mikrofon und Spracherkennung</strong> – Zugriff erfolgt nur nach deiner Freigabe in iOS und
            ausschließlich, wenn du aktiv auf ein Mikrofon-Symbol oder „Mit Capt&apos;n sprechen“ tippst
            (Art. 6 Abs. 1 lit. a DSGVO). Widerruf jederzeit in den iOS-Einstellungen.
          </li>
          <li>
            <strong>Benachrichtigungen</strong> – nur, wenn du sie in iOS erlaubst (Art. 6 Abs. 1 lit. a DSGVO).
          </li>
          <li>
            <strong>Nutzungsanalyse</strong> – Auswertung der allgemeinen Nutzungsereignisse aus Abschnitt 2, verknüpft
            mit deiner Nutzer-ID, um die App zu verbessern und Fehler zu finden. Nur mit deiner Einwilligung (Art. 6
            Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG), die du im Onboarding oder in einer einmaligen Abfrage erteilst.
            Ohne Einwilligung verlässt kein Ereignis dein Gerät. Gesundheits-, Apple-Health-, Zyklus-, Mikronährstoff-
            und Sprachdaten werden niemals an PostHog oder RevenueCat übermittelt. Widerruf jederzeit unter Profil ›
            Einstellungen › Nutzungsanalyse.
          </li>
          <li>
            <strong>Passwort zurücksetzen</strong> – Versand des Codes per E-Mail: Vertragserfüllung.
          </li>
        </ul>

        <h2>4. Dienstleister und Empfänger</h2>
        <p>Wir setzen folgende Dienstleister ein, die Daten nur in unserem Auftrag verarbeiten:</p>
        <ul>
          <li>
            <strong>Convex, Inc.</strong> (USA) – Datenbank, Dateispeicher und Server-Funktionen der App. Hier liegen
            dein Konto und alle Daten aus Abschnitt 2, außer Fortschrittsfotos.
          </li>
          <li>
            <strong>KI-Coaching ab Version 2.3.</strong> Für Coach-Antworten, Trainings- und Ernährungspläne,
            Briefings, Wochenrückblicke, Fortschrittsanalysen und die Mahlzeitenerkennung können wir je nach
            Aufgabe deinen Vornamen, Profil- und Gesundheitsdaten, Trainings- und Ernährungsverlauf,
            Mikronährstoffe, freigegebene Apple-Health-Werte, Nachrichten und zugehörigen Chatverlauf,
            diktierten Text oder ein Essensfoto übermitteln. Für Zyklusdaten ist zusätzlich deine ausdrückliche
            Freigabe für Zyklus-KI-Coaching erforderlich.
          </li>
          <li>
            <strong>OpenRouter, Inc. und Modellanbieter.</strong> Wenn du Muse Ember 1.1 erlaubst, senden wir
            diese Daten zuerst über OpenRouter an den Anbieter, der das Modell von Meta ausführt
            (derzeit Google über Vertex AI). Die Verarbeitung kann außerhalb der EU stattfinden.
            Wir beschränken die Auswahl auf Endpunkte, die OpenRouter als „Zero Data Retention“ ausweist.
            Wir speichern deine Entscheidung und deren Zeitpunkt in deinem Konto. Du kannst die Freigabe in den
            Coach-Einstellungen oder über den Chat-Titel jederzeit für künftige Anfragen widerrufen.
          </li>
          <li>
            <strong>OpenAI, L.L.C. (USA).</strong> Wenn du OpenRouter nicht freigibst, bearbeitet GPT-6 Luna
            deine Coach-Anfragen. Bei technischen Problemen mit Ember senden wir die für dieselbe Anfrage
            erforderlichen Daten auch an OpenAI, damit Luna übernehmen kann. Für eine Cloud-Stimme erhält
            OpenAI den vorzulesenden Antworttext. Wir übermitteln keine Mikrofonaufnahmen an die KI-Dienste.
          </li>
          <li>
            <strong>Frühere Versionen.</strong> Version 2.2 bietet einen getrennten Ember-Chat.
            Wenn du ihn ausdrücklich freigibst, gehen nur der Text und der Verlauf dieses Chats
            über OpenRouter an den Modellanbieter. Der persönliche Coach dieser Version nutzt OpenAI.
          </li>
          <li>
            <strong>RevenueCat, Inc.</strong> (USA) – Verwaltung der Abos. Übermittelt werden deine Nutzer-ID und
            Kaufinformationen von Apple (keine Gesundheits-, Zyklus- oder Sprachdaten).
          </li>
          <li>
            <strong>PostHog, Inc.</strong> (Server in der EU) – Auswertung der Nutzungsereignisse, verknüpft mit deiner
            Nutzer-ID; nur mit deiner Einwilligung (keine Gesundheits-, Apple-Health-, Zyklus- oder Sprachdaten).
          </li>
          <li>
            <strong>Resend, Inc.</strong> (USA) – Versand der E-Mail zum Zurücksetzen des Passworts.
          </li>
          <li>
            <strong>Apple Inc.</strong> – „Mit Apple anmelden“, Käufe im App Store, Push-Benachrichtigungen,
            On-Device-Spracherkennung (Apple Speech) und Apple Health. Dafür gelten zusätzlich die
            Datenschutzbestimmungen von Apple.
          </li>
        </ul>
        <p>
          Für die Lebensmittelsuche fragt unser Server die freien Datenbanken Open Food Facts und USDA FoodData Central
          ab. Dabei werden nur Suchbegriff oder Barcode übermittelt, keine Daten über dich.
        </p>
        <p>
          Bei Anbietern in den USA erfolgt die Übermittlung auf Grundlage des EU-US Data Privacy Framework oder der
          EU-Standardvertragsklauseln. Wir verkaufen keine Daten und nutzen sie nicht für Werbung.
        </p>

        <h2>5. Speicherdauer und Löschung</h2>
        <p>
          Wir speichern deine Daten, solange dein Konto besteht. Optionale Zyklusdaten kannst du jederzeit gesondert in
          den Zyklus-Einstellungen per 1-Tap exportieren oder vollständig löschen. Unter Profil › Account löschen
          löschst du dein Konto jederzeit selbst; dabei entfernen wir sofort alle in Abschnitt 2 genannten Daten aus
          unserer Datenbank, einschließlich hochgeladener Essensfotos, Supplement- und Mikronährstoffdaten sowie aller
          Zyklusdaten. Mikrofon-Audiodaten und generierte Sprachausgaben werden weder auf dem Gerät noch auf unseren
          Servern dauerhaft gespeichert. Auf Anfrage per E-Mail löschen wir auch die Nutzungsereignisse bei PostHog.
          Was Capt&apos;n in Apple Health geschrieben hat, verwaltest du dort selbst. Gesetzliche Aufbewahrungspflichten
          (zum Beispiel für Belege) bleiben unberührt.
        </p>

        <h2>6. Sicherheit</h2>
        <p>
          Alle Verbindungen sind per TLS verschlüsselt. Anmelde-Token liegen in der iOS-Keychain. Passwörter speichern
          wir nur als Hash.
        </p>

        <h2>7. Keine automatisierten Entscheidungen &amp; kein Medizinprodukt</h2>
        <p>
          Die KI macht Vorschläge für Training, Ernährung und Wohlbefinden. Es gibt keine automatisierte Entscheidung
          mit rechtlicher oder ähnlich erheblicher Wirkung im Sinne von Art. 22 DSGVO. Capt&apos;n ist kein
          Medizinprodukt, ersetzt keine ärztliche Beratung, Diagnose oder Blutuntersuchung und eignet sich nicht als
          Verhütungsmethode.
        </p>

        <h2>8. Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit
          und Widerspruch sowie das Recht, erteilte Einwilligungen jederzeit für die Zukunft zu widerrufen. Schreib uns
          dazu an <Mail />. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim
          Hessischen Beauftragten für Datenschutz und Informationsfreiheit.
        </p>

        <h2>9. Änderungen</h2>
        <p>
          Wenn sich die App oder die eingesetzten Dienste ändern, passen wir diese Erklärung an. Es gilt die jeweils
          hier veröffentlichte Fassung.
        </p>
      </div>

      <hr />

      {/* ══════════════ ENGLISH ══════════════ */}
      <div id="en">
        <h1>Privacy Policy – Capt&apos;n App</h1>
        <p>Last updated: December 15, 2026</p>
        <p>
          This policy applies to the Capt&apos;n app for iPhone and Apple Watch. The German version above is
          authoritative.
        </p>

        <h2>1. Controller</h2>
        <p>
          Erhan Kesbic
          <br />
          Seckbacher Landstraße 74
          <br />
          60389 Frankfurt am Main, Germany
          <br />
          Email: <Mail />
        </p>

        <h2>2. Data we process</h2>
        <ul>
          <li>
            <strong>Account:</strong> email address, password (stored only as a hash), optionally your name. With
            “Sign in with Apple” we receive an identifier and the email address you choose to share (optionally an
            anonymous relay address from Apple).
          </li>
          <li>
            <strong>Profile and health data:</strong> age, sex, height, weight, body fat, body measurements, fitness
            level, goals, equipment, complaints and pain areas, allergies, dietary preferences, sleep and lifestyle
            habits.
          </li>
          <li>
            <strong>Training, nutrition and micronutrient data:</strong> training and meal plans, workouts with sets,
            weights and effort (RIR), meals, water, goals, streaks and achievements, as well as micronutrients
            (vitamins, minerals, fiber, fatty acids) and dietary supplements (supplement templates and logs) sourced
            from barcode scans, food databases (Open Food Facts, USDA FoodData Central), manual entries or AI
            estimates.
          </li>
          <li>
            <strong>Optional cycle tracking (Art. 9(2)(a) GDPR):</strong> only if you explicitly enable Cycle Tracking,
            we process voluntary entries on bleeding, cycle phases, symptoms, energy and mood, basal body or wrist
            temperature, optional biomarkers (e.g. LH tests, cervical mucus) and personal notes. Discreet Mode shields
            sensitive terms on screen and during voice playback. Cycle data is sent to AI coaching as described in section 4 solely with
            your separate opt-in in Cycle Settings, is never shared with analytics or advertising SDKs (PostHog,
            RevenueCat), and can be exported or permanently deleted in one tap at any time.
          </li>
          <li>
            <strong>Content you enter:</strong> questions to the coach and meal descriptions. Food photos for image
            analysis are uploaded and stored with the meal. Progress photos stay on your device only.
          </li>
          <li>
            <strong>Microphone, speech recognition and voice output (Capt&apos;n Voice):</strong> voice input and
            app-wide dictation run directly on your device via Apple on-device speech recognition (strictly on-device
            for sensitive health and cycle notes). No raw audio recordings are uploaded to or stored on our servers.
            When using Capt&apos;n Voice mode or reading coach replies aloud, the generated reply text (unless you
            select the local on-device iOS voice) is sent to OpenAI for natural text-to-speech playback without
            persistent audio storage.
          </li>
          <li>
            <strong>Apple Health (optional):</strong> with your individual permissions, the app reads steps, active
            energy, weight, resting heart rate, heart rate variability (HRV), sleep and—if you opt in—cycle data
            (menstrual flow, symptoms, basal body and wrist temperature) and dietary micronutrients. The Apple Watch
            app reads heart rate and active energy during a workout. With write permission, Capt&apos;n writes back
            weight, workouts, active energy and optionally cycle entries and up to 19 dietary micronutrients (vitamins,
            minerals, fiber, etc.). Values read are synced with your account so the briefing, training readiness,
            nutrient summaries and plans can use them. Apple Health data is never used for advertising or analytics.
          </li>
          <li>
            <strong>Subscription:</strong> tier, term and purchase receipts. Payment is handled by Apple; we receive no
            payment details.
          </li>
          <li>
            <strong>Device and usage data:</strong> push token, app version, device type, language and in-app events
            (e.g. “workout completed”, “meal logged”, “paywall viewed”).
          </li>
        </ul>

        <h2>3. Purposes and legal bases</h2>
        <ul>
          <li>
            <strong>Providing the app</strong> – account, plans, tracking, coach, subscription: performance of contract
            (Art. 6(1)(b) GDPR).
          </li>
          <li>
            <strong>Health and cycle data</strong> – body, complaints, nutrition, micronutrients, sleep, optional cycle
            and symptom data and Apple Health values are special categories of personal data. We process them strictly
            with your explicit consent (Art. 9(2)(a) GDPR), given at sign-up, when activating Cycle Tracking,
            separately for Cycle AI Coaching and when granting Apple Health permissions. You may withdraw consent at
            any time by disabling or deleting Cycle data in Cycle Settings, revoking Apple Health access in iOS
            Settings, or deleting your account.
          </li>
          <li>
            <strong>Microphone and speech recognition</strong> – accessed only after your iOS permission and solely
            when you actively tap a microphone icon or “Talk to Capt&apos;n” (Art. 6(1)(a) GDPR). Revoke at any time in
            iOS Settings.
          </li>
          <li>
            <strong>Notifications</strong> – only if you allow them in iOS (Art. 6(1)(a) GDPR).
          </li>
          <li>
            <strong>Usage analytics</strong> – analysis of the general usage events listed in section 2, linked to your
            user ID, to improve the app and fix bugs. Only with your consent (Art. 6(1)(a) GDPR, Section 25(1) TDDDG),
            given during onboarding or in a one-time prompt. Without consent no event leaves your device. Health, Apple
            Health, cycle, micronutrient and voice data are never sent to PostHog or RevenueCat. Withdraw at any time
            under Profile › Settings › Usage analytics.
          </li>
          <li>
            <strong>Password reset</strong> – sending the code by email: performance of contract.
          </li>
        </ul>

        <h2>4. Service providers and recipients</h2>
        <ul>
          <li>
            <strong>Convex, Inc.</strong> (USA) – database, file storage and server functions. Holds your account and
            all data from section 2 except progress photos.
          </li>
          <li>
            <strong>AI coaching from version 2.3.</strong> For coaching replies, training and meal plans, briefings,
            weekly check-ins, progress analysis and food recognition, we may send your first name, profile and
            health data, training and nutrition history, micronutrients, shared Apple Health data, messages and
            relevant chat history, dictated text or a meal photo, depending on the task. Cycle data also requires
            your separate permission for Cycle AI Coaching.
          </li>
          <li>
            <strong>OpenRouter, Inc. and model providers.</strong> If you allow Muse Ember 1.1, we first send
            these data through OpenRouter to the provider running Meta’s model (currently Google via Vertex AI).
            Processing may take place outside the EU. We restrict routing to endpoints listed by OpenRouter
            as “Zero Data Retention”. We store your choice and when you made it in your account. You can withdraw
            permission for future requests at any time in your coach settings or by tapping the chat title.
          </li>
          <li>
            <strong>OpenAI, L.L.C. (USA).</strong> If you do not allow OpenRouter, GPT-6 Luna handles your coaching
            requests. If Ember encounters a technical issue, we also send the data needed for that request to OpenAI
            so Luna can take over. When you select a cloud voice, OpenAI receives the reply to read aloud.
            We do not send microphone recordings to the AI services.
          </li>
          <li>
            <strong>Earlier versions.</strong> Version 2.2 offers a separate Ember chat. If you explicitly allow it,
            only the text and history of that chat go through OpenRouter to the model provider. The personal coach
            in that version uses OpenAI.
          </li>
          <li>
            <strong>RevenueCat, Inc.</strong> (USA) – subscription management (user ID and Apple purchase information;
            no health, cycle or voice data).
          </li>
          <li>
            <strong>PostHog, Inc.</strong> (servers in the EU) – analysis of usage events linked to your user ID; only
            with your consent (no health, Apple Health, cycle or voice data).
          </li>
          <li>
            <strong>Resend, Inc.</strong> (USA) – sending password reset emails.
          </li>
          <li>
            <strong>Apple Inc.</strong> – Sign in with Apple, App Store purchases, push notifications, on-device speech
            recognition (Apple Speech) and Apple Health; Apple&apos;s privacy policy applies in addition.
          </li>
        </ul>
        <p>
          For food search our server queries the open databases Open Food Facts and USDA FoodData Central, sending only
          the search term or barcode, no data about you. Transfers to US providers rely on the EU-US Data Privacy
          Framework or the EU Standard Contractual Clauses. We do not sell data or use it for advertising.
        </p>

        <h2>5. Retention and deletion</h2>
        <p>
          We keep your data for as long as your account exists. Optional cycle data can be exported or permanently
          deleted separately in one tap inside Cycle Settings at any time. Under Profile › Delete account you can
          delete your account at any time; all data listed in section 2, including uploaded food photos, supplement and
          micronutrient logs and all cycle data, is removed from our database immediately. Microphone audio and
          synthesised speech output are never stored persistently on your device or our servers. On request by email we
          also delete your usage events at PostHog. Data Capt&apos;n wrote to Apple Health is managed by you there.
          Statutory retention obligations remain unaffected.
        </p>

        <h2>6. Security</h2>
        <p>
          All connections are encrypted with TLS. Sign-in tokens are stored in the iOS Keychain. Passwords are stored
          only as hashes.
        </p>

        <h2>7. No automated decisions &amp; not a medical device</h2>
        <p>
          The AI makes suggestions for training, nutrition and wellness. There is no automated decision with legal or
          similarly significant effect within the meaning of Art. 22 GDPR. Capt&apos;n is not a medical device, does
          not replace medical advice, diagnosis or blood testing, and is not intended as a method of contraception.
        </p>

        <h2>8. Your rights</h2>
        <p>
          You have the right of access, rectification, erasure, restriction, data portability and objection, and you
          can withdraw consent at any time with effect for the future. Contact <Mail />. You may also lodge a complaint
          with a data protection supervisory authority.
        </p>

        <h2>9. Changes</h2>
        <p>We update this policy when the app or the services we use change. The version published here applies.</p>
      </div>

      <hr />
      <p>
        <a href="/app-nutzungsbedingungen">Nutzungsbedingungen der App / Terms of Use →</a>
      </p>
    </LegalPage>
  );
}
