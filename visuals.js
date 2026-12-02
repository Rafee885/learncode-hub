/* LearnCode Hub - "See it run" step-by-step visualiser. No libraries. */
(function () {
  "use strict";
  const root = document.getElementById("viz");
  if (!root) return;

  const SVGNS = "http://www.w3.org/2000/svg";
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const sv = (tag, attrs) => { const n = document.createElementNS(SVGNS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  const N = (py, js) => ({ py, js });   // a note that differs per language

  /* ---------- concepts: code lines + a trace of steps ---------- */
  const CONCEPTS = [
    {
      id: "vars", title: "Variables", file: ["boxes.py", "boxes.js"],
      params: { name: "Sam" },
      lines: p => [
        { k: "a", py: `name = "${p.name}"`, js: `let name = "${p.name}";` },
        { k: "b", py: "age = 12", js: "let age = 12;" },
        { k: "c", py: "age = age + 1", js: "age = age + 1;" },
        { k: "d", py: `print(name, "is", age)`, js: `console.log(name + " is " + age);` }
      ],
      trace: p => [
        { k: "a", vars: { name: p.name }, note: `Make a box called name and put the text "${p.name}" in it. Text always goes inside quotes.` },
        { k: "b", vars: { name: p.name, age: 12 }, note: "Make a second box called age holding the number 12. Numbers need no quotes." },
        { k: "c", vars: { name: p.name, age: 13 }, note: "Read the right side first: age is 12, plus 1 is 13. Then put 13 back in the same box. The old 12 is gone." },
        { k: "d", vars: { name: p.name, age: 13 }, out: [p.name + " is 13"], note: "{print} looks inside the boxes and shows their values on the screen." }
      ]
    },
    {
      id: "loops", title: "Loops", file: ["laps.py", "laps.js"],
      params: { n: 4 },
      lines: p => [
        { k: "a", py: "total = 0", js: "let total = 0;" },
        { k: "b", py: `for i in range(1, ${p.n + 1}):`, js: `for (let i = 1; i <= ${p.n}; i++) {` },
        { k: "c", py: "    total = total + i", js: "  total = total + i;" },
        { k: "d", py: `    print("lap", i)`, js: `  console.log("lap", i);` },
        { js: "}" },
        { k: "e", py: `print("total:", total)`, js: `console.log("total:", total);` }
      ],
      trace: p => {
        const s = [{ k: "a", vars: { total: 0 }, lap: 0, note: "Start a box called total at 0. The loop will add to it." }];
        let total = 0;
        const out = [];
        for (let i = 1; i <= p.n; i++) {
          s.push({ k: "b", vars: { total, i }, lap: i - 1, now: i,
            note: i === 1
              ? N(`range(1, ${p.n + 1}) counts 1, 2 ... ${p.n} (it stops before ${p.n + 1}). i starts at 1, so the indented lines run.`, `i starts at 1. Is 1 <= ${p.n}? Yes, so the lines inside { } run.`)
              : N(`Back to the top: i takes the next number, ${i}. Run the indented lines again.`, `i++ makes i ${i}. Is ${i} <= ${p.n}? Yes, so run the body again.`) });
          total += i;
          s.push({ k: "c", vars: { total, i }, lap: i - 1, now: i, note: `total was ${total - i}, plus i (${i}) makes ${total}.` });
          out.push("lap " + i);
          s.push({ k: "d", vars: { total, i }, lap: i, now: i, out: out.slice(), note: `Lap ${i} done. {print} shows it.` });
        }
        s.push({ k: "b", vars: { total, i: p.n }, lap: p.n, out: out.slice(),
          note: N(`No numbers left in range, so the loop ends. Python skips to the first line that is not indented.`, `i++ makes i ${p.n + 1}. Is ${p.n + 1} <= ${p.n}? No! The loop stops and jumps past the }.`) });
        out.push("total: " + total);
        s.push({ k: "e", vars: { total }, lap: p.n, out: out.slice(), note: `The body ran ${p.n} time${p.n > 1 ? "s" : ""} from just 3 lines of code. 1 + 2 + ... + ${p.n} = ${total}.` });
        return s;
      }
    },
    {
      id: "if", title: "If / else", file: ["grade.py", "grade.js"],
      params: { score: 72 },
      lines: p => [
        { k: "a", py: `score = ${p.score}`, js: `let score = ${p.score};` },
        { k: "b", py: "if score >= 50:", js: "if (score >= 50) {" },
        { k: "c", py: `    print("You passed!")`, js: `  console.log("You passed!");` },
        { k: "e", py: "else:", js: "} else {" },
        { k: "d", py: `    print("Try again")`, js: `  console.log("Try again");` },
        { js: "}" },
        { k: "f", py: `print("Done")`, js: `console.log("Done");` }
      ],
      trace: p => {
        const v = { score: p.score }, pass = p.score >= 50;
        const s = [
          { k: "a", vars: v, path: ["start"], now: "start", note: `Put ${p.score} in a box called score.` },
          { k: "b", vars: v, path: ["start", "e1", "test"], now: "test",
            note: `The question: is ${p.score} >= 50? ${pass ? "Yes, it is True." : "No, it is False."} Only one of the two paths will run.` }
        ];
        if (pass) {
          s.push({ k: "c", vars: v, path: ["start", "e1", "test", "eyes", "yes"], now: "yes", out: ["You passed!"], note: "True, so the if block runs. The else block is skipped completely." });
        } else {
          s.push({ k: "e", vars: v, path: ["start", "e1", "test", "eno"], now: "eno", note: "False, so jump straight to else. The if block is skipped." });
          s.push({ k: "d", vars: v, path: ["start", "e1", "test", "eno", "no"], now: "no", out: ["Try again"], note: "The else block runs." });
        }
        const last = s[s.length - 1];
        s.push({ k: "f", vars: v, path: last.path.concat(pass ? "eyd" : "end", "done"), now: "done", out: last.out.concat("Done"),
          note: "Both paths meet again here. This line runs no matter what. Move the score slider and run it again." });
        return s;
      }
    },
    {
      id: "lists", title: "Lists", file: ["biggest.py", "biggest.js"],
      params: { nums: [4, 9, 2, 7, 5] },
      lines: p => [
        { k: "a", py: `nums = [${p.nums.join(", ")}]`, js: `let nums = [${p.nums.join(", ")}];` },
        { k: "b", py: "biggest = nums[0]", js: "let biggest = nums[0];" },
        { k: "c", py: "for n in nums:", js: "for (const n of nums) {" },
        { k: "d", py: "    if n > biggest:", js: "  if (n > biggest) {" },
        { k: "e", py: "        biggest = n", js: "    biggest = n;" },
        { js: "  }" },
        { js: "}" },
        { k: "f", py: "print(biggest)", js: "console.log(biggest);" }
      ],
      trace: p => {
        const a = p.nums, list = a.slice();
        const s = [{ k: "a", vars: { nums: list }, note: N(`One variable holds ${a.length} values, in order. Each slot has a number called its index, starting at 0.`, `One variable holds ${a.length} values, in order. Each slot has a number called its index, starting at 0.`) }];
        let best = 0;
        s.push({ k: "b", vars: { nums: list, biggest: a[0] }, best: 0, ptr: 0, note: `nums[0] means "the item at index 0", the first one: ${a[0]}. Guess that it is the biggest for now.` });
        for (let j = 0; j < a.length; j++) {
          const n = a[j];
          s.push({ k: "c", vars: { nums: list, biggest: a[best], n }, best, ptr: j, note: `n takes the item at index ${j}: ${n}.` });
          const more = n > a[best];
          s.push({ k: "d", vars: { nums: list, biggest: a[best], n }, best, ptr: j, note: `Is ${n} > ${a[best]}? ${more ? "Yes! We found a new biggest." : "No, keep the old one."}` });
          if (more) {
            best = j;
            s.push({ k: "e", vars: { nums: list, biggest: n, n }, best, ptr: j, note: `biggest becomes ${n}.` });
          }
        }
        s.push({ k: "f", vars: { nums: list, biggest: a[best] }, best, out: [String(a[best])], note: `Every item was checked once, so ${a[best]} must be the biggest. Press Shuffle to try new numbers.` });
        return s;
      }
    }
  ];

  /* ---------- state ---------- */
  let ci = 0, lang = "py", steps = [], at = -1, timer = null;
  try { const l = localStorage.getItem("lc-viz-lang"); if (l === "py" || l === "js") lang = l; } catch (e) {}
  const C = () => CONCEPTS[ci];

  /* ---------- build the shell ---------- */
  root.textContent = "";
  const top = el("div", "viz-top");
  const tabs = el("div", "tabs viz-tabs");
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", "Concept");
  CONCEPTS.forEach((c, i) => {
    const t = el("button", "tab", c.title);
    t.type = "button";
    t.id = "viz-tab-" + c.id;
    t.setAttribute("role", "tab");
    t.setAttribute("aria-controls", "viz-main");
    t.addEventListener("click", () => pick(i));
    tabs.append(t);
  });
  tabs.addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = (ci + (e.key === "ArrowRight" ? 1 : CONCEPTS.length - 1)) % CONCEPTS.length;
    pick(i);
    tabs.children[i].focus();
  });
  const langs = el("div", "viz-lang");
  langs.setAttribute("role", "group");
  langs.setAttribute("aria-label", "Language");
  [["py", "Python"], ["js", "JavaScript"]].forEach(([v, label]) => {
    const b = el("button", "viz-lang-btn", label);
    b.type = "button";
    b.dataset.lang = v;
    b.addEventListener("click", () => { lang = v; try { localStorage.setItem("lc-viz-lang", v); } catch (e) {} build(true); });
    langs.append(b);
  });
  top.append(tabs, langs);

  const main = el("div", "viz-main");
  main.id = "viz-main";
  main.setAttribute("role", "tabpanel");

  const code = el("div", "viz-code");
  const bar = el("div", "editor-bar");
  const dots = el("span", "dots"); dots.append(el("i"), el("i"), el("i"));
  const fname = el("span");
  bar.append(dots, fname);
  const ol = el("ol", "viz-lines");
  code.append(bar, ol);

  const stage = el("div", "viz-stage");
  const param = el("div", "viz-param");
  const memH = el("p", "viz-h", "Memory");
  const mem = el("div", "viz-mem");
  const pic = el("div", "viz-pic");
  const outH = el("p", "viz-h", "Output");
  const out = el("pre", "viz-out");
  stage.append(param, memH, mem, pic, outH, out);
  main.append(code, stage);

  const note = el("p", "viz-note");
  note.setAttribute("aria-live", "polite");

  const ctrl = el("div", "viz-ctrl");
  const mk = (label, cls, fn, aria) => { const b = el("button", "btn small " + cls, label); b.type = "button"; if (aria) b.setAttribute("aria-label", aria); b.addEventListener("click", fn); return b; };
  const bReset = mk("↺", "viz-ib", () => { stop(); go(-1); }, "Start again");
  const bBack = mk("← Back", "", () => { stop(); go(at - 1); });
  const bPlay = mk("▶ Play", "", toggle);
  const bNext = mk("Next →", "primary", () => { stop(); go(at + 1); });
  const count = el("span", "viz-count");
  const prog = el("div", "progress viz-prog"); const fill = el("i"); prog.append(fill);
  const right = el("div", "viz-meter"); right.append(count, prog);
  ctrl.append(bReset, bBack, bPlay, bNext, right);

  root.append(top, main, note, ctrl);

  root.addEventListener("keydown", e => {
    if (e.target.closest("input, .viz-tabs") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowRight") { e.preventDefault(); stop(); go(at + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); stop(); go(at - 1); }
  });

  /* ---------- parameter controls ---------- */
  function buildParam() {
    param.textContent = "";
    const c = C(), p = c.params;
    const id = "viz-p-" + c.id;
    if (c.id === "vars") {
      const l = el("label", null, "Your name"); l.htmlFor = id;
      const inp = el("input", "field"); inp.id = id; inp.value = p.name; inp.maxLength = 12; inp.autocomplete = "off"; inp.spellcheck = false;
      inp.addEventListener("input", () => { p.name = inp.value.replace(/["\\`$<>{}]/g, "").trim() || "Sam"; build(false); });
      param.append(l, inp);
    } else if (c.id === "loops" || c.id === "if") {
      const key = c.id === "loops" ? "n" : "score";
      const l = el("label", null, c.id === "loops" ? "Laps (n)" : "Score"); l.htmlFor = id;
      const inp = el("input"); inp.type = "range"; inp.id = id;
      inp.min = c.id === "loops" ? 1 : 0; inp.max = c.id === "loops" ? 6 : 100; inp.value = p[key];
      const o = el("output", "viz-val", String(p[key])); o.htmlFor = id;
      inp.addEventListener("input", () => { p[key] = +inp.value; o.textContent = inp.value; build(false); });
      param.append(l, inp, o);
    } else {
      const b = mk("Shuffle numbers", "", () => {
        let a;
        do { a = Array.from({ length: 5 }, () => 1 + Math.floor(Math.random() * 20)); } while (new Set(a).size < 5);
        p.nums = a; build(false);
      });
      param.append(el("span", "viz-plabel", "Try other numbers:"), b);
    }
  }

  /* ---------- rendering ---------- */
  const TOK = /("[^"]*")|(\b\d+\b)|(\b(?:for|in|of|if|else|let|const|range|print|console)\b)/g;
  function codeLine(text) {
    const frag = document.createDocumentFragment();
    let last = 0, m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(text))) {
      if (m.index > last) frag.append(text.slice(last, m.index));
      frag.append(el("span", m[1] ? "tk-s" : m[2] ? "tk-n" : "tk-k", m[0]));
      last = m.index + m[0].length;
    }
    frag.append(text.slice(last));
    return frag;
  }

  function fmt(v) {
    if (Array.isArray(v)) return "[" + v.join(", ") + "]";
    return typeof v === "string" ? `"${v}"` : String(v);
  }
  function type(v) {
    if (Array.isArray(v)) return lang === "py" ? "list" : "array";
    if (typeof v === "string") return lang === "py" ? "str" : "string";
    return lang === "py" ? "int" : "number";
  }

  function build(keepPos) {
    const c = C();
    const pos = keepPos ? at : -1;
    steps = c.trace(c.params);
    tabs.querySelectorAll(".tab").forEach((t, i) => { t.setAttribute("aria-selected", i === ci ? "true" : "false"); t.tabIndex = i === ci ? 0 : -1; });
    main.setAttribute("aria-labelledby", "viz-tab-" + c.id);
    langs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false"));
    fname.textContent = c.file[lang === "py" ? 0 : 1];
    ol.textContent = "";
    c.lines(c.params).forEach(l => {
      const text = l[lang];
      if (text == null) return;
      const li = el("li");
      if (l.k) li.dataset.k = l.k;
      li.append(codeLine(text));
      ol.append(li);
    });
    root.dataset.concept = c.id;
    render(Math.min(pos, steps.length - 1), false);
  }

  function render(i, animate) {
    const prev = steps[at];
    at = i;
    const s = steps[i] || { vars: {}, out: [] };
    const c = C();

    ol.querySelectorAll("li").forEach(li => {
      const on = i >= 0 && li.dataset.k === s.k;
      li.classList.toggle("now", on);
      if (on) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });

    mem.textContent = "";
    const names = Object.keys(s.vars || {});
    if (!names.length) mem.append(el("span", "viz-empty", "Nothing stored yet"));
    names.forEach(k => {
      const v = s.vars[k];
      const box = el("div", "viz-box");
      if (animate && prev && (!prev.vars || fmt(prev.vars[k]) !== fmt(v))) box.classList.add("chg");
      const head = el("span", "viz-name", k);
      head.append(el("em", null, type(v)));
      box.append(head, el("span", "viz-v", Array.isArray(v) ? "[ " + v.length + " items ]" : fmt(v)));
      mem.append(box);
    });

    out.textContent = "";
    (s.out || []).forEach((line, j, arr) => {
      const row = el("span", "viz-line" + (animate && j === arr.length - 1 && (!prev || !prev.out || prev.out.length < arr.length) ? " new" : ""), line);
      out.append(row);
    });
    if (!out.childNodes.length) out.append(el("span", "viz-empty", "(nothing printed yet)"));

    drawPic(c, s, i);

    let txt;
    if (i < 0) txt = "Press Next (or the → key) to run the first line. Nothing has happened yet.";
    else {
      txt = typeof s.note === "string" ? s.note : s.note[lang];
      txt = txt.replace(/\{print\}/g, lang === "py" ? "print" : "console.log");
    }
    note.textContent = txt;

    count.textContent = i < 0 ? "Ready" : (i + 1 === steps.length ? "Finished · " : "") + "Step " + (i + 1) + " of " + steps.length;
    fill.style.width = ((i + 1) / steps.length * 100) + "%";
    bBack.disabled = i < 0;
    bNext.disabled = i >= steps.length - 1;
    bReset.disabled = i < 0;
  }

  function drawPic(c, s, i) {
    pic.textContent = "";
    if (c.id === "loops") {
      const n = c.params.n;
      pic.append(el("p", "viz-h", "Laps"));
      const track = el("div", "viz-laps");
      for (let j = 1; j <= n; j++) {
        const d = el("span", "viz-lap", String(j));
        if (i >= 0 && j <= s.lap) d.classList.add("done");
        if (i >= 0 && s.now === j && j > s.lap) d.classList.add("now");
        track.append(d);
      }
      pic.append(track);
    } else if (c.id === "lists") {
      const a = c.params.nums;
      pic.append(el("p", "viz-h", lang === "py" ? "The list nums" : "The array nums"));
      const row = el("div", "viz-cells");
      a.forEach((v, j) => {
        const cell = el("div", "viz-cell");
        if (i >= 0 && s.best === j) cell.classList.add("best");
        if (i >= 0 && s.ptr === j) cell.classList.add("ptr");
        cell.append(el("span", "viz-cv", String(v)), el("span", "viz-ci", "[" + j + "]"));
        if (i >= 0 && s.ptr === j && s.k !== "b") cell.append(el("span", "viz-tag", "n"));
        else if (i >= 0 && s.best === j) cell.append(el("span", "viz-tag best", "biggest"));
        row.append(cell);
      });
      pic.append(row);
      if (i < 0) row.classList.add("dim");
    } else if (c.id === "if") {
      pic.append(el("p", "viz-h", "Which path runs?"));
      pic.append(flow(c.params.score, i < 0 ? [] : s.path, i < 0 ? null : s.now));
    }
  }

  function flow(score, path, now) {
    const g = sv("svg", { viewBox: "0 0 300 226", class: "viz-flow", role: "img", "aria-label": "Flowchart: if score is 50 or more print You passed, otherwise print Try again, then Done" });
    const on = id => (path.indexOf(id) >= 0 ? " on" : "") + (now === id ? " now" : "");
    const edge = (id, d) => g.append(sv("path", { d, class: "fe" + on(id) }));
    const box = (id, x, y, w, label) => {
      const grp = sv("g", { class: "fn" + on(id) });
      grp.append(sv("rect", { x, y, width: w, height: 30, rx: 8 }));
      const t = sv("text", { x: x + w / 2, y: y + 19.5, "text-anchor": "middle" }); t.textContent = label; grp.append(t);
      g.append(grp);
    };
    edge("e1", "M150 38 V54");
    edge("eyes", "M92 80 H55 V128");
    edge("eno", "M208 80 H245 V128");
    edge("eyd", "M55 158 V200 H98");
    edge("end", "M245 158 V200 H202");
    box("start", 95, 8, 110, "score = " + score);
    const d = sv("g", { class: "fn" + on("test") });
    d.append(sv("polygon", { points: "150,54 208,80 150,106 92,80" }));
    const dt = sv("text", { x: 150, y: 84.5, "text-anchor": "middle" }); dt.textContent = "score >= 50?"; d.append(dt);
    g.append(d);
    box("yes", 5, 128, 100, "You passed!");
    box("no", 195, 128, 100, "Try again");
    box("done", 100, 186, 100, "Done");
    const lbl = (x, y, t, id) => { const n = sv("text", { x, y, class: "fl" + on(id), "text-anchor": "middle" }); n.textContent = t; g.append(n); };
    lbl(72, 72, "yes", "eyes");
    lbl(228, 72, "no", "eno");
    return g;
  }

  /* ---------- controls ---------- */
  function go(i) {
    i = Math.max(-1, Math.min(i, steps.length - 1));
    if (i === at) return;
    render(i, i > at);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } bPlay.textContent = "▶ Play"; bPlay.setAttribute("aria-pressed", "false"); }
  function toggle() {
    if (timer) return stop();
    if (at >= steps.length - 1) go(-1);
    bPlay.textContent = "❚❚ Pause"; bPlay.setAttribute("aria-pressed", "true");
    go(at + 1);
    timer = setInterval(() => { if (at >= steps.length - 1) stop(); else go(at + 1); }, 1300);
  }
  function pick(i) { stop(); ci = i; buildParam(); build(false); }

  pick(0);
})();
