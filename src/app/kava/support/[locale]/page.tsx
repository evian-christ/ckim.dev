import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocalizedSupportCode, localizedSupportCodes, supportMetadata } from "../locales";
import { SupportView } from "../support-view";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedSupportCodes.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return isLocalizedSupportCode(params.locale) ? supportMetadata(params.locale) : {};
}

export default function LocalizedSupportPage({ params }: { params: { locale: string } }) {
  if (!isLocalizedSupportCode(params.locale)) notFound();
  return <SupportView code={params.locale} />;
}
