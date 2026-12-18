import { supportMetadata } from "./locales";
import { SupportView } from "./support-view";

export const metadata = supportMetadata("en");

export default function SupportPage() {
  return <SupportView code="en" />;
}
