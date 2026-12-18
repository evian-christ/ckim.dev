import type { PrivacyContent } from "./types";

export const fr: PrivacyContent = {
  metaTitle: "Kava — Politique de confidentialité",
  description: "Comment Kava accède aux informations de Google Drive, OneDrive, Dropbox et d’autres bibliothèques de livres, les utilise, les stocke et les partage, et comment supprimer des données ou révoquer l’accès.",
  heading: "Politique de confidentialité",
  effectiveDateLabel: "Date d’entrée en vigueur :",
  intro: "Kava est un lecteur destiné aux livres que vous possédez ou auxquels vous êtes autorisé à accéder. Cette politique explique comment Kava accède aux informations des fichiers et des bibliothèques connectées, les utilise, les stocke et les partage, et comment supprimer des données ou révoquer l’accès. La connexion à un service cloud ne crée pas de compte Kava.",
  sections: [
    {
      title: "1. Informations stockées sur votre appareil",
      paragraphs: [
        "Kava stocke sur votre appareil les informations de connexion, les catalogues de bibliothèques, les préférences de l’app, l’historique de lecture, les favoris, les métadonnées des livres et les caches. Les livres importés et les originaux téléchargés servent à la lecture locale. Les formats pris en charge comprennent CBZ, ZIP, CBR, RAR, PDF, EPUB et TXT. Les jetons d’authentification cloud sont stockés dans le trousseau de l’appareil ou gérés par les outils de connexion du fournisseur.",
        "Ces informations servent à connecter vos bibliothèques, afficher les livres, récupérer les métadonnées, rétablir les positions de lecture et conserver les préférences. Kava n’exploite aucun serveur distinct du développeur pour stocker vos fichiers de livres ou votre historique de lecture. Kava n’utilise pas vos fichiers de livres ni votre historique de lecture à des fins publicitaires. Les services externes utilisés par l’app sont décrits ci-dessous.",
      ],
    },
    {
      title: "2. Serveurs connectés et partages de fichiers",
      paragraphs: ["Kava peut se connecter directement aux bibliothèques que vous configurez, notamment Kavita, Komga, OPDS et SMB. Les identifiants et les demandes de contenu de la bibliothèque sont envoyés au service choisi. Lorsque c’est pris en charge, la progression de lecture et les favoris peuvent aussi être envoyés à ce service. Son exploitant peut recevoir des informations de connexion, comme votre adresse IP. Les politiques de l’exploitant du service régissent les informations qui y sont conservées."],
    },
    {
      title: "3. Google Drive",
      paragraphs: [
        "Si Google Drive est disponible dans votre version de Kava, sa connexion ouvre la procédure de connexion et d’autorisation de Google. Elle donne à Kava l’accès au contenu de votre Drive et ne crée pas de compte Kava. Kava utilise des identifiants de compte et une adresse e-mail pour associer la connexion au bon compte Google.",
        "L’autorisation demandée, drive.readonly, permet à Kava de voir et de télécharger les fichiers de l’ensemble de votre Google Drive. Dans Kava, la bibliothèque se limite au dossier que vous choisissez et à son contenu pris en charge. Kava lit les noms de fichiers et de dossiers, les identifiants, les relations avec les dossiers parents, les types de fichiers, les tailles, les versions et les informations de modification afin de créer et d’actualiser cette bibliothèque. Les couvertures et les fichiers de livres sont téléchargés sur votre appareil pour être parcourus et lus. Kava n’utilise pas cette autorisation pour envoyer, modifier ou supprimer vos fichiers Drive originaux, ni pour y inscrire les positions de lecture.",
        "Les requêtes Drive vont directement de l’app à Google. Les informations de la bibliothèque, les fichiers téléchargés et les positions de lecture sont conservés sur l’appareil pour l’affichage de la bibliothèque et la lecture hors ligne. Les recherches de métadonnées par titre peuvent contacter les services décrits dans « Métadonnées des livres et recherche avec d’autres titres ». Le développeur ne reçoit ni vos jetons Google ni le contenu des livres de votre Drive par l’intermédiaire d’un serveur qu’il exploite.",
        "Les outils et services de connexion de Google peuvent traiter des informations de compte ou de profil, des identifiants d’utilisateur et d’appareil, des adresses IP ou une position approximative, ainsi que des informations d’utilisation, afin d’assurer la connexion, la sécurité et le fonctionnement du service, y compris l’analyse du service. Les règles de confidentialité de Google s’appliquent à ce traitement. L’app ne vous demande pas de numéro de téléphone pour connecter Drive.",
        "L’utilisation et le transfert par Kava des informations reçues des API Google respecteront le Règlement sur les données utilisateur dans les services API Google, y compris ses exigences d’utilisation limitée (Limited Use). Les données utilisateur Google servent à fournir les fonctionnalités de bibliothèque et de lecture décrites ici ; elles ne sont ni vendues, ni utilisées à des fins publicitaires, ni utilisées pour entraîner des modèles d’IA généralisés.",
      ],
    },
    {
      title: "4. OneDrive",
      paragraphs: [
        "Lorsqu’il est disponible, OneDrive connecte un compte Microsoft personnel à Kava ; il ne crée pas de compte Kava. L’intégration actuelle est proposée à des fins de test sur iPhone et iPad et n’inclut ni les comptes professionnels ou scolaires, ni les bibliothèques SharePoint, ni la connexion OneDrive sur Mac. Kava demande l’autorisation déléguée Files.Read pour lire les fichiers de l’utilisateur connecté. Cette autorisation peut couvrir davantage de fichiers que le dossier de bibliothèque choisi ; l’app affiche les livres pris en charge dans le dossier sélectionné.",
        "Kava utilise des identifiants de compte et les informations d’affichage du compte disponibles pour associer la connexion au bon compte Microsoft. Elle lit les noms de fichiers et de dossiers, les identifiants, les relations avec les dossiers parents, les types, les tailles, les versions et les modifications afin de tenir la bibliothèque à jour, et récupère les couvertures et les fichiers de livres directement auprès de Microsoft ou de son service de diffusion de contenu vers votre appareil. Kava n’envoie, ne modifie ni ne supprime les fichiers OneDrive originaux et n’y inscrit pas les positions de lecture.",
        "Les informations d’authentification sont conservées dans un espace du trousseau propre à l’app, au moyen des outils de connexion de Microsoft. Les services de connexion de Microsoft peuvent traiter des informations de compte, d’appareil, de réseau et de diagnostic pour l’authentification, la sécurité et le fonctionnement du service, conformément à la déclaration de confidentialité de Microsoft. Le développeur ne reçoit ni vos jetons Microsoft ni vos livres OneDrive par l’intermédiaire d’un serveur qu’il exploite.",
      ],
    },
    {
      title: "5. Dropbox",
      paragraphs: [
        "Lorsqu’il est disponible, Dropbox connecte votre bibliothèque cloud existante à Kava ; il ne crée pas de compte Kava. Kava utilise le type d’accès Full Dropbox afin que vous puissiez choisir un dossier de bibliothèque en dehors d’un dossier réservé à l’app. Les autorisations demandées sont account_info.read, files.metadata.read et files.content.read. Elles permettent de lire les informations du compte, les métadonnées et le contenu des fichiers ; Kava ne demande pas d’autorisation d’écriture de fichiers. L’autorisation peut couvrir votre Dropbox au-delà du dossier sélectionné dans Kava. Les espaces d’équipe et l’administration d’équipe de Dropbox Business ne sont pas inclus dans l’intégration actuelle.",
        "La connexion à Dropbox ouvre la page d’autorisation du fournisseur au moyen de la session d’authentification du système. Kava utilise l’identifiant de compte, les informations d’affichage du compte et l’identifiant de l’espace de noms principal renvoyés pour distinguer les connexions. Les jetons d’accès et d’actualisation sont stockés dans le trousseau de l’appareil. Les noms de fichiers et de dossiers, les identifiants, les relations avec les dossiers parents, les types, les tailles, les révisions et les informations de modification servent à créer et à actualiser la bibliothèque choisie. Les couvertures et les fichiers de livres sont récupérés directement de Dropbox vers l’appareil ; ils ne passent pas par un serveur exploité par le développeur. Kava n’envoie, ne modifie ni ne supprime les originaux Dropbox et n’y inscrit pas les positions de lecture. Dropbox traite les demandes d’autorisation et de fichiers conformément à sa propre politique de confidentialité.",
      ],
    },
    {
      title: "6. Métadonnées des livres et recherche avec d’autres titres",
      paragraphs: [
        "L’enrichissement automatique des métadonnées est activé par défaut et peut être désactivé dans les réglages de l’app, y compris avant de connecter une bibliothèque cloud. L’enrichissement automatique et l’association manuelle à MangaUpdates peuvent envoyer à MangaUpdates des titres de livres, des termes de recherche ou des identifiants de séries MangaUpdates pour récupérer des informations et des images de couverture. Il peut s’agir de titres provenant de Google Drive, OneDrive, Dropbox ou d’une autre bibliothèque connectée. Le contenu des livres, les jetons d’authentification cloud, les mots de passe et les identifiants de serveur ne sont pas envoyés à MangaUpdates. La désactivation des recherches automatiques n’empêche pas une recherche manuelle de métadonnées que vous demandez expressément.",
        "Si vous choisissez Open Library lors de l’association d’un livre, ou si vous actualisez une association Open Library existante, Kava envoie vos termes de recherche ou l’identifiant d’œuvre Open Library à Open Library pour récupérer des informations et des images de couverture. Open Library n’est pas utilisé pour l’enrichissement automatique.",
        "Si vous activez la recherche avec d’autres titres, Kava peut envoyer le titre d’un livre à Wikipédia pour trouver un titre anglais associé, puis effectuer une recherche dans MangaUpdates avec ce titre. Cette fonctionnalité est désactivée par défaut et peut être désactivée dans les réglages. MangaUpdates, Open Library, Wikipédia et les services d’hébergement d’images peuvent recevoir des informations de connexion, comme votre adresse IP. Les versions antérieures de Kava utilisent AniList au lieu de MangaUpdates pour ces recherches.",
      ],
    },
    {
      title: "7. iCloud, achats et sauvegardes",
      paragraphs: [
        "Si vous utilisez des bibliothèques iCloud ou activez la synchronisation des bibliothèques, les services iCloud d’Apple stockent les fichiers de la bibliothèque sélectionnée ou les informations de bibliothèque prises en charge et l’état de lecture, selon la fonctionnalité choisie. Connecter Google Drive, OneDrive ou Dropbox n’active pas en soi la synchronisation de ces bibliothèques distantes entre appareils. Kava n’inclut pas leurs jetons d’authentification dans la synchronisation des bibliothèques. La disponibilité d’iCloud et le traitement des données dépendent de votre compte Apple et des politiques d’Apple.",
        "Les achats de Kava Pro et leur restauration sont gérés par l’App Store d’Apple. Kava utilise les informations relatives aux droits d’achat pour activer les fonctionnalités Pro ; le développeur ne reçoit pas les données de votre carte de paiement. D’autres données locales de l’app peuvent être incluses dans les sauvegardes de l’appareil selon les réglages du système d’exploitation. Les originaux téléchargés pour la lecture sont stockés dans un répertoire de l’app marqué comme exclu de la sauvegarde de l’appareil.",
      ],
    },
    {
      title: "8. Conservation, suppression et révocation de l’accès",
      paragraphs: [
        "Les informations de la bibliothèque et l’historique de lecture sont conservés sur votre appareil pour permettre le fonctionnement de l’app. Les originaux téléchargés restent disponibles pour la lecture hors ligne jusqu’à leur suppression dans la gestion des téléchargements ou par un nettoyage applicable du stockage de l’app. Les livres importés peuvent être supprimés via Gérer les fichiers, et les caches de couvertures peuvent être vidés dans les Réglages du cache. Déconnecter une bibliothèque et supprimer les copies téléchargées sont des actions distinctes.",
        "Supprimez une bibliothèque cloud dans les réglages de connexion de Kava. La suppression de la dernière connexion d’un compte efface ses informations de connexion locales ; les identifiants peuvent rester nécessaires tant qu’une autre connexion utilise ce compte. Déconnecter une bibliothèque ne supprime pas automatiquement les copies téléchargées et ne révoque pas l’autorisation accordée au fournisseur. Pour révoquer cette autorisation, retirez Kava des connexions tierces de votre compte Google, des autorisations d’apps de votre compte Microsoft ou des applications connectées de Dropbox. Les liens directs se trouvent ci-dessous. La révocation met fin aux accès autorisés futurs, mais n’efface pas les copies déjà téléchargées sur l’appareil. Supprimez-les séparément dans la gestion des téléchargements de Kava. La suppression d’une copie locale ne modifie pas l’original dans Google Drive, OneDrive, Dropbox ou sur un serveur connecté.",
        "La suppression de l’app efface ses fichiers locaux et ses préférences, mais pas nécessairement les éléments du trousseau, les sauvegardes ou les données stockées dans iCloud ou sur les services connectés. Gérez ces copies à partir du service concerné et des réglages du système d’exploitation. Pour les données présentes sur un serveur, contactez son exploitant. Le développeur ne peut ni consulter ni supprimer à votre place des fichiers sur votre appareil ou dans des services privés.",
      ],
    },
    {
      title: "9. Assistance et questions de confidentialité",
      paragraphs: [
        "Lorsque vous envoyez un e-mail d’assistance, le développeur reçoit votre adresse e-mail, votre message et les pièces jointes que vous choisissez d’inclure. Ces informations servent à vous répondre et à résoudre le problème. L’e-mail est traité par le fournisseur de messagerie que vous avez choisi et par le service Gmail du destinataire. N’incluez pas de mots de passe, de codes de connexion, d’API Keys, de jetons d’authentification, d’URL de téléchargement privées ni de fichiers de livres. L’envoi d’une demande d’assistance ne donne pas automatiquement au développeur l’accès à votre bibliothèque cloud.",
        "Écrivez à kavareader@gmail.com pour toute question de confidentialité ou pour demander l’accès à vos échanges avec l’assistance, leur rectification ou leur suppression. Les informations d’assistance sont conservées aussi longtemps que nécessaire pour fournir l’assistance et sont supprimées sur demande, sauf si la loi impose leur conservation.",
      ],
    },
    {
      title: "10. Services externes, site web et modifications",
      paragraphs: ["Cette politique s’applique à Kava, fournie par Chan Kim. Les services connectés, Google, Microsoft, Dropbox, Apple, MangaUpdates, Open Library, AniList, Wikipédia et les fournisseurs de messagerie ont leurs propres politiques de confidentialité. L’hébergeur de ce site d’information peut traiter des informations de requête standard, comme votre adresse IP, pour diffuser et sécuriser ses pages. Kava est développée de manière indépendante et n’est affiliée ni à Google, ni à Microsoft, ni à Dropbox. Les connexions cloud sont en test ; leur disponibilité dépend de la version de votre app et de la plateforme. La description d’une connexion ici n’annonce aucune approbation ni publication officielle par son fournisseur. Si les pratiques relatives aux données changent, cette page et sa date d’entrée en vigueur seront mises à jour."],
    },
  ],
  referencesLabel: "Liens relatifs à la confidentialité",
  referenceLinks: {
    googleUserData: "Règlement sur les données utilisateur dans les services API Google et utilisation limitée",
    google: "Règles de confidentialité de Google",
    microsoft: "Déclaration de confidentialité de Microsoft",
    dropbox: "Politique de confidentialité de Dropbox",
  },
};
