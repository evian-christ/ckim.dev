import { DocumentPage } from "../document";
import type { LocaleCode } from "../locales";
import { privacyContent } from "./locales";

export function PrivacyView({ code }: { code: LocaleCode }) {
  return <DocumentPage page="privacy" code={code} content={privacyContent[code]} />;
}
