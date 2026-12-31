import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentPage } from "../document";
import { homeContent } from "../home-content";
import { isLocalizedCode, localizedCodes, localizedMetadata } from "../locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedCodes.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  return isLocalizedCode(params.locale) ? localizedMetadata("home", params.locale, homeContent[params.locale]) : {};
}

export default function LocalizedKavaPage({ params }: { params: { locale: string } }) {
  if (!isLocalizedCode(params.locale)) notFound();
  return <DocumentPage page="home" code={params.locale} content={homeContent[params.locale]} />;
}
