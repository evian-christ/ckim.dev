import type { Metadata } from "next";
import Link from "next/link";
import PortfolioShell from "../portfolio-shell";
import { projects } from "./projects/projects";

export const metadata: Metadata = {
  title: "Chan Kim",
  description: "Developer at Optima Arch. Apps, games, and writing by Chan Kim.",
};

const links = [
  { label: "GitHub", href: "https://github.com/evian-christ" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chankim97" },
  { label: "Email", href: "mailto:chankim97@outlook.com" },
];

export default function Home() {
  return (
    <PortfolioShell home>
      <section aria-labelledby="projects" className="mb-20 sm:mb-24">
        <h2 id="projects" className="mb-4 text-lg">Projects</h2>
        <ul className="-mx-3 space-y-3">
          {projects.map(({ title, description, slug }) => (
            <li key={slug}>
              <Link
                href={`/projects/${slug}/`}
                className="block rounded-md px-3 py-2 hover:bg-[var(--home-hover)] focus-visible:bg-[var(--home-hover)] focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="block">
                  {title}
                </span>
                <span className="block text-[color:var(--home-muted)]">
                  {description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="posts">
        <h2 id="posts" className="mb-5 text-lg">Posts</h2>
        <p className="text-[color:var(--home-muted)]">No posts yet.</p>
      </section>
      <footer className="mt-20 sm:mt-24">
        <nav aria-label="Profile and contact links" className="flex flex-wrap gap-x-8">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center text-[color:var(--home-muted)] underline-offset-4 hover:text-[color:var(--home-text)] hover:underline focus-visible:outline-2"
            >
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </PortfolioShell>
  );
}
