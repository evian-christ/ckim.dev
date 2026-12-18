import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocalizedCode, localizedCodes, localizedMetadata } from "../../locales";
import { supportContent } from "../locales";
import { SupportView } from "../support-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedCodes.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return isLocalizedCode(params.locale) ? localizedMetadata("support", params.locale, supportContent[params.locale]) : {};
}

export default function LocalizedSupportPage({ params }: { params: { locale: string } }) {
  if (!isLocalizedCode(params.locale)) notFound();
  return <SupportView code={params.locale} />;
}
