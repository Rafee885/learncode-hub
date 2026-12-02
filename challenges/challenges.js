/* LearnCode Hub challenges: data + page logic. Needs ../runner.js loaded first. */
(function () {
  "use strict";

  // Each test: [[args...], expected]
  const CHALLENGES = [
    { id: "greet", title: "Say hello", level: "Easy",
      prompt: "Write a function that takes a name and returns the text \"Hello, NAME!\".",
      fn: { js: "greet", py: "greet" },
      starter: {
        js: "function greet(name) {\n  // return a string like \"Hello, Sam!\"\n  \n}",
        py: "def greet(name):\n    # return a string like \"Hello, Sam!\"\n    pass"
      },
      tests: [[["Sam"], "Hello, Sam!"], [["Ada"], "Hello, Ada!"], [["World"], "Hello, World!"]],
      hint: "Join strings with +. In JavaScript: \"Hello, \" + name + \"!\". In Python you can also write f\"Hello, {name}!\"." },

    { id: "add", title: "Add two numbers", level: "Easy",
      prompt: "Return the sum of a and b.",
      fn: { js: "add", py: "add" },
      starter: { js: "function add(a, b) {\n  \n}", py: "def add(a, b):\n    pass" },
      tests: [[[2, 3], 5], [[-4, 10], 6], [[0, 0], 0], [[1.5, 2.5], 4]],
      hint: "Use the return keyword: return a + b" },

    { id: "even", title: "Even or odd?", level: "Easy",
      prompt: "Return true if n is even and false if it is odd.",
      fn: { js: "isEven", py: "is_even" },
      starter: { js: "function isEven(n) {\n  \n}", py: "def is_even(n):\n    pass" },
      tests: [[[4], true], [[7], false], [[0], true], [[-2], true], [[13], false]],
      hint: "The remainder operator % tells you what is left after dividing. An even number has n % 2 equal to 0." },

    { id: "max3", title: "Biggest of three", level: "Easy",
      prompt: "Return the largest of the three numbers a, b and c. Try it with if statements, not a built-in max.",
      fn: { js: "maxOfThree", py: "max_of_three" },
      starter: { js: "function maxOfThree(a, b, c) {\n  \n}", py: "def max_of_three(a, b, c):\n    pass" },
      tests: [[[1, 2, 3], 3], [[9, 4, 7], 9], [[5, 8, 2], 8], [[-1, -5, -3], -1], [[4, 4, 4], 4]],
      hint: "Start with let biggest = a, then check whether b is bigger, then c." },

    { id: "c2f", title: "Celsius to Fahrenheit", level: "Easy",
      prompt: "Convert a temperature in Celsius to Fahrenheit. The formula is F = C × 9 / 5 + 32.",
      fn: { js: "cToF", py: "c_to_f" },
      starter: { js: "function cToF(c) {\n  \n}", py: "def c_to_f(c):\n    pass" },
      tests: [[[0], 32], [[100], 212], [[-40], -40], [[25], 77]],
      hint: "Write the formula exactly: return c * 9 / 5 + 32" },

    { id: "grade", title: "Letter grade", level: "Easy",
      prompt: "Return \"A\" for 90 or more, \"B\" for 80 to 89, \"C\" for 70 to 79, \"D\" for 60 to 69 and \"F\" below 60.",
      fn: { js: "grade", py: "grade" },
      starter: { js: "function grade(score) {\n  \n}", py: "def grade(score):\n    pass" },
      tests: [[[95], "A"], [[90], "A"], [[85], "B"], [[72], "C"], [[60], "D"], [[59], "F"], [[0], "F"]],
      hint: "Check from the top down: if score >= 90 return \"A\", else if score >= 80 return \"B\", and so on." },

    { id: "total", title: "Add up a list", level: "Easy",
      prompt: "Return the sum of all numbers in the list. An empty list sums to 0. Use a loop.",
      fn: { js: "total", py: "total" },
      starter: { js: "function total(nums) {\n  let sum = 0;\n  \n  return sum;\n}", py: "def total(nums):\n    s = 0\n    \n    return s" },
      tests: [[[[1, 2, 3]], 6], [[[10]], 10], [[[]], 0], [[[-2, 2, 5]], 5]],
      hint: "Loop over each number and add it to the running sum. JavaScript: for (const n of nums). Python: for n in nums:" },

    { id: "largest", title: "Largest in a list", level: "Medium",
      prompt: "Return the largest number in a non-empty list, using a loop.",
      fn: { js: "largest", py: "largest" },
      starter: { js: "function largest(nums) {\n  \n}", py: "def largest(nums):\n    pass" },
      tests: [[[[3, 9, 2]], 9], [[[-5, -1, -9]], -1], [[[7]], 7], [[[1, 1, 4, 4, 2]], 4]],
      hint: "Start with the first item as your best guess, then walk the list and replace it whenever you see something bigger." },

    { id: "reverse", title: "Reverse a string", level: "Medium",
      prompt: "Return the string backwards. \"hello\" becomes \"olleh\".",
      fn: { js: "reverse", py: "reverse" },
      starter: { js: "function reverse(text) {\n  \n}", py: "def reverse(text):\n    pass" },
      tests: [[["hello"], "olleh"], [["abc"], "cba"], [["a"], "a"], [[""], ""], [["racecar"], "racecar"]],
      hint: "Loop from the last character to the first and build a new string. Python also has a shortcut: text[::-1]." },

    { id: "vowels", title: "Count the vowels", level: "Medium",
      prompt: "Count how many vowels (a, e, i, o, u) are in the text. Count upper and lower case.",
      fn: { js: "countVowels", py: "count_vowels" },
      starter: { js: "function countVowels(text) {\n  \n}", py: "def count_vowels(text):\n    pass" },
      tests: [[["hello"], 2], [["AEIOU"], 5], [["rhythm"], 0], [["Programming is fun"], 5], [[""], 0]],
      hint: "Lower-case the text first, then loop over the characters and check if each one is in \"aeiou\"." },

    { id: "words", title: "Count the words", level: "Medium",
      prompt: "Return how many words are in the sentence. Words are separated by one or more spaces. Ignore spaces at the start and end.",
      fn: { js: "wordCount", py: "word_count" },
      starter: { js: "function wordCount(sentence) {\n  \n}", py: "def word_count(sentence):\n    pass" },
      tests: [[["I love code"], 3], [["one"], 1], [["  lots   of   spaces  "], 3], [[""], 0]],
      hint: "Python's sentence.split() with no argument does all the work. In JavaScript, trim first, then split on /\\s+/ and handle the empty case." },

    { id: "factorial", title: "Factorial", level: "Medium",
      prompt: "Return n! (n factorial), which is 1 × 2 × 3 × … × n. 0! is 1.",
      fn: { js: "factorial", py: "factorial" },
      starter: { js: "function factorial(n) {\n  \n}", py: "def factorial(n):\n    pass" },
      tests: [[[0], 1], [[1], 1], [[5], 120], [[10], 3628800]],
      hint: "Start with result = 1 and multiply it by every number from 2 up to n." },

    { id: "palindrome", title: "Palindrome check", level: "Medium",
      prompt: "Return true if the word reads the same forwards and backwards, ignoring upper and lower case. \"Level\" is a palindrome.",
      fn: { js: "isPalindrome", py: "is_palindrome" },
      starter: { js: "function isPalindrome(word) {\n  \n}", py: "def is_palindrome(word):\n    pass" },
      tests: [[["level"], true], [["Level"], true], [["hello"], false], [["a"], true], [["Racecar"], true], [["ab"], false]],
      hint: "Lower-case the word, reverse it (you solved that already) and compare." },

    { id: "fizzbuzz", title: "FizzBuzz", level: "Medium",
      prompt: "Return \"FizzBuzz\" if n is divisible by 3 and 5, \"Fizz\" if only by 3, \"Buzz\" if only by 5. Otherwise return the number as a string.",
      fn: { js: "fizzbuzz", py: "fizzbuzz" },
      starter: { js: "function fizzbuzz(n) {\n  \n}", py: "def fizzbuzz(n):\n    pass" },
      tests: [[[3], "Fizz"], [[5], "Buzz"], [[15], "FizzBuzz"], [[7], "7"], [[30], "FizzBuzz"], [[9], "Fizz"]],
      hint: "Check the both-case (divisible by 15) first. To turn a number into text: String(n) in JavaScript, str(n) in Python." },

    { id: "fib", title: "Fibonacci", level: "Hard",
      prompt: "Return the nth Fibonacci number. The sequence starts 0, 1, 1, 2, 3, 5, 8… so fib(0) is 0, fib(1) is 1 and fib(6) is 8.",
      fn: { js: "fib", py: "fib" },
      starter: { js: "function fib(n) {\n  \n}", py: "def fib(n):\n    pass" },
      tests: [[[0], 0], [[1], 1], [[2], 1], [[6], 8], [[10], 55], [[30], 832040]],
      hint: "Keep two variables, a = 0 and b = 1. Repeat n times: the new a is b, and the new b is a + b. Return a." }
  ];

  const LANGS = { js: "JavaScript", py: "Python" };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("lch." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("lch." + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const pyRepr = v => v === true ? "True" : v === false ? "False" : v == null ? "None"
    : Array.isArray(v) ? "[" + v.map(pyRepr).join(", ") + "]" : JSON.stringify(v);
  const show = v => lang === "py" ? pyRepr(v) : JSON.stringify(v);

  let lang = store.get("lang", "py") === "js" ? "js" : "py";
  let done = store.get("done", {});
  let current = 0;

  const list = $("ch-list"), code = $("ch-code"), out = $("ch-out"), results = $("ch-results");
  const runBtn = $("ch-run");

  function key(c) { return c.id + ":" + lang; }
  function draftKey(c) { return "draft." + key(c); }

  function progress() {
    const n = CHALLENGES.filter(c => done[key(c)]).length;
    $("ch-progress-text").textContent = n + " of " + CHALLENGES.length + " solved in " + LANGS[lang];
    $("ch-progress-bar").style.width = (n / CHALLENGES.length * 100) + "%";
  }

  function renderList() {
    list.replaceChildren(...CHALLENGES.map((c, i) => {
      const li = el("li");
      const b = el("button");
      b.type = "button";
      b.setAttribute("aria-current", i === current ? "true" : "false");
      b.append(el("span", "num", String(i + 1).padStart(2, "0")), el("span", null, c.title));
      if (done[key(c)]) b.append(el("span", "done-mark", " ✓"));
      b.append(el("span", "lvl", c.level));
      b.addEventListener("click", () => open(i, true));
      li.append(b);
      return li;
    }));
    progress();
  }

  function open(i, scroll) {
    saveDraft();
    current = i;
    const c = CHALLENGES[i];
    $("ch-title").textContent = (i + 1) + ". " + c.title;
    $("ch-prompt").textContent = c.prompt;
    $("ch-level").textContent = c.level;
    $("ch-fn").textContent = c.fn[lang] + "()";
    const ex = $("ch-examples");
    ex.replaceChildren(...c.tests.slice(0, 3).map(([args, want]) =>
      el("div", null, c.fn[lang] + "(" + args.map(show).join(", ") + ")  →  " + show(want))));
    $("ch-hint-text").textContent = c.hint;
    $("ch-hint").open = false;
    code.value = store.get(draftKey(c), c.starter[lang]);
    out.replaceChildren(el("span", "muted", "Press Run (or Ctrl + Enter) to test your code."));
    results.replaceChildren();
    $("ch-prev").disabled = i === 0;
    $("ch-next").disabled = i === CHALLENGES.length - 1;
    renderList();
    try { history.replaceState(null, "", "#" + c.id); } catch (e) {}
    if (scroll && window.innerWidth < 960) $("ch-main").scrollIntoView({ behavior: "smooth" });
  }

  function saveDraft() {
    const c = CHALLENGES[current];
    if (!c || !code.value) return;
    if (code.value === c.starter[lang]) return;
    store.set(draftKey(c), code.value);
  }

  async function run() {
    const c = CHALLENGES[current];
    saveDraft();
    runBtn.disabled = true;
    results.replaceChildren();
    out.replaceChildren(el("span", "muted", lang === "py" ? "Starting Python..." : "Running..."));
    const res = await LCRunner.run({
      lang: LANGS[lang], code: code.value, fn: c.fn[lang], tests: c.tests,
      onStatus: s => out.replaceChildren(el("span", "muted", s))
    });
    runBtn.disabled = false;

    const lines = (res.logs || []).map(l => el("div", null, l));
    if (res.error) lines.push(el("div", "err", res.error));
    if (!lines.length) lines.push(el("span", "muted", "No printed output. Test results are below."));
    out.replaceChildren(...lines);
    if (!res.results) return;

    let passed = 0;
    results.replaceChildren(...res.results.map((r, i) => {
      const [args, want] = c.tests[i];
      const call = c.fn[lang] + "(" + args.map(show).join(", ") + ")";
      if (r.ok) passed++;
      const text = r.ok ? "✓ " + call + " → " + show(want)
        : r.err ? "✗ " + call + " crashed: " + r.err
        : "✗ " + call + " should be " + show(want) + ", got " + (r.got === undefined ? "undefined" : show(r.got));
      return el("li", r.ok ? "pass" : "fail", text);
    }));
    if (passed === c.tests.length) {
      done[key(c)] = true;
      store.set("done", done);
      renderList();
      const banner = el("li", "banner win", current < CHALLENGES.length - 1
        ? "All " + passed + " tests pass. Nice work! On to the next one."
        : "All tests pass, and that was the last challenge. You finished them all!");
      results.prepend(banner);
      if (window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: "challenge-solved/" + c.id + "/" + lang, title: "Solved " + c.title, event: true });
      }
    } else {
      results.prepend(el("li", "fail", passed + " of " + c.tests.length + " tests pass. Read the red lines, fix and run again."));
    }
  }

  function setLang(l) {
    saveDraft();
    lang = l;
    store.set("lang", l);
    document.querySelectorAll("#ch-langs .tab").forEach(t => t.setAttribute("aria-selected", String(t.dataset.l === l)));
    $("ch-file").textContent = l === "py" ? "solution.py" : "solution.js";
    if (l === "py") LCRunner.warmPython();
    open(current);
  }

  runBtn.addEventListener("click", run);
  $("ch-reset").addEventListener("click", () => {
    const c = CHALLENGES[current];
    if (!confirm("Reset your code for this challenge to the starter?")) return;
    store.set(draftKey(c), null);
    code.value = c.starter[lang];
  });
  $("ch-prev").addEventListener("click", () => open(Math.max(0, current - 1), true));
  $("ch-next").addEventListener("click", () => open(Math.min(CHALLENGES.length - 1, current + 1), true));
  document.querySelectorAll("#ch-langs .tab").forEach(t => t.addEventListener("click", () => setLang(t.dataset.l)));
  code.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); }
    if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); code.setRangeText(lang === "py" ? "    " : "  ", code.selectionStart, code.selectionEnd, "end"); }
  });
  code.addEventListener("blur", saveDraft);
  window.addEventListener("beforeunload", saveDraft);

  const fromHash = CHALLENGES.findIndex(c => "#" + c.id === location.hash);
  current = fromHash >= 0 ? fromHash : 0;
  setLang(lang);
})();
