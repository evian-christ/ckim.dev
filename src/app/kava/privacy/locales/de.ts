import type { DocumentContent } from "../../document";

export const de: DocumentContent = {
  metaTitle: "Kava Datenschutzerklärung",
  description: "Was Kava speichert, was es an die verbundenen Dienste sendet und wie du deine Daten löschst oder den Zugriff widerrufst.",
  heading: "Datenschutz-|erklärung",
  facts: ["Gültig ab: 31. Dezember 2026", "App: Kava", "Entwickler: Chan Kim"],
  short: { title: "Kurz gesagt", items: [
    "Keine Werbung und keine Nutzungsanalyse",
    "Kein Kava-Konto und kein Kava-Server, der deine Bücher oder deinen Leseverlauf speichert",
    "In Dropbox und OneDrive liest Kava nur und ändert nie deine Dateien",
    "Buchtitel gehen an MangaUpdates, um Infos zu den Büchern zu finden. Das kannst du ausschalten",
  ] },
  sections: [
    { title: "Auf deinem Gerät", body: [
      "Kava speichert Verbindungsdaten, Bibliothekslisten, Einstellungen, Leseverlauf, Favoriten, Lesezeichen, Markierungen, Notizen, Buchinfos und Cover *auf deinem Gerät*, ebenso die Bücher, die du importierst oder herunterlädst. Damit verbindet Kava deine Bibliotheken, zeigt deine Bücher an und öffnet sie dort, wo du aufgehört hast. Anmeldedaten liegen im Schlüsselbund des Geräts.",
      "Der Entwickler betreibt keinen Server, der deine Bücher oder deinen Leseverlauf speichert. Kava enthält keine Werbe- oder Analyse-SDKs und nutzt weder deine Bücher noch deinen Leseverlauf für Werbung.",
    ] },
    { title: "Deine Server und Freigaben", body: ["Wenn du Kavita, Komga, OPDS oder SMB verbindest, sendet Kava deine Anmeldedaten und seine Anfragen direkt an diesen Server. Unterstützt der Server es, werden auch Lesefortschritt und Favoriten gesendet. Wer den Server betreibt, kann Verbindungsdaten wie deine IP-Adresse sehen. Für alles, was dort gespeichert wird, gelten dessen eigene Richtlinien."] },
    { title: "Dropbox", body: [
      "Du meldest dich auf der Seite von Dropbox an. Kava bittet um die Berechtigungen account_info.read, files.metadata.read und files.content.read. Sie *erlauben nur das Lesen*, können aber deine ganze Dropbox umfassen und nicht nur den gewählten Ordner, damit du jeden Ordner auswählen kannst. Kava zeigt nur die unterstützten Bücher in diesem Ordner.",
      "Mit deiner Konto-ID, deinem Kontonamen und der ID deines Home-Namespace hält Kava Verbindungen auseinander. Aus Namen, IDs, Speicherorten, Typen, Größen, Versionen und Änderungen von Dateien und Ordnern entsteht deine Bibliothek. Cover und Bücher kommen direkt von Dropbox auf dein Gerät, nicht über den Entwickler. Kava lädt in deiner Dropbox nichts hoch, ändert oder löscht dort nichts und speichert dort auch keine Leseposition. Teambereiche in Dropbox Business sind nicht enthalten.",
    ] },
    { title: "OneDrive", body: [
      "Auf iPhone und iPad kannst du ein privates Microsoft-Konto verbinden. Geschäfts- und Schulkonten sowie SharePoint sind nicht enthalten. Kava bittet um die Berechtigung Files.Read. Sie *erlaubt nur das Lesen*, kann aber mehr Dateien umfassen als den gewählten Ordner. Kava zeigt nur die unterstützten Bücher in diesem Ordner.",
      "Kava nutzt deine Konto-ID und deinen Kontonamen sowie Namen, IDs, Speicherorte, Typen, Größen, Versionen und Änderungen von Dateien und Ordnern für dieselben Zwecke wie bei Dropbox. Cover und Bücher kommen direkt von Microsoft auf dein Gerät. Kava lädt in deinem OneDrive nichts hoch, ändert oder löscht dort nichts und speichert dort auch keine Leseposition.",
      "Die Anmeldewerkzeuge von Microsoft bewahren deine Anmeldung in einem eigenen Bereich von Kava im Schlüsselbund auf. Microsoft kann für Anmeldung, Sicherheit und Betrieb Konto-, Geräte-, Netzwerk- und Diagnosedaten verarbeiten, wie es in der Datenschutzerklärung von Microsoft steht. Der Entwickler erhält weder deine Anmeldetokens noch deine Bücher.",
    ] },
    { title: "Google Drive (nicht mehr unterstützt)", body: [
      "Kava verbindet sich nicht mehr mit Google Drive und bittet nicht um Zugriff auf ein Google-Konto. Bücher, die du über die App „Dateien“ aus Google Drive importierst, werden wie alle anderen importierten Dateien behandelt.",
      "Frühere Versionen konnten sich mit der reinen Leseberechtigung drive.readonly verbinden. Bibliotheksinfos und Downloads aus dieser Zeit können auf deinem Gerät bleiben, bis du sie entfernst oder die App löschst. Die Nutzung und Übertragung von Informationen, die Kava über Google APIs erhalten hat, entspricht der [Nutzerdatenrichtlinie für Google API-Dienste](googleUserData), einschließlich der Anforderungen zur eingeschränkten Nutzung (Limited Use). Diese Informationen werden nicht verkauft, nicht für Werbung genutzt und nicht zum Trainieren allgemeiner KI-Modelle verwendet.",
    ] },
    { title: "Buchinfos von anderen Diensten", body: [
      "Um Infos und Cover zu deinen Büchern zu finden, sendet Kava Buchtitel, Suchbegriffe oder Serien-IDs von MangaUpdates an MangaUpdates. Dazu gehören auch Titel aus verbundenen Bibliotheken. Das ist von Anfang an eingeschaltet. Du kannst es jederzeit unter Einstellungen › Erweiterte Einstellungen › Externe Metadatensuche ausschalten, auch bevor du eine Bibliothek verbindest.",
      "Verknüpfst du ein Werk selbst, sendet Kava deine Suche an den gewählten Dienst, MangaUpdates oder Open Library, auch wenn die automatische Suche aus ist. Aktualisierst du eine Verknüpfung mit Open Library, wird die Werk-ID dorthin gesendet. Automatisch nutzt Kava Open Library nie.",
      "Schaltest du „Mit alternativen Titeln suchen“ ein, sendet Kava Titel auch an Wikipedia, um den englischen Titel zu finden. Das ist anfangs ausgeschaltet.",
      "Der Inhalt deiner Bücher, deine Passwörter und deine Anmeldedaten werden *nicht an diese Dienste gesendet*. Sie und die Anbieter der Coverbilder können Verbindungsdaten wie deine IP-Adresse sehen. Frühere Versionen von Kava nutzen AniList statt MangaUpdates.",
    ] },
    { title: "iCloud und Backups", body: [
      "Wenn du eine iCloud-Bibliothek nutzt oder die iCloud-Bibliothekssynchronisierung einschaltest, speichert Apples iCloud je nach Funktion die Dateien dieser Bibliothek oder deine Bibliotheksinfos und deinen Lesestand samt Lesezeichen, Markierungen und Notizen. Eine Verbindung mit Dropbox oder OneDrive schaltet das nicht ein, und deren Anmeldedaten werden nicht synchronisiert. Für iCloud gelten die Richtlinien von Apple.",
      "Andere Daten der App können je nach Einstellung im Backup deines Geräts enthalten sein. Zum Lesen heruntergeladene Bücher gehören nicht dazu.",
    ] },
    { title: "Käufe", body: ["Kava Pro wird über Apples App Store gekauft und wiederhergestellt. Kava prüft, ob du es hast, um die Pro-Funktionen freizuschalten. Der Entwickler erhält deine Zahlungsdaten nicht."] },
    { title: "Deine Daten löschen", body: [
      ["*Eine Verbindung:* Öffne sie unter Einstellungen › Verbindungen und tippe auf „Trennen“.", "*Einen Download:* Wähle im Menü des Buchs „Download löschen“.", "*Ein importiertes Buch:* Wähle im Menü des Buchs „Dateien verwalten“.", "*Cover:* Tippe unter Einstellungen › Cache-Einstellungen auf „Covercache leeren“."],
      "Bibliotheksinfos, Leseverlauf und Downloads bleiben auf deinem Gerät, solange die App sie braucht oder bis du sie löschst. Trennst du eine Verbindung, bleiben deine Downloads erhalten. Entfernst du die letzte Verbindung eines Dropbox- oder OneDrive-Kontos, wird auch dessen Anmeldung vom Gerät entfernt. Löschst du einen Download, bleibt das Original auf deinem Server, in Dropbox oder in OneDrive unverändert.",
      "Löschst du die App, verschwinden ihre Dateien und Einstellungen vom Gerät. Einträge im Schlüsselbund, Backups und Daten in iCloud oder bei verbundenen Diensten können bleiben. Du verwaltest sie in den Einstellungen des Geräts oder des Dienstes. Für Daten auf einem Server wende dich an dessen Betreiber. Der Entwickler kann Dateien auf deinem Gerät oder in deinen Konten weder öffnen noch löschen.",
    ] },
    { title: "Zugriff widerrufen", body: [
      "Trennst du eine Verbindung in Kava, bleibt die Berechtigung beim Anbieter bestehen. Dort kannst du sie in deinem Konto widerrufen:",
      ["[Verbundene Apps bei Dropbox](dropboxAccess)", "[App-Berechtigungen bei Microsoft](microsoftAccess)", "[Verbindungen des Google-Kontos](googleAccess), falls du früher Google Drive genutzt hast"],
      "Danach kann Kava deine Dateien dort nicht mehr lesen. Bereits heruntergeladene Bücher bleiben auf deinem Gerät, bis du sie löschst.",
    ] },
    { title: "Kontakt", body: [
      "Bei Fragen zum Datenschutz, oder wenn du deine Nachrichten an uns einsehen, berichtigen oder löschen lassen willst, schreib an:",
      "@",
      "Wir erhalten deine E-Mail-Adresse, deine Nachricht und alle Anhänge und nutzen sie, um dir zu antworten und das Problem zu lösen. Die E-Mail läuft über deinen Maildienst und unser Gmail-Konto. Wir bewahren sie so lange auf, wie es für den Support nötig ist, und löschen sie auf Wunsch, sofern wir sie nicht gesetzlich aufbewahren müssen. Bitte schick keine Passwörter, Anmeldecodes, API-Schlüssel, privaten Downloadlinks oder Bücher. Eine Nachricht an uns gibt uns keinen Zugriff auf deine Bibliothek.",
    ] },
    { title: "Andere Dienste und diese Website", body: [
      "Kava wird unabhängig entwickelt und ist nicht mit Google, Microsoft oder Dropbox verbunden. Apple, MangaUpdates, Open Library, AniList, Wikipedia, Mailanbieter und die von dir verbundenen Dienste haben eigene Datenschutzerklärungen, darunter:",
      ["[Datenschutzerklärung von Dropbox](dropboxPrivacy)", "[Datenschutzerklärung von Microsoft](microsoftPrivacy)", "[Datenschutzerklärung von Google](googlePrivacy)"],
      "Der Hoster dieser Website kann übliche Anfragedaten wie deine IP-Adresse verarbeiten, um die Seiten auszuliefern und zu schützen.",
    ] },
    { title: "Änderungen", body: ["Ändert sich, wie Kava mit Daten umgeht, aktualisieren wir diese Seite und ihr Gültigkeitsdatum."] },
  ],
};
