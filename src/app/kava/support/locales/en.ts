import type { DocumentContent } from "../../document";

export const en: DocumentContent = {
  metaTitle: "Kava Support",
  description: "Answers about Kava, the reader for comics and books on iPhone, iPad and Mac, and how to reach us.",
  heading: "Support",
  sections: [
    { title: "What is Kava?", body: ["A reader for comics and books on iPhone, iPad and Mac. It opens the books you already have, whether they are on your device, on your own server or in the cloud. You don’t need a Kava account."] },
    { title: "Which files can I read?", body: ["CBZ, CBR, CB7, ZIP, RAR, 7Z, PDF, EPUB and TXT.", "Files that are damaged, or protected by a password or DRM, may not open."] },
    { title: "What can I connect?", body: [
      { "Servers and shares": ["Kavita", "Komga", "OPDS", "SMB"], "Cloud storage": ["Dropbox", "OneDrive, on iPhone and iPad"] },
      "Go to Settings › Connections › Add connection. For Dropbox and OneDrive, sign in there and choose the folder with your books. Kava only reads it and never changes your files.",
      "OneDrive works with personal Microsoft accounts, not with work or school accounts. Team spaces in Dropbox are not supported.",
    ] },
    { title: "What about Google Drive?", body: ["Kava no longer connects to Google Drive. If it shows up in the Files app, you can still import books from there."] },
    { title: "Why can’t I reach my server?", body: ["Open the address in a browser on the same device. If it doesn’t load there either, check the address and the network. A server at home needs the same Wi-Fi or your VPN.", "If it does load, check your user name, password or API key in Kava. For SMB, check the name of the share and whether your account may open it."] },
    { title: "Why can’t I sign in to Dropbox or OneDrive?", body: ["Open the connection under Settings › Connections and tap Sign in again, using the same account as before.", "If a warning appears or the sign-in is blocked, write to us and tell us what it says. Which connections you see also depends on your device and your version of Kava."] },
    { title: "Can I read offline?", body: ["Yes, once a book is on your device. Books from Dropbox, OneDrive and SMB are downloaded when you open them, and they stay there.", "You can also choose Download in the menu of a book, which needs Kava Pro. Leave the connection switched on, or its books are hidden."] },
    { title: "Why is a cover missing?", body: ["Kava shows a plain cover when it can’t find a picture for a book. The book itself can still be fine, so try opening it.", "If the file has changed, open its connection under Settings › Connections and tap Refresh connection."] },
    { title: "Can I turn off the search for book information?", body: ["Yes, under Settings › Advanced settings › External Metadata Search. It is on from the start and sends book titles to MangaUpdates to find genres, descriptions and covers. The [privacy policy](privacy) has the details."] },
    { title: "How do I delete things?", body: [
      ["*A connection:* open it under Settings › Connections and tap Disconnect.", "*A download:* choose Delete Download in the menu of the book.", "*An imported book:* choose Manage files in the menu of the book.", "*Covers:* tap Clear Cover Cache under Settings › Cache Settings."],
      "Each of these is separate, so disconnecting keeps your downloads. The books on your server, in Dropbox and in OneDrive stay where they are.",
      "To take back Kava’s access as well, remove it in your [Dropbox](dropboxAccess), [Microsoft](microsoftAccess) or, from earlier versions, [Google](googleAccess) account.",
    ] },
    { title: "How do I restore or cancel Kava Pro?", body: ["To restore it, open Settings, tap Kava Pro at the top and choose Restore Purchases. You can cancel the monthly subscription in your App Store account."] },
    { title: "Something else?", body: ["Write to us, also with questions about your data. It helps to know your device, your version of Kava and what happened. Please leave out passwords, API keys and sign-in codes.", "@"] },
  ],
};
