import type { DocumentContent } from "../../document";

export const fr: DocumentContent = {
  metaTitle: "Assistance Kava",
  description: "Des réponses sur Kava, l’app de lecture de BD et de livres pour iPhone, iPad et Mac, et comment nous joindre.",
  heading: "Assistance",
  sections: [
    { title: "Qu’est-ce que Kava ?", body: ["Une app pour lire des BD et des livres sur iPhone, iPad et Mac. Elle ouvre les livres que vous avez déjà, qu’ils soient sur votre appareil, sur votre propre serveur ou dans le cloud. Aucun compte Kava n’est nécessaire."] },
    { title: "Quels fichiers puis-je lire ?", body: ["CBZ, CBR, CB7, ZIP, RAR, 7Z, PDF, EPUB et TXT.", "Les fichiers endommagés ou protégés par un mot de passe ou des DRM peuvent ne pas s’ouvrir."] },
    { title: "Que puis-je connecter ?", body: [
      { "Serveurs et partages": ["Kavita", "Komga", "OPDS", "SMB"], "Stockage cloud": ["Dropbox", "OneDrive, sur iPhone et iPad"] },
      "Ouvrez Réglages › Connexions › Ajouter une connexion. Pour Dropbox et OneDrive, connectez-vous puis choisissez le dossier qui contient vos livres. Kava ne fait que le lire et ne modifie jamais vos fichiers.",
      "OneDrive fonctionne avec les comptes Microsoft personnels, pas avec les comptes professionnels ou scolaires. Les espaces d’équipe Dropbox ne sont pas pris en charge.",
    ] },
    { title: "Et Google Drive ?", body: ["Kava ne se connecte plus à Google Drive. S’il apparaît dans l’app Fichiers, vous pouvez toujours importer des livres depuis cet emplacement."] },
    { title: "Pourquoi mon serveur est-il inaccessible ?", body: ["Ouvrez son adresse dans un navigateur, sur le même appareil. Si elle ne s’affiche pas non plus, vérifiez l’adresse et le réseau. Pour un serveur à la maison, il faut le même Wi-Fi ou votre VPN.", "Si elle s’affiche, vérifiez dans Kava votre nom d’utilisateur, votre mot de passe ou votre clé API. Pour SMB, vérifiez le nom du partage et les droits de votre compte."] },
    { title: "Pourquoi la connexion à Dropbox ou OneDrive échoue-t-elle ?", body: ["Ouvrez la connexion dans Réglages › Connexions, touchez « Se reconnecter » et utilisez le même compte qu’avant.", "Si un avertissement s’affiche ou si l’accès est bloqué, écrivez-nous en indiquant le message. Les connexions proposées dépendent aussi de votre appareil et de votre version de Kava."] },
    { title: "Puis-je lire hors ligne ?", body: ["Oui, dès qu’un livre est sur votre appareil. Les livres de Dropbox, OneDrive et SMB sont téléchargés quand vous les ouvrez, et ils y restent.", "Vous pouvez aussi choisir « Télécharger » dans le menu d’un livre, avec Kava Pro. Laissez la connexion activée, sinon ses livres sont masqués."] },
    { title: "Pourquoi manque-t-il une couverture ?", body: ["Quand Kava ne trouve pas d’image pour un livre, une couverture simple s’affiche. Le livre lui-même peut être intact : essayez de l’ouvrir.", "Si le fichier a changé, ouvrez la connexion dans Réglages › Connexions et touchez « Actualiser la connexion »."] },
    { title: "Puis-je désactiver la recherche d’informations sur les livres ?", body: ["Oui, dans Réglages › Réglages avancés › Recherche de métadonnées externes. Elle est activée dès le départ et envoie les titres des livres à MangaUpdates pour trouver genres, résumés et couvertures. Les détails sont dans la [politique de confidentialité](privacy)."] },
    { title: "Comment supprimer une connexion ou un livre ?", body: [
      ["*Une connexion :* ouvrez-la dans Réglages › Connexions et touchez « Déconnecter ».", "*Un téléchargement :* choisissez « Supprimer le téléchargement » dans le menu du livre.", "*Un livre importé :* choisissez « Gérer les fichiers » dans le menu du livre.", "*Les couvertures :* touchez « Vider le cache des couvertures » dans Réglages › Réglages du cache."],
      "Chaque action est indépendante : si vous déconnectez une bibliothèque, vos téléchargements restent. Les livres sur votre serveur, dans Dropbox et dans OneDrive ne bougent pas.",
      "Pour retirer aussi l’accès accordé à Kava, supprimez l’app dans votre compte [Dropbox](dropboxAccess) ou [Microsoft](microsoftAccess) et, si vous aviez connecté Google Drive, dans votre compte [Google](googleAccess).",
    ] },
    { title: "Comment restaurer ou résilier Kava Pro ?", body: ["Pour le restaurer, ouvrez les réglages, touchez Kava Pro tout en haut et choisissez « Restaurer les achats ». L’abonnement mensuel se résilie dans votre compte App Store."] },
    { title: "Une autre question ?", body: ["Écrivez-nous, y compris au sujet de vos données. Indiquez si possible votre appareil, votre version de Kava et ce qui s’est passé. N’envoyez ni mot de passe, ni clé API, ni code de connexion.", "@"] },
  ],
};
