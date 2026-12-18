import { localizedMetadata } from "../locales";
import { supportContent } from "./locales";
import { SupportView } from "./support-view";

export const metadata = localizedMetadata("support", "en", supportContent.en);

export default function SupportPage() {
  return <SupportView code="en" />;
}
