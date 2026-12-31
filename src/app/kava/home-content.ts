import type { DocumentContent } from "./document";
import type { LocaleCode } from "./locales";

const formats = "CBZ, CBR, CB7, ZIP, RAR, 7Z, PDF, EPUB, TXT";
const servers = ["Kavita", "Komga", "OPDS", "SMB"];

/** The introduction of Kava. Its words follow the description in the App Store. */
export const homeContent: Record<LocaleCode, DocumentContent> = {
  en: {
    metaTitle: "Kava, a reader for comics and books",
    description: "Read comics, manga and books on iPhone, iPad and Mac. Open your own files or connect your server or cloud storage.",
    heading: "Kava",
    lead: "Comics, manga and books on iPhone, iPad and Mac. Open your own files or connect your server, and pick up where you left off.",
    sections: [
      { title: "Comics and manga", body: ["Read right to left, left to right, or in a vertical scroll. View two pages side by side, or go through a page panel by panel. Every series can have its own reading settings."] },
      { title: "Books", body: ["Choose the font, text size and spacing that suit you. Highlight a passage, add a note, bookmark a page, or search the whole book."] },
      { title: "Your library", body: [
        "Import files from your device, or connect the places where your books already are. Browse by cover or genre, and get suggestions based on what you read.",
        { "Servers and shares": servers, "Cloud storage": ["Dropbox", "OneDrive, on iPhone and iPad"] },
      ] },
      { title: "Supported formats", body: [formats] },
      { title: "Your books stay yours", body: ["There are no ads, no analytics and no Kava account. In Dropbox and OneDrive, Kava only reads and never changes your files. The [privacy policy](privacy) has the details."] },
      { title: "Questions?", body: ["The [support page](support) has answers. You can also write to us:", "@"] },
    ],
  },
  kr: {
    metaTitle: "Kava, 만화와 전자책을 읽는 앱",
    description: "iPhone, iPad, Mac에서 만화와 전자책을 읽으세요. 가지고 있는 파일을 열거나 서버와 클라우드를 연결할 수 있습니다.",
    heading: "Kava",
    lead: "iPhone, iPad, Mac에서 만화와 전자책을 함께 읽는 뷰어입니다. 가지고 있는 파일을 열거나 쓰던 서버를 연결하면 읽던 곳부터 바로 이어집니다.",
    sections: [
      { title: "만화", body: ["오른쪽에서 왼쪽, 왼쪽에서 오른쪽, 세로 스크롤 중 편한 방향으로 읽으세요. 두 페이지를 나란히 펼치거나 한 컷씩 크게 볼 수도 있습니다. 읽기 설정은 작품마다 다르게 정할 수 있습니다."] },
      { title: "전자책", body: ["글꼴, 글자 크기, 줄간격을 눈에 편하게 맞추세요. 마음에 드는 문장에는 하이라이트와 메모를 남기고, 다시 찾고 싶은 문장은 책에서 바로 검색하면 됩니다."] },
      { title: "라이브러리", body: [
        "기기에 있는 파일을 가져오거나, 책이 이미 있는 곳을 연결하세요. 표지와 장르로 둘러보고, 취향에 맞는 작품도 추천받을 수 있습니다.",
        { "서버와 공유 폴더": servers, "클라우드": ["Dropbox", "OneDrive(iPhone, iPad)"] },
      ] },
      { title: "지원 형식", body: [formats] },
      { title: "개인정보", body: ["광고도, 사용 분석도, Kava 계정도 없습니다. Dropbox와 OneDrive에서는 읽기만 하고 파일을 바꾸지 않습니다. 자세한 내용은 [개인정보 처리방침](privacy)에 있습니다."] },
      { title: "궁금한 점이 있나요?", body: ["[지원 페이지](support)에서 답을 찾아보세요. 이메일로 문의하셔도 됩니다.", "@"] },
    ],
  },
  jp: {
    metaTitle: "Kava - マンガと本を読めるアプリ",
    description: "iPhone、iPad、Macでマンガも小説も読めるビューア。手持ちのファイルを開くか、サーバーやクラウドに接続できます。",
    heading: "Kava",
    lead: "iPhone、iPad、Macで、マンガも小説も読めるビューアです。手持ちのファイルを開くか、お使いのサーバーにつなげば、いつでも前回の続きから読めます。",
    sections: [
      { title: "マンガ", body: ["右開き、左開き、縦スクロールに対応。2ページの見開き表示や、1コマずつ大きく映す表示も選べます。読み方の設定は作品ごとに変えられます。"] },
      { title: "電子書籍", body: ["フォント、文字の大きさ、行間を読みやすく調整できます。気に入った一文にはハイライトやメモを。読み返したい箇所は、本の中を検索してすぐに見つかります。"] },
      { title: "ライブラリ", body: [
        "端末のファイルを読み込むほか、本を置いている場所に接続できます。表紙やジャンルから探したり、好みに合う作品を見つけたりできます。",
        { "サーバーと共有フォルダ": servers, "クラウド": ["Dropbox", "OneDrive（iPhoneとiPad）"] },
      ] },
      { title: "対応形式", body: [formats] },
      { title: "プライバシー", body: ["広告も利用状況の分析もなく、Kavaのアカウントも必要ありません。DropboxとOneDriveでは読み取るだけで、ファイルを変更しません。詳しくは[プライバシーポリシー](privacy)をご覧ください。"] },
      { title: "ご質問がありますか？", body: ["[サポートページ](support)によくある質問をまとめています。メールでもお問い合わせいただけます。", "@"] },
    ],
  },
  cn: {
    metaTitle: "Kava - 漫画与图书阅读App",
    description: "在iPhone、iPad和Mac上看漫画、读小说。打开自己的文件，或连接服务器和云存储。",
    heading: "Kava",
    lead: "漫画、小说，在iPhone、iPad和Mac上都能看。打开自己的文件，或者连上自己的服务器，随时从上次的地方接着读。",
    sections: [
      { title: "漫画", body: ["从右往左、从左往右、上下滚动，怎么顺手怎么看。可以双页并排，也可以一格一格放大看。每部作品都能单独设置。"] },
      { title: "电子书", body: ["字体、字号、行距随你调。读到喜欢的句子，可以高亮、写笔记；想找某句话，直接在书中搜索。"] },
      { title: "书库", body: [
        "可以导入设备上的文件，也可以连接你存放图书的地方。按封面或类型慢慢挑，还会根据你的阅读记录推荐作品。",
        { "服务器和共享文件夹": servers, "云存储": ["Dropbox", "OneDrive（iPhone和iPad）"] },
      ] },
      { title: "支持格式", body: [formats] },
      { title: "隐私", body: ["没有广告，没有使用分析，也不需要Kava账户。在Dropbox和OneDrive中只读取，不改动你的文件。详情请看[隐私政策](privacy)。"] },
      { title: "有问题？", body: ["可以先看看[支持页面](support)，也可以给我们写邮件：", "@"] },
    ],
  },
  tw: {
    metaTitle: "Kava - 漫畫與書籍閱讀App",
    description: "在iPhone、iPad和Mac上看漫畫、讀小說。打開自己的檔案，或連接伺服器和雲端儲存空間。",
    heading: "Kava",
    lead: "漫畫、小說，在iPhone、iPad和Mac上都能看。打開自己的檔案，或連上自己的伺服器，隨時從上次的地方接著讀。",
    sections: [
      { title: "漫畫", body: ["從右到左、從左到右、上下捲動，照你習慣的方式看。可以雙頁並排，也可以一格一格放大看。每部作品都能分開設定。"] },
      { title: "電子書", body: ["字體、字級、行距都能調整。讀到喜歡的句子，可以畫螢光標示、寫附註；想找某句話，直接在書中搜尋就好。"] },
      { title: "書庫", body: [
        "可以匯入裝置裡的檔案，也可以連接你放書的地方。用封面或類型慢慢逛，還會依你的閱讀紀錄推薦作品。",
        { "伺服器和共享檔案夾": servers, "雲端儲存空間": ["Dropbox", "OneDrive（iPhone和iPad）"] },
      ] },
      { title: "支援格式", body: [formats] },
      { title: "隱私權", body: ["沒有廣告，沒有使用分析，也不需要Kava帳號。在Dropbox和OneDrive中只讀取，不更動你的檔案。詳情請看[隱私權政策](privacy)。"] },
      { title: "有問題？", body: ["可以先看看[支援頁面](support)，也可以寫信給我們：", "@"] },
    ],
  },
  de: {
    metaTitle: "Kava, ein Reader für Comics und Bücher",
    description: "Lies Comics, Manga und Bücher auf iPhone, iPad und Mac. Öffne eigene Dateien oder verbinde Server und Cloud-Speicher.",
    heading: "Kava",
    lead: "Comics, Manga und Bücher auf iPhone, iPad und Mac. Öffne deine eigenen Dateien oder verbinde deinen Server und lies genau dort weiter, wo du aufgehört hast.",
    sections: [
      { title: "Comics und Manga", body: ["Lies von rechts nach links, von links nach rechts oder scrolle vertikal. Zeig zwei Seiten nebeneinander an oder geh Panel für Panel durch die Seite. Jede Serie kann eigene Einstellungen haben."] },
      { title: "Bücher", body: ["Schriftart, Textgröße und Zeilenabstand stellst du so ein, wie es dir passt. Markiere Stellen, schreib Notizen, setz Lesezeichen oder durchsuche das ganze Buch."] },
      { title: "Deine Bibliothek", body: [
        "Importiere Dateien von deinem Gerät oder verbinde die Orte, an denen deine Bücher schon liegen. Stöbere nach Cover oder Genre und entdecke Titel, die zu deiner Lektüre passen.",
        { "Server und Freigaben": servers, "Cloud-Speicher": ["Dropbox", "OneDrive, auf iPhone und iPad"] },
      ] },
      { title: "Unterstützte Formate", body: [formats] },
      { title: "Datenschutz", body: ["Keine Werbung, keine Nutzungsanalyse und kein Kava-Konto. In Dropbox und OneDrive liest Kava nur und ändert nie deine Dateien. Mehr dazu steht in der [Datenschutzerklärung](privacy)."] },
      { title: "Fragen?", body: ["Antworten findest du auf der [Support-Seite](support). Du kannst uns auch schreiben:", "@"] },
    ],
  },
  es: {
    metaTitle: "Kava, un lector de cómics y libros",
    description: "Lee cómics, mangas y libros en iPhone, iPad y Mac. Abre tus archivos o conecta tu servidor o tu nube.",
    heading: "Kava",
    lead: "Tus cómics, mangas y libros en iPhone, iPad y Mac. Abre tus propios archivos o conecta tu servidor y sigue leyendo justo donde lo dejaste.",
    sections: [
      { title: "Cómics y manga", body: ["Lee de derecha a izquierda, de izquierda a derecha o con desplazamiento vertical. Pon dos páginas juntas o avanza viñeta a viñeta. Cada serie puede tener sus propios ajustes."] },
      { title: "Libros", body: ["Elige la fuente, el tamaño del texto y el interlineado. Resalta un pasaje, añade una nota, guarda un marcador o busca en todo el libro."] },
      { title: "Tu biblioteca", body: [
        "Importa archivos de tu dispositivo o conecta los sitios donde ya tienes tus libros. Explora por portada o género y recibe sugerencias según tus lecturas.",
        { "Servidores y carpetas compartidas": servers, "Almacenamiento en la nube": ["Dropbox", "OneDrive, en iPhone y iPad"] },
      ] },
      { title: "Formatos compatibles", body: [formats] },
      { title: "Privacidad", body: ["Sin publicidad, sin análisis de uso y sin cuenta de Kava. En Dropbox y OneDrive, Kava solo lee y nunca modifica tus archivos. Los detalles están en la [política de privacidad](privacy)."] },
      { title: "¿Tienes preguntas?", body: ["En la [página de ayuda](support) hay respuestas. También puedes escribirnos:", "@"] },
    ],
  },
  fr: {
    metaTitle: "Kava, une app pour lire BD et livres",
    description: "Lisez BD, mangas et livres sur iPhone, iPad et Mac. Ouvrez vos fichiers ou connectez votre serveur ou votre cloud.",
    heading: "Kava",
    lead: "Vos BD, vos mangas et vos livres sur iPhone, iPad et Mac. Ouvrez vos propres fichiers ou connectez votre serveur, puis reprenez votre lecture là où vous l’aviez laissée.",
    sections: [
      { title: "BD et mangas", body: ["Lisez de droite à gauche, de gauche à droite ou en défilement vertical. Affichez deux pages côte à côte, ou avancez case par case. Chaque série peut avoir ses propres réglages."] },
      { title: "Livres", body: ["Choisissez la police, la taille du texte et l’interligne. Surlignez un passage, ajoutez une note, posez un signet ou lancez une recherche dans tout le livre."] },
      { title: "Votre bibliothèque", body: [
        "Importez les fichiers de votre appareil ou connectez les endroits où se trouvent déjà vos livres. Parcourez vos couvertures, explorez par genre et recevez des suggestions selon vos lectures.",
        { "Serveurs et partages": servers, "Stockage cloud": ["Dropbox", "OneDrive, sur iPhone et iPad"] },
      ] },
      { title: "Formats pris en charge", body: [formats] },
      { title: "Confidentialité", body: ["Ni publicité, ni analyse d’utilisation, ni compte Kava. Dans Dropbox et OneDrive, Kava ne fait que lire et ne modifie jamais vos fichiers. Les détails sont dans la [politique de confidentialité](privacy)."] },
      { title: "Des questions ?", body: ["La [page d’assistance](support) contient des réponses. Vous pouvez aussi nous écrire :", "@"] },
    ],
  },
};
