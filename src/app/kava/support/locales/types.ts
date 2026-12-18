import type { DocumentSection } from "../../document";

export interface SupportContent {
  metaTitle: string;
  description: string;
  heading: string;
  intro: string;
  sections: DocumentSection[];
  contactLabel: string;
  contactNote: string;
  permissionsLabel: string;
  permissionLinks: { google: string; microsoft: string; dropbox: string };
}
