import { readFileSync, writeFileSync } from "node:fs";
const read = (p) => readFileSync(p, "utf8");
const { en } = JSON.parse(read("public/i18n/strings.json"));
const t = (k) => (en[k] ? `<span data-i18n="${k}">${en[k]}</span>` : k);
const academy = "https://formaacademy.us/";
const stripe = "https://donate.stripe.com/5kQ28q0THewy9TufVR6J201";
const link = (path, key, cls = "") =>
  `<a class="${cls}" href="${path}" ${path.startsWith("/") ? "data-lang-link" : ""}>${t(key)}${path.startsWith("https") ? " ↗" : ""}</a>`;
const brand = `<a class="brand" href="/" data-lang-link><svg width="44" height="42" viewBox="0 0 48 42" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="24" cy="12" r="6" fill="currentColor"/><path d="M24 3V0M14 6l-3-3M34 6l3-3M24 37Q18 26 3 25V14Q17 15 24 26Q31 15 45 14V25Q30 26 24 37V26M3 31Q15 32 21 39M45 31Q33 32 27 39"/></svg>Good Mind<br>Society</a>`;
const nav =
  link("/about/", "nav.about") +
  link("/projects/", "projects") +
  link(academy, "Forma Academy") +
  link("/blog/", "stories") +
  link("/get-involved/", "nav.get_involved");
const email =
  '<a href="mailto:pilgrimbird@gmail.com">pilgrimbird@gmail.com</a>';
const header = `<a class="skip" href="#main">${t("common.skip_to_content")}</a><header><div class="wrap bar">${brand}<nav id="menu">${nav}</nav><label class="language"><select data-language-select aria-label="Language"><option value="en">EN</option><option value="ko">한국어</option><option value="es">ES</option><option value="zh">中文</option></select></label>${link("/get-involved/#give", "nav.donate", "btn")}<button data-nav-toggle aria-expanded="false" aria-controls="menu" aria-label="Menu">☰</button></div></header>`;
const footer = `<footer><div class="wrap"><div class="bar">${brand}<div class="links">${nav}${link("/contact/", "nav.contact")}</div></div><div class="bar bottom">© 2026 Good Mind Society ${email}</div></div></footer>`;
function page(file, title, body) {
  writeFileSync(
    "public/" + file + ".html",
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title data-i18n="${title}">${en[title]}</title><meta name="description" content="${en.intro}"><link rel="stylesheet" href="/assets/css/main.css"><script defer src="/assets/js/main.js"></script></head><body>${header}<main id="main">${body}</main>${footer}${file === "index" ? read("scripts/identity.html") : ""}</body></html>`,
  );
}
const label = (k) => `<div class="label">${t(k)}</div>`;
const section = (content, cls = "", id = "") =>
  `<section class="${cls}" ${id ? 'id="' + id + '"' : ""}><div class="wrap">${content}</div></section>`;
const split = (a, b) =>
  `<div class="split"><div>${a}</div><div>${b}</div></div>`;
const head = (k, tag = "h2") => `<${tag}>${t(k)}</${tag}>`;
const p = (k) => head(k, "p");
const photo = (k) =>
  `<img loading="lazy" src="/assets/img/${k}-hero-media.jpg" alt="">`;
const hero = section(
  `${label("Good Mind Society")}<h1>${t("first")} <em>${t("last")}</em></h1>${p("lead")}<div class="actions">${link("#mission", "mission", "btn pale")}${link(academy, "academy", "underline")}</div>`,
  "hero",
);
const intro = section(
  split(
    label("who") + head("why"),
    p("intro") + link("/about/", "nav.about", "underline arrow"),
  ),
  "intro",
  "mission",
);
const history = (tag = "h2") =>
  section(
    head("journey", tag) +
      `<div class="timeline">${["origin", "Linkers 2.0", "Forma Academy"].map((name, i) => `<article><b>${i + 1}.0</b>${head(name, "h3")}${p(["one", "two", "three"][i])}</article>`).join("")}</div>`,
    "sage",
  );
const demo = `<div class="demo">${head("try", "h3")}<div>y = (x − h)² − 2</div><svg viewBox="0 0 360 180" aria-hidden="true"><defs><pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#dce6df"/></pattern></defs><rect width="360" height="180" fill="url(#grid)"/><path d="M0 90H360M180 0V180" stroke="#90a39a"/><g id="curve" transform="translate(210 150)"><path d="M-90 -270Q0 270 90 -270" fill="none" stroke="#246754" stroke-width="3"/><circle r="6" fill="#bd572b"/></g></svg><label>h = <output>1</output><input type="range" min="-3" max="3" value="1"></label>${p("slide")}<details><summary>${t("answer")}</summary>${p("explain")}</details></div>`;
const reading = `<div class="demo scripture">
${label("verse")}
<h3 lang="grc">Ἐν ἀρχῇ ἦν ὁ λόγος</h3>
${p("meaning")}
${[
  ["Ἐν ἀρχῇ", "begin"],
  ["ὁ λόγος", "word"],
]
  .map(
    ([greek, key]) =>
      `<details><summary><strong lang="grc">${greek}</strong> · ${t(key)}</summary>${p(key + "Note")}</details>`,
  )
  .join("")}
</div>`;
const developing = `<div class="demo developing">
<svg aria-hidden="true" viewBox="0 0 360 170" fill="none" stroke="currentColor">
<g stroke-dasharray="3 4"><path d="M50 94L108 43L180 86L250 39L307 86L237 135L180 86L112 132Z"/><path d="M108 43L112 132M250 39L237 135"/></g>
<circle cx="180" cy="86" r="33" fill="#d6e8ca"/><path d="M180 103C176 98 147 79 166 71Q174 68 180 77Q189 65 197 74Q205 84 180 103Z" fill="currentColor"/>
${[
  [50, 94],
  [108, 43],
  [250, 39],
  [307, 86],
  [237, 135],
  [112, 132],
]
  .map(
    ([x, y], i) =>
      `<circle cx="${x}" cy="${y}" r="8" fill="${i % 2 ? "#c8e4b6" : "#f4dbab"}"/>`,
  )
  .join("")}</svg>
