import LegalPage from "@/components/LegalPage";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Datenschutz (App)",
  description:
    "Datenschutzerklärung der Capt’n-App für iPhone, Apple Watch und die Android-Beta / Capt’n app privacy policy.",
  alternates: { canonical: "/app-datenschutz" },
};

const Mail = () => <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export default function AppDatenschutzPage() {
  return (
    <LegalPage>
      {/* ══════════════ DEUTSCH ══════════════ */}
      <div>
        <h1>Datenschutzerklärung der Capt&apos;n-App</h1>
        <p>Stand 16. Dezember 2026 · <a href="#en">English version below</a></p>
        <p>
          Diese Erklärung gilt für Capt’n auf dem iPhone, der Apple Watch und in der Android-Beta.
          Die Angaben zu einzelnen Funktionen gelten jeweils für die Plattformen, die sie unterstützen.
          Für die Website gilt die{" "}
          <a href="/datenschutz">Datenschutzerklärung der Website</a>.
        </p>

        <h2>1. Verantwortlicher</h2>
        <p>
          Für iPhone und Apple Watch ist Erhan Kesbic verantwortlich. Anbieterin und
          Verantwortliche für die Android-Beta ist die PrAx Digital Solutions Erhan Kesbic
          Felix Miehe GbR, vertreten durch Erhan Kesbic und Felix Miehe.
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
            <strong>Bestätigung der Nutzungsbedingungen.</strong> In deinem Konto speichern wir,
            welche Fassung du wann akzeptiert hast. Das ist von deiner Einwilligung in die
            Datenweitergabe für KI-Coaching getrennt.
          </li>
          <li>
            <strong>Android-Beta ab 0.2.2.</strong> Die Beta nutzt dein Capt’n-Konto und synchronisiert
            Profil, Trainings- und Ernährungsdaten mit unserem Server. Anmeldedaten für die Sitzung
            und laufende Trainingsentwürfe liegen verschlüsselt auf dem Gerät. Der Schlüssel liegt
            im Android Keystore. Für die Fotoanalyse wählst du ein Bild selbst aus.
            In der Android-Beta sind Käufe und Cloud-Sprachausgabe deaktiviert.
          </li>
          <li>
            <strong>Fotos und Barcodes ab Android-Beta 0.3.0.</strong> Für die Fotoanalyse kannst du ein
            Bild auswählen oder mit deiner Kamera aufnehmen. Erst wenn du die Analyse bestätigst,
            überträgt Capt’n das Bild zur Auswertung. Zum Scannen eines Produktcodes kannst du den
            Scanner der Google Play-Dienste nutzen. Capt’n erhält den erkannten Code. Erst wenn du
            „Barcode nachschlagen“ antippst, wird die Nummer zur Produktsuche übermittelt.
            Mahlzeitenfavoriten liegen verschlüsselt auf dem Gerät. Du kannst einzelne Vorlagen
            entfernen. Beim Abmelden werden die lokalen Favoriten gelöscht.
          </li>
          <li>
            <strong>Health Connect ab Android-Beta 0.3.0.</strong> Wenn du die jeweiligen Leserechte erteilst,
            zeigt Capt’n Schritte, aktive Kalorien, Schlafdauer, Ruhepuls und Herzfrequenzvariabilität auf
            deinem Gerät an. Gewichtsmessungen der letzten 30 Tage kannst du nach einer Vorschau in dein
            Capt’n-Konto übernehmen. Dann werden sie auf unserem Server gespeichert und können bei gesondert
            freigegebenem KI-Coaching in Anfragen einfließen. Ohne gesonderte Freigabe bleiben die Aktivitäts- und
            Erholungswerte auf deinem Gerät. Wenn du sie zusätzlich fürs KI-Coaching freigibst, übermittelt
            Capt’n bei geöffneter App die erlaubten Tageswerte und Sieben-Tage-Durchschnitte an unser
            Backend. Wir speichern die letzte Zusammenfassung in deinem Konto. Mit deiner KI-Einwilligung
            können die Werte in Chats, Pläne, Briefings und Analysen bei den unten genannten KI-Anbietern
            einfließen. Unter Profil → Health Connect kannst du die Freigabe widerrufen. Der Widerruf löscht
            die Zusammenfassung, sobald er den Server erreicht. Bereits erstellte Pläne, Antworten und
            bestätigte Gewichtsimporte bleiben erhalten.
            Beim Export kannst du manuell erfasste Gewichte, Workouts, Wasser und Nährstoffsummen auswählen.
            Erst nach Freigabe und Bestätigung schreibt Capt’n sie in Health Connect. Dort können andere von
            dir berechtigte Apps darauf zugreifen. Du kannst Zugriffe im Profil und in den Android-Einstellungen
            widerrufen. Bereits übertragene Kopien löschst du getrennt in deinem Konto und in Health Connect.
            Wir verwenden diese Gesundheitsdaten für die von dir ausgewählten Fitnessfunktionen.
          </li>
          <li>
            <strong>Sprache ab Android-Beta 0.3.0.</strong> Auf unterstützten Geräten nutzt Capt’n nach deiner
            Freigabe die lokale Android-Spracherkennung und eine installierte Offline-Stimme. Capt’n speichert
            keine Tonaufnahmen. Ein Diktat kannst du vor dem Senden prüfen. Im ausdrücklich gestarteten
            Sprachmodus sendet Capt’n erkannte Sätze automatisch als Chattext an den Coach gemäß Abschnitt 4
            und hört nach jeder Antwort wieder zu. Der Modus endet beim Stoppen oder Verlassen des Chats.
          </li>
          <li>
            <strong>Wear OS ab Android-Beta 0.3.0.</strong> Wenn du deine gekoppelte Uhr im Profil auswählst,
            überträgt Capt’n Training, Sätze, Pausen, Kalorien, Trinkmenge, Tagesziele und Trainingsserie
            über die Google Play-Dienste zwischen Smartphone und Uhr. Auf der Uhr bestätigte Änderungen werden
            über das Smartphone im Konto gespeichert. Kalorien und Serie können auf dem Zifferblatt sichtbar
            sein. Die Freigabe endet beim Trennen im Profil oder beim Abmelden. Die Anzeige auf dem Zifferblatt
            kann noch wenige Minuten sichtbar bleiben.
          </li>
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
            <strong>Mikrofon und Capt&apos;n Voice auf iOS.</strong> Spracheingaben und das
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
            <strong>App bereitstellen</strong> – Konto, gespeicherte Pläne, Tracking und Abo: Vertragserfüllung (Art. 6 Abs. 1
            lit. b DSGVO).
          </li>
          <li>
            <strong>KI-Coaching.</strong> Für die Übermittlung an die in Abschnitt 4 genannten KI-Dienste bitten
            wir dich gesondert um deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und für Gesundheitsdaten
            Art. 9 Abs. 2 lit. a DSGVO). Du kannst in den Coach-Einstellungen jederzeit für die Zukunft
            widerrufen. Du kannst weiterhin Training und Ernährung manuell erfassen.
          </li>
          <li>
            <strong>Gesundheits- und Zyklusdaten</strong> – Angaben zu Körper, Beschwerden, Ernährung, Mikronährstoffen,
            Schlaf, optionale Zyklus- und Symptomdaten sowie Werte aus Apple Health und Health Connect sind besondere Kategorien
            personenbezogener Daten. Wir verarbeiten sie ausschließlich mit deiner ausdrücklichen Einwilligung
            (Art. 9 Abs. 2 lit. a DSGVO), die du bei der Registrierung, bei der Aktivierung des Zyklus-Trackings,
            gesondert für das Zyklus-KI-Coaching sowie mit der Freigabe in Apple Health oder Health Connect erteilst. Du kannst jede
            Einwilligung jederzeit widerrufen: Zyklus-KI-Coaching oder Zyklus-Tracking direkt in den
            Zyklus-Einstellungen deaktivieren bzw. alle Zyklusdaten dort löschen, den Zugriff auf Apple Health in den
            iOS-Einstellungen entziehen oder dein Konto löschen.
          </li>
          <li>
            <strong>Mikrofon und Spracherkennung.</strong> Der Zugriff erfolgt nur nach deiner Freigabe
            und wenn du Diktat oder Sprachmodus startest (Art. 6 Abs. 1 lit. a DSGVO). Du kannst die
            Freigabe jederzeit in den Einstellungen von iOS oder Android widerrufen.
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
            <strong>KI-Coaching ab iOS-Version 2.4 und Android-Beta 0.2.2.</strong> Für Coach-Antworten, Trainings- und Ernährungspläne,
            Briefings, Wochenrückblicke, Fortschrittsanalysen und die Mahlzeitenerkennung können wir je nach
            Aufgabe deinen Vornamen, Profil- und Gesundheitsdaten, Trainings- und Ernährungsverlauf,
            Mikronährstoffe, freigegebene Apple-Health-Werte, Nachrichten und zugehörigen Chatverlauf,
            diktierten Text oder ein Essensfoto übermitteln. Für Zyklusdaten ist zusätzlich deine ausdrückliche
            Freigabe für Zyklus-KI-Coaching erforderlich.
          </li>
          <li>
            <strong>OpenRouter, Inc. und Modellanbieter.</strong> Mit deiner Einwilligung senden wir jede
            neue Anfrage zuerst über OpenRouter an den Anbieter, der Metas Modell Muse Ember 1.1 ausführt
            (z. B. Google über Vertex AI). Die Verarbeitung kann außerhalb der EU stattfinden. Wir beschränken
            die Auswahl auf Endpunkte, die OpenRouter als „Zero Data Retention“ ausweist. Wir speichern
            deine Entscheidung, den Zeitpunkt und die Version des Hinweises in deinem Konto.
          </li>
          <li>
            <strong>OpenAI, L.L.C. (USA).</strong> Nur bei einem technischen Fehler während der Verarbeitung
            durch Muse übermitteln wir die für dieselbe Anfrage erforderlichen Daten an OpenAI, damit
            GPT-6 Luna übernehmen kann. Eine inhaltliche Ablehnung löst keinen Wechsel aus. Die optionale
            Cloud-Stimme ist ein eigener Dienst. Dafür erhält OpenAI den vorzulesenden Text. Wir übermitteln
            keine Mikrofonaufnahmen an die KI-Dienste.
          </li>
          <li>
            <strong>Bestehende Konten.</strong> Eine frühere Beschränkung auf OpenAI gibt keine Daten für
            Muse frei. Ohne Einwilligung bleibt das KI-Coaching deaktiviert. Für Zyklusdaten ist zusätzlich
            die separate Freigabe in den Zyklus-Einstellungen erforderlich.
          </li>
          <li>
            <strong>Übergang von älteren Versionen.</strong> Bis zur Veröffentlichung von 2.4 gilt
            für bisherige Konten ohne die neue Bestätigung die bisherige Verarbeitung. Bei 2.3
            fragt Capt’n je nach Freigabe zuerst Muse oder ausschließlich OpenAI an. Bei 2.2
            nutzt der persönliche Coach OpenAI. Der getrennte Muse-Chat übermittelt nach Freigabe
            nur diesen Chat über OpenRouter. Nach der Umstellung kann für KI-Funktionen ein
            App-Update erforderlich sein.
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
        <p>Auch ohne App kannst du die <a href="/konto-loeschen">Löschung deines Kontos und deiner Daten beantragen</a>.</p>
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
        <p>Last updated December 16, 2026</p>
        <p>
          This policy applies to Capt’n for iPhone, Apple Watch and the Android beta.
          Feature-specific information applies only on platforms that offer the feature. The German version above is
          authoritative.
        </p>

        <h2>1. Controller</h2>
        <p>
          Erhan Kesbic is the controller for iPhone and Apple Watch. The Android beta provider
          and controller is PrAx Digital Solutions Erhan Kesbic Felix Miehe GbR, represented
          by Erhan Kesbic and Felix Miehe.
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
            <strong>Terms of Use.</strong> We record the version you accepted and when you accepted
            it in your account. This is separate from consent to share data for AI coaching.
          </li>
          <li>
            <strong>Android beta from 0.2.2.</strong> The beta uses your Capt’n account and syncs
            your profile, training and nutrition data with our server. Session credentials and workout
            drafts are encrypted on your device using a key in Android Keystore. You select individual
            images for food analysis. Purchases and cloud voice playback are disabled in the Android beta.
          </li>
          <li>
            <strong>Photos and barcodes from Android beta 0.3.0.</strong> You can select an existing
            picture or take a photo with your camera. Capt’n sends the picture for analysis only after
            you confirm. You can scan product codes with the Google Play services scanner. Capt’n
            receives the detected code and sends it for product lookup only when you tap the lookup button.
            Favorite meal templates are encrypted on your device. You can remove individual templates.
            Signing out deletes your local favorites.
          </li>
          <li>
            <strong>Health Connect from Android beta 0.3.0.</strong> With the corresponding read permissions,
            Capt’n displays steps, active calories, sleep duration, resting heart rate and heart rate variability
            on your device. You can preview weight measurements from the last 30 days and confirm an import
            to your Capt’n account. Imported weights are stored on our server and may be included in coaching
            requests if you separately consent to AI coaching. Activity and recovery data stays on your device
            unless you separately enable it for AI coaching. With your permission, Capt’n sends the selected
            daily values and seven-day averages to our backend while the app is open. We store the latest
            summary in your account. With your AI consent, the providers listed below may process these
            values for chats, plans, briefings and analyses. You can withdraw access under Profile →
            Health Connect. We delete the summary once the server receives your withdrawal. Existing plans,
            responses and confirmed weight imports remain available.
            With write permissions and your confirmation, you can export manually recorded weights, workouts,
            water intake and nutrition totals to Health Connect. Other apps you authorize there can read them.
            You may revoke permissions in your profile or Android settings. Previously copied data can be
            deleted separately in your account and in Health Connect. We use this health data for the fitness
            features you choose.
          </li>
          <li>
            <strong>Voice from Android beta 0.3.0.</strong> On supported devices, Capt’n uses local Android
            speech recognition with your permission and an installed offline voice. Capt’n does not store audio
            recordings. You can review dictation before sending it. If you start conversation mode, recognized
            sentences are sent automatically as chat text to the coach as described in section 4. Listening
            resumes after each reply until you stop the mode or leave the chat.
          </li>
          <li>
            <strong>Wear OS from Android beta 0.3.0.</strong> When you select a paired watch in your profile,
            Capt’n uses Google Play services to exchange workout, set, rest, calorie, water, daily goal and
            training streak information between the phone and watch. Changes confirmed on your watch are saved
            to your account through your phone. Calories and streaks may appear on the watch face.
            Disconnecting in your profile or signing out ends access. Watch face values may remain visible
            for a few minutes.
          </li>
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
            <strong>Microphone and Capt&apos;n Voice on iOS.</strong> Voice input and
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
            <strong>Providing the app</strong> – account, saved plans, tracking and subscriptions: performance of contract
            (Art. 6(1)(b) GDPR).
          </li>
          <li>
            <strong>AI coaching.</strong> We ask for separate consent before sharing data with the AI services
            listed in section 4 (Art. 6(1)(a) GDPR and, for health data, Art. 9(2)(a) GDPR). You may withdraw
            consent for future requests at any time in your coach settings. You can continue logging workouts
            and meals manually.
          </li>
          <li>
            <strong>Health and cycle data</strong> – body, complaints, nutrition, micronutrients, sleep, optional cycle
            and symptom data and values from Apple Health and Health Connect are special categories of personal data. We process them strictly
            with your explicit consent (Art. 9(2)(a) GDPR), given at sign-up, when activating Cycle Tracking,
            separately for Cycle AI Coaching and when granting Apple Health or Health Connect permissions. You may withdraw consent at
            any time by disabling or deleting Cycle data in Cycle Settings, revoking Apple Health access in iOS
            Settings, or deleting your account.
          </li>
          <li>
            <strong>Microphone and speech recognition.</strong> Access requires your permission and only
            occurs when you start dictation or conversation mode (Art. 6(1)(a) GDPR). You may revoke permission
            at any time in iOS or Android settings.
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
            <strong>AI coaching from iOS version 2.4 and Android beta 0.2.2.</strong> For coaching replies, training and meal plans, briefings,
            weekly check-ins, progress analysis and food recognition, we may send your first name, profile and
            health data, training and nutrition history, micronutrients, shared Apple Health data, messages and
            relevant chat history, dictated text or a meal photo, depending on the task. Cycle data also requires
            your separate permission for Cycle AI Coaching.
          </li>
          <li>
            <strong>OpenRouter, Inc. and model providers.</strong> With your consent, we first send each
            new request through OpenRouter to the provider running Meta’s Muse Ember 1.1 (for example Google
            via Vertex AI). Processing may take place outside the EU. We restrict routing to endpoints listed
            by OpenRouter as “Zero Data Retention”. We store your decision, its timestamp and the version
            of the notice in your account.
          </li>
          <li>
            <strong>OpenAI, L.L.C. (USA).</strong> Only if Muse encounters a technical issue do we send
            the data needed for that request to OpenAI so GPT-6 Luna can take over. A content refusal never
            triggers this switch. The optional cloud voice is a separate service. OpenAI receives the text
            to read aloud. We do not send microphone recordings to the AI services.
          </li>
          <li>
            <strong>Existing accounts.</strong> A previous OpenAI-only setting does not grant permission to
            share data with Muse. Without consent, AI coaching stays off. Cycle data also requires separate
            permission in cycle settings.
          </li>
          <li>
            <strong>Earlier versions.</strong> Until version 2.4 is released, existing accounts
            that have yet to accept the updated terms retain their previous processing arrangements.
            Version 2.3 contacts Muse first or uses OpenAI alone depending on your permission.
            Version 2.2 uses OpenAI for personal coaching. Its separate Muse chat only sends that
            conversation through OpenRouter after permission. You may need to update the app to
            continue using AI features after the switch.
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
        <p>You can <a href="/konto-loeschen#en">request account and data deletion</a> without the app.</p>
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
