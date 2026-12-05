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
      hint: "Keep two variables, a = 0 and b = 1. Repeat n times: the new a is b, and the new b is a + b. Return a." },

    { id: "square", title: "Square a number", level: "Easy",
      prompt: "Return n multiplied by itself.",
      fn: { js: "square", py: "square" },
      starter: { js: "function square(n) {\n  \n}", py: "def square(n):\n    pass" },
      tests: [[[3], 9], [[0], 0], [[-4], 16], [[12], 144]],
      hint: "return n * n works in both languages." },

    { id: "absolute", title: "Absolute value", level: "Easy",
      prompt: "Return the distance of n from zero: negative numbers become positive, everything else stays the same. Use an if, not a built-in.",
      fn: { js: "absolute", py: "absolute" },
      starter: { js: "function absolute(n) {\n  \n}", py: "def absolute(n):\n    pass" },
      tests: [[[-5], 5], [[7], 7], [[0], 0], [[-0.5], 0.5]],
      hint: "If n is less than 0, return -n. Otherwise return n." },

    { id: "power", title: "Power with a loop", level: "Easy",
      prompt: "Return base raised to the power exp (exp is 0 or more). Use a loop instead of ** or Math.pow.",
      fn: { js: "power", py: "power" },
      starter: { js: "function power(base, exp) {\n  \n}", py: "def power(base, exp):\n    pass" },
      tests: [[[2, 3], 8], [[5, 0], 1], [[3, 4], 81], [[10, 2], 100]],
      hint: "Start with result = 1 and multiply it by base, exp times." },

    { id: "leap", title: "Leap year", level: "Easy",
      prompt: "Return true if the year is a leap year. A year is a leap year if it divides by 4, except years that divide by 100, unless they also divide by 400.",
      fn: { js: "isLeapYear", py: "is_leap_year" },
      starter: { js: "function isLeapYear(year) {\n  \n}", py: "def is_leap_year(year):\n    pass" },
      tests: [[[2024], true], [[2023], false], [[1900], false], [[2000], true], [[2100], false]],
      hint: "Check 400 first (leap), then 100 (not leap), then 4 (leap). Everything else is not a leap year." },

    { id: "sumto", title: "Sum from 1 to n", level: "Easy",
      prompt: "Return 1 + 2 + 3 + … + n. For n = 0 return 0.",
      fn: { js: "sumTo", py: "sum_to" },
      starter: { js: "function sumTo(n) {\n  \n}", py: "def sum_to(n):\n    pass" },
      tests: [[[5], 15], [[1], 1], [[0], 0], [[100], 5050]],
      hint: "Loop i from 1 to n and add each i to a running total. Bonus: the shortcut formula is n * (n + 1) / 2." },

    { id: "average", title: "Average of a list", level: "Easy",
      prompt: "Return the average (mean) of a non-empty list of numbers.",
      fn: { js: "average", py: "average" },
      starter: { js: "function average(nums) {\n  \n}", py: "def average(nums):\n    pass" },
      tests: [[[[2, 4, 6]], 4], [[[5]], 5], [[[1, 2]], 1.5], [[[-3, 3, 9]], 3]],
      hint: "Add up the numbers (like the Add up a list challenge), then divide by how many there are." },

    { id: "counteven", title: "Count the even numbers", level: "Easy",
      prompt: "Return how many numbers in the list are even.",
      fn: { js: "countEvens", py: "count_evens" },
      starter: { js: "function countEvens(nums) {\n  \n}", py: "def count_evens(nums):\n    pass" },
      tests: [[[[1, 2, 3, 4]], 2], [[[1, 3, 5]], 0], [[[]], 0], [[[0, -2, 8]], 3]],
      hint: "Keep a counter. Loop over the list and add 1 whenever n % 2 is 0." },

    { id: "smallest", title: "Smallest in a list", level: "Easy",
      prompt: "Return the smallest number in a non-empty list, using a loop.",
      fn: { js: "smallest", py: "smallest" },
      starter: { js: "function smallest(nums) {\n  \n}", py: "def smallest(nums):\n    pass" },
      tests: [[[[3, 9, 2]], 2], [[[-5, -1, -9]], -9], [[[7]], 7], [[[4, 4, 1, 1]], 1]],
      hint: "The same idea as Largest in a list, but replace your best guess when you see something smaller." },

    { id: "countchar", title: "Count a letter", level: "Medium",
      prompt: "Return how many times the character ch appears in text. Upper and lower case count as different.",
      fn: { js: "countChar", py: "count_char" },
      starter: { js: "function countChar(text, ch) {\n  \n}", py: "def count_char(text, ch):\n    pass" },
      tests: [[["banana", "a"], 3], [["hello", "l"], 2], [["Apple", "a"], 0], [["", "x"], 0]],
      hint: "Loop over each character and add 1 to a counter when it equals ch." },

    { id: "sumdigits", title: "Sum of digits", level: "Medium",
      prompt: "Return the sum of the digits of a whole number that is 0 or more. 1234 gives 1 + 2 + 3 + 4 = 10.",
      fn: { js: "sumDigits", py: "sum_digits" },
      starter: { js: "function sumDigits(n) {\n  \n}", py: "def sum_digits(n):\n    pass" },
      tests: [[[1234], 10], [[0], 0], [[9], 9], [[505], 10], [[99999], 45]],
      hint: "n % 10 gives the last digit. Remove it with Math.floor(n / 10) in JavaScript or n // 10 in Python. Repeat while n > 0." },

    { id: "nospaces", title: "Remove the spaces", level: "Medium",
      prompt: "Return the text with every space removed.",
      fn: { js: "removeSpaces", py: "remove_spaces" },
      starter: { js: "function removeSpaces(text) {\n  \n}", py: "def remove_spaces(text):\n    pass" },
      tests: [[["a b c"], "abc"], [["  hi  there "], "hithere"], [["none"], "none"], [[""], ""]],
      hint: "Build a new string and add only the characters that are not \" \". Or use replaceAll in JavaScript, replace in Python." },

    { id: "capitalize", title: "Capitalize each word", level: "Medium",
      prompt: "Return the sentence with the first letter of every word in upper case. Words are separated by single spaces.",
      fn: { js: "capitalize", py: "capitalize" },
      starter: { js: "function capitalize(sentence) {\n  \n}", py: "def capitalize(sentence):\n    pass" },
      tests: [[["hello world"], "Hello World"], [["learn to code"], "Learn To Code"], [["a"], "A"], [[""], ""]],
      hint: "Split on \" \", upper-case the first character of each word and add the rest, then join with \" \" again." },

    { id: "longest", title: "Longest word", level: "Medium",
      prompt: "Return the longest word in the sentence. If two words are equally long, return the first one.",
      fn: { js: "longestWord", py: "longest_word" },
      starter: { js: "function longestWord(sentence) {\n  \n}", py: "def longest_word(sentence):\n    pass" },
      tests: [[["I love programming"], "programming"], [["cat dog"], "cat"], [["one"], "one"], [["a bb ccc dd"], "ccc"]],
      hint: "Split the sentence into words and keep the best one. Only replace it when a word is strictly longer." },

    { id: "table", title: "Times table row", level: "Medium",
      prompt: "Return a list of n × 1, n × 2, … up to n × 10.",
      fn: { js: "timesTable", py: "times_table" },
      starter: { js: "function timesTable(n) {\n  const row = [];\n  \n  return row;\n}", py: "def times_table(n):\n    row = []\n    \n    return row" },
      tests: [[[2], [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]], [[5], [5, 10, 15, 20, 25, 30, 35, 40, 45, 50]], [[0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]]],
      hint: "Loop i from 1 to 10 and push (JavaScript) or append (Python) n * i to the list." },

    { id: "prime", title: "Prime check", level: "Hard",
      prompt: "Return true if n is a prime number: a whole number above 1 that divides only by 1 and itself.",
      fn: { js: "isPrime", py: "is_prime" },
      starter: { js: "function isPrime(n) {\n  \n}", py: "def is_prime(n):\n    pass" },
      tests: [[[2], true], [[7], true], [[1], false], [[9], false], [[29], true], [[0], false], [[97], true], [[100], false]],
      hint: "Numbers below 2 are not prime. Then try every d from 2 while d * d <= n: if n % d is 0, it is not prime." }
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

  // Daily challenge: the same pick for everyone on a given day, changes at midnight local time.
  const today = new Date();
  const dayNum = Math.floor((Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
  const dailyIdx = dayNum % CHALLENGES.length;
  const dailyBtn = el("button", "btn daily");
  dailyBtn.type = "button";
  dailyBtn.append(el("span", null, "★ Today's challenge:"), el("b", null, CHALLENGES[dailyIdx].title));
  dailyBtn.addEventListener("click", () => open(dailyIdx, true));
  $("ch-progress-text").before(dailyBtn);
  const fromHash = CHALLENGES.findIndex(c => "#" + c.id === location.hash);
  current = fromHash >= 0 ? fromHash : 0;
  setLang(lang);
})();
