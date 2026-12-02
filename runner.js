/* LearnCode Hub code runner.
   Runs JavaScript or Python in a Web Worker so a bad loop can be stopped
   without freezing the page. Python uses Pyodide (loaded once, on demand).

   LCRunner.run({ lang: "JavaScript" | "Python", code, fn?, tests?, onStatus? })
     -> Promise<{ logs: string[], error?: string, timeout?: boolean,
                  results?: [{ got, ok, err }] }>
   With fn + tests, each test is [[args...], expected] and the named function
   is called with those args. */
(function () {
  "use strict";
  const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  const JS_LIMIT = 3000;
  const PY_LIMIT = 6000;

  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // ---------- JavaScript worker (fresh for every run) ----------
  const jsWorkerSrc = `
    const show = v => typeof v === "string" ? v : (v === undefined ? "undefined" : JSON.stringify(v));
    self.onmessage = e => {
      const { code, fn, tests } = e.data;
      const logs = [];
      console.log = console.info = console.warn = console.error = (...a) => logs.push(a.map(show).join(" "));
      try {
        const tail = fn ? "\\n;(typeof " + fn + " === 'function' ? " + fn + " : undefined)" : "";
        const f = (0, eval)(code + tail);
        let results;
        if (fn) {
          if (typeof f !== "function") throw new Error("I can't find a function called " + fn + ". Keep the name from the starter code.");
          results = tests.map(([args]) => {
            try { return { got: f(...JSON.parse(JSON.stringify(args))) }; }
            catch (err) { return { err: String(err) }; }
          });
        }
        postMessage({ logs, results });
      } catch (err) {
        postMessage({ logs, error: String(err) });
      }
    };`;

  function runJs(job) {
    return new Promise(resolve => {
      const w = new Worker(URL.createObjectURL(new Blob([jsWorkerSrc], { type: "text/javascript" })));
      const timer = setTimeout(() => {
        w.terminate();
        resolve({ logs: [], timeout: true, error: "Stopped after " + JS_LIMIT / 1000 + " seconds. Is there a loop that never ends?" });
      }, JS_LIMIT);
      w.onmessage = e => { clearTimeout(timer); w.terminate(); resolve(e.data); };
      w.onerror = e => { clearTimeout(timer); w.terminate(); resolve({ logs: [], error: e.message || "Something went wrong." }); e.preventDefault(); };
      w.postMessage({ code: job.code, fn: job.fn, tests: job.tests });
    });
  }

  // ---------- Python worker (kept alive so Pyodide loads only once) ----------
  const pyWorkerSrc = `
    importScripts("${PYODIDE}pyodide.js");
    let py;
    const ready = loadPyodide({ indexURL: "${PYODIDE}" }).then(
      p => { py = p; postMessage({ type: "ready" }); },
      err => postMessage({ type: "loadfail", error: String(err) })
    );
    function tidy(err) {
      const text = String(err && err.message || err).trim();
      const lines = text.split("\\n").filter(Boolean);
      const last = lines[lines.length - 1] || text;
      const where = [...text.matchAll(/File "<exec>", line (\\d+)/g)].pop();
      return (where ? "Line " + where[1] + ": " : "") + last;
    }
    self.onmessage = async e => {
      await ready;
      if (!py) return;
      const { id, code, fn, tests } = e.data;
      const logs = [];
      py.setStdout({ batched: s => logs.push(s) });
      py.setStderr({ batched: s => logs.push(s) });
      const ns = py.globals.get("dict")();
      try {
        py.runPython(code, { globals: ns });
        let results;
        if (fn) {
          const ok = py.runPython("callable(globals().get(" + JSON.stringify(fn) + "))", { globals: ns });
          if (!ok) throw new Error("I can't find a function called " + fn + ". Keep the name from the starter code.");
          results = tests.map(([args]) => {
            try {
              const out = py.runPython("import json as __j\\n__j.dumps(" + fn + "(*__j.loads(" + JSON.stringify(JSON.stringify(args)) + ")))", { globals: ns });
              return { got: JSON.parse(out) };
            } catch (err) { return { err: tidy(err) }; }
          });
        }
        postMessage({ id, logs, results });
      } catch (err) {
        postMessage({ id, logs, error: tidy(err) });
      } finally {
        ns.destroy();
      }
    };`;

  let py = null;      // { worker, ready: Promise }
  let seq = 0;

  function startPy() {
    const worker = new Worker(URL.createObjectURL(new Blob([pyWorkerSrc], { type: "text/javascript" })));
    const pending = new Map();
    const ready = new Promise((resolve, reject) => {
      worker.addEventListener("message", e => {
        const d = e.data;
        if (d.type === "ready") resolve();
        else if (d.type === "loadfail") reject(new Error(d.error));
        else if (pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
      });
      worker.addEventListener("error", e => reject(new Error(e.message || "Python failed to load.")));
    });
    py = { worker, ready, pending };
    ready.catch(() => { py = null; });
    return py;
  }

  async function runPy(job) {
    const p = py || startPy();
    let loaded = false;
    const slow = setTimeout(() => { if (!loaded && job.onStatus) job.onStatus("Loading Python (about 10 MB, only the first time)..."); }, 150);
    try { await p.ready; } catch (err) {
      clearTimeout(slow);
      return { logs: [], error: "Python could not load. Check your connection and try again. (" + err.message + ")" };
    }
    loaded = true;
    clearTimeout(slow);
    if (job.onStatus) job.onStatus("Running...");
    const id = ++seq;
    return new Promise(resolve => {
      const timer = setTimeout(() => {
        p.worker.terminate();
        if (py === p) py = null;
        resolve({ logs: [], timeout: true, error: "Stopped after " + PY_LIMIT / 1000 + " seconds. Is there a loop that never ends?" });
      }, PY_LIMIT);
      p.pending.set(id, d => { clearTimeout(timer); resolve(d); });
      p.worker.postMessage({ id, code: job.code, fn: job.fn, tests: job.tests });
    });
  }

  async function run(job) {
    const res = job.lang === "Python" ? await runPy(job) : await runJs(job);
    if (res.results && job.tests) {
      res.results = res.results.map((r, i) => Object.assign(r, { ok: !r.err && same(r.got, job.tests[i][1]) }));
    }
    return res;
  }

  window.LCRunner = { run, warmPython: () => { if (!py) startPy(); } };
})();
