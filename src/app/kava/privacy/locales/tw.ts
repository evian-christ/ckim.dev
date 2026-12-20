import type { PrivacyContent } from "./types";

export const tw: PrivacyContent = {
  metaTitle: "Kava — 隱私權政策",
  description: "瞭解 Kava 如何存取、使用、儲存與分享來自 OneDrive、Dropbox 及其他書庫的資訊，以及如何刪除資料或撤銷存取權。",
  heading: "隱私權政策",
  effectiveDateLabel: "生效日期：",
  intro: "Kava 是一款閱讀器，用於閱讀你擁有或獲准存取的書籍。本政策說明 Kava 如何存取、使用、儲存與分享來自檔案及已連接書庫的資訊，以及如何刪除資料或撤銷存取權。登入雲端服務不會建立 Kava 帳號。",
  sections: [
    {
      title: "1. 儲存在裝置上的資訊",
      paragraphs: [
        "Kava 會在你的裝置上儲存連線資訊、書庫目錄、App 偏好設定、閱讀紀錄、收藏、作品資訊與快取。匯入的書籍與下載的原始檔案用於在裝置上閱讀。支援的格式包括 CBZ、ZIP、CBR、RAR、PDF、EPUB 與 TXT。雲端驗證權杖儲存在裝置的鑰匙圈中，或由服務供應商的登入工具管理。",
        "這些資訊用於連接書庫、顯示書籍、取得作品資訊、還原閱讀位置與保留偏好設定。Kava 並未營運用來儲存你的書籍檔案或閱讀紀錄的獨立開發者伺服器。Kava 不會將你的書籍檔案或閱讀紀錄用於廣告。App 使用的外部服務說明如下。",
      ],
    },
    {
      title: "2. 已連接的伺服器與檔案分享",
      paragraphs: ["Kava 可以直接連接你設定的書庫，包括 Kavita、Komga、OPDS 與 SMB。登入憑證與書庫內容的請求會傳送至所選服務。在支援的情況下，閱讀進度與收藏也可能傳送至該服務。服務營運者可能會收到你的 IP 位址等連線資訊。保留在該服務中的資訊適用其營運者的政策。"],
    },
    {
      title: "3. Google Drive（已停止支援）",
      paragraphs: [
        "目前版本的 Kava 不會連接 Google Drive、要求存取 Google 帳戶，也不會向 Google Drive 傳送請求。透過「檔案」App 中的位置匯入的書籍檔案會視為匯入的檔案處理。",
        "較早版本可以透過唯讀的 drive.readonly 權限連接 Google Drive。如果你使用過該連線，可以透過下方連結，在 Google 帳戶的第三方連結中移除 Kava 的存取權。該連線的書庫資訊與已下載的副本可能會保留在你的裝置上，直到你將其移除或刪除 App。Kava 對於從 Google API 取得之資訊的使用與轉移，遵守《Google API 服務使用者資料政策》，包括其中的有限使用（Limited Use）規定；這些資訊不會被出售、用於廣告或用於訓練通用 AI 模型。",
      ],
    },
    {
      title: "4. OneDrive",
      paragraphs: [
        "在可用的情況下，OneDrive 會將個人 Microsoft 帳戶連接到 Kava，而不會建立 Kava 帳號。目前的整合在 iPhone 與 iPad 上供測試使用，不包括公司或學校帳戶、SharePoint 文件庫，也不包括在 Mac 上登入 OneDrive。Kava 要求委派的 Files.Read 權限，以讀取已登入使用者的檔案。此權限涵蓋的檔案可能多於你選擇的書庫資料夾；App 會顯示所選資料夾下受支援的書籍。",
        "Kava 使用帳戶識別碼與可取得的帳戶顯示資訊，將連線與正確的 Microsoft 帳戶建立關聯。它會讀取檔案與資料夾的名稱、識別碼、上層關係、類型、大小、版本與變更以維護書庫，並直接從 Microsoft 或其內容傳遞服務將封面與書籍檔案取得到你的裝置。Kava 不會上傳、編輯或刪除 OneDrive 原始檔案，也不會將閱讀位置寫回其中。",
        "驗證資訊透過 Microsoft 的登入工具保存在 App 專用的鑰匙圈儲存空間中。依據 Microsoft 隱私權聲明，Microsoft 的登入服務可能會處理帳戶、裝置、網路與診斷資訊，用於驗證、安全與服務營運。開發者不會透過其營運的後端接收你的 Microsoft 權杖或 OneDrive 中的書籍。",
      ],
    },
    {
      title: "5. Dropbox",
      paragraphs: [
        "在可用的情況下，Dropbox 會將你現有的雲端書庫連接到 Kava，而不會建立 Kava 帳號。Kava 使用 Full Dropbox 存取類型，讓你可以選擇 App 專用資料夾以外的書庫資料夾。所要求的權限範圍為 account_info.read、files.metadata.read 與 files.content.read。這些權限允許讀取帳戶資訊、檔案中繼資料與內容；Kava 不會要求檔案寫入權限。授權範圍可能涵蓋你的 Dropbox 中超出 Kava 所選資料夾的內容。Dropbox Business 團隊空間與團隊管理功能不包含在目前的整合中。",
        "登入 Dropbox 時，會透過系統驗證工作階段開啟 Dropbox 的授權頁面。Kava 使用傳回的帳戶識別碼、帳戶顯示資訊與主命名空間識別碼來區分各個連線。存取權杖與更新權杖儲存在裝置的鑰匙圈中。檔案與資料夾的名稱、識別碼、上層關係、類型、大小、修訂版本與變更資訊用於建立並重新整理你選擇的書庫。封面與書籍檔案直接從 Dropbox 取得到裝置，不會經過開發者營運的後端。Kava 不會上傳、編輯或刪除 Dropbox 中的原始檔案，也不會將閱讀位置寫回其中。Dropbox 依據其本身的隱私權政策處理授權與檔案請求。",
      ],
    },
    {
      title: "6. 作品資訊與其他語言標題搜尋",
      paragraphs: [
        "自動補充作品資訊預設為開啟，可以在 App 設定中關閉，包括在連接雲端書庫之前關閉。自動補充與手動連結 MangaUpdates 可能會將書名、搜尋字詞或 MangaUpdates 作品 ID 傳送至 MangaUpdates，以取得作品資訊與封面圖片。其中可能包括來自 OneDrive、Dropbox 或其他已連接書庫的標題。書籍內容、雲端驗證權杖、密碼與伺服器登入憑證不會傳送至 MangaUpdates。關閉自動查詢不會阻止你明確要求的手動作品資訊查詢。",
        "如果你在連結書籍時選擇 Open Library，或重新整理現有的 Open Library 連結，Kava 會將你的搜尋字詞或 Open Library 作品 ID 傳送至 Open Library，以取得作品資訊與封面圖片。自動補充不使用 Open Library。",
        "如果你啟用其他語言標題搜尋，Kava 可能會將書名傳送至維基百科以尋找連結的英文標題，然後使用該標題搜尋 MangaUpdates。此功能預設為關閉，並可在設定中停用。MangaUpdates、Open Library、維基百科與圖片代管服務可能會收到你的 IP 位址等連線資訊。較早版本的 Kava 使用 AniList 而非 MangaUpdates 進行這些查詢。",
      ],
    },
    {
      title: "7. iCloud、購買與備份",
      paragraphs: [
        "如果你使用 iCloud 書庫或啟用書庫同步，Apple 的 iCloud 服務會依據你選擇的功能，儲存所選書庫的檔案，或受支援的書庫資訊與閱讀狀態。僅連接 OneDrive 或 Dropbox 並不會啟用這些遠端書庫的跨裝置同步。Kava 不會在書庫同步中包含它們的驗證權杖。iCloud 的可用性與處理方式取決於你的 Apple 帳號與 Apple 的政策。",
        "Kava Pro 的購買與回復購買透過 Apple 的 App Store 處理。Kava 使用購買權益資訊來啟用 Pro 功能；開發者不會收到你的付款卡詳細資料。依據作業系統設定，其他本機 App 資料可能會包含在裝置備份中。為閱讀而下載的原始檔案儲存在標示為不納入裝置備份的 App 目錄中。",
      ],
    },
    {
      title: "8. 保留、刪除與撤銷存取權",
      paragraphs: [
        "書庫資訊與閱讀紀錄保留在你的裝置上，以支援 App 功能。下載的原始檔案在透過下載管理或適用的 App 儲存空間清理移除之前，可持續用於離線閱讀。匯入的書籍可以透過管理檔案刪除，封面快取可以在快取設定中清除。中斷書庫連線與刪除已下載的副本是各自獨立的操作。",
        "請在 Kava 的連線設定中移除雲端書庫。移除某個帳號的最後一個連線會清除其本機登入資訊；當其他連線仍在使用該帳號時，可能仍需要相關憑證。中斷書庫連線不會自動刪除已下載的副本，也不會撤銷對整個服務的授權。如需撤銷授權，請從 Google 帳戶的第三方連結（如果你曾在較早版本中使用 Google Drive）、Microsoft 帳戶的 App 權限或 Dropbox 的已連結應用程式中移除 Kava。直接連結請見下方。撤銷後，日後的授權存取會停止，但不會清除已下載到裝置上的副本。請透過 Kava 的下載管理另行刪除這些副本。刪除本機副本不會變更 OneDrive、Dropbox 或已連接伺服器中的原始檔案。",
        "刪除 App 會移除其本機檔案與偏好設定，但不一定會移除鑰匙圈項目、備份，或儲存在 iCloud 與已連接服務中的資料。請透過相關服務與作業系統設定管理這些副本。對於伺服器端的紀錄，請聯絡伺服器營運者。開發者無法代你存取或刪除你裝置上或私人服務中的檔案。",
      ],
    },
    {
      title: "9. 支援與隱私權諮詢",
      paragraphs: [
        "當你寄送支援郵件時，開發者會收到你的電子郵件地址、郵件內容以及你選擇附加的檔案。這些資訊用於回覆與排除問題。郵件由你選擇的電子郵件服務供應商與收件者的 Gmail 服務處理。請勿包含密碼、登入代碼、API Key、驗證權杖、私人下載網址或書籍檔案。寄送支援請求不會自動讓開發者存取你的雲端書庫。",
        "如有隱私權問題，或需要查閱、更正或刪除你的支援往來郵件，請寄信至 kavareader@gmail.com。支援資訊會在提供支援所需的期間內保留，並會應要求刪除，除非法律要求保留。",
      ],
    },
    {
      title: "10. 外部服務、網站與變更",
      paragraphs: ["本政策適用於由 Chan Kim 提供的 Kava。已連接的服務、Google、Microsoft、Dropbox、Apple、MangaUpdates、Open Library、AniList、維基百科與電子郵件服務供應商均有各自的隱私權政策。本資訊網站的代管服務供應商可能會處理你的 IP 位址等標準請求資訊，以提供並保護網頁。Kava 為獨立開發，與 Google、Microsoft 或 Dropbox 沒有關聯。雲端連線仍在測試中；是否可用取決於你的 App 版本與平台。此處對某項連線的說明並不代表其供應商已公開核准或發布。如果資料處理方式有所變更，本頁面及其生效日期將隨之更新。"],
    },
  ],
  referencesLabel: "隱私權相關連結",
  referenceLinks: {
    googleUserData: "Google API 服務使用者資料政策與有限使用規定",
    google: "Google 隱私權政策",
    microsoft: "Microsoft 隱私權聲明",
    dropbox: "Dropbox 隱私權政策",
  },
};
