(function () {
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const DOT = { "C++": "Cpp", "Web (HTML/CSS)": "Web" };
  const withDot = (b, lang) => {
    const k = DOT[lang] || lang;
    if (["Python", "C", "Cpp", "JavaScript", "Java", "Web"].includes(k)) b.prepend(el("span", "dot " + k));
    return b;
  };

  // ----- Basics tabs -----
  const tabs = document.getElementById("basic-tabs");
  const panel = document.getElementById("basics-panel");
  const langs = Object.keys(BASICS);

  function showBasics(lang) {
    tabs.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.lang === lang));
    panel.replaceChildren(el("p", "lang-intro", BASICS[lang].intro));
    BASICS[lang].lessons.forEach(l => {
      const card = el("div", "lesson");
      card.append(el("h3", null, l.title), el("p", null, l.text));
      const pre = el("pre");
      pre.append(el("code", null, l.code));
      card.append(pre);
      panel.append(card);
    });
  }
  langs.forEach(lang => {
    const b = withDot(el("button", "tab", lang), lang);
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.lang = lang;
    b.addEventListener("click", () => showBasics(lang));
    tabs.append(b);
  });
  showBasics(langs[0]);

  // ----- Course list -----
  const grid = document.getElementById("course-grid");
  const chips = document.getElementById("lang-chips");
  const search = document.getElementById("search");
  const level = document.getElementById("level");
  const count = document.getElementById("count");
  let activeLang = "";

  const courseLangs = ["", ...new Set(COURSES.map(c => c.lang))];
  courseLangs.forEach(lang => {
    const b = withDot(el("button", "chip" + (lang === "" ? " active" : ""), lang || "All"), lang);
    b.type = "button";
    b.addEventListener("click", () => {
      activeLang = lang;
      chips.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === b));
      render();
    });
    chips.append(b);
  });

  function render() {
    const q = search.value.trim().toLowerCase();
    const list = COURSES.filter(c =>
      (!activeLang || c.lang === activeLang) &&
      (!level.value || c.level === level.value) &&
      (!q || (c.title + " " + c.creator + " " + c.desc + " " + c.lang).toLowerCase().includes(q))
    );
    count.textContent = list.length + (list.length === 1 ? " course" : " courses");
    grid.replaceChildren(...list.map(c => {
      const card = el("article", "card");
      const tags = el("div", "tags");
      [c.lang, c.level, c.format].forEach((t, i) => tags.append(el("span", i ? "tag" : "tag lang", t)));
      const a = el("a", "go", "Open course →");
      a.href = c.url;
      a.target = "_blank";
      a.rel = "noopener";
      card.append(tags, el("h3", null, c.title), el("p", "by", "by " + c.creator), el("p", "desc", c.desc), a);
      return card;
    }));
    if (!list.length) grid.append(el("p", "sub", "No courses match. Try a different search."));
  }
  search.addEventListener("input", render);
  level.addEventListener("change", render);
  render();
})();
