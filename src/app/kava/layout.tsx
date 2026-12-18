import Link from "next/link";
import { HeaderNav } from "./header-nav";

export default function KavaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-black [&_a]:underline-offset-4 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-black">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-4 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <header className="flex flex-wrap items-center justify-between gap-5 py-7">
          <Link href="/kava/" className="text-xl font-semibold">Kava</Link>
          <HeaderNav />
        </header>
        <main id="content" className="py-8 sm:py-10">{children}</main>
        <footer className="flex flex-wrap justify-between gap-4 py-8 text-sm">
          <Link href="/" className="underline">© 2026 Chan Kim</Link>
          <a href="mailto:kavareader@gmail.com" className="break-all underline">kavareader@gmail.com</a>
        </footer>
      </div>
    </div>
  );
}
