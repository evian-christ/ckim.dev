import { Rubik } from "next/font/google";
import type { ReactNode } from "react";
import HomeTheme from "../home-theme";

const rubik = Rubik({
  subsets: ["latin"],
  display: "swap",
});

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return <HomeTheme className={rubik.className}>{children}</HomeTheme>;
}
