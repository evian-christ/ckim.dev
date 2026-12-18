import type { SupportContent } from "./types";

export const de: SupportContent = {
  lang: "de",
  label: "Deutsch",
  metaTitle: "Kava — Support",
  description: "Hilfe zum Verbinden von Google Drive, OneDrive, Dropbox und anderen Kava-Bibliotheken, zum Offline-Lesen, zu Covern und zum Löschen von Daten.",
  heading: "Support",
  intro: "Hilfe zum Verbinden deiner Bibliotheken und zum Lesen deiner eigenen Bücher mit Kava. Welche Funktionen verfügbar sind, hängt von App-Version und Plattform ab.",
  sections: [
    {
      title: "Wie verbinde ich eine Cloud-Bibliothek?",
      paragraphs: ["Öffne, sofern verfügbar, die Verbindungseinstellungen von Kava, füge eine Verbindung hinzu und wähle Google Drive, OneDrive oder Dropbox. Melde dich auf der Autorisierungsseite des Anbieters an, erlaube den Dateizugriff, wähle deinen vorhandenen Bibliotheksordner und verbinde ihn. Kava listet unterstützte Bücher in diesem Ordner und seinen unterstützten Unterordnern auf. Du brauchst kein Kava-Konto und keinen eigenen Buchserver. Die angeforderte Berechtigung kann mehr von deinem Cloud-Konto umfassen als den in Kava angezeigten Ordner; den genauen Umfang je Anbieter findest du in der Datenschutzerklärung. Kava nutzt Leseberechtigungen und lädt Originale weder hoch noch bearbeitet oder löscht es sie."],
    },
    {
      title: "Welche Konten und Ordner werden unterstützt?",
      paragraphs: [
        "Google Drive: Ordner in „Meine Ablage“ und jeweils ein Google-Konto. Mehrere Ordner dieses Kontos unterliegen den Verbindungslimits von Kava. Geteilte Ablagen von Workspace, Drive-Verknüpfungen und Google Docs gehören nicht zur aktuellen Bibliotheksunterstützung.",
        "OneDrive: persönliche Microsoft-Konten, derzeit im Test auf iPhone und iPad. Geschäfts-, Schul- und Unikonten sowie SharePoint-Bibliotheken werden nicht unterstützt. Die OneDrive-Anmeldung ist in Kava für Mac derzeit nicht verfügbar.",
        "Dropbox: vorhandene Ordner in deinem persönlichen Bereich. Teambereiche und Teamverwaltung von Dropbox Business sind nicht enthalten. Wo unterstützt, gelten für mehrere Konten und Ordner die Verbindungs- und Pro-Limits von Kava.",
      ],
    },
    {
      title: "Eine Verbindung fehlt oder die Anmeldung wurde nicht abgeschlossen",
      paragraphs: [
        "Cloud-Verbindungen befinden sich im Test und erscheinen möglicherweise nicht in deiner installierten Version oder auf jeder Plattform. Auch die App-Prüfung beim Anbieter, Zugriffsbeschränkungen im Entwicklungsmodus oder Kontoeinschränkungen können die Anmeldung beeinflussen. Diese Website kündigt keine öffentliche Freigabe oder Veröffentlichung durch Google, Microsoft oder Dropbox an.",
        "Wenn du die Anmeldung abgebrochen hast, kehre zu Kava zurück und versuche es erneut. Ist der Zugriff abgelaufen oder wurde er widerrufen, melde dich mit demselben Konto erneut an. Wähle für OneDrive ein persönliches Microsoft-Konto. Zeigt der Anbieter eine Warnung zu einer nicht verifizierten App an oder blockiert die Anmeldung, wende dich mit der angezeigten Meldung an den Support. Gib niemals Anmeldecodes, Passwörter oder Tokens weiter.",
      ],
    },
    {
      title: "Kann ich offline lesen?",
      paragraphs: ["Ein Buch aus der Ferne muss vollständig heruntergeladen sein, bevor du es offline lesen kannst. Öffne es einmal, bestätige den Download, wenn du gefragt wirst, und warte, bis sich die Leseansicht öffnet. Fertige Kopien kannst du danach offline lesen, auch nach einem Neustart der App, solange die Verbindung aktiviert bleibt. Das bloße Anzeigen einer Bibliotheksliste lädt nicht alle Bücher herunter. Wenn du einen Download löschst, wird die lokale Kopie entfernt; zum erneuten Öffnen ist ein neuer Download nötig. Downloads über das Menü und mehrere Verbindungen können Kava Pro erfordern; Downloads zum Lesen folgen den Leseregeln der App."],
    },
    {
      title: "Das Buch wird angezeigt, aber das Cover fehlt",
      paragraphs: ["Cover können aus einem separaten Bild, der Vorschau des Cloud-Anbieters oder aus einem unterstützten Buch stammen. Kann kein verwendbares Cover gelesen werden, zeigt Kava möglicherweise ein Standardcover an, auch wenn das Original vorhanden ist. Prüfe, ob sich das Buch öffnen lässt, ob das Format unterstützt wird und ob es passwortgeschützt oder beschädigt ist. Aktualisiere die Bibliothek, wenn sich die Datei geändert hat. Nenne bei einer Meldung den Dienst, das Dateiformat und den angezeigten Fehler; das Buch selbst musst du nicht senden."],
    },
    {
      title: "Probleme mit einem Server oder einer Dateifreigabe?",
      paragraphs: ["Prüfe den gewählten Dienst, die Adresse, die Zugangsdaten und die Bibliotheksberechtigungen. Prüfe bei Kavita, Komga oder OPDS, ob sich die Adresse im Browser öffnen lässt. Prüfe bei SMB die Freigabeadresse und die Kontoberechtigungen. Befindet sich der Dienst in einem privaten Netzwerk, verbinde dich mit diesem Netzwerk oder dem nötigen VPN. Sende niemals deinen API Key, dein Passwort oder dein Anmeldetoken in einer Supportanfrage."],
    },
    {
      title: "Welche Dateien kann ich lesen?",
      paragraphs: ["Die Leseansichten von Kava unterstützen CBZ, ZIP, CBR, RAR, PDF, EPUB und TXT. Wähle über die Hinzufügen-/Importfunktion der Dateibibliothek Bücher oder einen Ordner aus, oder öffne unterstützte Bücher aus einer verbundenen Bibliothek. Passwort- oder DRM-geschützte, beschädigte oder ungewöhnliche Archivvarianten lassen sich möglicherweise nicht öffnen. Halte genug freien Speicher für die Originaldatei und temporäre Lesedaten bereit. Das Verbinden eines Cloud-Ordners macht Google Docs oder andere cloudeigene Dokumente nicht zu unterstützten Buchdateien."],
    },
    {
      title: "Wie trenne ich eine Verbindung oder lösche Daten?",
      paragraphs: [
        "Entferne eine gespeicherte Bibliothek in den Verbindungseinstellungen von Kava. Heruntergeladene Kopien entfernst du in der Downloadverwaltung, importierte Dateien über „Dateien verwalten“ und Cover-Caches in den Cache-Einstellungen. Das sind getrennte Schritte: Das Entfernen einer Verbindung löscht heruntergeladene Kopien nicht automatisch und widerruft nicht die Autorisierung beim Anbieter. Entfernst du die letzte Verbindung eines Kontos, werden dessen lokale Anmeldedaten gelöscht; ist es nicht die letzte, können andere Verbindungen das Konto weiter nutzen.",
        "Google: Entferne Kava in den Drittanbieterverbindungen deines Google-Kontos. Microsoft: Entferne Kava in der App-Berechtigungsverwaltung deines persönlichen Microsoft-Kontos. Dropbox: Trenne Kava unter „Verbundene Apps“ in den Dropbox-Kontoeinstellungen. Direkte Links findest du unten. Ein Widerruf beendet künftige autorisierte Zugriffe, löscht aber keine vorhandenen Downloads. Das Löschen lokaler Kopien ändert nichts an den Originalen in Google Drive, OneDrive, Dropbox oder auf einem verbundenen Server.",
      ],
    },
    {
      title: "Kann ich die externe Suche nach Buchinformationen ausschalten?",
      paragraphs: ["Die automatische Ergänzung von Reiheninformationen ist standardmäßig aktiviert. Du kannst sie in den Einstellungen von Kava ausschalten, vor dem Verbinden einer Bibliothek oder jederzeit danach. Wenn sie aktiviert ist, können Buchtitel aus verbundenen Bibliotheken an MangaUpdates gesendet werden, um Informationen und Cover abzurufen. Die optionale Suche mit alternativen Titeln kann Titel zusätzlich an Wikipedia senden; diese Option ist standardmäßig aus. Beim manuellen Verknüpfen kannst du MangaUpdates oder Open Library durchsuchen, und eine von dir angeforderte Suche wird auch bei ausgeschalteter Automatik ausgeführt. Frühere Versionen von Kava verwenden AniList statt MangaUpdates. Details findest du in der Datenschutzerklärung."],
    },
    {
      title: "Was sollte eine Supportanfrage enthalten?",
      paragraphs: ["Gib die Kava-Version, das Gerätemodell, die Betriebssystemversion, den betroffenen Dienst, die Schritte zum Nachstellen des Problems und den angezeigten Fehler an. Bei Dateiproblemen helfen Dateiformat und ungefähre Größe, bei Serverproblemen die Version der Serversoftware. Verdecke in Screenshots oder Protokollen E-Mail-Adressen, Passwörter, Anmeldecodes, API Keys, Tokens, Datei-IDs, private Pfade, Serveradressen und temporäre Download-URLs. Du musst weder Bücher senden noch Zugriff auf dein Cloud-Konto geben."],
    },
    {
      title: "Datenschutzanfragen",
      paragraphs: ["Nutze die Support-E-Mail unten für Fragen zum Datenschutz oder für Anfragen auf Auskunft, Berichtigung oder Löschung von Support-Korrespondenz. Daten bei einem verbundenen Server oder Cloud-Dienst verwaltest du in dessen Einstellungen oder über dessen Betreiber. Es gibt kein separates Kava-Konto, das gelöscht werden müsste. Das Löschen lokaler Daten, der Widerruf des Cloud-Zugriffs und das Löschen von Support-E-Mails sind getrennte Schritte."],
    },
  ],
  contactLabel: "Kontakt zum Entwickler Chan Kim",
  contactNote: "Der E-Mail-Link öffnet deine Mail-App. Du kannst die Adresse auch kopieren und direkt schreiben.",
  permissionsLabel: "Cloud-Berechtigungen verwalten",
  permissionLinks: {
    google: "Verbindungen des Google-Kontos verwalten",
    microsoft: "App-Berechtigungen des Microsoft-Kontos verwalten",
    dropbox: "Verbundene Dropbox-Apps verwalten",
  },
  languageLabel: "Sprache",
};
