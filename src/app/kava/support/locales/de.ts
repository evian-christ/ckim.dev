import type { DocumentContent } from "../../document";

export const de: DocumentContent = {
  metaTitle: "Kava Support",
  description: "Antworten zu Kava, dem Reader für Comics und Bücher auf iPhone, iPad und Mac, und wie du uns erreichst.",
  heading: "Support",
  sections: [
    { title: "Was ist Kava?", body: ["Ein Reader für Comics und Bücher auf iPhone, iPad und Mac. Er öffnet die Bücher, die du schon hast, ob auf deinem Gerät, auf deinem eigenen Server oder in der Cloud. Ein Kava-Konto brauchst du nicht."] },
    { title: "Welche Dateien kann ich lesen?", body: ["CBZ, CBR, CB7, ZIP, RAR, 7Z, PDF, EPUB und TXT.", "Beschädigte Dateien und solche mit Passwort oder DRM lassen sich eventuell nicht öffnen."] },
    { title: "Was kann ich verbinden?", body: [
      { "Server und Freigaben": ["Kavita", "Komga", "OPDS", "SMB"], "Cloud-Speicher": ["Dropbox", "OneDrive, auf iPhone und iPad"] },
      "Öffne Einstellungen › Verbindungen › Verbindung hinzufügen. Bei Dropbox und OneDrive meldest du dich an und wählst den Ordner mit deinen Büchern. Kava liest ihn nur und ändert nie etwas an deinen Dateien.",
      "OneDrive funktioniert mit privaten Microsoft-Konten, nicht mit Geschäfts- oder Schulkonten. Teambereiche in Dropbox werden nicht unterstützt.",
    ] },
    { title: "Was ist mit Google Drive?", body: ["Kava verbindet sich nicht mehr mit Google Drive. Wenn es in der App „Dateien“ erscheint, kannst du Bücher weiterhin von dort importieren."] },
    { title: "Warum erreiche ich meinen Server nicht?", body: ["Öffne die Adresse in einem Browser auf demselben Gerät. Lädt sie dort auch nicht, prüfe die Adresse und das Netzwerk. Für einen Server zu Hause brauchst du dasselbe WLAN oder dein VPN.", "Lädt sie dort, prüfe in Kava deinen Benutzernamen, dein Passwort oder den API-Schlüssel. Bei SMB prüfe den Namen der Freigabe und ob dein Konto sie öffnen darf."] },
    { title: "Warum klappt die Anmeldung bei Dropbox oder OneDrive nicht?", body: ["Öffne die Verbindung unter Einstellungen › Verbindungen, tippe auf „Erneut anmelden“ und nimm dasselbe Konto wie zuvor.", "Erscheint eine Warnung oder wird die Anmeldung blockiert, schreib uns, was dort steht. Welche Verbindungen du siehst, hängt auch von deinem Gerät und deiner Kava-Version ab."] },
    { title: "Kann ich offline lesen?", body: ["Ja, sobald ein Buch auf deinem Gerät ist. Bücher aus Dropbox, OneDrive und SMB werden beim Öffnen geladen und bleiben dort.", "Du kannst auch im Menü eines Buchs „Herunterladen“ wählen. Dafür brauchst du Kava Pro. Lass die Verbindung eingeschaltet, sonst werden ihre Bücher ausgeblendet."] },
    { title: "Warum fehlt ein Cover?", body: ["Findet Kava kein Bild zu einem Buch, erscheint ein einfaches Cover. Das Buch selbst kann trotzdem in Ordnung sein, also öffne es ruhig.", "Hat sich die Datei geändert, öffne die Verbindung unter Einstellungen › Verbindungen und tippe auf „Verbindung aktualisieren“."] },
    { title: "Kann ich die Suche nach Buchinfos ausschalten?", body: ["Ja, unter Einstellungen › Erweiterte Einstellungen › Externe Metadatensuche. Sie ist von Anfang an eingeschaltet und sendet Buchtitel an MangaUpdates, um Genres, Beschreibungen und Cover zu finden. Mehr dazu steht in der [Datenschutzerklärung](privacy)."] },
    { title: "Wie lösche ich etwas?", body: [
      ["*Eine Verbindung:* Öffne sie unter Einstellungen › Verbindungen und tippe auf „Trennen“.", "*Einen Download:* Wähle im Menü des Buchs „Download löschen“.", "*Ein importiertes Buch:* Wähle im Menü des Buchs „Dateien verwalten“.", "*Cover:* Tippe unter Einstellungen › Cache-Einstellungen auf „Covercache leeren“."],
      "Jeder dieser Schritte gilt für sich. Trennst du eine Verbindung, bleiben deine Downloads also erhalten. Die Bücher auf deinem Server, in Dropbox und in OneDrive bleiben, wo sie sind.",
      "Willst du Kava auch den Zugriff entziehen, entferne die App in deinem Konto bei [Dropbox](dropboxAccess) oder [Microsoft](microsoftAccess) und, falls du früher Google Drive verbunden hattest, bei [Google](googleAccess).",
    ] },
    { title: "Wie stelle ich Kava Pro wieder her oder kündige es?", body: ["Zum Wiederherstellen öffne die Einstellungen, tippe oben auf Kava Pro und wähle „Käufe wiederherstellen“. Das Monatsabo kannst du in deinem App-Store-Konto kündigen."] },
    { title: "Noch etwas?", body: ["Schreib uns, auch bei Fragen zu deinen Daten. Hilfreich sind dein Gerät, deine Kava-Version und was passiert ist. Bitte schick keine Passwörter, API-Schlüssel oder Anmeldecodes mit.", "@"] },
  ],
};
