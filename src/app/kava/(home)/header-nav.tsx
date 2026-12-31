"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocalizedCode, locales, localizedPath, type LocaleCode } from "../locales";

/** Keeps the reader in the language of the page they are on. */
export function HeaderNav() {
  const segment = (usePathname() ?? "").split("/").filter(Boolean)[2];
  const code: LocaleCode = isLocalizedCode(segment) ? segment : "en";
  const { lang, nav } = locales[code];
  return (
    <nav aria-label="Kava" lang={lang} className="flex flex-wrap gap-5 text-sm">
      <Link href={localizedPath("privacy", code)} className="underline">{nav.privacy}</Link>
      <Link href={localizedPath("support", code)} className="underline">{nav.support}</Link>
    </nav>
  );
}
