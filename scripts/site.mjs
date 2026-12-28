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
const project = section(
  split(
    label("Project 3.0 · 2026") +
      head("Forma Academy") +
      p("courses") +
      link(academy, "academy", "btn pale"),
    demo,
  ),
  "forest",
);
const portfolio = (full = false) => {
  const cards = [
    [
      "Linkers",
      "connect",
      '<path d="M24 31l-4 4a9 9 0 0 1-13-13l9-9a9 9 0 0 1 13 0M24 17l4-4a9 9 0 0 1 13 13l-9 9a9 9 0 0 1-13 0M16 32l16-16"/>',
      link("/linkers/", "journey", "underline arrow"),
    ],
    [
      "The Book I Love",
      "bible",
      '<path d="M24 13Q14 6 4 10v28q10-4 20 3 10-7 20-3V10Q34 6 24 13v28M34 6v16l3-3 3 3V6z"/>',
      link("https://thebookilove.org/", "readBible", "underline"),
    ],
    [
      "Good Mind Map",
      "mapIntro",
      '<path d="M3 12l14-6 14 6 14-6v30l-14 6-14-6-14 6zM17 6v30m14-24v30"/><circle cx="24" cy="23" r="3"/>',
      '<span class="status">' + t("working") + "</span>",
    ],
  ];
  return section(
    head("projects", full ? "h1" : "h2") +
      '<div class="timeline portfolio">' +
      cards
        .map(
          ([name, desc, art, action]) =>
            `<article><svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${art}</svg>${head(name, "h3")}${p(desc)}${action}</article>`,
        )
        .join("") +
      "</div>",
    "sage",
  );
};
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
  hero +
    intro +
    portfolio() +
    project +
    values +
    section(head("stories") + posts) +
    join,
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
page("projects", "projects", portfolio(true) + project + join);
page(
  "linkers",
  "journey",
  history("h1") +
    project +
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
