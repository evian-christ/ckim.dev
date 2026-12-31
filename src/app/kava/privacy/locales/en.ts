import type { DocumentContent } from "../../document";

export const en: DocumentContent = {
  metaTitle: "Kava Privacy Policy",
  description: "What Kava stores, what it sends to the services you connect, and how to delete your data or withdraw access.",
  heading: "Privacy|policy",
  facts: ["Effective date: December 31, 2026", "App: Kava", "Developer: Chan Kim"],
  short: { title: "In short", items: [
    "No ads and no analytics",
    "No Kava account, and no Kava server that stores your books or reading history",
    "In Dropbox and OneDrive, Kava only reads and never changes your files",
    "Book titles are sent to MangaUpdates to find book information, and you can turn this off",
  ] },
  sections: [
    { title: "On your device", body: [
      "Kava keeps connection details, library lists, settings, reading history, favorites, bookmarks, highlights, notes, book information and covers *on your device*, together with the books you import or download. It uses them to connect your libraries, show your books and open them where you left off. Sign-in details are kept in the device’s Keychain.",
      "The developer has no server that stores your books or reading history. Kava contains no advertising or analytics SDKs and does not use your books or reading history for advertising.",
    ] },
    { title: "Your servers and file shares", body: ["When you connect Kavita, Komga, OPDS or SMB, Kava sends your sign-in details and its requests directly to that server. Where the server supports it, your reading progress and favorites are sent too. Whoever runs the server may see connection information such as your IP address, and their own policy applies to what is kept there."] },
    { title: "Dropbox", body: [
      "You sign in on Dropbox’s own page. Kava asks for the permissions account_info.read, files.metadata.read and files.content.read. They *only allow reading*, but they can cover your whole Dropbox, not just the folder you choose, because Kava lets you choose any folder. It shows only the supported books in that folder.",
      "Kava uses your account ID, account name and home namespace ID to tell connections apart. It uses the names, IDs, locations, types, sizes, versions and changes of files and folders to build your library. Covers and books go directly from Dropbox to your device, not through the developer. Kava does not upload, change or delete anything in your Dropbox and does not save your reading position there. Team spaces in Dropbox Business are not included.",
    ] },
    { title: "OneDrive", body: [
      "On iPhone and iPad you can connect a personal Microsoft account. Work and school accounts and SharePoint are not included. Kava asks for the permission Files.Read, which *only allows reading* but can cover more files than the folder you choose. It shows only the supported books in that folder.",
      "Kava uses your account ID and account name, and the names, IDs, locations, types, sizes, versions and changes of files and folders, for the same purposes as with Dropbox. Covers and books go directly from Microsoft to your device. Kava does not upload, change or delete anything in your OneDrive and does not save your reading position there.",
      "Microsoft’s sign-in tools keep your sign-in in Kava’s own part of the Keychain. Microsoft may process account, device, network and diagnostic information for sign-in, security and running its service, as its privacy statement describes. The developer receives neither your sign-in tokens nor your books.",
    ] },
    { title: "Google Drive (no longer supported)", body: [
      "Kava no longer connects to Google Drive and does not ask for access to a Google account. Books you import from Google Drive through the Files app are treated like any other imported file.",
      "Earlier versions could connect with the read-only permission drive.readonly. Library information and downloads from that time can remain on your device until you remove them or delete the app. Kava’s use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](googleUserData), including its Limited Use requirements. That information is not sold, used for advertising or used to train generalized AI models.",
    ] },
    { title: "Book information from other services", body: [
      "To find information and covers for your books, Kava sends book titles, search terms or MangaUpdates series IDs to MangaUpdates. This includes titles from the libraries you connect. It is on from the start. You can turn it off at any time, also before you connect a library, under Settings › Advanced settings › External Metadata Search.",
      "If you link a book yourself, Kava sends your search to the service you choose, MangaUpdates or Open Library, even when the automatic search is off. Refreshing a link to Open Library sends the work ID there. Kava never uses Open Library automatically.",
      "If you turn on “Search using alternate titles”, Kava also sends titles to Wikipedia to find the English one. This is off from the start.",
      "The contents of your books, your passwords and your sign-in details are *not sent to these services*. They and the hosts of the cover images may see connection information such as your IP address. Earlier versions of Kava use AniList instead of MangaUpdates.",
    ] },
    { title: "iCloud and backups", body: [
      "If you use an iCloud library or turn on iCloud library sync, Apple’s iCloud stores the files of that library, or your library information and reading state including bookmarks, highlights and notes, depending on which you use. Connecting Dropbox or OneDrive does not turn this on, and their sign-in details are not synced. Apple’s policies apply to iCloud.",
      "Other data of the app can be part of your device’s own backup, depending on its settings. Books downloaded for reading are left out of it.",
    ] },
    { title: "Purchases", body: ["Kava Pro is bought and restored through Apple’s App Store. Kava checks whether you have it in order to unlock the Pro features. The developer does not receive your payment details."] },
    { title: "Deleting your data", body: [
      ["*A connection:* open it under Settings › Connections and tap Disconnect.", "*A download:* choose Delete Download in the menu of the book.", "*An imported book:* choose Manage files in the menu of the book.", "*Covers:* tap Clear Cover Cache under Settings › Cache Settings."],
      "Your library information, reading history and downloads stay on your device for as long as the app needs them or until you delete them. Disconnecting keeps your downloads. Removing the last connection of a Dropbox or OneDrive account also removes its sign-in from your device. Deleting a download does not change the original on your server, in Dropbox or in OneDrive.",
      "Deleting the app removes its files and settings from your device. Keychain entries, backups and anything in iCloud or on connected services can remain, and you manage them in the settings of your device or of that service. For records on a server, contact whoever runs it. The developer cannot open or delete files on your device or in your accounts.",
    ] },
    { title: "Withdrawing access", body: [
      "Disconnecting in Kava does not withdraw the permission you gave to the provider. You can do that in your account there:",
      ["[Dropbox connected apps](dropboxAccess)", "[Microsoft app permissions](microsoftAccess)", "[Google account connections](googleAccess), if you used Google Drive in an earlier version"],
      "Kava can then no longer read your files there. Books already downloaded stay on your device until you delete them.",
    ] },
    { title: "Contact", body: [
      "For questions about privacy, or to see, correct or delete your messages to us, write to:",
      "@",
      "We receive your email address, your message and anything you attach, and use them to answer you and solve the problem. The email passes through your mail service and our Gmail account. We keep it for as long as support requires and delete it when you ask, unless the law requires us to keep it. Please don’t send passwords, sign-in codes, API keys, private download links or books. Writing to us does not give us access to your library.",
    ] },
    { title: "Other services and this website", body: [
      "Kava is made independently and is not affiliated with Google, Microsoft or Dropbox. Apple, MangaUpdates, Open Library, AniList, Wikipedia, email providers and the services you connect each have their own privacy policy, among them:",
      ["[Dropbox Privacy Policy](dropboxPrivacy)", "[Microsoft Privacy Statement](microsoftPrivacy)", "[Google Privacy Policy](googlePrivacy)"],
      "The company that hosts this website may process standard request information, such as your IP address, to deliver and protect its pages.",
    ] },
    { title: "Changes to this policy", body: ["If the way Kava handles data changes, we will update this page and its effective date."] },
  ],
};
