(() => {
  "use strict";

  const supportedLanguages = ["en", "ko", "es", "zh"];
  const defaultLanguage = "en";
  const localizedRoutes = new Set([
    "/", "/about/", "/linkers/", "/contact/", "/get-involved/",
    "/blog/", "/blog/post/", "/policies/", "/form-received/",
  ]);
  const translatedAttributes = new Set(["aria-label", "placeholder", "title"]);
  const slugPattern = /^[\p{L}\p{N}][\p{L}\p{M}\p{N}_-]{0,159}$/u;
  let language = defaultLanguage;
  let strings;

  const readLanguage = () => {
    const pathLanguage = window.location.pathname.split("/")[1];
    if (supportedLanguages.includes(pathLanguage)) return pathLanguage;
    try {
      const saved = localStorage.getItem("gms_lang");
      if (supportedLanguages.includes(saved)) return saved;
    } catch {
      // Storage can be disabled by the browser.
    }
    return defaultLanguage;
  };

  const saveLanguage = () => {
    try {
      localStorage.setItem("gms_lang", language);
    } catch {
      // Language-prefixed routes still work without storage.
    }
  };

  const fetchJSON = async (path) => {
    const response = await fetch(path, { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
    return response.json();
  };

  const t = (key, lang = language, fallback = key) => {
    for (const candidate of [lang, defaultLanguage]) {
      const dictionary = strings?.[candidate];
      if (dictionary && Object.hasOwn(dictionary, key) && typeof dictionary[key] === "string") {
        return dictionary[key];
      }
    }
    return fallback;
  };

  const canonicalRoute = (pathname) => {
    const path = pathname.replace(/^\/(en|ko|es|zh)(?=\/|$)/, "") || "/";
    const route = path.replace(/(?:\/index)?\.html$/, "").replace(/\/+$/, "") + "/";
    return localizedRoutes.has(route) ? route : null;
  };

  const withLang = (href, langOverride = language) => {
    if (typeof href !== "string" || /[\u0000-\u001f\u007f\\]/.test(href)) return null;
    const value = href.trim();
    if (value.startsWith("//")) return null;
    if (value.startsWith("#")) return value;

    let url;
    try {
      url = new URL(value, window.location.origin);
    } catch {
      return null;
    }
    if (url.username || url.password) return null;
    if (["mailto:", "tel:", "sms:"].includes(url.protocol)) return url.href;
    if (url.protocol === "https:" && url.origin !== window.location.origin) return url.href;
    if (url.origin !== window.location.origin || !["https:", "http:"].includes(url.protocol)) return null;

    const route = canonicalRoute(url.pathname);
    const lang = supportedLanguages.includes(langOverride) ? langOverride : defaultLanguage;
    return `${route ? `/${lang}${route}` : url.pathname}${url.search}${url.hash}`;
  };

  const forwardIdentityCallback = () => {
    const { pathname, hash } = window.location;
    if (canonicalRoute(pathname) !== "/" || !hash) return false;
    const params = new URLSearchParams(hash.slice(1));
    const tokenKeys = ["confirmation_token", "invite_token", "recovery_token", "email_change_token"];
    if (!tokenKeys.some((key) => params.get(key)) && !params.get("access_token")) return false;
    window.location.replace(`/admin/${hash}`);
    return true;
  };

  const applyTranslations = () => {
    if (!strings) return;
    document.documentElement.lang = language === "zh" ? "zh-Hans" : language;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      const translated = t(key, language, null);
      if (translated === null) return;
      const attributes = node.dataset.i18nAttr;
      if (attributes === undefined) {
        node.textContent = translated;
        return;
      }
      for (const attribute of attributes.split("|").map((value) => value.trim())) {
        if (translatedAttributes.has(attribute)) node.setAttribute(attribute, translated);
      }
    });
  };

  const initLanguageLinks = () => {
    document.querySelectorAll("a[data-lang-link]").forEach((link) => {
      const href = withLang(link.getAttribute("href"));
      if (href === null) link.removeAttribute("href");
      else link.setAttribute("href", href);
    });

    const select = document.querySelector("[data-language-select]");
    if (!select) return;
    select.value = language;
    select.addEventListener("change", () => {
      if (!supportedLanguages.includes(select.value)) return;
      const route = canonicalRoute(window.location.pathname) || "/";
      window.location.assign(withLang(`${route}${window.location.search}${window.location.hash}`, select.value));
    });
  };

  const initMobileNav = () => {
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = toggle && document.getElementById(toggle.getAttribute("aria-controls"));
    if (!nav) return;

    nav.classList.add("is-enhanced");
    toggle.hidden = false;
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
      setOpen(false);
      toggle.focus();
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  };

  const initReveal = (root = document) => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = root.querySelectorAll(".reveal:not(.will-reveal)");
    if (!nodes.length) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08 });
    nodes.forEach((node) => {
      node.classList.add("will-reveal");
      observer.observe(node);
    });
  };

  const getLocalizedValue = (value) => {
    if (typeof value === "string") return value;
    const candidates = [value?.[language], value?.[defaultLanguage], ...Object.values(value ?? {})];
    return candidates.find((candidate) => typeof candidate === "string" && candidate) ?? "";
  };

  const renderSafeParagraphs = (container, text) => {
    if (!container) return;
    const chunks = text.replace(/\r\n/g, "\n").split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
    container.replaceChildren(...chunks.map((chunk) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = chunk;
      return paragraph;
    }));
  };

  const validSlug = (value) => typeof value === "string" && slugPattern.test(value);

  const loadBlogIndex = async () => {
    const payload = await fetchJSON("/blog/index.json");
    const posts = Array.isArray(payload) ? payload : payload?.posts;
    if (!Array.isArray(posts)) throw new Error("Invalid blog index");
    return posts.filter((post) => validSlug(post?.slug));
  };

  const blogMessage = (key, fallback) => t(key, language, fallback);

  const initBlogIndex = async (list) => {
    try {
      const posts = await loadBlogIndex();
      if (!posts.length) {
        list.textContent = blogMessage("blog.empty", "No posts yet. Please check back soon.");
        return;
      }
      list.replaceChildren(...posts.map((post) => {
        const item = document.createElement("article");
        item.className = "card reveal";

        const title = document.createElement("h3");
        title.textContent = getLocalizedValue(post.title);
        const date = document.createElement("p");
        date.className = "form-note";
        date.textContent = typeof post.date === "string" ? post.date : "";
        const excerpt = document.createElement("p");
        excerpt.textContent = getLocalizedValue(post.excerpt);
        const link = document.createElement("a");
        link.className = "btn btn-secondary";
        link.textContent = blogMessage("blog.read_more", "Read more");
        link.href = withLang(`/blog/post/?${new URLSearchParams({ slug: post.slug })}`);
        item.append(title, date, excerpt, link);
        return item;
      }));
      initReveal(list);
    } catch {
      list.textContent = blogMessage("blog.unavailable", "The blog is temporarily unavailable. Please try again later.");
    }
  };

  const initBlogPost = async (root) => {
    const slugs = new URLSearchParams(window.location.search).getAll("slug");
    const title = root.querySelector("[data-post-title]");
    const notFound = () => {
      title.textContent = blogMessage("blog.post.not_found", "Sorry, we could not find that post.");
    };
    if (slugs.length !== 1 || !validSlug(slugs[0])) {
      notFound();
      return;
    }

    try {
      const posts = await loadBlogIndex();
      const post = posts.find((entry) => entry.slug === slugs[0]);
      if (!post) {
        notFound();
        return;
      }
      const localizedTitle = getLocalizedValue(post.title);
      title.textContent = localizedTitle;
      root.querySelector("[data-post-date]").textContent = typeof post.date === "string" ? post.date : "";
      root.querySelector("[data-post-excerpt]").textContent = getLocalizedValue(post.excerpt);
      renderSafeParagraphs(root.querySelector("[data-post-body]"), getLocalizedValue(post.body));
      document.title = `${localizedTitle} | ${t("site.name", language, "Good Mind Society")}`;
    } catch {
      title.textContent = blogMessage("blog.unavailable", "The blog is temporarily unavailable. Please try again later.");
    }
  };

  const init = async () => {
    if (forwardIdentityCallback()) return;
    language = readLanguage();
    saveLanguage();
    window.gms = { get lang() { return language; }, t, withLang };

    initLanguageLinks();
    initMobileNav();
    initReveal();
    try {
      strings = await fetchJSON("/i18n/strings.json");
      applyTranslations();
    } catch {
      // The original English HTML remains visible and links still work.
    }

    const list = document.querySelector("[data-blog-list]");
    const post = document.querySelector("[data-blog-post]");
    if (list) await initBlogIndex(list);
    if (post) await initBlogPost(post);
  };

  document.addEventListener("DOMContentLoaded", init);
})();
