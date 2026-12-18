import type { Metadata } from "next";
import { cn } from "./cn";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { jp } from "./jp";
import { kr } from "./kr";
import { tw } from "./tw";
import type { SupportContent } from "./types";

/** Two-letter country codes used as the last path segment, e.g. /kava/support/kr/. English stays at /kava/support/. */
export const localizedSupportCodes = ["kr", "jp", "cn", "tw", "de", "es", "fr"] as const;
export type LocalizedSupportCode = (typeof localizedSupportCodes)[number];
export type SupportCode = "en" | LocalizedSupportCode;

export const supportCodes: SupportCode[] = ["en", ...localizedSupportCodes];

export const supportContent: Record<SupportCode, SupportContent> = { en, kr, jp, cn, tw, de, es, fr };

export function isLocalizedSupportCode(value: string): value is LocalizedSupportCode {
  return (localizedSupportCodes as readonly string[]).includes(value);
}

export function supportPath(code: SupportCode): string {
  return code === "en" ? "/kava/support/" : `/kava/support/${code}/`;
}

const origin = "https://ckim.dev";

export function supportMetadata(code: SupportCode): Metadata {
  const content = supportContent[code];
  const languages: Record<string, string> = { "x-default": origin + supportPath("en") };
  for (const other of supportCodes) {
    languages[supportContent[other].lang] = origin + supportPath(other);
  }
  return {
    title: content.metaTitle,
    description: content.description,
    alternates: { canonical: origin + supportPath(code), languages },
  };
}
