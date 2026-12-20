import type { PrivacyContent } from "./types";

export const cn: PrivacyContent = {
  metaTitle: "Kava — 隐私政策",
  description: "了解 Kava 如何访问、使用、存储和共享来自 OneDrive、Dropbox 及其他书库的信息，以及如何删除数据或撤销访问权限。",
  heading: "隐私政策",
  effectiveDateLabel: "生效日期：",
  intro: "Kava 是一款阅读器，用于阅读你拥有或获准访问的书籍。本政策说明 Kava 如何访问、使用、存储和共享来自文件及已连接书库的信息，以及如何删除数据或撤销访问权限。登录云端服务不会创建 Kava 账户。",
  sections: [
    {
      title: "1. 存储在设备上的信息",
      paragraphs: [
        "Kava 会在你的设备上存储连接信息、书库目录、应用偏好设置、阅读记录、收藏、作品信息和缓存。导入的书籍和下载的原始文件用于在本地阅读。支持的格式包括 CBZ、ZIP、CBR、RAR、PDF、EPUB 和 TXT。云端身份验证令牌存储在设备的钥匙串中，或由服务提供商的登录工具管理。",
        "这些信息用于连接书库、显示书籍、获取作品信息、恢复阅读位置和保留偏好设置。Kava 没有运营用于存储你的书籍文件或阅读记录的独立开发者服务器。Kava 不会将你的书籍文件或阅读记录用于广告。应用所使用的外部服务见下文说明。",
      ],
    },
    {
      title: "2. 已连接的服务器和文件共享",
      paragraphs: ["Kava 可以直接连接你配置的书库，包括 Kavita、Komga、OPDS 和 SMB。凭据和书库内容请求会发送到所选服务。在支持的情况下，阅读进度和收藏也可能发送到该服务。服务运营者可能会收到你的 IP 地址等连接信息。保留在该服务中的信息适用其运营者的政策。"],
    },
    {
      title: "3. Google Drive（已停止支持）",
      paragraphs: [
        "当前版本的 Kava 不会连接 Google Drive、请求访问 Google 账户，也不会向 Google Drive 发送请求。通过“文件”应用中的位置导入的书籍文件按导入的文件处理。",
        "早期版本可以通过只读的 drive.readonly 权限连接 Google Drive。如果你使用过该连接，可以通过下方链接，在 Google 账户的第三方关联中移除 Kava 的访问权限。该连接的书库信息和已下载的副本可能会保留在你的设备上，直到你将其移除或删除应用。Kava 对从 Google API 接收的信息的使用和传输遵守《Google API 服务用户数据政策》，包括其中的有限使用（Limited Use）要求；这些信息不会被出售、用于广告或用于训练通用 AI 模型。",
      ],
    },
    {
      title: "4. OneDrive",
      paragraphs: [
        "在可用的情况下，OneDrive 会将个人 Microsoft 账户连接到 Kava，而不会创建 Kava 账户。目前的集成在 iPhone 和 iPad 上供测试使用，不包括工作或学校账户、SharePoint 库，也不包括在 Mac 上登录 OneDrive。Kava 请求委托的 Files.Read 权限，以读取已登录用户的文件。该权限涵盖的文件可能多于你选择的书库文件夹；应用会显示所选文件夹下受支持的书籍。",
        "Kava 使用账户标识符和可用的账户显示信息，将连接与正确的 Microsoft 账户关联。它会读取文件和文件夹的名称、标识符、上级关系、类型、大小、版本和更改以维护书库，并直接从 Microsoft 或其内容分发服务将封面和书籍文件获取到你的设备。Kava 不会上传、编辑或删除 OneDrive 原始文件，也不会将阅读位置写回其中。",
        "身份验证信息通过 Microsoft 的登录工具保存在应用专用的钥匙串存储空间中。根据 Microsoft 隐私声明，Microsoft 的登录服务可能会处理账户、设备、网络和诊断信息，用于身份验证、安全和服务运营。开发者不会通过其运营的后端接收你的 Microsoft 令牌或 OneDrive 中的书籍。",
      ],
    },
    {
      title: "5. Dropbox",
      paragraphs: [
        "在可用的情况下，Dropbox 会将你现有的云端书库连接到 Kava，而不会创建 Kava 账户。Kava 使用 Full Dropbox 访问类型，以便你选择应用专用文件夹之外的书库文件夹。所请求的权限范围为 account_info.read、files.metadata.read 和 files.content.read。这些权限允许读取账户信息、文件元数据和内容；Kava 不会请求文件写入权限。授权范围可能涵盖你的 Dropbox 中超出 Kava 所选文件夹的内容。Dropbox Business 团队空间和团队管理功能不包含在当前集成中。",
        "登录 Dropbox 时，会通过系统身份验证会话打开 Dropbox 的授权页面。Kava 使用返回的账户标识符、账户显示信息和主命名空间标识符来区分各个连接。访问令牌和刷新令牌存储在设备的钥匙串中。文件和文件夹的名称、标识符、上级关系、类型、大小、修订版本和更改信息用于建立和刷新你选择的书库。封面和书籍文件直接从 Dropbox 获取到设备，不经过开发者运营的后端。Kava 不会上传、编辑或删除 Dropbox 中的原始文件，也不会将阅读位置写回其中。Dropbox 根据其自身的隐私政策处理授权和文件请求。",
      ],
    },
    {
      title: "6. 作品信息和其他语言标题搜索",
      paragraphs: [
        "自动补全作品信息默认开启，可以在应用设置中关闭，包括在连接云端书库之前关闭。自动补全和手动链接 MangaUpdates 可能会将书名、搜索词或 MangaUpdates 作品 ID 发送至 MangaUpdates，以获取作品信息和封面图片。其中可能包括来自 OneDrive、Dropbox 或其他已连接书库的标题。书籍内容、云端身份验证令牌、密码和服务器凭据不会发送至 MangaUpdates。关闭自动查询不会阻止你明确请求的手动作品信息查询。",
        "如果你在链接书籍时选择 Open Library，或刷新现有的 Open Library 链接，Kava 会将你的搜索词或 Open Library 作品 ID 发送至 Open Library，以获取作品信息和封面图片。自动补全不使用 Open Library。",
        "如果你启用其他语言标题搜索，Kava 可能会将书名发送至维基百科以查找关联的英文标题，然后使用该标题搜索 MangaUpdates。此功能默认关闭，并可在设置中停用。MangaUpdates、Open Library、维基百科和图片托管服务可能会收到你的 IP 地址等连接信息。早期版本的 Kava 使用 AniList 而不是 MangaUpdates 进行这些查询。",
      ],
    },
    {
      title: "7. iCloud、购买和备份",
      paragraphs: [
        "如果你使用 iCloud 书库或启用书库同步，Apple 的 iCloud 服务会根据你选择的功能，存储所选书库的文件，或受支持的书库信息和阅读状态。仅连接 OneDrive 或 Dropbox 不会启用这些远程书库的跨设备同步。Kava 不会在书库同步中包含它们的身份验证令牌。iCloud 的可用性和处理方式取决于你的 Apple 账户和 Apple 的政策。",
        "Kava Pro 的购买和恢复购买通过 Apple 的 App Store 处理。Kava 使用购买权益信息来启用 Pro 功能；开发者不会收到你的支付卡详细信息。根据操作系统设置，其他本地应用数据可能会包含在设备备份中。为阅读而下载的原始文件存储在标记为不包含在设备备份中的应用目录内。",
      ],
    },
    {
      title: "8. 保留、删除和撤销访问权限",
      paragraphs: [
        "书库信息和阅读记录保留在你的设备上，以支持应用功能。下载的原始文件在通过下载管理或适用的应用存储清理移除之前，可一直用于离线阅读。导入的书籍可以通过管理文件删除，封面缓存可以在缓存设置中清除。断开书库连接和删除已下载的副本是各自独立的操作。",
        "请在 Kava 的连接设置中移除云端书库。移除某个账户的最后一个连接会清除其本地登录信息；当其他连接仍在使用该账户时，可能仍需要相应凭据。断开书库连接不会自动删除已下载的副本，也不会撤销对整个服务的授权。如需撤销授权，请从 Google 账户的第三方关联（如果你曾在早期版本中使用 Google Drive）、Microsoft 账户的应用权限或 Dropbox 的已关联应用中移除 Kava。直达链接见下方。撤销后，今后的授权访问会停止，但不会清除已下载到设备上的副本。请通过 Kava 的下载管理单独删除这些副本。删除本地副本不会更改 OneDrive、Dropbox 或已连接服务器中的原始文件。",
        "删除应用会移除其本地文件和偏好设置，但不一定会移除钥匙串条目、备份，或存储在 iCloud 和已连接服务中的数据。请通过相关服务和操作系统设置管理这些副本。对于服务器端的记录，请联系服务器运营者。开发者无法代你访问或删除你设备上或私人服务中的文件。",
      ],
    },
    {
      title: "9. 支持和隐私咨询",
      paragraphs: [
        "当你发送支持邮件时，开发者会收到你的电子邮件地址、邮件内容以及你选择添加的附件。这些信息用于回复和排查问题。邮件由你选择的电子邮件服务商和收件人的 Gmail 服务处理。请勿包含密码、登录代码、API Key、身份验证令牌、私人下载链接或书籍文件。发送支持请求不会自动让开发者访问你的云端书库。",
        "如有隐私问题，或需要查阅、更正或删除你的支持往来邮件，请发送邮件至 kavareader@gmail.com。支持信息会在提供支持所需的期限内保留，并会应请求删除，除非法律要求保留。",
      ],
    },
    {
      title: "10. 外部服务、网站和变更",
      paragraphs: ["本政策适用于由 Chan Kim 提供的 Kava。已连接的服务、Google、Microsoft、Dropbox、Apple、MangaUpdates、Open Library、AniList、维基百科和电子邮件服务商均有各自的隐私政策。本信息网站的托管服务商可能会处理你的 IP 地址等标准请求信息，以提供和保护网页。Kava 为独立开发，与 Google、Microsoft 或 Dropbox 没有关联。云端连接仍在测试中；是否可用取决于你的应用版本和平台。此处对某项连接的说明并不代表其提供商已公开批准或发布。如果数据处理方式发生变化，本页面及其生效日期将随之更新。"],
    },
  ],
  referencesLabel: "隐私相关链接",
  referenceLinks: {
    googleUserData: "Google API 服务用户数据政策和有限使用要求",
    google: "Google 隐私权政策",
    microsoft: "Microsoft 隐私声明",
    dropbox: "Dropbox 隐私政策",
  },
};
