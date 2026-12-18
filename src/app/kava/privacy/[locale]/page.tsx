import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocalizedCode, localizedCodes, localizedMetadata } from "../../locales";
import { privacyContent } from "../locales";
import { PrivacyView } from "../privacy-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedCodes.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return isLocalizedCode(params.locale) ? localizedMetadata("privacy", params.locale, privacyContent[params.locale]) : {};
}

export default function LocalizedPrivacyPage({ params }: { params: { locale: string } }) {
  if (!isLocalizedCode(params.locale)) notFound();
  return <PrivacyView code={params.locale} />;
}
