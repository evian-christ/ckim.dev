import { DocumentPage } from "./document";
import { homeContent } from "./home-content";
import { localizedMetadata } from "./locales";

export const metadata = localizedMetadata("home", "en", homeContent.en);

export default function KavaPage() {
  return <DocumentPage page="home" code="en" content={homeContent.en} />;
}
