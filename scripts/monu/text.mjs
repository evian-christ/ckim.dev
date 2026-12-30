// Every word of the Monu pages. Names of buttons and settings are written exactly as the app shows them in that language.
// The codes are those of the Kava pages. After a change, run `npm run monu`.
export const mail = "monir.careteam@gmail.com";

export const text = {
  en: {
    lang: "en", label: "English", language: "Language", nav: { main: "Support", privacy: "Privacy" },
    main: {
      title: "Monu Support", description: "Answers about Monu, the spending app for iPhone, and how to reach us.", heading: "Support",
      sections: [
        ["What is Monu?", "An iPhone app that keeps track of what you spend. Type an amount, or a line like “lunch 12”, and it is recorded. You can set a budget, but you don’t need one."],
        ["Can it record payments by itself?", "Yes, once you connect it through Apple’s Shortcuts app. Settings › Automatic Recording shows the steps for Apple Pay in shops and for card messages (SMS). From iOS 27 on, notifications of card and bank apps work too.",
          "If Monu is not sure about a payment, it asks you to check it. Every bank words its messages differently, so you can paste one there first and see how Monu would read it."],
        ["What do I get with Monu Pro?", "You pay once and keep it. There is no subscription.", {
          "Free": ["Recording by hand", "Automatic recording", "Budgets and categories", "iCloud"],
          "Monu Pro": ["Your months side by side, and where this one is heading", "Every day in a calendar, and your usual week", "What went up or down", "Recurring expenses", "Export and import"] }],
        ["How do I restore my purchase?", "Open Settings, tap Monu Pro at the top and choose Restore Purchase."],
        ["Where is my data?", "On your iPhone and, while iCloud is on, in your own iCloud, which keeps your iPhones in sync. iCloud is on from the start. You can turn it off under Settings › Data & Sync › Use iCloud.", "The [privacy policy] has the details."],
        ["Which languages does it speak?", "English, Korean, Japanese, Simplified and Traditional Chinese, French, German and Spanish. Monu follows your iPhone, and you can choose another language under Settings › Language."],
        ["Is there an iPad version?", "No. Monu is made for iPhone."],
        ["Something else?", "Write to us:", "@"],
      ],
    },
    privacy: {
      title: "Monu Privacy Policy", description: "How Monu, the spending app for iPhone, handles your data.", heading: "Privacy|policy",
      facts: ["Effective date: December 30, 2026", "App: Monu", "Developer: Chan Kim"],
      short: ["In short", "No data collection or tracking", "Local and iCloud-only storage", "Payments for automatic recording are read only on your device", "Secure, optional one-time {in-app} purchase, no subscription", "Pro access is checked with the App Store and not saved by Monu"],
      sections: [
        ["Data collection", "Monu does *not collect any personal data*. All your expense records and preferences are stored either *locally on your device* or in your personal *iCloud Drive*, depending on your settings."],
        ["iCloud storage (optional)", "iCloud is on by default if your iPhone is signed in to iCloud. You can turn it off at any time in the app under Settings › Data & Sync. While it is on, your expenses, categories, budgets, recurring expenses and settings are securely stored using Apple’s iCloud infrastructure. This data is only accessible to you and not shared with us or any third parties. Turning iCloud off does not delete the copy that is already in your iCloud."],
        ["Automatic recording of payments (optional)", "If you set up automatic recording, Apple’s Shortcuts app on your iPhone passes payments to Monu: the amount and merchant of an Apple Pay payment, or the text of the card messages and notifications you choose. Monu reads them *only on your device* and does not send them to us or anyone else.",
          "A recorded payment becomes an expense with its merchant and is stored like your other expenses. The text of a message is not synced through iCloud. It stays on your device only until the payment is recorded, skipped as not being a payment, or dismissed by you. Payments that have waited for your decision for more than 60 days are removed when a new one arrives.",
          "To notice when the same payment is reported twice, Monu keeps the amount, time, merchant and card company of up to 50 recent payments on your device. To recognize the messages of your bank, it also keeps numbers calculated from their wording, not the messages themselves. Like other app data, all of this can be part of your iPhone’s own backup."],
        ["In-app purchases", "Monu offers one optional in-app purchase: Monu Pro, a one-time purchase for lifetime access. There is no subscription. All transactions are securely processed through Apple’s App Store. We do not collect or store any billing information.",
          "To unlock Pro features, the app asks the App Store on your device whether your Apple Account has this purchase. Monu does not save the answer itself, does not link it to your identity, and does not send it to us."],
        ["Analytics and tracking", "We do *not* use any third-party analytics or advertising SDKs. No tracking or profiling of users occurs."],
        ["Children’s privacy", "Monu does not target children under the age of 13 and does not knowingly collect data from anyone under that age."],
        ["Contact", "If you have any questions about this privacy policy, you can contact us at:", "@"],
        ["Changes to this policy", "This policy may be updated in the future. All changes will be reflected on this page with a new effective date."],
      ],
    },
  },

  kr: {
    lang: "ko", label: "한국어", language: "언어", nav: { main: "지원", privacy: "개인정보" },
    main: {
      title: "Monu 지원", description: "iPhone 지출 기록 앱 Monu에 대한 답변과 문의 방법입니다.", heading: "지원",
      sections: [
        ["Monu는 어떤 앱인가요?", "지출을 기록하는 iPhone 앱입니다. 금액만 입력하거나 ‘점심 12000’처럼 한 줄로 적으면 기록됩니다. 예산은 정해도 되고, 정하지 않아도 됩니다."],
        ["결제를 자동으로 기록할 수 있나요?", "네. Apple의 단축어 앱으로 한 번 연결하면 됩니다. 설정 › 자동 기록에 매장에서 쓰는 Apple Pay와 카드 승인 문자를 연결하는 방법이 나와 있습니다. iOS 27부터는 카드·은행 앱 알림도 연결할 수 있습니다.",
          "확실하지 않은 결제는 Monu가 확인을 요청합니다. 은행마다 문구가 다르니, 같은 화면에 문자를 붙여넣어 Monu가 어떻게 읽는지 먼저 확인해 보세요."],
        ["Monu Pro를 구매하면 무엇이 달라지나요?", "한 번 구매하면 계속 쓸 수 있습니다. 구독이 아닙니다.", {
          "무료": ["직접 기록", "자동 기록", "예산과 카테고리", "iCloud"],
          "Monu Pro": ["월별 비교와 이번 달 예상 지출", "달력으로 보는 하루하루와 요일별 습관", "늘어난 지출과 줄어든 지출", "반복 지출", "내보내기와 가져오기"] }],
        ["구매를 어떻게 복원하나요?", "설정을 열고 맨 위의 Monu Pro를 누른 다음 ‘구매 복원’을 선택하세요."],
        ["데이터는 어디에 저장되나요?", "iPhone에 저장됩니다. iCloud가 켜져 있으면 본인의 iCloud에도 저장되어 여러 iPhone의 기록이 똑같이 유지됩니다. iCloud는 처음부터 켜져 있으며, 설정 › 데이터 및 동기화 › iCloud 사용에서 끌 수 있습니다.", "자세한 내용은 [개인정보 처리방침]에 있습니다."],
        ["어떤 언어를 지원하나요?", "영어, 한국어, 일본어, 중국어 간체와 번체, 프랑스어, 독일어, 스페인어를 지원합니다. iPhone의 언어를 따르며, 설정 › 언어에서 다른 언어를 고를 수 있습니다."],
        ["iPad용 앱도 있나요?", "아니요. Monu는 iPhone용 앱입니다."],
        ["더 궁금한 점이 있나요?", "이메일로 문의해 주세요.", "@"],
      ],
    },
    privacy: {
      title: "Monu 개인정보 처리방침", description: "iPhone 지출 기록 앱 Monu가 데이터를 다루는 방법입니다.", heading: "개인정보|처리방침",
      facts: ["시행일: 2026년 12월 30일", "앱: Monu", "개발자: Chan Kim"],
      short: ["요약", "데이터를 수집하거나 추적하지 않습니다", "기기와 iCloud에만 저장합니다", "자동 기록에 쓰는 결제 내용은 기기에서만 읽습니다", "안전한 선택 구매이며, 한 번만 결제하고 구독은 없습니다", "Pro 이용 여부는 App Store에서 확인하며 Monu가 저장하지 않습니다"],
      sections: [
        ["데이터 수집", "Monu는 *개인정보를 전혀 수집하지 않습니다*. 모든 지출 기록과 설정은 사용자의 설정에 따라 *기기* 또는 본인의 *iCloud Drive*에 저장됩니다."],
        ["iCloud 저장(선택)", "iPhone이 iCloud에 로그인되어 있으면 iCloud는 기본으로 켜져 있습니다. 앱의 설정 › 데이터 및 동기화에서 언제든지 끌 수 있습니다. 켜져 있는 동안 지출, 카테고리, 예산, 반복 지출, 설정이 Apple의 iCloud 인프라에 안전하게 저장됩니다. 이 데이터에는 본인만 접근할 수 있으며, 개발자나 제3자와 공유되지 않습니다. iCloud를 꺼도 이미 iCloud에 있는 사본은 삭제되지 않습니다."],
        ["결제 자동 기록(선택)", "자동 기록을 설정하면 iPhone에 있는 Apple의 단축어 앱이 결제 내용을 Monu에 전달합니다. Apple Pay 결제는 금액과 가맹점이, 직접 선택한 카드 문자와 알림은 그 내용이 전달됩니다. Monu는 이를 *기기에서만* 읽으며, 개발자나 다른 누구에게도 보내지 않습니다.",
          "기록된 결제는 가맹점이 적힌 지출이 되어 다른 지출과 똑같이 저장됩니다. 문자와 알림의 원문은 iCloud로 동기화되지 않습니다. 원문은 결제가 기록되거나, 결제가 아니라고 판단되어 건너뛰거나, 사용자가 지울 때까지만 기기에 남습니다. 사용자의 결정을 60일 넘게 기다린 결제는 새 결제가 들어올 때 삭제됩니다.",
          "같은 결제가 두 번 들어온 것을 알아보기 위해 Monu는 최근 결제 최대 50건의 금액, 시간, 가맹점, 카드사를 기기에 보관합니다. 은행의 문자를 알아보기 위해 문구로 계산한 숫자도 보관하지만, 문자 자체는 보관하지 않습니다. 다른 앱 데이터와 마찬가지로 이 정보는 모두 iPhone의 자체 백업에 포함될 수 있습니다."],
        ["앱 내 구입", "Monu의 앱 내 구입은 선택 사항인 Monu Pro 하나이며, 한 번 구매하면 평생 이용할 수 있습니다. 구독은 없습니다. 모든 거래는 Apple의 App Store를 통해 안전하게 처리됩니다. 개발자는 결제 정보를 수집하거나 저장하지 않습니다.",
          "Pro 기능을 열기 위해 앱은 사용자의 Apple 계정에 이 구매 내역이 있는지 기기에서 App Store에 확인합니다. Monu는 그 결과를 직접 저장하지 않고, 사용자의 신원과 연결하지 않으며, 개발자에게 보내지 않습니다."],
        ["분석 및 추적", "제3자 분석 도구나 광고 SDK를 *사용하지 않습니다*. 사용자를 추적하거나 프로파일링하지 않습니다."],
        ["어린이의 개인정보", "Monu는 만 13세 미만의 어린이를 대상으로 하지 않으며, 해당 연령의 데이터를 알면서 수집하지 않습니다."],
        ["문의", "이 개인정보 처리방침에 대해 궁금한 점이 있으면 다음 주소로 문의해 주세요.", "@"],
        ["방침의 변경", "이 방침은 앞으로 변경될 수 있습니다. 모든 변경 사항은 새로운 시행일과 함께 이 페이지에 반영됩니다."],
      ],
    },
  },

  jp: {
    lang: "ja", label: "日本語", language: "言語", nav: { main: "サポート", privacy: "プライバシー" },
    main: {
      title: "Monu サポート", description: "iPhoneの支出記録アプリMonuについてのよくある質問と、お問い合わせ先です。", heading: "サポート",
      sections: [
        ["Monuはどんなアプリですか？", "支出を記録するiPhoneアプリです。金額だけ、または「ランチ 1200」のように1行入力すれば記録できます。予算は設定しても、しなくてもかまいません。"],
        ["支払いを自動で記録できますか？", "はい。Appleの「ショートカット」アプリで一度連携すれば記録できます。お店でのApple Payと、カード会社からのSMSを連携する手順は、設定 › 自動記録にあります。iOS 27以降では、カードや銀行のアプリの通知も連携できます。",
          "支払いかどうかはっきりしないときは、Monuが確認をお願いします。メッセージの書き方は銀行によって違うので、同じ画面にペーストして、Monuがどう読み取るかを先に確かめられます。"],
        ["Monu Proでは何ができますか？", "一度の購入でずっと使えます。サブスクリプションではありません。", {
          "無料": ["手入力での記録", "自動記録", "予算とカテゴリ", "iCloud"],
          "Monu Pro": ["月別の比較と、今月の見通し", "カレンダーで見る毎日の支出と、曜日別の傾向", "増えた支出と減った支出", "定期支出", "書き出しと読み込み"] }],
        ["購入を復元するには？", "設定を開き、一番上のMonu Proをタップして「購入を復元」を選んでください。"],
        ["データはどこに保存されますか？", "iPhoneに保存されます。iCloudがオンの間はご自身のiCloudにも保存され、お使いのiPhoneの間で同期されます。iCloudは最初からオンになっています。設定 › データと同期 › 「iCloudを使う」でオフにできます。", "詳しくは[プライバシーポリシー]をご覧ください。"],
        ["どの言語に対応していますか？", "英語、韓国語、日本語、中国語（簡体字・繁体字）、フランス語、ドイツ語、スペイン語です。iPhoneの言語に合わせて表示され、設定 › 言語で別の言語も選べます。"],
        ["iPad版はありますか？", "いいえ。MonuはiPhone用のアプリです。"],
        ["ほかにご質問がありますか？", "メールでお問い合わせください。", "@"],
      ],
    },
    privacy: {
      title: "Monu プライバシーポリシー", description: "iPhoneの支出記録アプリMonuでのデータの取り扱いについて説明します。", heading: "プライバシー|ポリシー",
      facts: ["発効日：2026年12月30日", "アプリ：Monu", "開発者：Chan Kim"],
      short: ["概要", "データの収集や追跡はしません", "保存先はデバイスとiCloudのみ", "自動記録の支払い内容はデバイス上でのみ読み取ります", "安全な任意の購入で、支払いは一度だけ。サブスクリプションはありません", "Proの利用状況はApp Storeで確認し、Monuは保存しません"],
      sections: [
        ["データの収集", "Monuは*個人データを一切収集しません*。支出の記録と設定はすべて、ご自身の設定に応じて*デバイス上*またはご自身の*iCloud Drive*に保存されます。"],
        ["iCloudへの保存（任意）", "iPhoneでiCloudにサインインしている場合、iCloudは初期設定でオンになっています。アプリの設定 › データと同期でいつでもオフにできます。オンの間は、支出、カテゴリ、予算、定期支出、設定がAppleのiCloudインフラストラクチャに安全に保存されます。このデータにアクセスできるのはご本人だけで、開発者や第三者と共有されることはありません。iCloudをオフにしても、すでにiCloudにあるコピーは削除されません。"],
        ["支払いの自動記録（任意）", "自動記録を設定すると、iPhoneにあるAppleの「ショートカット」アプリが支払いの内容をMonuに渡します。Apple Payの支払いでは金額と店舗、ご自身で選んだカード会社のメッセージや通知ではその本文です。Monuはこれを*デバイス上でのみ*読み取り、開発者にもほかの誰にも送信しません。",
          "記録された支払いは店舗名の付いた支出となり、ほかの支出と同じように保存されます。メッセージの本文はiCloudで同期されません。本文がデバイスに残るのは、支払いが記録されるか、支払いではないとして省かれるか、ご自身が削除するまでの間だけです。60日を超えて確認を待っている支払いは、新しい支払いが届いたときに削除されます。",
          "同じ支払いが2回届いたことに気付けるように、Monuは最近の支払い最大50件の金額、時刻、店舗、カード会社をデバイスに保存します。また、銀行のメッセージを見分けるために、文面から計算した数値も保存しますが、メッセージそのものは保存しません。ほかのアプリのデータと同様に、これらはすべてiPhone自体のバックアップに含まれることがあります。"],
        ["App内課金", "MonuのApp内課金は、任意で購入できるMonu Proだけです。一度の購入でずっと利用できます。サブスクリプションはありません。取引はすべてAppleのApp Storeを通じて安全に処理されます。開発者が請求に関する情報を収集または保存することはありません。",
          "Proの機能を使えるようにするため、アプリはお使いのApple Accountにこの購入があるかどうかを、デバイス上でApp Storeに確認します。Monuはその結果を自ら保存せず、個人と結び付けず、開発者に送信することもありません。"],
        ["分析と追跡", "第三者の分析用または広告用SDKは*使用していません*。ユーザーの追跡やプロファイリングは行いません。"],
        ["お子様のプライバシー", "Monuは13歳未満のお子様を対象としておらず、13歳未満の方のデータをそれと知りながら収集することはありません。"],
        ["お問い合わせ", "このプライバシーポリシーについてご質問がある場合は、こちらまでご連絡ください。", "@"],
        ["ポリシーの変更", "このポリシーは今後変更されることがあります。変更はすべて、新しい発効日とともにこのページに掲載します。"],
      ],
    },
  },

  cn: {
    lang: "zh-Hans", label: "简体中文", language: "语言", nav: { main: "支持", privacy: "隐私" },
    main: {
      title: "Monu 支持", description: "关于iPhone记账App Monu的常见问题和联系方式。", heading: "支持",
      sections: [
        ["Monu是什么？", "一款记录支出的iPhone App。输入金额，或“午饭 35”这样的一句话，就记好了。可以设预算，不设也行。"],
        ["它能自动记录付款吗？", "可以。通过Apple的“快捷指令”App连接一次即可。设置 › 自动记录里有线下Apple Pay付款和银行卡短信的连接步骤。从iOS 27起，还可以连接银行和支付App的通知。",
          "如果Monu对一笔付款没有把握，会请你核对。每家银行的短信写法不同，你可以先在同一页面粘贴一条，看看Monu会如何识别。"],
        ["Monu Pro有什么？", "一次付费，永久使用，没有订阅。", {
          "免费": ["手动记录", "自动记录", "预算和类别", "iCloud"],
          "Monu Pro": ["逐月对比，并预估本月支出", "用日历看每一天，还有平常的一周", "哪些花多了、哪些花少了", "定期支出", "导出与导入"] }],
        ["怎样恢复购买？", "打开设置，轻点最上方的Monu Pro，然后选择“恢复购买”。"],
        ["我的数据在哪里？", "在你的iPhone上。iCloud打开时，也会存储在你自己的iCloud中，让你的多部iPhone保持同步。iCloud一开始就是打开的，你可以在设置 › 数据与同步 › 使用iCloud中关闭。", "详情请看[隐私政策]。"],
        ["支持哪些语言？", "英语、韩语、日语、简体中文、繁体中文、法语、德语和西班牙语。Monu会跟随iPhone的语言，你也可以在设置 › 语言中选择其他语言。"],
        ["有iPad版吗？", "没有。Monu是为iPhone设计的。"],
        ["还有其他问题？", "请给我们写邮件：", "@"],
      ],
    },
    privacy: {
      title: "Monu 隐私政策", description: "iPhone记账App Monu如何处理你的数据。", heading: "隐私政策",
      facts: ["生效日期：2026年12月30日", "App：Monu", "开发者：Chan Kim"],
      short: ["摘要", "不收集数据，不跟踪", "只存储在设备和iCloud中", "用于自动记录的付款信息只在你的设备上读取", "安全、可选的一次性购买，没有订阅", "Pro权限通过App Store核对，Monu不会保存"],
      sections: [
        ["数据收集", "Monu*不收集任何个人数据*。你的所有支出记录和偏好设置都会根据你的设置，存储在*你的设备上*或你个人的*iCloud Drive*中。"],
        ["iCloud存储（可选）", "如果你的iPhone已登录iCloud，iCloud默认打开。你可以随时在App的设置 › 数据与同步中关闭。打开时，你的支出、类别、预算、定期支出和设置会通过Apple的iCloud基础设施安全存储。这些数据只有你能访问，不会与我们或任何第三方共享。关闭iCloud不会删除已经存在于你iCloud中的副本。"],
        ["自动记录付款（可选）", "如果你设置了自动记录，iPhone上Apple的“快捷指令”App会把付款信息传给Monu：Apple Pay付款的金额和商家，或你所选的银行卡短信和通知的文字。Monu*只在你的设备上*读取这些信息，不会发送给我们或其他任何人。",
          "记录下来的付款会成为一笔带有商家的支出，与你的其他支出一样存储。短信和通知的原文不会通过iCloud同步，只会在你的设备上保留到付款被记录、因不是付款而被跳过，或被你移除为止。等待你决定超过60天的付款，会在收到新的付款时删除。",
          "为了发现同一笔付款被报告两次，Monu会在你的设备上保留最近最多50笔付款的金额、时间、商家和发卡机构。为了认出你的银行的短信，它还会保留根据短信措辞计算出的数字，而不是短信本身。与其他App数据一样，这些内容都可能包含在iPhone自身的备份中。"],
        ["App内购买", "Monu只提供一项可选的App内购买：Monu Pro，一次购买，终身使用。没有订阅。所有交易都通过Apple的App Store安全处理。我们不会收集或存储任何账单信息。",
          "为了解锁Pro功能，App会在你的设备上向App Store查询你的Apple账户是否有这项购买。Monu不会自行保存查询结果，不会将其与你的身份关联，也不会发送给我们。"],
        ["分析与跟踪", "我们*不使用*任何第三方分析或广告SDK，也不会对用户进行跟踪或画像。"],
        ["儿童隐私", "Monu不面向13岁以下的儿童，也不会在知情的情况下收集该年龄以下任何人的数据。"],
        ["联系我们", "如果你对本隐私政策有任何疑问，可以通过以下方式联系我们：", "@"],
        ["本政策的变更", "本政策将来可能会更新。所有变更都会连同新的生效日期一起发布在本页面上。"],
      ],
    },
  },

  tw: {
    lang: "zh-Hant", label: "繁體中文", language: "語言", nav: { main: "支援", privacy: "隱私權" },
    main: {
      title: "Monu 支援", description: "關於iPhone記帳App Monu的常見問題與聯絡方式。", heading: "支援",
      sections: [
        ["Monu是什麼？", "一款記錄支出的iPhone App。輸入金額，或「午餐 120」這樣的一句話，就記好了。可以設預算，不設也行。"],
        ["它能自動記錄付款嗎？", "可以。透過Apple的「捷徑」App連接一次即可。設定 › 自動記錄裡有店面Apple Pay付款和刷卡簡訊的連接步驟。從iOS 27起，也可以連接信用卡和銀行App的通知。",
          "如果Monu對一筆付款沒有把握，會請你核對。每家銀行的簡訊寫法不同，你可以先在同一個畫面貼上一則，看看Monu會如何判讀。"],
        ["Monu Pro有什麼？", "一次付費，永久使用，沒有訂閱。", {
          "免費": ["手動記錄", "自動記錄", "預算和類別", "iCloud"],
          "Monu Pro": ["逐月比較，並預估本月支出", "用日曆看每一天，還有平常的一週", "哪些花多了、哪些花少了", "定期支出", "匯出與匯入"] }],
        ["怎麼回復購買？", "打開設定，點一下最上方的Monu Pro，然後選擇「回復購買」。"],
        ["我的資料在哪裡？", "在你的iPhone上。iCloud開啟時，也會儲存在你自己的iCloud中，讓你的多部iPhone保持同步。iCloud一開始就是開啟的，你可以在設定 › 資料與同步 › 使用iCloud中關閉。", "詳情請看[隱私權政策]。"],
        ["支援哪些語言？", "英文、韓文、日文、簡體中文、繁體中文、法文、德文和西班牙文。Monu會跟隨iPhone的語言，你也可以在設定 › 語言中選擇其他語言。"],
        ["有iPad版嗎？", "沒有。Monu是為iPhone設計的。"],
        ["還有其他問題？", "請寫信給我們：", "@"],
      ],
    },
    privacy: {
      title: "Monu 隱私權政策", description: "iPhone記帳App Monu如何處理你的資料。", heading: "隱私權|政策",
      facts: ["生效日期：2026年12月30日", "App：Monu", "開發者：Chan Kim"],
      short: ["摘要", "不收集資料，不追蹤", "只儲存在裝置和iCloud中", "用於自動記錄的付款資訊只在你的裝置上讀取", "安全、可選的一次性購買，沒有訂閱", "Pro權限透過App Store核對，Monu不會儲存"],
      sections: [
        ["資料收集", "Monu*不收集任何個人資料*。你的所有支出記錄和偏好設定都會依你的設定，儲存在*你的裝置上*或你個人的*iCloud Drive*中。"],
        ["iCloud儲存（可選）", "如果你的iPhone已登入iCloud，iCloud預設為開啟。你可以隨時在App的設定 › 資料與同步中關閉。開啟時，你的支出、類別、預算、定期支出和設定會透過Apple的iCloud基礎架構安全儲存。這些資料只有你能取用，不會與我們或任何第三方分享。關閉iCloud不會刪除已經存在於你iCloud中的副本。"],
        ["自動記錄付款（可選）", "如果你設定了自動記錄，iPhone上Apple的「捷徑」App會把付款資訊傳給Monu：Apple Pay付款的金額和商家，或你所選的刷卡簡訊和通知的文字。Monu*只在你的裝置上*讀取這些資訊，不會傳送給我們或其他任何人。",
          "記錄下來的付款會成為一筆帶有商家的支出，和你的其他支出一樣儲存。簡訊和通知的原文不會透過iCloud同步，只會在你的裝置上保留到付款被記錄、因不是付款而被略過，或被你移除為止。等待你決定超過60天的付款，會在收到新的付款時刪除。",
          "為了發現同一筆付款被回報兩次，Monu會在你的裝置上保留最近最多50筆付款的金額、時間、商家和發卡機構。為了認出你的銀行的簡訊，它還會保留根據簡訊用字計算出的數字，而不是簡訊本身。和其他App資料一樣，這些內容都可能包含在iPhone本身的備份中。"],
        ["App內購買", "Monu只提供一項可選的App內購買：Monu Pro，一次購買，終身使用。沒有訂閱。所有交易都透過Apple的App Store安全處理。我們不會收集或儲存任何帳單資訊。",
          "為了解鎖Pro功能，App會在你的裝置上向App Store查詢你的Apple帳號是否有這項購買。Monu不會自行儲存查詢結果，不會將其與你的身分連結，也不會傳送給我們。"],
        ["分析與追蹤", "我們*不使用*任何第三方分析或廣告SDK，也不會對使用者進行追蹤或建立個人側寫。"],
        ["兒童隱私權", "Monu不以13歲以下的兒童為對象，也不會在知情的情況下收集該年齡以下任何人的資料。"],
        ["聯絡我們", "如果你對本隱私權政策有任何疑問，可以透過以下方式聯絡我們：", "@"],
        ["本政策的變更", "本政策將來可能會更新。所有變更都會連同新的生效日期一起公布在本頁面上。"],
      ],
    },
  },

  fr: {
    lang: "fr", label: "Français", language: "Langue", nav: { main: "Assistance", privacy: "Confidentialité" },
    main: {
      title: "Assistance Monu", description: "Des réponses sur Monu, l’app de suivi des dépenses pour iPhone, et comment nous joindre.", heading: "Assistance",
      sections: [
        ["Qu’est-ce que Monu ?", "Une app iPhone qui garde la trace de vos dépenses. Saisissez un montant, ou une ligne comme « déjeuner 12 », et c’est noté. Vous pouvez fixer un budget, mais ce n’est pas nécessaire."],
        ["Les paiements peuvent-ils être notés automatiquement ?", "Oui, une fois la connexion faite via l’app Raccourcis d’Apple. Réglages › Ajout automatique montre les étapes pour Apple Pay en magasin et pour les SMS de votre banque. Dès iOS 27, les notifications des apps de banque et de carte fonctionnent aussi.",
          "Si Monu a un doute sur un paiement, il vous demande de le vérifier. Chaque banque rédige ses messages à sa façon : vous pouvez d’abord en coller un sur ce même écran pour voir comment Monu le lirait."],
        ["Qu’apporte Monu Pro ?", "Un seul achat, à vie. Il n’y a pas d’abonnement.", {
          "Gratuit": ["Saisie manuelle", "Ajout automatique", "Budgets et catégories", "iCloud"],
          "Monu Pro": ["Vos mois côte à côte, et la tendance du mois en cours", "Chaque jour dans un calendrier, et votre semaine type", "Ce qui a augmenté ou baissé", "Dépenses récurrentes", "Export et import"] }],
        ["Comment restaurer mon achat ?", "Ouvrez les Réglages de l’app, touchez Monu Pro en haut et choisissez « Restaurer l’achat »."],
        ["Où sont mes données ?", "Sur votre iPhone et, tant qu’iCloud est activé, dans votre propre iCloud, qui garde vos iPhone synchronisés. iCloud est activé dès le départ. Vous pouvez le désactiver dans Réglages › Données et synchronisation › Utiliser iCloud.", "Tous les détails sont dans la [politique de confidentialité]."],
        ["Quelles langues sont disponibles ?", "Anglais, coréen, japonais, chinois simplifié et traditionnel, français, allemand et espagnol. Monu suit la langue de votre iPhone, et vous pouvez en choisir une autre dans Réglages › Langue."],
        ["Existe-t-il une version iPad ?", "Non. Monu est conçu pour l’iPhone."],
        ["Une autre question ?", "Écrivez-nous :", "@"],
      ],
    },
    privacy: {
      title: "Politique de confidentialité de Monu", description: "Comment Monu, l’app de suivi des dépenses pour iPhone, traite vos données.", heading: "Politique de|confidentialité",
      facts: ["Date d’entrée en vigueur : {30 décembre 2026}", "App : Monu", "Développeur : Chan Kim"],
      short: ["En bref", "Aucune collecte de données, aucun suivi", "Stockage uniquement sur l’appareil et dans iCloud", "Les paiements de l’ajout automatique sont lus uniquement sur votre appareil", "Un achat unique, sécurisé et facultatif, sans abonnement", "L’accès Pro est vérifié auprès de l’App Store, et Monu ne l’enregistre pas"],
      sections: [
        ["Collecte de données", "Monu *ne collecte aucune donnée personnelle*. Toutes vos dépenses et préférences sont stockées soit *localement sur votre appareil*, soit dans votre *iCloud Drive* personnel, selon vos réglages."],
        ["Stockage iCloud (facultatif)", "iCloud est activé par défaut si votre iPhone est connecté à iCloud. Vous pouvez le désactiver à tout moment dans l’app, sous Réglages › Données et synchronisation. Tant qu’il est activé, vos dépenses, catégories, budgets, dépenses récurrentes et réglages sont stockés de manière sécurisée sur l’infrastructure iCloud d’Apple. Vous seul avez accès à ces données, qui ne sont partagées ni avec nous ni avec des tiers. Désactiver iCloud ne supprime pas la copie déjà présente dans votre iCloud."],
        ["Ajout automatique des paiements (facultatif)", "Si vous configurez l’ajout automatique, l’app Raccourcis d’Apple sur votre iPhone transmet les paiements à Monu : le montant et le commerçant d’un paiement Apple Pay, ou le texte des SMS et des notifications que vous choisissez. Monu les lit *uniquement sur votre appareil* et ne les envoie ni à nous ni à qui que ce soit.",
          "Un paiement noté devient une dépense avec son commerçant et est stocké comme vos autres dépenses. Le texte d’un message n’est pas synchronisé via iCloud. Il reste sur votre appareil seulement jusqu’à ce que le paiement soit noté, ignoré parce qu’il ne s’agit pas d’un paiement, ou écarté par vous. Les paiements qui attendent votre décision depuis plus de 60 jours sont supprimés à l’arrivée d’un nouveau paiement.",
          "Pour remarquer qu’un même paiement est signalé deux fois, Monu conserve sur votre appareil le montant, l’heure, le commerçant et l’émetteur de la carte de 50 paiements récents au maximum. Pour reconnaître les messages de votre banque, il conserve aussi des nombres calculés à partir de leur formulation, et non les messages eux-mêmes. Comme les autres données d’app, tout cela peut faire partie de la sauvegarde de votre iPhone."],
        ["Achats intégrés", "Monu propose un seul achat intégré facultatif : Monu Pro, un achat unique qui donne un accès à vie. Il n’y a pas d’abonnement. Toutes les transactions sont traitées de manière sécurisée par l’App Store d’Apple. Nous ne collectons ni ne stockons aucune information de facturation.",
          "Pour débloquer les fonctions Pro, l’app demande à l’App Store, sur votre appareil, si votre compte Apple dispose de cet achat. Monu n’enregistre pas lui-même la réponse, ne l’associe pas à votre identité et ne nous l’envoie pas."],
        ["Analyse et suivi", "Nous n’utilisons *aucun* SDK tiers d’analyse ou de publicité. Les utilisateurs ne font l’objet d’aucun suivi ni profilage."],
        ["Confidentialité des enfants", "Monu ne s’adresse pas aux enfants de moins de 13 ans et ne collecte pas sciemment de données auprès de personnes n’ayant pas cet âge."],
        ["Contact", "Pour toute question sur cette politique de confidentialité, vous pouvez nous écrire à :", "@"],
        ["Modifications de cette politique", "Cette politique peut être mise à jour à l’avenir. Toutes les modifications seront publiées sur cette page avec une nouvelle date d’entrée en vigueur."],
      ],
    },
  },

  de: {
    lang: "de", label: "Deutsch", language: "Sprache", nav: { main: "Support", privacy: "Datenschutz" },
    main: {
      title: "Monu Support", description: "Antworten zu Monu, der Ausgaben-App für das iPhone, und wie du uns erreichst.", heading: "Support",
      sections: [
        ["Was ist Monu?", "Eine iPhone-App, die festhält, was du ausgibst. Gib einen Betrag ein oder eine Zeile wie „Mittagessen 12“, und schon ist es erfasst. Du kannst ein Budget festlegen, musst es aber nicht."],
        ["Kann Monu Zahlungen selbst erfassen?", "Ja, sobald du es über Apples App „Kurzbefehle“ verbunden hast. Einstellungen › Automatisch erfassen zeigt die Schritte für Apple Pay im Laden und für SMS bei Kartenzahlung. Ab iOS 27 klappt es auch mit Mitteilungen von Karten- und Bank-Apps.",
          "Ist sich Monu bei einer Zahlung nicht sicher, bittet es dich, sie zu prüfen. Jede Bank formuliert ihre Nachrichten anders. Deshalb kannst du dort zuerst eine einfügen und sehen, wie Monu sie lesen würde."],
        ["Was bringt mir Monu Pro?", "Du zahlst einmal und behältst es. Es gibt kein Abo.", {
          "Kostenlos": ["Von Hand erfassen", "Automatisch erfassen", "Budgets und Kategorien", "iCloud"],
          "Monu Pro": ["Deine Monate nebeneinander und wohin der aktuelle steuert", "Jeder Tag im Kalender und deine typische Woche", "Was gestiegen oder gesunken ist", "Regelmäßige Ausgaben", "Export und Import"] }],
        ["Wie stelle ich meinen Kauf wieder her?", "Öffne in der App die Einstellungen, tippe ganz oben auf Monu Pro und wähle „Kauf wiederherstellen“."],
        ["Wo sind meine Daten?", "Auf deinem iPhone und, solange iCloud eingeschaltet ist, in deiner eigenen iCloud, die deine iPhones synchron hält. iCloud ist von Anfang an eingeschaltet. Ausschalten kannst du es unter Einstellungen › Daten & Sync › iCloud verwenden.", "Alle Einzelheiten stehen in der [Datenschutzerklärung]."],
        ["Welche Sprachen gibt es?", "Englisch, Koreanisch, Japanisch, vereinfachtes und traditionelles Chinesisch, Französisch, Deutsch und Spanisch. Monu richtet sich nach deinem iPhone, und unter Einstellungen › Sprache kannst du eine andere Sprache wählen."],
        ["Gibt es eine iPad-Version?", "Nein. Monu ist für das iPhone gemacht."],
        ["Noch eine Frage?", "Schreib uns:", "@"],
      ],
    },
    privacy: {
      title: "Monu Datenschutzerklärung", description: "Wie Monu, die Ausgaben-App für das iPhone, mit deinen Daten umgeht.", heading: "Datenschutz",
      facts: ["Gültig ab: 30. Dezember 2026", "App: Monu", "Entwickler: Chan Kim"],
      short: ["Kurz gesagt", "Keine Datenerfassung, kein Tracking", "Speicherung nur auf dem Gerät und in iCloud", "Zahlungen für das automatische Erfassen werden nur auf deinem Gerät gelesen", "Ein sicherer, freiwilliger Einmalkauf, kein Abo", "Der Pro-Zugang wird beim App Store geprüft und von Monu nicht gespeichert"],
      sections: [
        ["Datenerfassung", "Monu *erhebt keine personenbezogenen Daten*. Alle deine Ausgaben und Einstellungen werden je nach deinen Einstellungen entweder *lokal auf deinem Gerät* oder in deinem persönlichen *iCloud Drive* gespeichert."],
        ["Speicherung in iCloud (optional)", "iCloud ist standardmäßig eingeschaltet, wenn dein iPhone bei iCloud angemeldet ist. Du kannst es jederzeit in der App unter Einstellungen › Daten & Sync ausschalten. Solange es eingeschaltet ist, werden deine Ausgaben, Kategorien, Budgets, regelmäßigen Ausgaben und Einstellungen sicher in der iCloud-Infrastruktur von Apple gespeichert. Nur du hast Zugriff auf diese Daten. Sie werden weder an uns noch an Dritte weitergegeben. Wenn du iCloud ausschaltest, wird die Kopie, die bereits in deiner iCloud liegt, nicht gelöscht."],
        ["Automatisches Erfassen von Zahlungen (optional)", "Wenn du das automatische Erfassen einrichtest, gibt Apples App „Kurzbefehle“ auf deinem iPhone Zahlungen an Monu weiter: bei Apple Pay den Betrag und den Händler, bei den von dir gewählten Karten-SMS und Mitteilungen den Text. Monu liest sie *nur auf deinem Gerät* und sendet sie weder an uns noch an andere.",
          "Eine erfasste Zahlung wird zu einer Ausgabe mit Händler und wie deine anderen Ausgaben gespeichert. Der Text einer Nachricht wird nicht über iCloud synchronisiert. Er bleibt nur so lange auf deinem Gerät, bis die Zahlung erfasst, als Nicht-Zahlung übersprungen oder von dir verworfen wurde. Zahlungen, die seit mehr als 60 Tagen auf deine Entscheidung warten, werden entfernt, sobald eine neue eintrifft.",
          "Um zu bemerken, dass dieselbe Zahlung zweimal gemeldet wird, behält Monu Betrag, Uhrzeit, Händler und Kartenanbieter von bis zu 50 aktuellen Zahlungen auf deinem Gerät. Um die Nachrichten deiner Bank wiederzuerkennen, speichert es außerdem Zahlen, die aus deren Wortlaut berechnet werden, nicht die Nachrichten selbst. Wie andere App-Daten kann all das Teil des Backups deines iPhones sein."],
        ["In-App-Käufe", "Monu bietet einen freiwilligen In-App-Kauf an: Monu Pro, ein einmaliger Kauf mit lebenslangem Zugang. Es gibt kein Abo. Alle Transaktionen werden sicher über den App Store von Apple abgewickelt. Wir erheben und speichern keine Zahlungsdaten.",
          "Um die Pro-Funktionen freizuschalten, fragt die App auf deinem Gerät beim App Store nach, ob dein Apple Account diesen Kauf hat. Monu speichert die Antwort nicht selbst, verknüpft sie nicht mit deiner Identität und sendet sie nicht an uns."],
        ["Analyse und Tracking", "Wir verwenden *keine* Analyse- oder Werbe-SDKs von Drittanbietern. Es findet kein Tracking und kein Profiling statt."],
        ["Datenschutz bei Kindern", "Monu richtet sich nicht an Kinder unter 13 Jahren und erhebt nicht wissentlich Daten von Personen unter diesem Alter."],
        ["Kontakt", "Bei Fragen zu dieser Datenschutzerklärung erreichst du uns unter:", "@"],
        ["Änderungen dieser Erklärung", "Diese Erklärung kann in Zukunft aktualisiert werden. Alle Änderungen erscheinen auf dieser Seite mit einem neuen Gültigkeitsdatum."],
      ],
    },
  },

  es: {
    lang: "es", label: "Español", language: "Idioma", nav: { main: "Soporte", privacy: "Privacidad" },
    main: {
      title: "Soporte de Monu", description: "Respuestas sobre Monu, la app de gastos para iPhone, y cómo contactar con nosotros.", heading: "Soporte",
      sections: [
        ["¿Qué es Monu?", "Una app para iPhone que lleva la cuenta de lo que gastas. Escribe un importe, o una línea como «almuerzo 12», y queda registrado. Puedes fijar un presupuesto, pero no hace falta."],
        ["¿Puede registrar los pagos por sí sola?", "Sí, una vez que la conectas con la app Atajos de Apple. En Ajustes › Registro automático están los pasos para Apple Pay en tiendas y para los mensajes de la tarjeta (SMS). A partir de iOS 27 también funcionan las notificaciones de las apps de bancos y tarjetas.",
          "Si Monu no está segura de un pago, te pide que lo revises. Cada banco redacta sus mensajes a su manera, así que puedes pegar uno allí primero y ver cómo lo leería Monu."],
        ["¿Qué incluye Monu Pro?", "Pagas una vez y es tuyo para siempre. No hay suscripción.", {
          "Gratis": ["Registro manual", "Registro automático", "Presupuestos y categorías", "iCloud"],
          "Monu Pro": ["Tus meses comparados y hacia dónde va este", "Cada día en un calendario y tu semana habitual", "Lo que subió o bajó", "Gastos recurrentes", "Exportar e importar"] }],
        ["¿Cómo restauro mi compra?", "Abre los Ajustes de la app, toca Monu Pro arriba del todo y elige «Restaurar compra»."],
        ["¿Dónde están mis datos?", "En tu iPhone y, mientras iCloud esté activado, en tu propio iCloud, que mantiene sincronizados tus iPhone. iCloud está activado desde el principio. Puedes desactivarlo en Ajustes › Datos y sincronización › Usar iCloud.", "Todos los detalles están en la [política de privacidad]."],
        ["¿En qué idiomas está?", "Inglés, coreano, japonés, chino simplificado y tradicional, francés, alemán y español. Monu usa el idioma de tu iPhone, y puedes elegir otro en Ajustes › Idioma."],
        ["¿Hay una versión para iPad?", "No. Monu está hecha para iPhone."],
        ["¿Algo más?", "Escríbenos:", "@"],
      ],
    },
    privacy: {
      title: "Política de privacidad de Monu", description: "Cómo trata tus datos Monu, la app de gastos para iPhone.", heading: "Política de|privacidad",
      facts: ["Fecha de entrada en vigor: {30 de diciembre de 2026}", "App: Monu", "Desarrollador: Chan Kim"],
      short: ["En resumen", "Sin recopilación de datos ni seguimiento", "Almacenamiento solo en el dispositivo y en iCloud", "Los pagos del registro automático se leen solo en tu dispositivo", "Una compra única, segura y opcional, sin suscripción", "El acceso Pro se comprueba con el App Store y Monu no lo guarda"],
      sections: [
        ["Recopilación de datos", "Monu *no recopila ningún dato personal*. Todos tus gastos y preferencias se guardan *en tu dispositivo* o en tu *iCloud Drive* personal, según tus ajustes."],
        ["Almacenamiento en iCloud (opcional)", "iCloud está activado de forma predeterminada si has iniciado sesión en iCloud en tu iPhone. Puedes desactivarlo cuando quieras en la app, en Ajustes › Datos y sincronización. Mientras está activado, tus gastos, categorías, presupuestos, gastos recurrentes y ajustes se guardan de forma segura en la infraestructura de iCloud de Apple. Solo tú tienes acceso a estos datos, que no se comparten con nosotros ni con terceros. Desactivar iCloud no elimina la copia que ya está en tu iCloud."],
        ["Registro automático de pagos (opcional)", "Si configuras el registro automático, la app Atajos de Apple de tu iPhone pasa los pagos a Monu: el importe y el comercio de un pago con Apple Pay, o el texto de los mensajes de la tarjeta y las notificaciones que elijas. Monu los lee *solo en tu dispositivo* y no nos los envía ni a nosotros ni a nadie más.",
          "Un pago registrado se convierte en un gasto con su comercio y se guarda como tus demás gastos. El texto de un mensaje no se sincroniza con iCloud. Permanece en tu dispositivo solo hasta que el pago se registra, se omite por no ser un pago o lo descartas tú. Los pagos que llevan más de 60 días esperando tu decisión se eliminan cuando llega uno nuevo.",
          "Para darse cuenta de que un mismo pago se notifica dos veces, Monu conserva en tu dispositivo el importe, la hora, el comercio y el emisor de la tarjeta de hasta 50 pagos recientes. Para reconocer los mensajes de tu banco, también conserva números calculados a partir de su redacción, no los mensajes en sí. Como otros datos de apps, todo esto puede formar parte de la copia de seguridad de tu iPhone."],
        ["Compras dentro de la app", "Monu ofrece una única compra opcional dentro de la app: Monu Pro, un pago único con acceso de por vida. No hay suscripción. Todas las transacciones se procesan de forma segura a través del App Store de Apple. No recopilamos ni guardamos ningún dato de facturación.",
          "Para desbloquear las funciones Pro, la app pregunta al App Store, en tu dispositivo, si tu cuenta de Apple tiene esta compra. Monu no guarda la respuesta por su cuenta, no la vincula a tu identidad y no nos la envía."],
        ["Análisis y seguimiento", "*No* usamos ningún SDK de análisis ni de publicidad de terceros. No se hace seguimiento ni se crean perfiles de los usuarios."],
        ["Privacidad de los menores", "Monu no se dirige a menores de 13 años y no recopila a sabiendas datos de personas por debajo de esa edad."],
        ["Contacto", "Si tienes alguna pregunta sobre esta política de privacidad, puedes escribirnos a:", "@"],
        ["Cambios en esta política", "Esta política puede actualizarse en el futuro. Todos los cambios se publicarán en esta página con una nueva fecha de entrada en vigor."],
      ],
    },
  },
};