<span class="status">${t("working")}</span></div>`;
const bookUrl = "https://thebookilove.org/";
const projects = [
  {
    id: "forma",
    offline: "saveCourse",
    name: "Linkers",
    summary: "connect",
    icon: '<path d="M24 31l-4 4a9 9 0 0 1-13-13l9-9a9 9 0 0 1 13 0M24 17l4-4a9 9 0 0 1 13 13l-9 9a9 9 0 0 1-13 0M16 32l16-16"/>',
    action: link("/linkers/", "journey", "underline arrow"),
    title: "Forma Academy",
    category: "Project 3.0 · 2026",
    story: "courses",
    cta: link(academy, "academy", "btn pale"),
    preview: demo,
  },
  {
    id: "book",
    offline: "saveBook",
    name: "The Book I Love",
    summary: "bible",
    icon: '<path d="M24 13Q14 6 4 10v28q10-4 20 3 10-7 20-3V10Q34 6 24 13v28M34 6v16l3-3 3 3V6z"/>',
    action: link(bookUrl, "readBible", "underline"),
    category: "study",
    story: "bookStory",
    cta: link(bookUrl, "readBible", "btn pale"),
    preview: reading,
  },
  {
    id: "minder",
    offline: "saveMinder",
    name: "Good Minder",
    summary: "mapIntro",
    icon: '<path d="M24 40C19 34 3 25 3 14C3 3 17 1 24 12C31 1 45 3 45 14C45 25 29 34 24 40Z"/><path d="M5 22h11l5-7 6 13 5-6h11"/>',
    action: '<span class="status">' + t("working") + "</span>",
    category: "working",
    story: "nextStory",
    cta: link("/contact/", "nav.contact", "btn pale"),
    preview: developing,
  },
];
const offlineNote = (key) =>
  `<div class="offline-note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 2v13m-6-6 6 6 6-6M3 15v6h18v-6"/></svg>${t(key)}</div>`;
const feature = ({ id, name, title, category, story, offline, cta, preview }) =>
  section(
    split(
      label(category) +
        head(title || name) +
        p(story) +
        offlineNote(offline) +
        cta,
      preview,
    ),
    "forest feature",
    id,
  );
const portfolio = (full = false) =>
  section(
    head("projects", full ? "h1" : "h2") +
      `<div class="offline-intro">${head("offlineTitle", "h3")}${p("offlineWhy")}</div>` +
      '<div class="timeline portfolio">' +
      projects
        .map(
          ({ id, name, summary, icon, action }) =>
            `<article><svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icon}</svg><h3><a href="#${id}">${name}</a></h3>${p(summary)}${action}</article>`,
        )
        .join("") +
      "</div>",
    "sage",
  ) + projects.map(feature).join("");
const values = section(split(head("values"), p("belief")), "values");
const posts = "<div data-blog-list></div>";
const join = section(
  split(
    head("together"),
    p("join") + link("/get-involved/", "nav.get_involved", "btn"),
  ),
  "sage",
);
page(
  "index",
  "site.name",
  hero + intro + portfolio() + values + section(head("stories") + posts) + join,
);
page(
  "about",
  "who",
  section(
    split(
      label("California · 2021") + head("who", "h1") + p("intro") + p("vision"),
      photo("home"),
    ),
  ) +
    section(
      `<div class="reading">${label("letter")}<blockquote>“${t("quote")}”</blockquote><details><summary>${t("letter")} · English</summary><div lang="en">${read("scripts/letter.html")}</div></details></div>`,
      "sage",
    ) +
    section(
      split(
        label("Linkers") + head("declaration"),
        p("connection") + link("/linkers/", "journey", "underline arrow"),
      ),
    ),
);
page("projects", "projects", portfolio(true) + join);
page(
  "linkers",
  "journey",
  history("h1") +
    feature(projects[0]) +
    section(
      split(
        label("Forma Academy") + head("launch"),
        p("progress") + link("/blog/", "stories", "underline arrow"),
      ),
    ) +
    join,
);
page(
  "get-involved",
  "nav.get_involved",
  section(
    split(
      label("nav.get_involved") +
        head("together", "h1") +
        p("join") +
        link("/contact/", "nav.contact", "btn"),
      photo("get-involved"),
    ),
  ) +
    section(
      split(head("giving"), p("gift") + link(stripe, "donate.cta", "btn pale")),
      "forest",
      "give",
    ),
);
page(
  "contact",
  "nav.contact",
  section(
    split(
      head("nav.contact", "h1") + email,
      `<p id="contact-success" role="status" hidden>${t("contact.form.success")}</p>` +
        read("scripts/form.html"),
    ),
  ),
);
page("blog/index", "stories", section(head("stories", "h1") + posts));
page(
  "blog/post",
  "stories",
  section(
    `<article class="reading" data-blog-post>${link("/blog/", "stories", "underline")}<h1 data-post-title></h1><small data-post-date></small><blockquote data-post-excerpt></blockquote><div data-post-body></div></article>`,
  ),
);
