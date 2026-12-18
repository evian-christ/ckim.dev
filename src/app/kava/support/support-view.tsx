import { DocumentBody } from "../document";
import { LanguageSwitcher } from "../language-switcher";
import { locales, type LocaleCode } from "../locales";
import { supportContent } from "./locales";

export function SupportView({ code }: { code: LocaleCode }) {
  const content = supportContent[code];
  return (
    <div lang={locales[code].lang}>
      <LanguageSwitcher page="support" code={code} />
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-semibold">{content.heading}</h1>
      </div>
      <DocumentBody intro={content.intro} sections={content.sections}>
        <div>
          <p className="mb-2 text-sm">{content.contactLabel}</p>
          <a href="mailto:kavareader@gmail.com?subject=Kava%20Support" className="break-all underline">kavareader@gmail.com</a>
          <p className="mt-3 text-sm leading-6">{content.contactNote}</p>
        </div>
      </DocumentBody>
      <nav aria-label={content.permissionsLabel} className="mt-8 flex flex-col items-start gap-3 text-sm">
        <a href="https://myaccount.google.com/connections" className="underline">{content.permissionLinks.google}</a>
        <a href="https://account.live.com/consent/Manage" className="underline">{content.permissionLinks.microsoft}</a>
        <a href="https://www.dropbox.com/account/connected_apps" className="underline">{content.permissionLinks.dropbox}</a>
      </nav>
    </div>
  );
}
