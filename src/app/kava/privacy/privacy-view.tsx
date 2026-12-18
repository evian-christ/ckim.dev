import { DocumentBody } from "../document";
import { LanguageSwitcher } from "../language-switcher";
import { locales, type LocaleCode } from "../locales";
import { supportContent } from "../support/locales";
import { privacyContent } from "./locales";

/** Shared by every language. Update it together with the policy text. */
const effectiveDate = "2026-12-17";

export function PrivacyView({ code }: { code: LocaleCode }) {
  const content = privacyContent[code];
  const { permissionLinks } = supportContent[code];
  return (
    <div lang={locales[code].lang}>
      <LanguageSwitcher page="privacy" code={code} />
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-semibold">{content.heading}</h1>
        <p className="text-sm">{content.effectiveDateLabel} <time dateTime={effectiveDate}>{effectiveDate}</time> · Chan Kim</p>
      </div>
      <DocumentBody intro={content.intro} sections={content.sections} />
      <nav aria-label={content.referencesLabel} className="mt-8 flex flex-col items-start gap-3 text-sm">
        <a href="https://developers.google.com/terms/api-services-user-data-policy" className="underline">{content.referenceLinks.googleUserData}</a>
        <a href="https://policies.google.com/privacy" className="underline">{content.referenceLinks.google}</a>
        <a href="https://privacy.microsoft.com/privacystatement" className="underline">{content.referenceLinks.microsoft}</a>
        <a href="https://www.dropbox.com/privacy" className="underline">{content.referenceLinks.dropbox}</a>
        <a href="https://myaccount.google.com/connections" className="underline">{permissionLinks.google}</a>
        <a href="https://account.live.com/consent/Manage" className="underline">{permissionLinks.microsoft}</a>
        <a href="https://www.dropbox.com/account/connected_apps" className="underline">{permissionLinks.dropbox}</a>
      </nav>
    </div>
  );
}
