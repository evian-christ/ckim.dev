// Writes the Monu support and privacy pages in every language to public/monir. Run it with `npm run monu` and commit what it writes.
// English stays at /monir/main and /monir/privacy, where the app and the App Store link to. The others are at /monir/kr/main and so on.
import { mkdirSync, writeFileSync } from "node:fs";
import { mail, text } from "./text.mjs";

const out = new URL("../../public/monir/", import.meta.url), site = "https://ckim.dev/monir/";
const codes = Object.keys(text), folder = code => code === "en" ? "" : code + "/";

/** In the texts, *this* is strong, {this} stays on one line and [this] leads to the privacy policy. */
const html = (words, lang) => {
  let line = words.replaceAll("&", "&amp;").replaceAll(" › ", "&nbsp;› ")
    .replace(/\*(.+?)\*/g, "<strong>$1</strong>").replace(/\{(.+?)\}/g, '<span class="whole">$1</span>').replace(/\[(.+?)\]/g, '<a href="privacy">$1</a>');
  // French puts a space before these signs that must not break.
  if (lang === "fr") line = line.replace(/ ([?!])/g, "\u202f$1").replace(/ ([:»])/g, "\u00a0$1").replaceAll("« ", "«\u00a0");
  return line;
};

const list = (items, lang, space, name = "") => `${space}<ul${name}>\n${items.map(item => `${space}  <li>${html(item, lang)}</li>\n`).join("")}${space}</ul>`;

const block = (part, lang) => {
  if (part === "@") return `        <p class="mail"><a href="mailto:${mail}">${mail}</a></p>`;
  if (typeof part === "string") return `        <p>${html(part, lang)}</p>`;
  return `        <div class="plans">\n${Object.entries(part).map(([name, items]) => `          <div>\n            <h3>${name}</h3>\n${list(items, lang, "            ")}\n          </div>\n`).join("")}        </div>`;
};

const section = (title, body, lang) => `    <section>\n      <h2>${html(title, lang)}</h2>\n      <div>\n${body}\n      </div>\n    </section>\n`;

// The App Store and Monu 2 link to the English address, so that page leads to the language of the phone.
// Whoever comes from another of these pages has chosen English, and Monu adds #en when it is set to English.
const detect = page => `  <script>
    if (location.hash !== "#en" && !document.referrer.startsWith(location.origin + "/monir/")) for (const l of navigator.languages || [navigator.language]) {
      const code = /^zh/i.test(l) ? (!/hans/i.test(l) && /hant|tw|hk|mo/i.test(l) ? "tw" : "cn") : { en: "en", ko: "kr", ja: "jp", fr: "fr", de: "de", es: "es" }[l.slice(0, 2).toLowerCase()];
      if (!code) continue;
      if (code !== "en") location.replace(code + "/${page}");
      break;
    }
  </script>
`;

function write(code, page) {
  const { lang, language, nav } = text[code], content = text[code][page], up = code === "en" ? "" : "../";
  const long = !/^.{1,8}(\|.{1,7})?$/.test(content.heading) || /[\u3040-\u30ff]{5}/.test(content.heading);
  const links = codes.map(other => `    <a href="${up}${folder(other)}${page}" lang="${text[other].lang}" hreflang="${text[other].lang}"${other === code ? ' aria-current="page"' : ""}>${text[other].label}</a>\n`).join("");
  const short = content.short ? [section(content.short[0], list(content.short.slice(1), lang, "        ", ' class="short"'), lang)] : [];
  writeFileSync(new URL(`${folder(code)}${page}.html`, out), `<!DOCTYPE html>
<!-- Written by scripts/monu/build.mjs. Change the words in scripts/monu/text.mjs. -->
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
${code === "en" ? detect(page) : ""}  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${content.title}</title>
  <meta name="description" content="${content.description}" />
  <link rel="canonical" href="${site}${folder(code)}${page}" />
${codes.map(other => `  <link rel="alternate" hreflang="${text[other].lang}" href="${site}${folder(other)}${page}" />\n`).join("")}  <link rel="alternate" hreflang="x-default" href="${site}${page}" />
  <link rel="icon" href="${up}bars.svg" type="image/svg+xml" />
  <link rel="preload" href="${up}nunito.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${up}monu.css" />
</head>
<body>
  <nav aria-label="Monu">
    <b>Monu</b>
${["main", "privacy"].map(other => `    <a href="${other}"${other === page ? ' aria-current="page"' : ""}>${nav[other]}</a>\n`).join("")}  </nav>

  <header${long ? ' class="long"' : ""}>
    <h1>${content.heading.replace("|", "<br />")}</h1>
    <img src="${up}bars.svg" alt="" width="176" height="187" />
${content.facts ? `    <p>${content.facts.map(fact => html(fact, lang)).join("<br />")}</p>\n` : ""}  </header>

  <main>
${[...short, ...content.sections.map(([title, ...parts]) => section(title, parts.map(part => block(part, lang)).join("\n"), lang))].join("\n")}  </main>

  <footer>
    <nav aria-label="${language}">
${links.replace(/^ {4}/gm, "      ")}    </nav>
    <p>© 2025 Chan Kim</p>
  </footer>
</body>
</html>
`);
}

/** What a page is made of, without its words. Every language has to have the same. */
const shape = part => typeof part === "string" ? part.replace(/[^*@[\]{}›]/g, "").replace(/\{\}/g, "") : Array.isArray(part) ? part.map(shape) : Object.values(part).map(shape);
for (const code of codes) for (const page of ["main", "privacy"]) {
  const { sections, short = [], facts = [] } = text[code][page], english = text.en[page];
  if (JSON.stringify(shape([sections, short, facts])) !== JSON.stringify(shape([english.sections, english.short ?? [], english.facts ?? []]))) throw new Error(`${code} ${page} does not have the parts of the English page`);
  mkdirSync(new URL(folder(code), out), { recursive: true });
  write(code, page);
}
console.log(`${codes.length * 2} pages`);
