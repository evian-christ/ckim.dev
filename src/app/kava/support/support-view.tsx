import { DocumentPage } from "../document";
import type { LocaleCode } from "../locales";
import { supportContent } from "./locales";

export function SupportView({ code }: { code: LocaleCode }) {
  return <DocumentPage page="support" code={code} content={supportContent[code]} />;
}
