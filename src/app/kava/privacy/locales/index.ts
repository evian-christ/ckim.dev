import type { LocaleCode } from "../../locales";
import { cn } from "./cn";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { jp } from "./jp";
import { kr } from "./kr";
import { tw } from "./tw";
import type { DocumentContent } from "../../document";

export const privacyContent: Record<LocaleCode, DocumentContent> = { en, kr, jp, cn, tw, de, es, fr };
