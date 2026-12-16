import Link from "next/link";
import type { ReactNode } from "react";

export default function PortfolioShell({ children, home = false }: {
  children: ReactNode;
  home?: boolean;
}) {
  const HeaderTitle = home ? "h1" : "p";

  return (
    <div className="mx-auto max-w-[36rem]">
      <header className="mb-20 sm:mb-24">
        <HeaderTitle className="text-lg">
          <Link href="/" className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2">
            Chan Kim
          </Link>
        </HeaderTitle>
        <p className="text-[color:var(--home-muted)]">Developer at Optima Arch</p>
      </header>
      {children}
    </div>
  );
}
