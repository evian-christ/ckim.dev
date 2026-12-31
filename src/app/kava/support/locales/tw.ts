import type { DocumentContent } from "../../document";

export const tw: DocumentContent = {
  metaTitle: "Kava 支援",
  description: "關於iPhone、iPad和Mac漫畫與書籍閱讀App Kava的常見問題和聯絡方式。",
  heading: "支援",
  sections: [
    { title: "Kava是什麼？", body: ["一款在iPhone、iPad和Mac上看漫畫和書籍的閱讀App。它開啟的是你已有的書，不論放在裝置上、自己的伺服器上，還是雲端。不需要Kava帳號。"] },
    { title: "可以讀哪些檔案？", body: ["CBZ、CBR、CB7、ZIP、RAR、7Z、PDF、EPUB和TXT。", "已損壞，或受密碼、DRM保護的檔案可能無法開啟。"] },
    { title: "可以連接什麼？", body: [
      { "伺服器和共享檔案夾": ["Kavita", "Komga", "OPDS", "SMB"], "雲端儲存空間": ["Dropbox", "OneDrive（iPhone和iPad）"] },
      "前往設定 › 連線設定 › 新增連線。使用Dropbox和OneDrive時，先登入，再選擇放書的檔案夾。Kava只會讀取，不會更動你的檔案。",
      "OneDrive支援個人Microsoft帳號，不支援公司或學校帳號。Dropbox的團隊空間也不支援。",
    ] },
    { title: "還能連接Google Drive嗎？", body: ["Kava已不再連接Google Drive。如果「檔案」App中有顯示Google Drive，你仍然可以從那裡匯入書籍。"] },
    { title: "為什麼連不上我的伺服器？", body: ["在同一部裝置的瀏覽器中打開伺服器位址。如果瀏覽器也打不開，請檢查位址和網路。連接家裡的伺服器時，需要使用同一個Wi-Fi或VPN。", "如果瀏覽器可以打開，請檢查在Kava中填寫的使用者名稱、密碼或API金鑰。使用SMB時，請檢查共享檔案夾的名稱，以及你的帳號是否有權限取用。"] },
    { title: "為什麼無法登入Dropbox或OneDrive？", body: ["在設定 › 連線設定中打開該連線，點一下「重新登入」，並使用之前的帳號登入。", "如果出現警告或登入遭到封鎖，請寫信告訴我們畫面上顯示的內容。能看到哪些連線，也取決於你的裝置和Kava版本。"] },
    { title: "可以離線閱讀嗎？", body: ["可以，只要書已經在裝置上。Dropbox、OneDrive和SMB中的書會在打開時下載，並保留在裝置上。", "你也可以在書籍選單中選擇「下載」，提前儲存，此功能需要Kava Pro。請讓連線保持開啟，關閉後其中的書會隱藏。"] },
    { title: "為什麼有的書沒有封面？", body: ["找不到可用的圖片時，Kava會顯示預設封面。書本身可能沒有問題，可以先打開試試。", "如果檔案有變動，請在設定 › 連線設定中打開該連線，點一下「重新整理連線」。"] },
    { title: "可以關閉作品資訊搜尋嗎？", body: ["可以，在設定 › 進階設定 › 外部中繼資料搜尋中關閉。它一開始就是開啟的，會把書名傳送給MangaUpdates，用來尋找類型、簡介和封面。詳情請看[隱私權政策](privacy)。"] },
    { title: "怎樣刪除連線或書籍？", body: [
      ["*連線：*在設定 › 連線設定中打開該連線，點一下「中斷連線」。", "*已下載的書：*在書籍選單中選擇「刪除下載」。", "*已匯入的書：*在書籍選單中選擇「管理檔案」。", "*封面：*在設定 › 快取設定中點一下「清除封面快取」。"],
      "這些操作互不影響，中斷連線後，已下載的書仍會保留。伺服器、Dropbox和OneDrive中的書不會受到影響。",
      "如果還想收回Kava的取用權限，請在你的[Dropbox](dropboxAccess)或[Microsoft](microsoftAccess)帳號中移除Kava。如果在早期版本中連接過Google Drive，也請在[Google](googleAccess)帳號中移除。",
    ] },
    { title: "怎樣回復或取消Kava Pro？", body: ["要回復購買，請打開設定，點一下最上方的Kava Pro，然後選擇「回復購買項目」。每月訂閱可以在你的App Store帳號中取消。"] },
    { title: "還有其他問題？", body: ["請寫信給我們，有關個人資料的問題也可以。請寫明你的裝置、Kava版本和遇到的情況，這會很有幫助。請不要傳送密碼、API金鑰或登入驗證碼。", "@"] },
  ],
};
