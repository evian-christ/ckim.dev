import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import "./kava.css";
import { localeCodes, locales, localizedPath, type LocaleCode, type LocalizedPage } from "./locales";

/** A paragraph, a list, or lists side by side under their names. "@" is the mail address. */
export type Block = string | string[] | Record<string, string[]>;

export interface DocumentSection {
  title: string;
  body: Block[];
}

export interface DocumentContent {
  metaTitle: string;
  description: string;
  /** "|" is where the big heading breaks. */
  heading: string;
  /** A sentence under the big heading. */
  lead?: string;
  facts?: string[];
  short?: { title: string; items: string[] };
  sections: DocumentSection[];
}

const mail = "kavareader@gmail.com";

/** Addresses the texts link to by name, so that every language leads to the same place. */
const links: Record<string, string> = {
  googleAccess: "https://myaccount.google.com/connections",
  microsoftAccess: "https://account.live.com/consent/Manage",
  dropboxAccess: "https://www.dropbox.com/account/connected_apps",
  googleUserData: "https://developers.google.com/terms/api-services-user-data-policy",
  googlePrivacy: "https://policies.google.com/privacy",
  microsoftPrivacy: "https://privacy.microsoft.com/privacystatement",
  dropboxPrivacy: "https://www.dropbox.com/privacy",
};

/** In the texts, *this* is strong and [this](name) is a link: to the support page, the privacy policy or one of the addresses above. */
function inline(text: string, code: LocaleCode): ReactNode {
  let line = text.replace(/ › /g, "\u00a0› ");
  // French puts a space before these signs that must not break.
  if (code === "fr") line = line.replace(/ ([?!;])/g, "\u202f$1").replace(/ ([:»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
  return line.split(/(\*[^*]+\*|\[[^\]]+\]\(\w+\))/).map((part, index) => {
    if (part.startsWith("*")) return <strong key={index}>{part.slice(1, -1)}</strong>;
    const link = /^\[(.+)\]\((\w+)\)$/.exec(part);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    const [, label, name] = link;
    if (name === "support" || name === "privacy") return <Link key={index} href={localizedPath(name, code)}>{label}</Link>;
    if (!links[name]) throw new Error(`No address for the link ${name}`);
    return <a key={index} href={links[name]}>{label}</a>;
  });
}

function List({ items, code, className }: { items: string[]; code: LocaleCode; className?: string }) {
  return <ul className={className}>{items.map((item) => <li key={item}>{inline(item, code)}</li>)}</ul>;
}

function BlockView({ block, code }: { block: Block; code: LocaleCode }) {
  if (block === "@") return <p className="mail"><a href={`mailto:${mail}?subject=Kava`}>{mail}</a></p>;
  if (typeof block === "string") return <p>{inline(block, code)}</p>;
  if (Array.isArray(block)) return <List items={block} code={code} />;
  return (
    <div className="columns">
      {Object.entries(block).map(([name, items]) => (
        <div key={name}>
          <h3>{name}</h3>
          <List items={items} code={code} />
        </div>
      ))}
    </div>
  );
}

/** The K of the app icon. */
function Mark() {
  return (
    <svg className="mark" viewBox="283 212 478 587" aria-hidden="true">
      <defs>
        <linearGradient id="kava-mark" x1="0" y1="0" x2="0.25" y2="1">
          <stop stopColor="#c6c5d1" />
          <stop offset="1" stopColor="#83848f" />
        </linearGradient>
      </defs>
      <path fill="url(#kava-mark)" d="M283 296C283 246 314 212 367 212C420 212 450 246 450 296V434L459 435L579 266C604 232 630 213 664 213C712 213 746 248 746 293C746 328 728 357 697 382L564 489V506C690 510 761 582 761 712C761 768 728 799 676 799C622 799 591 768 591 712C591 636 560 593 490 593H450V718C450 766 417 798 367 798C314 798 283 766 283 718Z" />
    </svg>
  );
}

/** The introduction, the support page or the privacy policy in one language. */
export function DocumentPage({ page, code, content }: { page: LocalizedPage; code: LocaleCode; content: DocumentContent }) {
  const { lang, languageLabel, nav } = locales[code];
  const heading = content.heading.split("|");
  const isLong = heading.some((line) => line.length > 9 || /[\u3040-\u30ff]{5}/.test(line));
  return (
    <div className="kava" lang={lang}>
      <nav aria-label="Kava">
        <Link href={localizedPath("home", code)} className="brand" aria-current={page === "home" ? "page" : undefined}>Kava</Link>
        {(["support", "privacy"] as const).map((other) => (
          <Link key={other} href={localizedPath(other, code)} aria-current={other === page ? "page" : undefined}>{nav[other]}</Link>
        ))}
      </nav>

      <header className={isLong ? "long" : undefined}>
        <h1>{heading.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>)}</h1>
        <Mark />
        {content.lead && <p className="lead">{inline(content.lead, code)}</p>}
        {content.facts && <p>{content.facts.map((fact, index) => <Fragment key={fact}>{index > 0 && <br />}{inline(fact, code)}</Fragment>)}</p>}
      </header>

      <main>
        {content.short && (
          <section>
            <h2>{content.short.title}</h2>
            <div><List items={content.short.items} code={code} className="short" /></div>
          </section>
        )}
        {content.sections.map(({ title, body }) => (
          <section key={title}>
            <h2>{inline(title, code)}</h2>
            <div>{body.map((block, index) => <BlockView key={index} block={block} code={code} />)}</div>
          </section>
        ))}
      </main>

      <footer>
        <nav aria-label={languageLabel}>
          {localeCodes.map((other) => (
            <Link key={other} href={localizedPath(page, other)} lang={locales[other].lang} hrefLang={locales[other].lang} aria-current={other === code ? "page" : undefined}>
              {locales[other].label}
            </Link>
          ))}
        </nav>
        <p>© 2026 <Link href="/">Chan Kim</Link></p>
      </footer>
    </div>
  );
}
