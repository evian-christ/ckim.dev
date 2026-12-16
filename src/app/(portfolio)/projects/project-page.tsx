import PortfolioShell from "../../portfolio-shell";

export default function ProjectPage({ title, description }: {
  title: string;
  description: string;
}) {
  return (
    <PortfolioShell>
      <article>
        <h1 className="text-lg">{title}</h1>
        <p className="text-[color:var(--home-muted)]">{description}</p>
      </article>
    </PortfolioShell>
  );
}
