import type { DocumentSection } from "../../document";

export interface PrivacyContent {
  metaTitle: string;
  description: string;
  heading: string;
  effectiveDateLabel: string;
  intro: string;
  sections: DocumentSection[];
  referencesLabel: string;
  referenceLinks: { googleUserData: string; google: string; microsoft: string; dropbox: string };
}
