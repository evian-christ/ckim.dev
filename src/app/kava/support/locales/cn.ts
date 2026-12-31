import type { DocumentContent } from "../../document";

export const cn: DocumentContent = {
  metaTitle: "Kava 支持",
  description: "关于iPhone、iPad和Mac漫画与图书阅读App Kava的常见问题和联系方式。",
  heading: "支持",
  sections: [
    { title: "Kava是什么？", body: ["一款在iPhone、iPad和Mac上看漫画和图书的阅读App。它打开的是你已有的书，无论存放在设备上、自己的服务器上，还是云端。不需要Kava账户。"] },
    { title: "可以读哪些文件？", body: ["CBZ、CBR、CB7、ZIP、RAR、7Z、PDF、EPUB和TXT。", "已损坏，或受密码、DRM保护的文件可能无法打开。"] },
    { title: "可以连接什么？", body: [
      { "服务器和共享文件夹": ["Kavita", "Komga", "OPDS", "SMB"], "云存储": ["Dropbox", "OneDrive（iPhone和iPad）"] },
      "前往设置 › 连接设置 › 添加连接。使用Dropbox和OneDrive时，先登录，再选择存放图书的文件夹。Kava只读取，不会改动你的文件。",
      "OneDrive支持个人Microsoft账户，不支持工作或学校账户。Dropbox的团队空间也不支持。",
    ] },
    { title: "还能连接Google Drive吗？", body: ["Kava已不再连接Google Drive。如果“文件”App中显示了Google Drive，你仍然可以从那里导入图书。"] },
    { title: "为什么连不上我的服务器？", body: ["在同一台设备的浏览器中打开服务器地址。如果浏览器也打不开，请检查地址和网络。连接家里的服务器时，需要使用同一个Wi-Fi或VPN。", "如果浏览器可以打开，请检查在Kava中填写的用户名、密码或API密钥。使用SMB时，请检查共享文件夹的名称，以及你的账户是否有权访问。"] },
    { title: "为什么无法登录Dropbox或OneDrive？", body: ["在设置 › 连接设置中打开该连接，轻点“重新登录”，并使用之前的账户登录。", "如果出现警告或登录被阻止，请写邮件告诉我们页面上显示的内容。能看到哪些连接，也取决于你的设备和Kava版本。"] },
    { title: "可以离线阅读吗？", body: ["可以，只要书已经在设备上。Dropbox、OneDrive和SMB中的书会在打开时下载，并保留在设备上。", "你也可以在图书菜单中选择“下载”，提前保存，此功能需要Kava Pro。请让连接保持打开，关闭后其中的书会被隐藏。"] },
    { title: "为什么有的书没有封面？", body: ["找不到可用的图片时，Kava会显示默认封面。书本身可能没有问题，可以先打开试试。", "如果文件有变动，请在设置 › 连接设置中打开该连接，轻点“刷新连接”。"] },
    { title: "可以关闭作品信息搜索吗？", body: ["可以，在设置 › 高级设置 › 外部元数据搜索中关闭。它一开始就是打开的，会把书名发送给MangaUpdates，用来查找类型、简介和封面。详情请看[隐私政策](privacy)。"] },
    { title: "怎样删除连接或图书？", body: [
      ["*连接：*在设置 › 连接设置中打开该连接，轻点“断开连接”。", "*已下载的书：*在图书菜单中选择“删除下载”。", "*已导入的书：*在图书菜单中选择“管理文件”。", "*封面：*在设置 › 缓存设置中轻点“清除封面缓存”。"],
      "这些操作互不影响，断开连接后，已下载的书仍会保留。服务器、Dropbox和OneDrive中的书不会受到影响。",
      "如果还想收回Kava的访问权限，请在你的[Dropbox](dropboxAccess)或[Microsoft](microsoftAccess)账户中移除Kava。如果在早期版本中连接过Google Drive，也请在[Google](googleAccess)账户中移除。",
    ] },
    { title: "怎样恢复或取消Kava Pro？", body: ["要恢复购买，请打开设置，轻点最上方的Kava Pro，然后选择“恢复购买项目”。按月订阅可以在你的App Store账户中取消。"] },
    { title: "还有其他问题？", body: ["请给我们写邮件，有关个人数据的问题也可以。请写明你的设备、Kava版本和遇到的情况，这会很有帮助。请不要发送密码、API密钥或登录验证码。", "@"] },
  ],
};
