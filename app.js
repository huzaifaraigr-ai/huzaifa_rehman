/* Is file ko badalne ki zaroorat nahi. Sab kuch data.js mein hai. */
(function () {
  "use strict";

  const D = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const onFile = location.protocol === "file:";
  const isLocal = onFile || ["localhost", "127.0.0.1"].includes(location.hostname);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Chota helper: h("p", {class: "x"}, "text", child) */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false || v === "") continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    el.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false && k !== ""));
    return el;
  }

  /* ---------- data.js mein ghalti ho to saaf message ---------- */
  if (!D) {
    const f = window.DATA_FAULT;
    const where = f && f.lineno ? " Line " + f.lineno + " ya us se pehli line dekho: " + f.message : "";
    document.body.prepend(h("p", { class: "fault", role: "alert" },
      "data.js mein typing ki ghalti hai, is liye site nahi khul rahi. Aksar comma , ya quote \" reh jata hai." + where));
    return;
  }

  const list = (v) => (Array.isArray(v) ? v.filter(Boolean) : []);
  const S = Object.assign(
    { games: "Games", videos: "Videos", screenshots: "Screenshots", models: "3D Models", contact: "Contact" },
    D.sections);
  const games = list(D.games);
  const videos = list(D.videos);
  const shots = list(D.screenshots).map((s) => (typeof s === "string" ? { image: s } : s));
  const models = list(D.models);

  /* ---------- Chote hisse ---------- */
  function img(src, alt, eager) {
    const el = h("img", { alt: alt || "", loading: eager ? null : "lazy", decoding: "async" });
    el.addEventListener("error", () => {
      el.replaceWith(h("span", { class: "missing" },
        isLocal ? "Tasveer nahi mili: " + (src || "(khali)") : alt || "Image"));
    }, { once: true });
    el.src = src || "about:blank";
    return el;
  }

  const ribbon = (item) => item.sample && h("span", { class: "ribbon" }, "Sample");

  function linkButtons(links, cls) {
    return list(links).map((l) => {
      if (!l.url) return isLocal && h("span", { class: "btn todo", title: "data.js mein url likho" }, l.text + ": link baqi");
      const web = /^https?:/i.test(l.url);
      return h("a", { class: "btn " + cls, href: l.url, target: web && "_blank", rel: web && "noopener" }, l.text);
    });
  }

  /* ---------- Video: YouTube ya mp4 ---------- */
  function youtubeId(url) {
    const m = String(url).match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
    return m && m[1];
  }

  function player(url, title, autoplay) {
    const id = youtubeId(url);
    if (!id) return h("video", { src: url, controls: true, playsinline: true, autoplay: autoplay, preload: "metadata" });
    const outside = h("a", { class: "btn light", href: url, target: "_blank", rel: "noopener" }, "Open on YouTube");
    // YouTube file:// se khuli hui site par nahi chalta, is liye wahan sirf link
    if (onFile) return h("div", { class: "yt-off" }, img(ytThumb(id), title), outside);
    return h("div", { class: "yt" },
      h("iframe", {
        class: /\/shorts\//.test(url) ? "tall" : null,
        src: "https://www.youtube-nocookie.com/embed/" + id + (autoplay ? "?autoplay=1" : ""),
        title: title, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
        referrerpolicy: "strict-origin-when-cross-origin",
      }), outside);
  }

  const ytThumb = (id) => "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";

  function videoThumb(v) {
    const id = youtubeId(v.video);
    if (v.cover) return img(v.cover, "");
    if (id) return img(ytThumb(id), "");
    return h("video", { src: v.video + "#t=0.5", preload: "metadata", muted: true, playsinline: true, tabindex: "-1", "aria-hidden": "true" });
  }

  /* ---------- Popup ---------- */
  const detail = $("detail");
  const viewer = $("viewer");
  const slug = (t) => String(t || "").toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

  function setHash(hash) {
    try { history.replaceState(null, "", hash || location.pathname + location.search); } catch (e) { /* file:// */ }
  }

  for (const d of [detail, viewer]) {
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => {
      d.replaceChildren();                       // video band ho jaye
      if (d === detail) setHash("");
      document.documentElement.classList.toggle("locked", detail.open || viewer.open);
    });
  }

  function show(d, ...kids) {
    d.replaceChildren(...kids);
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    document.documentElement.classList.add("locked");
  }

  const closeBtn = (d) => h("button", { class: "close", type: "button", "aria-label": "Close", onclick: () => d.close() }, "×");

  function openItem(kind, item) {
    const pics = list(item.images);
    const all = pics.map((src, i) => ({ image: src, caption: item.title + " " + (i + 1) }));
    const skId = String(item.sketchfab || "").match(/([0-9a-f]{32})/i);
    const facts = [["Role", item.role], ["Tools", item.tools], ["Platform", item.platform], ["Year", item.year]].filter((f) => f[1]);
    show(detail,
      closeBtn(detail),
      h("div", { class: "sheet" },
        h("div", { class: "sheet-media" },
          skId && h("iframe", { src: "https://sketchfab.com/models/" + skId[1] + "/embed", title: item.title + " 3D view", allow: "autoplay; fullscreen; xr-spatial-tracking" }),
          item.video && player(item.video, item.title, false),
          pics.length > 0 && h("div", { class: pics.length > 1 ? "strip" : "strip one", tabindex: pics.length > 1 ? "0" : null, "aria-label": pics.length > 1 ? "Screenshots" : null, role: pics.length > 1 ? "group" : null },
            pics.map((src, i) => h("button", { type: "button", "aria-label": "Open image " + (i + 1), onclick: () => openViewer(all, i) }, img(src, all[i].caption, true)))),
          !skId && !item.video && !pics.length && item.cover && img(item.cover, item.title, true)),
        h("div", { class: "sheet-text" },
          ribbon(item),
          h("h2", { id: "detail-title" }, item.title || "Untitled"),
          item.tagline && h("p", { class: "tag" }, item.tagline),
          h("div", { class: "row" }, linkButtons(item.links, "go")),
          String(item.description || "").split(/\n\s*\n/).filter(Boolean).map((p) => h("p", {}, p)),
          facts.length > 0 && h("dl", {}, facts.map(([k, v]) => h("div", {}, h("dt", {}, k), h("dd", {}, v)))))));
    setHash("#" + kind + "/" + slug(item.title));
  }

  function openVideo(v) {
    show(detail, closeBtn(detail),
      h("div", { class: "cinema" }, player(v.video, v.title, true), h("h2", { id: "detail-title" }, v.title || "Video")));
    setHash("#videos/" + slug(v.title));
  }

  function openViewer(items, start) {
    let at = start;
    const stage = h("div", { class: "stage" });
    const cap = h("p", { class: "cap", "aria-live": "polite" });
    const go = (step) => {
      at = (at + step + items.length) % items.length;
      stage.replaceChildren(img(items[at].image, items[at].caption || "Screenshot " + (at + 1), true));
      cap.textContent = [items[at].caption, items.length > 1 ? at + 1 + " of " + items.length : ""].filter(Boolean).join("  ·  ");
    };
    const many = items.length > 1;
    let x0 = null;
    stage.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
    stage.addEventListener("pointerup", (e) => {
      const dx = x0 === null ? 0 : e.clientX - x0;
      x0 = null;
      if (many && Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      else if (e.target === stage) viewer.close();
    });
    viewer.onkeydown = (e) => {
      if (!many) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    go(0);
    show(viewer, closeBtn(viewer), stage, cap,
      many && h("button", { class: "arrow prev", type: "button", "aria-label": "Previous", onclick: () => go(-1) }, "‹"),
      many && h("button", { class: "arrow next", type: "button", "aria-label": "Next", onclick: () => go(1) }, "›"));
  }

  detail.addEventListener("load", (e) => {
    const b = e.target.closest && e.target.closest(".strip button");
    if (b && e.target.naturalWidth > e.target.naturalHeight) b.classList.add("wide");
  }, true);

  /* ---------- Sections ---------- */
  function card(kind, item) {
    return h("li", {}, h("button", { class: "card", type: "button", onclick: () => openItem(kind, item) },
      h("span", { class: "pic" }, img(item.cover || list(item.images)[0], ""), ribbon(item)),
      h("span", { class: "card-text" },
        h("strong", {}, item.title || "Untitled"),
        item.tagline && h("span", {}, item.tagline))));
  }

  const made = {
    games: games.length && h("ul", { class: "cards" }, games.map((g) => card("games", g))),
    videos: videos.length && h("ul", { class: "vids" }, videos.map((v) =>
      h("li", {}, h("button", { class: "vid", type: "button", onclick: () => openVideo(v) },
        h("span", { class: "pic" }, videoThumb(v), h("span", { class: "play", "aria-hidden": "true" }), ribbon(v)),
        h("strong", {}, v.title || "Video"))))),
    screenshots: shots.length && h("ul", { class: "wall" }, shots.map((s, i) =>
      h("li", {}, h("button", { type: "button", "aria-label": "Open " + (s.caption || "screenshot " + (i + 1)), onclick: () => openViewer(shots, i) },
        img(s.image, s.caption), ribbon(s))))),
    models: models.length && h("ul", { class: "cards square" }, models.map((m) => card("models", m))),
  };
  /* Chaudi tasveer phone par poori line leti hai */
  if (made.screenshots) made.screenshots.addEventListener("load", (e) => {
    if (e.target.naturalWidth > e.target.naturalHeight) e.target.closest("li").classList.add("wide");
  }, true);
  const contactBtns = linkButtons(D.contacts, "go").filter(Boolean);
  made.contact = contactBtns.length && h("div", { class: "row" }, contactBtns);

  for (const key of ["games", "videos", "screenshots", "models", "contact"]) {
    if (!made[key]) continue;
    $("sections").append(h("section", { class: "sec " + key, id: key },
      h("div", { class: "wrap" }, h("h2", {}, S[key]), made[key])));
    $("nav").append(h("a", { href: "#" + key }, S[key]));
  }

  /* ---------- Upar wala hissa ---------- */
  document.title = [D.name, D.role].filter(Boolean).join(" | ") || document.title;
  $("brand").textContent = D.name || "Portfolio";
  $("name").textContent = D.name || "";
  $("role").textContent = D.role || "";
  $("intro").textContent = D.intro || "";
  $("foot").textContent = "© " + new Date().getFullYear() + " " + (D.name || "");
  const first = ["games", "videos", "screenshots", "models"].find((k) => made[k]);
  $("hero-cta").append(...[
    first && h("a", { class: "btn dark", href: "#" + first }, "See my " + S[first].replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())),
    made.contact && h("a", { class: "btn light", href: "#contact" }, S.contact)].filter(Boolean));

  /* Phone: pehli game ki tasveerein baari baari */
  const star = games[0];
  if (star) {
    const pics = list(star.images).length ? list(star.images) : [star.cover];
    const frames = pics.map((p, i) => h("span", { class: i ? "frame" : "frame on" }, img(p, "", true)));
    const phone = h("button", { class: "phone", type: "button", "aria-label": "Open " + star.title, onclick: () => openItem("games", star) },
      h("span", { class: "screen" }, frames), h("span", { class: "phone-tag" }, star.title));
    /* Chaudi (landscape) game ho to phone bhi chaura ho jata hai */
    const first = frames[0].querySelector("img");
    const turn = () => phone.classList.toggle("wide", first.naturalWidth > first.naturalHeight);
    first.complete ? turn() : first.addEventListener("load", turn);
    $("phone-slot").append(phone);
    if (frames.length > 1 && !calm) {
      let i = 0;
      setInterval(() => {
        if (document.hidden || detail.open || phone.matches(":hover, :focus-visible")) return;
        frames[i].classList.remove("on");
        i = (i + 1) % frames.length;
        frames[i].classList.add("on");
      }, 2800);
    }
  }

  /* Menu mein mojooda section ko roshan karo */
  const links = [...$("nav").children];
  const secs = [...document.querySelectorAll(".sec")];
  function mark() {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const now = atEnd ? secs.length - 1 : secs.findLastIndex((s) => s.getBoundingClientRect().top < innerHeight * 0.4);
    links.forEach((a, i) => (i === now ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  }
  addEventListener("scroll", mark, { passive: true });
  mark();

  /* Seedha link: ...#games/game-ka-naam */
  function route() {
    let raw = location.hash.slice(1);
    try { raw = decodeURIComponent(raw); } catch (e) { /* jaisa hai waisa */ }
    const [kind, name] = raw.split("/");
    if (!name) { if (raw && $(raw)) $(raw).scrollIntoView(); return; }
    const item = ({ games, videos, models }[kind] || []).find((x) => slug(x.title) === name);
    if (item) kind === "videos" ? openVideo(item) : openItem(kind, item);
  }
  addEventListener("hashchange", () => { if (location.hash.includes("/")) route(); });
  route();
})();
