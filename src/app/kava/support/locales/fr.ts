import type { SupportContent } from "./types";

export const fr: SupportContent = {
  lang: "fr",
  label: "Français",
  metaTitle: "Kava — Assistance",
  description: "Aide pour connecter Google Drive, OneDrive, Dropbox et d’autres bibliothèques Kava, lire hors ligne, gérer les couvertures et supprimer des données.",
  heading: "Assistance",
  intro: "De l’aide pour connecter vos bibliothèques et lire vos propres livres avec Kava. La disponibilité des fonctionnalités dépend de la version de l’app et de la plateforme.",
  sections: [
    {
      title: "Comment connecter une bibliothèque dans le cloud ?",
      paragraphs: ["Lorsque c’est disponible, ouvrez les réglages de connexion de Kava, ajoutez une connexion et choisissez Google Drive, OneDrive ou Dropbox. Connectez-vous sur l’écran d’autorisation du fournisseur, autorisez l’accès aux fichiers, choisissez votre dossier de bibliothèque existant et connectez-le. Kava affiche les livres pris en charge de ce dossier et de ses sous-dossiers pris en charge. Vous n’avez besoin ni d’un compte Kava ni d’un serveur de livres distinct. L’autorisation demandée peut couvrir une plus grande partie de votre compte cloud que le dossier affiché dans Kava ; consultez la politique de confidentialité pour la portée propre à chaque fournisseur. Kava utilise des autorisations de lecture et n’envoie, ne modifie ni ne supprime jamais les originaux."],
    },
    {
      title: "Quels comptes et dossiers sont pris en charge ?",
      paragraphs: [
        "Google Drive : dossiers de Mon Drive, avec un seul compte Google à la fois. Plusieurs dossiers de ce compte sont soumis aux limites de connexion de Kava. Les Drive partagés de Workspace, les raccourcis Drive et les fichiers Google Docs ne font pas partie de la prise en charge actuelle.",
        "OneDrive : comptes Microsoft personnels, actuellement en test sur iPhone et iPad. Les comptes professionnels ou scolaires et les bibliothèques SharePoint ne sont pas pris en charge. La connexion OneDrive n’est pas disponible pour l’instant dans Kava pour Mac.",
        "Dropbox : dossiers existants de votre espace personnel. Les espaces d’équipe et l’administration d’équipe de Dropbox Business ne sont pas inclus. Lorsque c’est pris en charge, plusieurs comptes et dossiers suivent les limites de connexion et de Pro de Kava.",
      ],
    },
    {
      title: "Une connexion manque ou la connexion au compte n’a pas abouti",
      paragraphs: [
        "Les connexions cloud sont en test et peuvent ne pas apparaître dans la version installée ou sur toutes les plateformes. La vérification de l’app par le fournisseur, les restrictions d’accès en mode développement ou les limitations du compte peuvent aussi empêcher la connexion. Ce site n’annonce aucune approbation ni publication officielle par Google, Microsoft ou Dropbox.",
        "Si vous avez annulé la connexion, revenez dans Kava et réessayez. Si l’accès a expiré ou a été révoqué, reconnectez-vous avec le même compte. Pour OneDrive, choisissez un compte Microsoft personnel. Si le fournisseur affiche un avertissement d’app non vérifiée ou bloque la connexion, écrivez à l’adresse d’assistance en indiquant le message affiché. Ne partagez jamais un code de connexion, un mot de passe ou un jeton.",
      ],
    },
    {
      title: "Puis-je lire hors ligne ?",
      paragraphs: ["Un livre distant doit être entièrement téléchargé avant de pouvoir être lu hors ligne. Ouvrez-le une fois, acceptez le téléchargement si on vous le demande et attendez l’ouverture du lecteur. Les copies terminées peuvent ensuite être lues hors ligne, même après un redémarrage de l’app, tant que la connexion reste activée. Afficher la liste d’une bibliothèque ne télécharge pas tous les livres. Supprimer un téléchargement efface sa copie locale ; il faudra le télécharger à nouveau pour le rouvrir. Les téléchargements depuis le menu et les connexions multiples peuvent nécessiter Kava Pro ; les téléchargements pour la lecture suivent la politique de lecture de l’app."],
    },
    {
      title: "Le livre est listé, mais la couverture manque",
      paragraphs: ["Les couvertures peuvent provenir d’une image séparée, de la miniature du fournisseur cloud ou d’une extraction depuis un livre pris en charge. Si aucune couverture utilisable ne peut être lue, Kava peut afficher une couverture par défaut même si l’original est disponible. Vérifiez que le livre s’ouvre, que son format est pris en charge et qu’il n’est ni protégé par mot de passe ni endommagé. Actualisez la bibliothèque si le fichier a changé. Pour signaler le problème, indiquez le service, le format du fichier et l’erreur affichée ; inutile d’envoyer le livre lui-même."],
    },
    {
      title: "Un problème avec un serveur ou un partage de fichiers ?",
      paragraphs: ["Vérifiez le service choisi, l’adresse, les identifiants et les autorisations de la bibliothèque. Pour Kavita, Komga ou OPDS, vérifiez que l’adresse s’ouvre dans votre navigateur. Pour SMB, vérifiez l’adresse du partage et les autorisations du compte. Si le service se trouve sur un réseau privé, connectez-vous à ce réseau ou au VPN nécessaire. N’envoyez jamais votre API Key, votre mot de passe ou votre jeton de connexion dans une demande d’assistance."],
    },
    {
      title: "Quels fichiers puis-je lire ?",
      paragraphs: ["Les lecteurs de Kava prennent en charge CBZ, ZIP, CBR, RAR, PDF, EPUB et TXT. Utilisez l’action d’ajout/import de la bibliothèque de fichiers pour choisir des livres ou un dossier, ou ouvrez des livres pris en charge depuis une bibliothèque connectée. Les fichiers protégés par mot de passe ou par DRM, endommagés ou utilisant des variantes d’archive inhabituelles peuvent ne pas s’ouvrir. Gardez assez d’espace libre pour le fichier original et les données de lecture temporaires. Connecter un dossier cloud ne transforme pas les fichiers Google Docs ou d’autres documents natifs du cloud en livres pris en charge."],
    },
    {
      title: "Comment me déconnecter ou supprimer des données ?",
      paragraphs: [
        "Supprimez une bibliothèque enregistrée dans les réglages de connexion de Kava. Supprimez les copies téléchargées dans la gestion des téléchargements, les fichiers importés via Gérer les fichiers et les caches de couvertures dans les Réglages du cache. Ce sont des actions distinctes : supprimer une connexion n’efface pas automatiquement les copies téléchargées et ne révoque pas l’autorisation accordée au fournisseur. Supprimer la dernière connexion d’un compte efface ses informations de connexion locales ; si ce n’est pas la dernière, d’autres connexions peuvent continuer à utiliser ce compte.",
        "Google : retirez Kava des connexions tierces de votre compte Google. Microsoft : retirez Kava dans la gestion des autorisations d’apps de votre compte Microsoft personnel. Dropbox : déconnectez Kava dans Applications connectées, dans les paramètres de votre compte Dropbox. Les liens directs se trouvent ci-dessous. Révoquer l’autorisation empêche tout accès futur, mais n’efface pas les téléchargements existants. Supprimer les copies locales ne modifie pas les originaux dans Google Drive, OneDrive, Dropbox ou sur un serveur connecté.",
      ],
    },
    {
      title: "Puis-je désactiver les recherches externes d’informations sur les livres ?",
      paragraphs: ["L’enrichissement automatique des informations de la série est activé par défaut. Vous pouvez le désactiver dans les réglages de Kava avant de connecter une bibliothèque ou à tout moment ensuite. Lorsqu’il est activé, les titres des bibliothèques connectées peuvent être envoyés à MangaUpdates pour récupérer des informations et des couvertures. L’option facultative de recherche avec d’autres titres peut aussi envoyer des titres à Wikipédia ; elle est désactivée par défaut. L’association manuelle permet de rechercher dans MangaUpdates ou Open Library, et une recherche que vous demandez est effectuée même si l’enrichissement automatique est désactivé. Les versions antérieures de Kava utilisent AniList au lieu de MangaUpdates. Consultez la politique de confidentialité pour plus de détails."],
    },
    {
      title: "Que faut-il indiquer dans une demande d’assistance ?",
      paragraphs: ["Indiquez la version de Kava, le modèle de l’appareil, la version du système d’exploitation, le service concerné, les étapes pour reproduire le problème et l’erreur affichée. Pour un problème de fichier, le format et la taille approximative sont utiles ; pour un problème de serveur, la version du logiciel serveur. Dans les captures d’écran ou les journaux, masquez les adresses e-mail, mots de passe, codes de connexion, API Keys, jetons, identifiants de fichiers, chemins privés, adresses de serveur et URL de téléchargement temporaires. Vous n’avez pas besoin d’envoyer vos livres ni de donner accès à votre compte cloud."],
    },
    {
      title: "Demandes relatives à la confidentialité",
      paragraphs: ["Utilisez l’adresse d’assistance ci-dessous pour toute question de confidentialité ou toute demande d’accès, de rectification ou de suppression de vos échanges avec l’assistance. Pour gérer les données conservées par un serveur ou un service cloud connecté, utilisez ses réglages ou contactez son exploitant. Il n’existe pas de compte Kava distinct à supprimer. Supprimer les données locales, révoquer l’accès au cloud et supprimer les e-mails d’assistance sont des actions distinctes."],
    },
  ],
  contactLabel: "Contacter le développeur, Chan Kim",
  contactNote: "Le lien e-mail ouvre votre app de messagerie. Vous pouvez aussi copier l’adresse et écrire directement.",
  permissionsLabel: "Gérer les autorisations cloud",
  permissionLinks: {
    google: "Gérer les connexions du compte Google",
    microsoft: "Gérer les autorisations d’apps du compte Microsoft",
    dropbox: "Gérer les applications connectées à Dropbox",
  },
  languageLabel: "Langue",
};
