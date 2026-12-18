import type { PrivacyContent } from "./types";

export const de: PrivacyContent = {
  metaTitle: "Kava — Datenschutzerklärung",
  description: "Wie Kava auf Informationen aus Google Drive, OneDrive, Dropbox und anderen Buchbibliotheken zugreift, sie nutzt, speichert und weitergibt und wie du Daten löschst oder den Zugriff widerrufst.",
  heading: "Datenschutzerklärung",
  effectiveDateLabel: "Gültig ab:",
  intro: "Kava ist ein Reader für Bücher, die dir gehören oder auf die du zugreifen darfst. Diese Erklärung beschreibt, wie Kava auf Informationen aus Dateien und verbundenen Bibliotheken zugreift, sie nutzt, speichert und weitergibt und wie du Daten löschst oder den Zugriff widerrufst. Durch die Anmeldung bei einem Cloud-Dienst wird kein Kava-Konto erstellt.",
  sections: [
    {
      title: "1. Auf deinem Gerät gespeicherte Informationen",
      paragraphs: [
        "Kava speichert Verbindungsdaten, Bibliothekskataloge, App-Einstellungen, Leseverlauf, Favoriten, Buchmetadaten und Caches auf deinem Gerät. Importierte Bücher und heruntergeladene Originale werden zum lokalen Lesen verwendet. Zu den unterstützten Formaten gehören CBZ, ZIP, CBR, RAR, PDF, EPUB und TXT. Cloud-Authentifizierungstokens werden im Schlüsselbund des Geräts gespeichert oder von den Anmeldetools des Anbieters verwaltet.",
        "Diese Informationen dienen dazu, deine Bibliotheken zu verbinden, Bücher anzuzeigen, Metadaten abzurufen, Lesepositionen wiederherzustellen und Einstellungen beizubehalten. Kava betreibt keinen eigenen Entwicklerserver zum Speichern deiner Buchdateien oder deines Leseverlaufs. Kava verwendet deine Buchdateien und deinen Leseverlauf nicht für Werbung. Die von der App genutzten externen Dienste werden unten beschrieben.",
      ],
    },
    {
      title: "2. Verbundene Server und Dateifreigaben",
      paragraphs: ["Kava kann sich direkt mit von dir eingerichteten Bibliotheken verbinden, darunter Kavita, Komga, OPDS und SMB. Zugangsdaten und Anfragen nach Bibliotheksinhalten werden an den gewählten Dienst gesendet. Wo unterstützt, können auch Lesefortschritt und Favoriten an diesen Dienst gesendet werden. Dessen Betreiber kann Verbindungsinformationen wie deine IP-Adresse erhalten. Für die dort gespeicherten Informationen gelten die Richtlinien des Betreibers."],
    },
    {
      title: "3. Google Drive",
      paragraphs: [
        "Sofern Google Drive in deiner Version von Kava verfügbar ist, öffnet das Verbinden den Anmelde- und Berechtigungsablauf von Google. Dadurch erhält Kava Zugriff auf deine Drive-Inhalte; ein Kava-Konto wird nicht erstellt. Kava verwendet Kontokennungen und eine E-Mail-Adresse, um die Verbindung dem richtigen Google-Konto zuzuordnen.",
        "Mit der angeforderten Berechtigung drive.readonly kann Kava Dateien in deinem gesamten Google Drive sehen und herunterladen. Innerhalb von Kava ist die Bibliothek auf den von dir gewählten Ordner und dessen unterstützte untergeordnete Inhalte beschränkt. Kava liest Datei- und Ordnernamen, Kennungen, übergeordnete Beziehungen, Dateitypen, Größen, Versionen und Änderungsinformationen, um diese Bibliothek aufzubauen und zu aktualisieren. Cover und Buchdateien werden zum Stöbern und Lesen auf dein Gerät heruntergeladen. Kava verwendet diese Berechtigung nicht, um deine Originaldateien in Drive hochzuladen, zu ändern oder zu löschen, und schreibt keine Lesepositionen dorthin zurück.",
        "Drive-Anfragen gehen direkt von der App an Google. Bibliotheksinformationen, heruntergeladene Dateien und Lesepositionen bleiben für die Bibliotheksanzeige und das Offline-Lesen auf dem Gerät. Bei der Metadatensuche nach Buchtiteln können die unter „Buchmetadaten und Suche mit alternativen Titeln“ beschriebenen Dienste kontaktiert werden. Der Entwickler erhält weder deine Google-Tokens noch Inhalte deiner Drive-Bücher über ein vom Entwickler betriebenes Backend.",
        "Die Anmeldetools und Dienste von Google können Konto- oder Profilinformationen, Nutzer- und Gerätekennungen, IP-Adressen oder den ungefähren Standort sowie Nutzungsinformationen verarbeiten, um Anmeldung, Sicherheit und Betrieb des Dienstes einschließlich Dienstanalysen bereitzustellen. Für diese Verarbeitung gilt die Datenschutzerklärung von Google. Die App fordert dich zum Verbinden von Drive nicht auf, eine Telefonnummer anzugeben.",
        "Die Nutzung und Übertragung von Informationen, die Kava über Google APIs erhält, entspricht der Nutzerdatenrichtlinie für Google API-Dienste, einschließlich der Anforderungen zur eingeschränkten Nutzung (Limited Use). Google-Nutzerdaten werden verwendet, um die hier beschriebenen Bibliotheks- und Lesefunktionen bereitzustellen. Sie werden nicht verkauft, nicht für Werbung genutzt und nicht zum Trainieren allgemeiner KI-Modelle verwendet.",
      ],
    },
    {
      title: "4. OneDrive",
      paragraphs: [
        "Sofern verfügbar, verbindet OneDrive ein persönliches Microsoft-Konto mit Kava; ein Kava-Konto wird nicht erstellt. Die aktuelle Integration steht zu Testzwecken auf iPhone und iPad zur Verfügung und umfasst weder Geschäfts-, Schul- oder Unikonten noch SharePoint-Bibliotheken oder die OneDrive-Anmeldung auf dem Mac. Kava fordert die delegierte Berechtigung Files.Read an, um die Dateien des angemeldeten Nutzers zu lesen. Diese Berechtigung kann mehr Dateien umfassen als den von dir gewählten Bibliotheksordner; die App zeigt unterstützte Bücher unter deinem gewählten Ordner an.",
        "Kava verwendet Kontokennungen und verfügbare Anzeigeinformationen des Kontos, um die Verbindung dem richtigen Microsoft-Konto zuzuordnen. Kava liest Datei- und Ordnernamen, Kennungen, übergeordnete Beziehungen, Typen, Größen, Versionen und Änderungen, um die Bibliothek zu pflegen, und ruft Cover und Buchdateien direkt von Microsoft oder dessen Content-Delivery-Dienst auf dein Gerät ab. Kava lädt keine OneDrive-Originaldateien hoch, bearbeitet oder löscht sie nicht und schreibt keine Lesepositionen dorthin zurück.",
        "Authentifizierungsinformationen werden über die Anmeldetools von Microsoft in einem App-spezifischen Schlüsselbundspeicher aufbewahrt. Die Anmeldedienste von Microsoft können gemäß der Datenschutzerklärung von Microsoft Konto-, Geräte-, Netzwerk- und Diagnoseinformationen für Authentifizierung, Sicherheit und Betrieb des Dienstes verarbeiten. Der Entwickler erhält weder deine Microsoft-Tokens noch deine OneDrive-Bücher über ein vom Entwickler betriebenes Backend.",
      ],
    },
    {
      title: "5. Dropbox",
      paragraphs: [
        "Sofern verfügbar, verbindet Dropbox deine vorhandene Cloud-Bibliothek mit Kava; ein Kava-Konto wird nicht erstellt. Kava verwendet den Zugriffstyp „Full Dropbox“, damit du einen Bibliotheksordner außerhalb eines reinen App-Ordners wählen kannst. Die angeforderten Berechtigungen sind account_info.read, files.metadata.read und files.content.read. Sie erlauben das Lesen von Kontoinformationen, Dateimetadaten und -inhalten; Kava fordert keine Schreibberechtigungen für Dateien an. Die Autorisierung kann über den in Kava gewählten Ordner hinaus weitere Teile deiner Dropbox umfassen. Teambereiche und Teamverwaltung von Dropbox Business sind in der aktuellen Integration nicht enthalten.",
        "Die Dropbox-Anmeldung öffnet die Autorisierungsseite des Anbieters über die Authentifizierungssitzung des Systems. Kava verwendet die zurückgegebene Kontokennung, Anzeigeinformationen des Kontos und die Kennung des Home-Namespace, um Verbindungen voneinander zu trennen. Zugriffs- und Aktualisierungstokens werden im Schlüsselbund des Geräts gespeichert. Datei- und Ordnernamen, Kennungen, übergeordnete Beziehungen, Typen, Größen, Revisionen und Änderungsinformationen dienen dazu, deine gewählte Bibliothek aufzubauen und zu aktualisieren. Cover und Buchdateien werden direkt von Dropbox auf das Gerät abgerufen; sie laufen nicht über ein vom Entwickler betriebenes Backend. Kava lädt keine Dropbox-Originale hoch, bearbeitet oder löscht sie nicht und schreibt keine Lesepositionen dorthin zurück. Dropbox verarbeitet Autorisierungs- und Dateianfragen gemäß der eigenen Datenschutzerklärung.",
      ],
    },
    {
      title: "6. Buchmetadaten und Suche mit alternativen Titeln",
      paragraphs: [
        "Die automatische Ergänzung von Metadaten ist standardmäßig aktiviert und kann in den Einstellungen der App deaktiviert werden, auch bevor du eine Cloud-Bibliothek verbindest. Bei der automatischen Ergänzung und der manuellen MangaUpdates-Verknüpfung können Buchtitel, Suchbegriffe oder MangaUpdates-Serien-IDs an MangaUpdates gesendet werden, um Buchinformationen und Coverbilder abzurufen. Dazu können Titel aus Google Drive, OneDrive, Dropbox oder einer anderen verbundenen Bibliothek gehören. Buchinhalte, Cloud-Authentifizierungstokens, Passwörter und Serverzugangsdaten werden nicht an MangaUpdates gesendet. Wenn du die automatische Suche deaktivierst, bleibt eine von dir ausdrücklich angeforderte manuelle Metadatensuche weiterhin möglich.",
        "Wenn du beim Verknüpfen eines Buches Open Library auswählst oder eine vorhandene Open-Library-Verknüpfung aktualisierst, sendet Kava deine Suchbegriffe oder die Werk-ID von Open Library an Open Library, um Buchinformationen und Coverbilder abzurufen. Für die automatische Ergänzung wird Open Library nicht verwendet.",
        "Wenn du die Suche mit alternativen Titeln aktivierst, kann Kava einen Buchtitel an Wikipedia senden, um einen verknüpften englischen Titel zu finden, und anschließend mit diesem Titel bei MangaUpdates suchen. Diese Funktion ist standardmäßig deaktiviert und kann in den Einstellungen ausgeschaltet werden. MangaUpdates, Open Library, Wikipedia und Bildhosting-Dienste können Verbindungsinformationen wie deine IP-Adresse erhalten. Frühere Versionen von Kava verwenden für diese Suchen AniList statt MangaUpdates.",
      ],
    },
    {
      title: "7. iCloud, Käufe und Backups",
      paragraphs: [
        "Wenn du iCloud-Bibliotheken verwendest oder die Bibliothekssynchronisierung aktivierst, speichern die iCloud-Dienste von Apple je nach gewählter Funktion die Dateien der ausgewählten Bibliothek oder unterstützte Bibliotheksinformationen und den Lesestatus. Das Verbinden von Google Drive, OneDrive oder Dropbox aktiviert für sich genommen keine geräteübergreifende Synchronisierung dieser entfernten Bibliotheken. Kava nimmt deren Authentifizierungstokens nicht in die Bibliothekssynchronisierung auf. Verfügbarkeit und Verarbeitung in iCloud hängen von deinem Apple-Konto und den Richtlinien von Apple ab.",
        "Käufe von Kava Pro und deren Wiederherstellung werden über den App Store von Apple abgewickelt. Kava verwendet Informationen über die Kaufberechtigung, um Pro-Funktionen zu aktivieren; der Entwickler erhält keine Daten deiner Zahlungskarte. Andere lokale App-Daten können je nach Einstellungen des Betriebssystems in Geräte-Backups enthalten sein. Zum Lesen heruntergeladene Originale werden in einem App-Verzeichnis gespeichert, das als vom Geräte-Backup ausgeschlossen markiert ist.",
      ],
    },
    {
      title: "8. Aufbewahrung, Löschung und Widerruf des Zugriffs",
      paragraphs: [
        "Bibliotheksinformationen und Leseverlauf bleiben auf deinem Gerät gespeichert, um die Funktionen der App bereitzustellen. Heruntergeladene Originale bleiben zum Offline-Lesen verfügbar, bis sie über die Downloadverwaltung oder eine entsprechende Bereinigung des App-Speichers entfernt werden. Importierte Bücher kannst du über „Dateien verwalten“ löschen und Cover-Caches in den Cache-Einstellungen leeren. Das Trennen einer Bibliothek und das Löschen heruntergeladener Kopien sind getrennte Schritte.",
        "Entferne eine Cloud-Bibliothek in den Verbindungseinstellungen von Kava. Wenn du die letzte Verbindung eines Kontos entfernst, werden dessen lokale Anmeldeinformationen gelöscht; solange eine andere Verbindung dieses Konto nutzt, können die Zugangsdaten weiterhin benötigt werden. Das Trennen einer Bibliothek löscht heruntergeladene Kopien nicht automatisch und widerruft nicht die Autorisierung beim Anbieter. Um diese Autorisierung zu widerrufen, entferne Kava aus den Drittanbieterverbindungen deines Google-Kontos, den App-Berechtigungen deines Microsoft-Kontos oder den verbundenen Apps von Dropbox. Direkte Links findest du unten. Der Widerruf beendet künftige autorisierte Zugriffe, löscht aber keine bereits auf das Gerät heruntergeladenen Kopien. Lösche diese separat über die Downloadverwaltung von Kava. Das Löschen einer lokalen Kopie ändert nichts am Original in Google Drive, OneDrive, Dropbox oder auf einem verbundenen Server.",
        "Das Löschen der App entfernt ihre lokalen Dateien und Einstellungen, aber nicht unbedingt Schlüsselbundeinträge, Backups oder Daten, die in iCloud oder bei verbundenen Diensten gespeichert sind. Verwalte diese Kopien über den jeweiligen Dienst und die Einstellungen des Betriebssystems. Wende dich wegen serverseitiger Daten an deinen Serverbetreiber. Der Entwickler kann nicht in deinem Namen auf Dateien auf deinem Gerät oder in privaten Diensten zugreifen oder sie löschen.",
      ],
    },
    {
      title: "9. Support- und Datenschutzanfragen",
      paragraphs: [
        "Wenn du eine Support-E-Mail sendest, erhält der Entwickler deine E-Mail-Adresse, deine Nachricht und alle Anhänge, die du beifügst. Diese Informationen werden zur Beantwortung und Fehlerbehebung verwendet. Die E-Mail wird von dem von dir gewählten E-Mail-Anbieter und dem Gmail-Dienst des Empfängers verarbeitet. Sende keine Passwörter, Anmeldecodes, API Keys, Authentifizierungstokens, privaten Download-URLs oder Buchdateien. Durch das Senden einer Supportanfrage erhält der Entwickler nicht automatisch Zugriff auf deine Cloud-Bibliothek.",
        "Schreibe an kavareader@gmail.com, wenn du Fragen zum Datenschutz hast oder Auskunft über deine Support-Korrespondenz, deren Berichtigung oder Löschung wünschst. Support-Informationen werden so lange aufbewahrt, wie es für den Support erforderlich ist, und auf Anfrage gelöscht, sofern keine gesetzliche Aufbewahrungspflicht besteht.",
      ],
    },
    {
      title: "10. Externe Dienste, Website und Änderungen",
      paragraphs: ["Diese Erklärung gilt für Kava, bereitgestellt von Chan Kim. Verbundene Dienste, Google, Microsoft, Dropbox, Apple, MangaUpdates, Open Library, AniList, Wikipedia und E-Mail-Anbieter haben eigene Datenschutzerklärungen. Der Hosting-Anbieter dieser Informationswebsite kann übliche Anfrageinformationen wie deine IP-Adresse verarbeiten, um die Seiten bereitzustellen und zu schützen. Kava wird unabhängig entwickelt und ist nicht mit Google, Microsoft oder Dropbox verbunden. Cloud-Verbindungen befinden sich im Test; die Verfügbarkeit hängt von deiner App-Version und Plattform ab. Die Beschreibung einer Verbindung auf dieser Seite kündigt keine öffentliche Freigabe oder Veröffentlichung durch den jeweiligen Anbieter an. Wenn sich der Umgang mit Daten ändert, werden diese Seite und das Gültigkeitsdatum aktualisiert."],
    },
  ],
  referencesLabel: "Links zum Datenschutz",
  referenceLinks: {
    googleUserData: "Nutzerdatenrichtlinie für Google API-Dienste und eingeschränkte Nutzung",
    google: "Datenschutzerklärung von Google",
    microsoft: "Datenschutzerklärung von Microsoft",
    dropbox: "Datenschutzerklärung von Dropbox",
  },
};
