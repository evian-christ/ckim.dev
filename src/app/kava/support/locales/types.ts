import type { DocumentSection } from "../../document";

export interface SupportContent {
  /** BCP 47 language tag used for the lang and hreflang attributes. */
  lang: string;
  /** Language name shown in the language switcher, in its own language. */
  label: string;
  metaTitle: string;
  description: string;
  heading: string;
  intro: string;
  sections: DocumentSection[];
  contactLabel: string;
  contactNote: string;
  permissionsLabel: string;
  permissionLinks: { google: string; microsoft: string; dropbox: string };
  languageLabel: string;
}
