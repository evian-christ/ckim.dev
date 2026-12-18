import { localizedMetadata } from "../locales";
import { privacyContent } from "./locales";
import { PrivacyView } from "./privacy-view";

export const metadata = localizedMetadata("privacy", "en", privacyContent.en);

export default function PrivacyPage() {
  return <PrivacyView code="en" />;
}
