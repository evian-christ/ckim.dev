import type { DocumentContent } from "../../document";

export const tw: DocumentContent = {
  metaTitle: "Kava 隱私權政策",
  description: "Kava會儲存哪些資訊、向你連接的服務傳送哪些資訊，以及如何刪除資料和收回取用權限。",
  heading: "隱私權|政策",
  facts: ["生效日期：2026年12月31日", "App：Kava", "開發者：Chan Kim"],
  short: { title: "摘要", items: [
    "沒有廣告，也沒有使用分析",
    "沒有Kava帳號，也沒有儲存你的書籍或閱讀紀錄的Kava伺服器",
    "在Dropbox和OneDrive中只讀取，不更動你的檔案",
    "為尋找作品資訊，會把書名傳送給MangaUpdates，你可以關閉此功能",
  ] },
  sections: [
    { title: "儲存在裝置上的資訊", body: [
      "Kava會把連線資訊、書庫列表、設定、閱讀紀錄、收藏、書籤、螢光標示、附註、作品資訊和封面儲存在*你的裝置上*，你匯入或下載的書籍也在其中。這些資訊用於連接書庫、顯示書籍，並從上次讀到的位置繼續。登入資訊保存在裝置的鑰匙圈中。",
      "開發者沒有儲存你的書籍或閱讀紀錄的伺服器。Kava不含廣告或分析SDK，也不會將你的書籍或閱讀紀錄用於廣告。",
    ] },
    { title: "你的伺服器和共享檔案夾", body: ["連接Kavita、Komga、OPDS或SMB時，Kava會把登入資訊和要求直接傳送給該伺服器。如果伺服器支援，也會傳送閱讀進度和收藏。伺服器的營運者可能會看到IP位址等連線資訊，保存在伺服器上的資訊適用營運者自己的政策。"] },
    { title: "Dropbox", body: [
      "你在Dropbox自己的頁面上登入。Kava會要求account_info.read、files.metadata.read和files.content.read權限。這些權限*只允許讀取*，但為了讓你能選擇任何檔案夾，它們可能涵蓋你的整個Dropbox，而不只是所選的檔案夾。Kava只顯示該檔案夾中格式受支援的書籍。",
      "Kava用你的帳號ID、帳號名稱和主命名空間ID來區分不同的連線，用檔案和檔案夾的名稱、ID、位置、類型、大小、版本和變動來建立書庫。封面和書籍從Dropbox直接傳到你的裝置，不經過開發者。Kava不會在你的Dropbox中上傳、更改或刪除任何內容，也不會在那裡儲存閱讀位置。不支援Dropbox Business的團隊空間。",
    ] },
    { title: "OneDrive", body: [
      "在iPhone和iPad上，你可以連接個人Microsoft帳號。不支援公司或學校帳號，也不支援SharePoint。Kava會要求Files.Read權限，它*只允許讀取*，但可能涵蓋所選檔案夾以外的檔案。Kava只顯示該檔案夾中格式受支援的書籍。",
      "Kava使用你的帳號ID和帳號名稱，以及檔案和檔案夾的名稱、ID、位置、類型、大小、版本和變動，用途與Dropbox相同。封面和書籍從Microsoft直接傳到你的裝置。Kava不會在你的OneDrive中上傳、更改或刪除任何內容，也不會在那裡儲存閱讀位置。",
      "Microsoft的登入工具會把登入資訊保存在鑰匙圈中Kava專用的區域。Microsoft可能會依照其隱私權聲明，為登入、安全和服務運作處理帳號、裝置、網路和診斷資訊。開發者不會收到你的登入權杖，也不會收到你的書籍。",
    ] },
    { title: "Google Drive（已停止支援）", body: [
      "Kava已不再連接Google Drive，也不會要求取用Google帳號。你透過「檔案」App從Google Drive匯入的書籍，與其他匯入的檔案同樣處理。",
      "早期版本可以透過唯讀權限drive.readonly進行連接。當時的書庫資訊和已下載的書籍可能仍保留在你的裝置上，直到你將其移除或刪除App。Kava對於從Google API取得之資訊的使用與轉移，遵守[《Google API服務使用者資料政策》](googleUserData)，包括其中的有限使用（Limited Use）規定。這些資訊不會被出售、用於廣告或用於訓練通用AI模型。",
    ] },
    { title: "來自其他服務的作品資訊", body: [
      "為了尋找作品資訊和封面，Kava會把書名、搜尋字詞或MangaUpdates作品ID傳送給MangaUpdates，其中包括你所連接的書庫中的書名。此功能一開始就是開啟的。你可以隨時在設定 › 進階設定 › 外部中繼資料搜尋中關閉，在連接書庫之前也可以。",
      "如果你自己連結作品，Kava會把搜尋字詞傳送給你選擇的服務，即MangaUpdates或Open Library，即使自動搜尋已關閉也是如此。重新整理與Open Library的連結時，會把作品ID傳送過去。Kava從不自動使用Open Library。",
      "如果你開啟「使用其他語言標題搜尋」，Kava還會把書名傳送給維基百科，用來尋找英文書名。此功能一開始是關閉的。",
      "書籍內容、密碼和登入資訊*不會傳送給這些服務*。這些服務和封面圖片的代管方可能會看到IP位址等連線資訊。早期版本的Kava使用AniList，而不是MangaUpdates。",
    ] },
    { title: "iCloud和備份", body: [
      "如果你使用iCloud書庫，或開啟iCloud書庫同步，Apple的iCloud會根據你使用的功能，儲存該書庫的檔案，或你的書庫資訊和閱讀狀態（包括書籤、螢光標示和附註）。連接Dropbox或OneDrive不會開啟此功能，它們的登入資訊也不會同步。iCloud適用Apple的政策。",
      "App的其他資料可能會根據裝置的設定，包含在裝置本身的備份中。為閱讀而下載的書籍不會包含在內。",
    ] },
    { title: "購買", body: ["Kava Pro的購買和回復透過Apple的App Store進行。Kava會檢查你是否已購買，以便解鎖Pro功能。開發者不會收到你的付款資訊。"] },
    { title: "刪除資料", body: [
      ["*連線：*在設定 › 連線設定中打開該連線，點一下「中斷連線」。", "*已下載的書：*在書籍選單中選擇「刪除下載」。", "*已匯入的書：*在書籍選單中選擇「管理檔案」。", "*封面：*在設定 › 快取設定中點一下「清除封面快取」。"],
      "書庫資訊、閱讀紀錄和已下載的書籍會在App需要期間，或直到你刪除為止，保留在你的裝置上。中斷連線後，已下載的書籍仍會保留。移除某個Dropbox或OneDrive帳號的最後一個連線時，裝置上該帳號的登入資訊也會一併移除。刪除已下載的書籍，不會更動伺服器、Dropbox或OneDrive中的原始檔案。",
      "刪除App會從裝置上移除它的檔案和設定。鑰匙圈項目、備份，以及iCloud或所連接服務中的資料可能會保留，你可以在裝置或相應服務的設定中管理。伺服器上的紀錄請聯絡其營運者。開發者無法打開或刪除你裝置上或帳號中的檔案。",
    ] },
    { title: "收回取用權限", body: [
      "在Kava中中斷連線，並不會收回你在服務商處授予的權限。你可以在相應的帳號中收回：",
      ["[Dropbox已連結應用程式](dropboxAccess)", "[Microsoft App權限](microsoftAccess)", "[Google帳號連結](googleAccess)（如果你在早期版本中使用過Google Drive）"],
      "此後Kava便無法再讀取那裡的檔案。已下載的書籍會保留在你的裝置上，直到你將其刪除。",
    ] },
    { title: "聯絡我們", body: [
      "如果你對隱私權有疑問，或想查看、更正或刪除你寄給我們的郵件，請寫信至：",
      "@",
      "我們會收到你的電子郵件地址、郵件內容和附件，並用於回覆你和解決問題。郵件會經過你使用的郵件服務和我們的Gmail帳號。我們只在提供支援所需的期間保留郵件，並在你要求時刪除，法律要求保留者除外。請不要傳送密碼、登入驗證碼、API金鑰、私人下載連結或書籍。寫信給我們，並不會讓我們取得取用你書庫的權限。",
    ] },
    { title: "其他服務和本網站", body: [
      "Kava由個人獨立開發，與Google、Microsoft或Dropbox沒有關係。Apple、MangaUpdates、Open Library、AniList、維基百科、郵件服務商以及你連接的服務都有各自的隱私權政策，其中包括：",
      ["[Dropbox隱私權政策](dropboxPrivacy)", "[Microsoft隱私權聲明](microsoftPrivacy)", "[Google隱私權政策](googlePrivacy)"],
      "本網站的代管服務商可能會處理IP位址等一般要求資訊，用於提供和保護網頁。",
    ] },
    { title: "政策變更", body: ["如果Kava處理資料的方式有所改變，我們會更新本頁面及其生效日期。"] },
  ],
};
