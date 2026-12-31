import type { Metadata } from "next";

/** Two-letter country codes used as the last path segment, e.g. /kava/kr/ and /kava/support/kr/. English has no segment. */
export const localizedCodes = ["kr", "jp", "cn", "tw", "de", "es", "fr"] as const;
export type LocalizedCode = (typeof localizedCodes)[number];
export type LocaleCode = "en" | LocalizedCode;
export type LocalizedPage = "home" | "support" | "privacy";

export const localeCodes: LocaleCode[] = ["en", ...localizedCodes];

interface LocaleInfo {
  /** BCP 47 language tag used for the lang and hreflang attributes. */
  lang: string;
  /** Language name in its own language. */
  label: string;
  languageLabel: string;
  nav: Record<"support" | "privacy", string>;
}

export const locales: Record<LocaleCode, LocaleInfo> = {
  en: { lang: "en", label: "English", languageLabel: "Language", nav: { privacy: "Privacy", support: "Support" } },
  kr: { lang: "ko", label: "한국어", languageLabel: "언어", nav: { privacy: "개인정보", support: "지원" } },
  jp: { lang: "ja", label: "日本語", languageLabel: "言語", nav: { privacy: "プライバシー", support: "サポート" } },
  cn: { lang: "zh-Hans", label: "简体中文", languageLabel: "语言", nav: { privacy: "隐私", support: "支持" } },
  tw: { lang: "zh-Hant", label: "繁體中文", languageLabel: "語言", nav: { privacy: "隱私權", support: "支援" } },
  de: { lang: "de", label: "Deutsch", languageLabel: "Sprache", nav: { privacy: "Datenschutz", support: "Support" } },
  es: { lang: "es", label: "Español", languageLabel: "Idioma", nav: { privacy: "Privacidad", support: "Ayuda" } },
  fr: { lang: "fr", label: "Français", languageLabel: "Langue", nav: { privacy: "Confidentialité", support: "Assistance" } },
};

export function isLocalizedCode(value: string | undefined): value is LocalizedCode {
  return (localizedCodes as readonly (string | undefined)[]).includes(value);
}

export function localizedPath(page: LocalizedPage, code: LocaleCode): string {
  return `/kava/${page === "home" ? "" : `${page}/`}${code === "en" ? "" : `${code}/`}`;
}

const origin = "https://ckim.dev";

export function localizedMetadata(page: LocalizedPage, code: LocaleCode, content: { metaTitle: string; description: string }): Metadata {
  const languages: Record<string, string> = { "x-default": origin + localizedPath(page, "en") };
  for (const other of localeCodes) {
    languages[locales[other].lang] = origin + localizedPath(page, other);
  }
  return {
    title: content.metaTitle,
    description: content.description,
    icons: "/kava/icon.svg",
    alternates: { canonical: origin + localizedPath(page, code), languages },
  };
}
