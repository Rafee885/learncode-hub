/* LearnCode Hub shared bits: theme toggle, EN/বাংলা link, offline service worker.
   Loaded in <head> without defer so the saved theme applies before first paint. */
(function () {
  "use strict";
  var KEY = "lch.theme";
  var root = document.documentElement;
  var me = document.currentScript;
  var base = me ? me.src.replace(/site\.js(\?.*)?$/, "") : "/learncode-hub/";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var saved = get();
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;

  function current() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  // Pages that have a Bangla twin, as paths relative to the site root.
  var PAIRS = { "": "bn/", "quiz/": "bn/quiz/" };
  function langLink() {
    var rel = location.href.split(/[?#]/)[0].replace(base, "").replace(/index\.html$/, "");
    var bn = root.lang === "bn";
    for (var en in PAIRS) {
      if (bn && PAIRS[en] === rel) return { href: base + en, text: "EN", label: "Read in English", lang: "en" };
      if (!bn && en === rel) return { href: base + PAIRS[en], text: "বাংলা", label: "বাংলায় পড়ুন", lang: "bn" };
    }
    return null;
  }

  function mount() {
    var nav = document.querySelector(".site-header .nav");
    if (!nav || nav.querySelector(".nav-tools")) return;
    var tools = document.createElement("div");
    tools.className = "nav-tools";
    var l = langLink();
    if (l) {
      var a = document.createElement("a");
      a.href = l.href; a.textContent = l.text; a.hreflang = l.lang; a.lang = l.lang;
      a.setAttribute("aria-label", l.label); a.title = l.label;
      tools.append(a);
    }
    var b = document.createElement("button");
    b.type = "button"; b.className = "theme-toggle";
    function paint() {
      var dark = current() === "dark";
      b.textContent = dark ? "☀" : "☾";
      var label = dark ? "Switch to light mode" : "Switch to dark mode";
      b.setAttribute("aria-label", label); b.title = label;
    }
    b.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.dataset.theme = next; set(next); paint();
    });
    paint();
    tools.append(b);
    nav.append(tools);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    addEventListener("load", function () {
      navigator.serviceWorker.register(base + "sw.js", { scope: base }).catch(function () {});
    });
  }
})();
