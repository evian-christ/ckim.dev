import type { DocumentContent } from "../../document";

export const cn: DocumentContent = {
  metaTitle: "Kava 隐私政策",
  description: "Kava会存储哪些信息、向你连接的服务发送哪些信息，以及如何删除数据和收回访问权限。",
  heading: "隐私政策",
  facts: ["生效日期：2026年12月31日", "App：Kava", "开发者：Chan Kim"],
  short: { title: "摘要", items: [
    "没有广告，也没有使用分析",
    "没有Kava账户，也没有存储你的图书或阅读记录的Kava服务器",
    "在Dropbox和OneDrive中只读取，不改动你的文件",
    "为查找作品信息，会把书名发送给MangaUpdates，你可以关闭此功能",
  ] },
  sections: [
    { title: "存储在设备上的信息", body: [
      "Kava会把连接信息、书库列表、设置、阅读记录、收藏、书签、高亮、笔记、作品信息和封面存储在*你的设备上*，你导入或下载的图书也在其中。这些信息用于连接书库、显示图书，并从上次读到的位置继续。登录信息保存在设备的钥匙串中。",
      "开发者没有存储你的图书或阅读记录的服务器。Kava不含广告或分析SDK，也不会将你的图书或阅读记录用于广告。",
    ] },
    { title: "你的服务器和共享文件夹", body: ["连接Kavita、Komga、OPDS或SMB时，Kava会把登录信息和请求直接发送给该服务器。如果服务器支持，也会发送阅读进度和收藏。服务器的运营者可能会看到IP地址等连接信息，保存在服务器上的信息适用运营者自己的政策。"] },
    { title: "Dropbox", body: [
      "你在Dropbox自己的页面上登录。Kava会请求account_info.read、files.metadata.read和files.content.read权限。这些权限*只允许读取*，但为了让你能选择任意文件夹，它们可能涵盖你的整个Dropbox，而不只是所选的文件夹。Kava只显示该文件夹中格式受支持的图书。",
      "Kava用你的账户ID、账户名称和主命名空间ID来区分不同的连接，用文件和文件夹的名称、ID、位置、类型、大小、版本和变动来建立书库。封面和图书从Dropbox直接传到你的设备，不经过开发者。Kava不会在你的Dropbox中上传、更改或删除任何内容，也不会在那里保存阅读位置。不支持Dropbox Business的团队空间。",
    ] },
    { title: "OneDrive", body: [
      "在iPhone和iPad上，你可以连接个人Microsoft账户。不支持工作或学校账户，也不支持SharePoint。Kava会请求Files.Read权限，它*只允许读取*，但可能涵盖所选文件夹以外的文件。Kava只显示该文件夹中格式受支持的图书。",
      "Kava使用你的账户ID和账户名称，以及文件和文件夹的名称、ID、位置、类型、大小、版本和变动，用途与Dropbox相同。封面和图书从Microsoft直接传到你的设备。Kava不会在你的OneDrive中上传、更改或删除任何内容，也不会在那里保存阅读位置。",
      "Microsoft的登录工具会把登录信息保存在钥匙串中Kava专用的区域。Microsoft可能会按照其隐私声明，为登录、安全和服务运行处理账户、设备、网络和诊断信息。开发者不会收到你的登录令牌，也不会收到你的图书。",
    ] },
    { title: "Google Drive（已停止支持）", body: [
      "Kava已不再连接Google Drive，也不会请求访问Google账户。你通过“文件”App从Google Drive导入的图书，与其他导入的文件同样处理。",
      "早期版本可以通过只读权限drive.readonly进行连接。当时的书库信息和已下载的图书可能仍保留在你的设备上，直到你将其移除或删除App。Kava对从Google API接收的信息的使用和传输遵守[《Google API服务用户数据政策》](googleUserData)，包括其中的有限使用（Limited Use）要求。这些信息不会被出售、用于广告或用于训练通用AI模型。",
    ] },
    { title: "来自其他服务的作品信息", body: [
      "为了查找作品信息和封面，Kava会把书名、搜索词或MangaUpdates作品ID发送给MangaUpdates，其中包括你所连接的书库中的书名。此功能一开始就是打开的。你可以随时在设置 › 高级设置 › 外部元数据搜索中关闭，在连接书库之前也可以。",
      "如果你自己链接作品，Kava会把搜索词发送给你选择的服务，即MangaUpdates或Open Library，即使自动搜索已关闭也是如此。刷新与Open Library的链接时，会把作品ID发送过去。Kava从不自动使用Open Library。",
      "如果你打开“使用其他语言标题搜索”，Kava还会把书名发送给维基百科，用来查找英文书名。此功能一开始是关闭的。",
      "图书内容、密码和登录信息*不会发送给这些服务*。这些服务和封面图片的托管方可能会看到IP地址等连接信息。早期版本的Kava使用AniList，而不是MangaUpdates。",
    ] },
    { title: "iCloud和备份", body: [
      "如果你使用iCloud书库，或打开iCloud书库同步，Apple的iCloud会根据你使用的功能，存储该书库的文件，或你的书库信息和阅读状态（包括书签、高亮和笔记）。连接Dropbox或OneDrive不会打开此功能，它们的登录信息也不会同步。iCloud适用Apple的政策。",
      "App的其他数据可能会根据设备的设置，包含在设备自身的备份中。为阅读而下载的图书不会包含在内。",
    ] },
    { title: "购买", body: ["Kava Pro的购买和恢复通过Apple的App Store进行。Kava会检查你是否已购买，以便解锁Pro功能。开发者不会收到你的付款信息。"] },
    { title: "删除数据", body: [
      ["*连接：*在设置 › 连接设置中打开该连接，轻点“断开连接”。", "*已下载的书：*在图书菜单中选择“删除下载”。", "*已导入的书：*在图书菜单中选择“管理文件”。", "*封面：*在设置 › 缓存设置中轻点“清除封面缓存”。"],
      "书库信息、阅读记录和已下载的图书会在App需要期间，或直到你删除为止，保留在你的设备上。断开连接后，已下载的图书仍会保留。移除某个Dropbox或OneDrive账户的最后一个连接时，设备上该账户的登录信息也会一并移除。删除已下载的图书，不会改动服务器、Dropbox或OneDrive中的原文件。",
      "删除App会从设备上移除它的文件和设置。钥匙串项目、备份，以及iCloud或所连接服务中的数据可能会保留，你可以在设备或相应服务的设置中管理。服务器上的记录请联系其运营者。开发者无法打开或删除你设备上或账户中的文件。",
    ] },
    { title: "收回访问权限", body: [
      "在Kava中断开连接，并不会收回你在服务商处授予的权限。你可以在相应的账户中收回：",
      ["[Dropbox已关联应用](dropboxAccess)", "[Microsoft应用权限](microsoftAccess)", "[Google账户关联](googleAccess)（如果你在早期版本中使用过Google Drive）"],
      "此后Kava便无法再读取那里的文件。已下载的图书会保留在你的设备上，直到你将其删除。",
    ] },
    { title: "联系我们", body: [
      "如果你对隐私有疑问，或想查看、更正或删除你发给我们的邮件，请写信至：",
      "@",
      "我们会收到你的邮箱地址、邮件内容和附件，并用于回复你和解决问题。邮件会经过你使用的邮件服务和我们的Gmail账户。我们只在提供支持所需的期间保留邮件，并在你要求时删除，法律要求保留的除外。请不要发送密码、登录验证码、API密钥、私人下载链接或图书。给我们写信，并不会让我们获得访问你书库的权限。",
    ] },
    { title: "其他服务和本网站", body: [
      "Kava由个人独立开发，与Google、Microsoft或Dropbox没有关联。Apple、MangaUpdates、Open Library、AniList、维基百科、邮件服务商以及你连接的服务都有各自的隐私政策，其中包括：",
      ["[Dropbox隐私政策](dropboxPrivacy)", "[Microsoft隐私声明](microsoftPrivacy)", "[Google隐私权政策](googlePrivacy)"],
      "本网站的托管服务商可能会处理IP地址等常规请求信息，用于提供和保护网页。",
    ] },
    { title: "政策变更", body: ["如果Kava处理数据的方式发生变化，我们会更新本页面及其生效日期。"] },
  ],
};
