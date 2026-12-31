import type { DocumentContent } from "../../document";

export const fr: DocumentContent = {
  metaTitle: "Politique de confidentialité de Kava",
  description: "Ce que Kava enregistre, ce qu’elle envoie aux services connectés, et comment supprimer vos données ou retirer l’accès.",
  heading: "Politique de|confidentialité",
  facts: ["Date d’entrée en vigueur : 31 décembre 2026", "App : Kava", "Développeur : Chan Kim"],
  short: { title: "En bref", items: [
    "Ni publicité ni analyse d’utilisation",
    "Pas de compte Kava, ni de serveur Kava qui enregistre vos livres ou votre historique de lecture",
    "Dans Dropbox et OneDrive, Kava ne fait que lire et ne modifie jamais vos fichiers",
    "Les titres des livres sont envoyés à MangaUpdates pour trouver leurs informations, et vous pouvez désactiver cette fonction",
  ] },
  sections: [
    { title: "Sur votre appareil", body: [
      "Kava conserve *sur votre appareil* les informations de connexion, les listes de vos bibliothèques, les réglages, l’historique de lecture, les favoris, les signets, les surlignages, les notes, les informations sur les livres et les couvertures, ainsi que les livres importés ou téléchargés. Elle s’en sert pour connecter vos bibliothèques, afficher vos livres et les rouvrir là où vous vous étiez arrêté. Les identifiants sont conservés dans le trousseau de l’appareil.",
      "Le développeur n’a aucun serveur qui enregistre vos livres ou votre historique de lecture. Kava ne contient aucun SDK publicitaire ou d’analyse et n’utilise ni vos livres ni votre historique à des fins publicitaires.",
    ] },
    { title: "Vos serveurs et partages", body: ["Quand vous connectez Kavita, Komga, OPDS ou SMB, Kava envoie vos identifiants et ses requêtes directement à ce serveur. Si le serveur le permet, votre progression et vos favoris sont envoyés aussi. La personne qui gère le serveur peut voir des informations de connexion comme votre adresse IP, et sa propre politique s’applique à ce qui y est conservé."] },
    { title: "Dropbox", body: [
      "Vous vous connectez sur la page de Dropbox. Kava demande les autorisations account_info.read, files.metadata.read et files.content.read. Elles *ne permettent que la lecture*, mais peuvent couvrir tout votre Dropbox et pas seulement le dossier choisi, car Kava vous laisse choisir n’importe quel dossier. Elle n’affiche que les livres pris en charge de ce dossier.",
      "L’identifiant et le nom de votre compte, ainsi que l’identifiant de votre espace principal, servent à distinguer les connexions. Les noms, identifiants, emplacements, types, tailles, versions et modifications des fichiers et dossiers servent à constituer votre bibliothèque. Les couvertures et les livres vont directement de Dropbox à votre appareil, sans passer par le développeur. Kava n’envoie, ne modifie et ne supprime rien dans votre Dropbox, et n’y enregistre pas votre position de lecture. Les espaces d’équipe de Dropbox Business ne sont pas inclus.",
    ] },
    { title: "OneDrive", body: [
      "Sur iPhone et iPad, vous pouvez connecter un compte Microsoft personnel. Les comptes professionnels ou scolaires et SharePoint ne sont pas inclus. Kava demande l’autorisation Files.Read, qui *ne permet que la lecture* mais peut couvrir plus de fichiers que le dossier choisi. Elle n’affiche que les livres pris en charge de ce dossier.",
      "Kava utilise l’identifiant et le nom de votre compte, ainsi que les noms, identifiants, emplacements, types, tailles, versions et modifications des fichiers et dossiers, dans les mêmes buts que pour Dropbox. Les couvertures et les livres vont directement de Microsoft à votre appareil. Kava n’envoie, ne modifie et ne supprime rien dans votre OneDrive, et n’y enregistre pas votre position de lecture.",
      "Les outils de connexion de Microsoft conservent votre session dans une partie du trousseau réservée à Kava. Microsoft peut traiter des informations de compte, d’appareil, de réseau et de diagnostic pour la connexion, la sécurité et le fonctionnement de son service, comme l’indique sa déclaration de confidentialité. Le développeur ne reçoit ni vos jetons de connexion ni vos livres.",
    ] },
    { title: "Google Drive (n’est plus pris en charge)", body: [
      "Kava ne se connecte plus à Google Drive et ne demande pas l’accès à un compte Google. Les livres importés de Google Drive avec l’app Fichiers sont traités comme tout autre fichier importé.",
      "Les versions antérieures pouvaient se connecter avec l’autorisation en lecture seule drive.readonly. Les informations de bibliothèque et les téléchargements de cette époque peuvent rester sur votre appareil jusqu’à ce que vous les supprimiez ou que vous supprimiez l’app. L’utilisation et le transfert par Kava des informations reçues des API Google respectent le [Règlement sur les données utilisateur dans les services API Google](googleUserData), y compris ses exigences d’utilisation limitée (Limited Use). Ces informations ne sont ni vendues, ni utilisées à des fins publicitaires, ni utilisées pour entraîner des modèles d’IA généralisés.",
    ] },
    { title: "Informations sur les livres venant d’autres services", body: [
      "Pour trouver les informations et les couvertures de vos livres, Kava envoie à MangaUpdates des titres, des termes de recherche ou des identifiants de séries MangaUpdates, y compris les titres des bibliothèques connectées. Cette fonction est activée dès le départ. Vous pouvez la désactiver à tout moment, même avant de connecter une bibliothèque, dans Réglages › Réglages avancés › Recherche de métadonnées externes.",
      "Si vous associez une œuvre vous-même, Kava envoie votre recherche au service choisi, MangaUpdates ou Open Library, même quand la recherche automatique est désactivée. Actualiser une association avec Open Library y envoie l’identifiant de l’œuvre. Kava n’utilise jamais Open Library automatiquement.",
      "Si vous activez « Rechercher avec d’autres titres », Kava envoie aussi des titres à Wikipédia pour trouver le titre anglais. Cette fonction est désactivée au départ.",
      "Le contenu de vos livres, vos mots de passe et vos identifiants *ne sont pas envoyés à ces services*. Ceux-ci et les hébergeurs des images de couverture peuvent voir des informations de connexion comme votre adresse IP. Les versions antérieures de Kava utilisent AniList au lieu de MangaUpdates.",
    ] },
    { title: "iCloud et sauvegardes", body: [
      "Si vous utilisez une bibliothèque iCloud ou activez la synchronisation de la bibliothèque iCloud, le service iCloud d’Apple enregistre, selon la fonction, les fichiers de cette bibliothèque ou les informations de votre bibliothèque et votre état de lecture, signets, surlignages et notes compris. Connecter Dropbox ou OneDrive n’active pas cette fonction, et leurs identifiants ne sont pas synchronisés. Les politiques d’Apple s’appliquent à iCloud.",
      "Les autres données de l’app peuvent faire partie de la sauvegarde de votre appareil, selon ses réglages. Les livres téléchargés pour la lecture n’en font pas partie.",
    ] },
    { title: "Achats", body: ["L’achat et la restauration de Kava Pro passent par l’App Store d’Apple. Kava vérifie si vous l’avez, afin de débloquer les fonctions Pro. Le développeur ne reçoit pas vos informations de paiement."] },
    { title: "Supprimer vos données", body: [
      ["*Une connexion :* ouvrez-la dans Réglages › Connexions et touchez « Déconnecter ».", "*Un téléchargement :* choisissez « Supprimer le téléchargement » dans le menu du livre.", "*Un livre importé :* choisissez « Gérer les fichiers » dans le menu du livre.", "*Les couvertures :* touchez « Vider le cache des couvertures » dans Réglages › Réglages du cache."],
      "Les informations de votre bibliothèque, votre historique et vos téléchargements restent sur votre appareil tant que l’app en a besoin ou jusqu’à ce que vous les supprimiez. Une déconnexion conserve vos téléchargements. Retirer la dernière connexion d’un compte Dropbox ou OneDrive efface aussi sa session de votre appareil. Supprimer un téléchargement ne change pas l’original sur votre serveur, dans Dropbox ou dans OneDrive.",
      "Supprimer l’app efface ses fichiers et ses réglages de votre appareil. Des éléments du trousseau, des sauvegardes et des données dans iCloud ou dans les services connectés peuvent rester, et se gèrent dans les réglages de l’appareil ou du service. Pour les données d’un serveur, adressez-vous à la personne qui le gère. Le développeur ne peut ni ouvrir ni supprimer des fichiers sur votre appareil ou dans vos comptes.",
    ] },
    { title: "Retirer l’accès", body: [
      "Une déconnexion dans Kava ne retire pas l’autorisation donnée au fournisseur. Vous pouvez le faire dans votre compte :",
      ["[Applications connectées à Dropbox](dropboxAccess)", "[Autorisations d’apps Microsoft](microsoftAccess)", "[Connexions du compte Google](googleAccess), si vous avez utilisé Google Drive dans une version antérieure"],
      "Kava ne peut alors plus y lire vos fichiers. Les livres déjà téléchargés restent sur votre appareil jusqu’à ce que vous les supprimiez.",
    ] },
    { title: "Contact", body: [
      "Pour toute question sur la confidentialité, ou pour consulter, corriger ou supprimer vos messages, écrivez à :",
      "@",
      "Nous recevons votre adresse e-mail, votre message et vos pièces jointes, et les utilisons pour vous répondre et résoudre le problème. L’e-mail passe par votre service de messagerie et par notre compte Gmail. Nous le conservons aussi longtemps que l’assistance l’exige et le supprimons à votre demande, sauf si la loi nous oblige à le garder. N’envoyez ni mots de passe, ni codes de connexion, ni clés API, ni liens de téléchargement privés, ni livres. Nous écrire ne nous donne pas accès à votre bibliothèque.",
    ] },
    { title: "Autres services et ce site", body: [
      "Kava est développée de façon indépendante et n’est pas affiliée à Google, Microsoft ou Dropbox. Apple, MangaUpdates, Open Library, AniList, Wikipédia, les services de messagerie et les services que vous connectez ont chacun leur politique de confidentialité, notamment :",
      ["[Politique de confidentialité de Dropbox](dropboxPrivacy)", "[Déclaration de confidentialité de Microsoft](microsoftPrivacy)", "[Règles de confidentialité de Google](googlePrivacy)"],
      "L’hébergeur de ce site peut traiter des informations de requête courantes, comme votre adresse IP, pour fournir et protéger ses pages.",
    ] },
    { title: "Modifications", body: ["Si la façon dont Kava traite les données change, nous mettrons à jour cette page et sa date d’entrée en vigueur."] },
  ],
};
