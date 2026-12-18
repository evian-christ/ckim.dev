import Link from "next/link";
import { localeCodes, locales, localizedPath, type LocaleCode, type LocalizedPage } from "./locales";

export function LanguageSwitcher({ page, code }: { page: LocalizedPage; code: LocaleCode }) {
  return (
    <nav aria-label={locales[code].languageLabel} className="mb-8 flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {localeCodes.map((other) => {
        const { lang, label } = locales[other];
        return other === code ? (
          <span key={other} lang={lang} aria-current="page" className="font-semibold">{label}</span>
        ) : (
          <Link key={other} href={localizedPath(page, other)} lang={lang} hrefLang={lang} className="underline">{label}</Link>
        );
      })}
    </nav>
  );
}
