import type { LocaleCode } from "../../locales";
import { cn } from "./cn";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { jp } from "./jp";
import { kr } from "./kr";
import { tw } from "./tw";
import type { PrivacyContent } from "./types";

export const privacyContent: Record<LocaleCode, PrivacyContent> = { en, kr, jp, cn, tw, de, es, fr };
