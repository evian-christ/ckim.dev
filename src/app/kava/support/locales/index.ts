import type { LocaleCode } from "../../locales";
import { cn } from "./cn";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { jp } from "./jp";
import { kr } from "./kr";
import { tw } from "./tw";
import type { SupportContent } from "./types";

export const supportContent: Record<LocaleCode, SupportContent> = { en, kr, jp, cn, tw, de, es, fr };
