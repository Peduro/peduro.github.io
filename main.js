(() => {
  "use strict";

  // content.js declares `const SITE`; classic scripts share that global binding (it is not on window)
  const S = typeof SITE !== "undefined" ? SITE : window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // *phrase* -> serif italic
  const emph = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
  const pad2 = (n) => String(n).padStart(2, "0");
  const arrowNE = '<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>';
  const ext = (url) => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";

  /* ---------------- render ---------------- */
  function render() {
    document.title = `${S.name} · ${S.role}`;
    $("#kicker").innerHTML = `<span class="k-name">${esc(S.name)} · </span>${esc(S.role)} · ${esc(S.location.split(",")[0])}`;
    $("#headline").innerHTML = emph(S.headline);
    $("#intro").textContent = S.intro;
    $("#now").textContent = S.now;

    for (const [id, href] of [["#cta-resume", S.resume], ["#c-resume", S.resume], ["#cta-github", S.github],
      ["#c-github", S.github], ["#c-linkedin", S.linkedin]]) {
      const a = $(id); if (a) a.href = href;
    }
    const mail = $("#mail");
    mail.href = `mailto:${S.email}`;
    mail.textContent = S.email;
    $("#year").textContent = new Date().getFullYear();

    // projects: featured first, then live ones, then the rest (stable otherwise)
    const rank = (p) => (p.featured ? 2 : 0) + (p.links && p.links.live ? 1 : 0);
    const projects = S.projects.map((p, i) => [p, i]).sort((a, b) => rank(b[0]) - rank(a[0]) || a[1] - b[1]).map((x) => x[0]);
    $("#proj-grid").innerHTML = projects.map((p, i) => {
      const L = p.links || {};
      const live = L.live || L.demo || "";
      const primary = live
        ? `<a class="btn btn-solid btn-live" href="${esc(live)}"${ext(live)}>Try it live ${arrowNE}</a>`
        : "";
      const others = Object.entries(L).filter(([k, u]) => u && k !== "live" && k !== "demo").map(([k, u]) => {
        const label = { code: "Source", writeup: "Write-up", docs: "Docs" }[k] || k;
        return `<a href="${esc(u)}"${ext(u)}><span>${esc(label)}</span>${arrowNE}</a>`;
      }).join("");
      const linkRow = primary || others ? `<div class="card-links">${primary}${others}</div>` : "";
      const metrics = (p.metrics || []).map(([v, l]) => `<div class="metric"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
      const badge = live ? '<span class="live-badge"><i aria-hidden="true"></i>Live</span>' : "";
      const main = `
        <div class="card-top"><span class="card-idx">P/${pad2(i + 1)}</span><span class="card-top-r">${badge}<span>${esc(p.year || "")}</span></span></div>
        <h3 class="card-title">${esc(p.title)}</h3>
        <p class="card-blurb">${esc(p.blurb)}</p>
        ${p.points && p.points.length ? `<ul class="card-points">${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}`;
      const tags = `<ul class="tags">${(p.tags || []).map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>`;
      const cls = `card${p.featured ? " featured" : ""}${live ? " is-live" : ""}`;
      if (p.featured) {
        return `<article class="${cls}" data-reveal>
          <div class="card-main">${main}${tags}</div>
          <div class="card-aside">${metrics ? `<div class="metrics card-metrics">${metrics}</div>` : ""}${linkRow}</div>
        </article>`;
      }
      return `<article class="${cls}" data-reveal>${main}${metrics ? `<div class="metrics card-metrics">${metrics}</div>` : ""}${tags}${linkRow}</article>`;
    }).join("");

    // how I build
    $("#principles").innerHTML = (S.principles || []).map((x, i) => `
      <li class="principle" data-reveal>
        <span class="principle-num">${pad2(i + 1)}</span>
        <h3 class="principle-title">${esc(x.title)}</h3>
        <p class="principle-text">${esc(x.text)}</p>
      </li>`).join("");
    const chips = (arr) => arr.map((t) => `<li class="tag">${esc(t)}</li>`).join("");
    $("#exploring").innerHTML = chips(S.exploring || []);
    if (S.offline && S.offline.length) { $("#offline").innerHTML = chips(S.offline); $("#offline-wrap").hidden = false; }

    // work
    const W = S.work;
    $("#work-aside").textContent = `${W.role} at ${W.org} since ${W.when.split(" - ")[0]}. Client names are withheld.`;
    $("#client-line").textContent = W.client;
    $("#stats").innerHTML = W.stats.map((s) => {
      const num = s.value != null
        ? `<span class="count" data-to="${s.value}">${s.value.toLocaleString("en-IN")}</span>`
        : esc(s.text);
      return `<li class="stat" data-reveal>
        <span class="stat-num">${num}<small>${esc(s.suffix || "")}</small></span>
        <span class="stat-label">${esc(s.label)}</span>
        <span class="stat-note">${esc(s.note || "")}</span>
      </li>`;
    }).join("");
    $("#work-list").innerHTML = W.highlights.map((w, i) => `
      <article class="work" data-reveal>
        <div class="work-meta"><span class="work-idx">${pad2(i + 1)}</span><span>${esc(w.kind)}</span></div>
        <div class="work-main">
          <h4 class="work-title">${esc(w.title)}</h4>
          <p class="work-body">${esc(w.body)}</p>
        </div>
        <div class="work-side">
          <div class="metrics">${(w.metrics || []).map(([v, l]) => `<div class="metric"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>
          <ul class="tags">${(w.stack || []).map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>
        </div>
      </article>`).join("");
    $("#earlier").innerHTML = W.earlier.map((x) => `
      <article class="mini-card" data-reveal>
        <h4>${esc(x.title)}</h4>
        <span class="xp-sub">${esc(x.sub)}</span>
        <p>${esc(x.text)}</p>
      </article>`).join("");
    const E = S.education;
    $("#edu").innerHTML = `<span class="edu-degree">${esc(E.degree)}</span><span class="edu-meta">${esc(E.school)} · ${esc(E.year)}</span>`;

    // skills + certs
    $("#skills").innerHTML = S.skills.map(([k, items]) => `
      <div class="skill-group">
        <p class="skill-key"><i>[</i>${esc(k)}<i>]</i></p>
        <ul class="skill-items">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </div>`).join("");
    $("#certs").innerHTML = S.certifications.map((c) => `
      <li class="cert"><span class="cert-name">${esc(c.name)}</span><span class="cert-meta">${esc(c.by)} · ${esc(c.when)}</span></li>`).join("");

    for (const k of ["#kbd-mod", "#kbd-mod-2"]) { const e = $(k); if (e) e.textContent = isMac ? "\u2318" : "Ctrl"; }
  }

  /* ---------------- clock ---------------- */
  function clock() {
    const el = $("#clock");
    let fmt;
    try { fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: S.timezone }); }
    catch { return; }
    const tick = () => { el.textContent = `BLR ${fmt.format(new Date())} IST`; };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------------- toast / copy ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(S.email);
      toast("Email copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = S.email; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Email copied"); } catch { toast(S.email); }
      ta.remove();
    }
  }

  /* ---------------- terminal ---------------- */
  function terminal() {
    const body = $("#term-body");
    const out = $("#term-out");
    const input = $("#term-input");
    const history = [];
    let hi = 0;
    let busy = false;

    const link = (href, text) => `<a href="${esc(href)}"${ext(href)}>${esc(text)}</a>`;
    const line = (html = "", cls = "") => `<div class="term-line ${cls}">${html}</div>`;
    const gap = '<div class="t-gap"></div>';
    const promptHTML = '<span class="term-prompt" aria-hidden="true"><b>balaji</b> <i>~</i> $</span>';

    const print = (html) => {
      out.insertAdjacentHTML("beforeend", html);
      body.scrollTop = body.scrollHeight;
    };
    const echo = (cmd) => print(`<div class="term-row">${promptHTML}<span class="term-cmd">${esc(cmd)}</span></div>`);

    const visible = ["help", "about", "projects", "work", "skills", "resume", "contact", "clear"];
    const describe = {
      help: "list commands", about: "who I am and how I build", projects: "things I've built (some live)",
      work: "my day job, briefly", skills: "the stack", resume: "download my resume (pdf)",
      contact: "how to reach me", clear: "clear the screen",
    };

    const C = {
      help: () => [
        line("available commands", "t-head"),
        `<div class="t-grid">${visible.map((c) => `<span class="t-acc">${c}</span><span class="t-mut">${describe[c]}</span>`).join("")}</div>`,
        gap, line("tab completes, arrow keys walk history.", "t-dim"),
      ],
      whoami: () => [
        line(`${esc(S.name)}`, "t-head"),
        line(`${esc(S.role.toLowerCase())} · tsworks · ${esc(S.location.split(",")[0].toLowerCase())}`, "t-mut"),
        line("I build things end to end: data, backends, and lately AI agents you can check."),
        gap, line('type <span class="t-acc">help</span> to look around, or tap a command below.', "t-dim"),
      ],
      about: () => [
        line(esc(S.intro)),
        gap, line("how I build", "t-head"),
        ...(S.principles || []).map((x, i) => line(`<span class="t-acc">${pad2(i + 1)}</span>  ${esc(x.title)}  <span class="t-dim">${esc(x.text)}</span>`)),
        gap, line(`<span class="t-dim">now  </span> ${esc(S.now)}`),
        line(`<span class="t-dim">into </span> ${esc((S.exploring || []).join(", "))}`),
      ],
      projects: () => {
        const rows = [line("things I've built", "t-head")];
        S.projects.forEach((p, i) => {
          const L = p.links || {};
          rows.push(line(`<span class="t-acc">${pad2(i + 1)}</span>  ${esc(p.title)}${L.live ? `  ${link(L.live, "try it live")}` : ""}${L.code ? `  ${link(L.code, "source")}` : ""}`));
          rows.push(line(`    ${esc((p.tags || []).slice(0, 5).join(" · "))}`, "t-dim"));
        });
        rows.push(gap, line('more detail: <a href="#projects" data-jump>scroll to projects</a>', "t-dim"));
        return rows;
      },
      work: () => {
        const W = S.work;
        return [
          line(`<span class="t-acc">${esc(W.when)}</span>  ${esc(W.org)}, ${esc(W.role)}`),
          line(`    ${esc(W.client)}`, "t-dim"),
          ...W.highlights.map((w) => {
            const m = (w.metrics || [])[0];
            return line(`    <span class="t-warm">${m ? esc(m[0]).padEnd(8, " ") : "        "}</span>${esc(w.title)}`);
          }),
          gap, line("earlier", "t-head"),
          ...W.earlier.map((x) => line(`    ${esc(x.title)}  <span class="t-dim">${esc(x.sub || "")}</span>`)),
          gap, line(`<span class="t-dim">edu  </span> ${esc(S.education.degree)}, ${esc(S.education.school)} (${esc(S.education.year)})`),
        ];
      },
      skills: () => S.skills.map(([k, items]) => line(`<span class="t-acc">[${esc(k)}]</span> ${esc(items.join(", "))}`)),
      resume: () => [
        line(`resume.pdf  <span class="t-dim">one page</span>`),
        line(link(S.resume, "open M_S_Balaji_Resume.pdf")),
      ],
      contact: () => [
        line(`<span class="t-dim">email   </span>${link("mailto:" + S.email, S.email)}`),
        line(`<span class="t-dim">github  </span>${link(S.github, S.github.replace("https://", ""))}`),
        line(`<span class="t-dim">linkedin</span>${link(S.linkedin, S.linkedin.replace("https://www.", ""))}`),
      ],
      ls: () => [line('<span class="t-acc">projects/</span>  about.txt  work.log  skills.toml  contact.txt  resume.pdf')],
      pwd: () => [line("/home/balaji")],
      date: () => [line(new Date().toLocaleString("en-IN", { timeZone: S.timezone, dateStyle: "full", timeStyle: "short" }) + " IST")],
      history: () => history.map((h, i) => line(`${String(i + 1).padStart(4, " ")}  ${esc(h)}`, "t-mut")),
      echo: (args) => [line(esc(args.join(" ")))],
      sudo: () => [line("balaji is not in the sudoers file.", "t-warm"),
        line("this shell is read-only, same as every tool on my MCP server.", "t-dim")],
      rm: () => [line("rm: read-only file system", "t-warm")],
      exit: () => [line("there's nowhere to log out to. try <span class=\"t-acc\">contact</span> instead.", "t-dim")],
      vim: () => [line("no editors on this box. you'd only need :q anyway.", "t-dim")],
      hello: () => [line('hey. <span class="t-acc">help</span> lists what I can do.')],
    };
    C.experience = C.work; C.hi = C.hello; C.vi = C.vim; C.nano = C.vim; C.emacs = C.vim; C.logout = C.exit; C.man = C.help; C["?"] = C.help;
    C.cat = (args) => {
      const f = (args[0] || "").replace(/^\.\//, "");
      const map = { "about.txt": "about", "work.log": "work", "experience.log": "work", "skills.toml": "skills", "contact.txt": "contact" };
      if (f === "resume.pdf") return [line("binary file. try <span class=\"t-acc\">resume</span>.", "t-dim")];
      if (map[f]) return C[map[f]]();
      return [line(`cat: ${esc(f || "")}: no such file`, "t-warm")];
    };
    C.cd = (args) => (/^projects\/?$/.test(args[0] || "") ? C.projects() : [line("cd: it's a one-room house.", "t-dim")]);
    C.open = (args) => (args[0] && C[args[0]] ? C[args[0]]() : [line("usage: open resume | contact | projects", "t-dim")]);

    function run(raw) {
      const cmd = raw.trim();
      echo(raw);
      if (!cmd) return;
      history.push(cmd);
      hi = history.length;
      const [name, ...args] = cmd.split(/\s+/);
      const key = name.toLowerCase();
      if (key === "clear" || key === "cls") { out.innerHTML = ""; return; }
      const fn = Object.prototype.hasOwnProperty.call(C, key) ? C[key] : null;
      const lines = fn ? fn(args) : [line(`command not found: ${esc(name)}. try <span class="t-acc">help</span>.`, "t-warm")];
      print(lines.join("") + gap);
    }

    function typeInto(cmd, done) {
      if (reduceMotion) { run(cmd); done && done(); return; }
      busy = true;
      const row = document.createElement("div");
      row.className = "term-row";
      row.innerHTML = `${promptHTML}<span class="term-cmd"></span><span class="caret" aria-hidden="true"></span>`;
      out.appendChild(row);
      const target = row.querySelector(".term-cmd");
      let i = 0;
      const step = () => {
        target.textContent = cmd.slice(0, ++i);
        if (i < cmd.length) setTimeout(step, 70 + Math.random() * 70);
        else setTimeout(() => { row.remove(); run(cmd); busy = false; done && done(); }, 260);
      };
      setTimeout(step, 450);
    }

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (busy) return;
        const v = input.value; input.value = "";
        run(v);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (hi > 0) { hi--; input.value = history[hi] || ""; }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (hi < history.length) { hi++; input.value = history[hi] || ""; }
      } else if (e.key === "Tab") {
        const v = input.value.trim().toLowerCase();
        if (!v) return;
        e.preventDefault();
        const hits = visible.concat(["ls", "cat", "date", "history", "echo", "pwd"]).filter((c) => c.startsWith(v));
        if (hits.length === 1) input.value = hits[0] + " ";
        else if (hits.length > 1) { echo(input.value); print(line(hits.join("  "), "t-dim")); }
      } else if (e.key === "l" && e.ctrlKey) {
        e.preventDefault(); out.innerHTML = "";
      }
    });

    // tap anywhere on the terminal text to type (but don't hijack links or text selection)
    body.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      if (String(window.getSelection && window.getSelection()).length) return;
      input.focus({ preventScroll: true });
    });
    out.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-jump]");
      if (a) { e.preventDefault(); document.querySelector(a.getAttribute("href")).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }
    });

    const chips = $("#term-chips");
    chips.innerHTML = visible.filter((c) => c !== "help").concat(["help"]).map((c) => `<button class="chip" type="button" data-cmd="${c}">${c}</button>`).join("");
    chips.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cmd]");
      if (!b || busy) return;
      run(b.dataset.cmd);
    });

    // greet once the terminal is on screen
    let greeted = false;
    const greet = () => { if (!greeted) { greeted = true; typeInto("whoami"); } };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => { if (ents.some((x) => x.isIntersecting)) { greet(); io.disconnect(); } }, { threshold: 0.3 });
      io.observe(body);
    } else greet();

    return { focus: () => input.focus({ preventScroll: true }) };
  }

  /* ---------------- agent graph (canvas) ---------------- */
  function agentGraph() {
    const canvas = $("#graph");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const css = getComputedStyle(document.documentElement);
    const col = {
      line: "rgba(235,232,225,0.09)", lineHot: "rgba(143,207,179,0.35)",
      box: "#0e1110", boxLine: "#2c3430", text: css.getPropertyValue("--muted").trim() || "#a4aba6",
      dim: css.getPropertyValue("--dim").trim() || "#7f8883", accent: [143, 207, 179], warm: [215, 185, 141],
    };
    const SRC = ["app insights", "grafana loki", "github", "jira"];
    const AG = ["api", "website", "mobile app", "staff tools", "email"];
    let W = 0, H = 0, vertical = false, nodes = [], edges = {}, pulses = [], stats = { routed: 0, filed: 0 };
    let raf = 0, running = false, lastSpawn = -1e9, lastFrame = 0;
    const small = () => W < 640;

    function node(id, label, fx, fy, kind) { return { id, label, fx, fy, kind, x: 0, y: 0, w: 0, h: 26, glow: 0, glowCol: col.accent }; }

    function build() {
      vertical = W < 640;
      nodes = [];
      if (!vertical) {
        SRC.forEach((s, i) => nodes.push(node("s" + i, s, 0.12, 0.2 + i * 0.2, "src")));
        nodes.push(node("o", "orchestrator", 0.42, 0.5, "orch"));
        AG.forEach((a, i) => nodes.push(node("a" + i, a, 0.7, 0.14 + i * 0.18, "agent")));
        nodes.push(node("j", "jira · bug", 0.9, 0.5, "out"));
      } else {
        // 2x2, second row pushed outward so the first row's wires don't run behind it
        const sp = [[0.3, 0.07], [0.7, 0.07], [0.12, 0.19], [0.88, 0.19]];
        SRC.forEach((s, i) => nodes.push(node("s" + i, s, sp[i][0], sp[i][1], "src")));
        nodes.push(node("o", "orchestrator", 0.5, 0.41, "orch"));
        const pos = [[0.18, 0.63], [0.5, 0.63], [0.82, 0.63], [0.32, 0.75], [0.68, 0.75]];
        AG.forEach((a, i) => nodes.push(node("a" + i, a, pos[i][0], pos[i][1], "agent")));
        nodes.push(node("j", "jira · bug", 0.5, 0.93, "out"));
      }
      ctx.font = `500 ${small() ? 10.5 : 11.5}px "JetBrains Mono", ui-monospace, monospace`;
      for (const n of nodes) {
        n.x = n.fx * W; n.y = n.fy * H;
        n.h = small() ? 24 : 28;
        n.w = Math.ceil(ctx.measureText(n.label).width) + (small() ? 16 : 22);
        if (n.kind === "orch") { n.w += 18; n.h += 8; }
      }
      if (!vertical) {
        // sources share a right edge so their wires leave from one line
        const srcs = nodes.filter((n) => n.kind === "src");
        const right = Math.max(...srcs.map((n) => n.x + n.w / 2));
        srcs.forEach((n) => { n.x = right - n.w / 2; });
      }
      // keep inside the canvas
      for (const n of nodes) n.x = Math.max(n.w / 2 + 6, Math.min(W - n.w / 2 - 6, n.x));
      const by = (id) => nodes.find((n) => n.id === id);
      edges = {};
      const add = (a, b) => { edges[a + ">" + b] = { a: by(a), b: by(b), heat: 0 }; };
      SRC.forEach((_, i) => add("s" + i, "o"));
      AG.forEach((_, i) => { add("o", "a" + i); add("a" + i, "j"); });
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      W = r.width; H = r.height;
      if (!W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      pulses = [];
      if (!running) draw(performance.now());
    }

    // cubic bezier between two node edges
    function curve(e) {
      const a = e.a, b = e.b;
      if (!vertical) {
        const x0 = a.x + a.w / 2, y0 = a.y, x3 = b.x - b.w / 2, y3 = b.y, dx = (x3 - x0) * 0.5;
        return [x0, y0, x0 + dx, y0, x3 - dx, y3, x3, y3];
      }
      const x0 = a.x, y0 = a.y + a.h / 2, x3 = b.x, y3 = b.y - b.h / 2, dy = (y3 - y0) * 0.5;
      return [x0, y0, x0, y0 + dy, x3, y3 - dy, x3, y3];
    }
    function at(c, t) {
      const u = 1 - t;
      return [
        u * u * u * c[0] + 3 * u * u * t * c[2] + 3 * u * t * t * c[4] + t * t * t * c[6],
        u * u * u * c[1] + 3 * u * u * t * c[3] + 3 * u * t * t * c[5] + t * t * t * c[7],
      ];
    }

    function spawn(from, to, color, then) {
      const e = edges[from + ">" + to];
      if (!e) return;
      pulses.push({ e, t: 0, speed: 0.55 + Math.random() * 0.25, color, then });
    }
    function trace() {
      const s = "s" + Math.floor(Math.random() * SRC.length);
      const a = "a" + Math.floor(Math.random() * AG.length);
      spawn(s, "o", col.accent, () => {
        stats.routed++;
        spawn("o", a, col.accent, () => {
          if (Math.random() < 0.38) spawn(a, "j", col.warm, () => { stats.filed++; });
        });
      });
    }

    function rr(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    }
    const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      // edges
      for (const k in edges) {
        const e = edges[k], c = curve(e);
        ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.bezierCurveTo(c[2], c[3], c[4], c[5], c[6], c[7]);
        ctx.strokeStyle = e.heat > 0.02 ? `rgba(143,207,179,${0.09 + e.heat * 0.28})` : col.line;
        ctx.lineWidth = 1;
        ctx.stroke();
        e.heat *= 0.94;
      }
      // pulses with short trails
      for (const p of pulses) {
        const c = curve(p.e);
        for (let i = 6; i >= 0; i--) {
          const t = Math.max(0, p.t - i * 0.018);
          const [x, y] = at(c, t);
          ctx.beginPath();
          ctx.arc(x, y, i === 0 ? 2.4 : 1.6, 0, Math.PI * 2);
          ctx.fillStyle = rgba(p.color, i === 0 ? 0.95 : 0.4 * (1 - i / 7));
          ctx.fill();
        }
      }
      // nodes
      ctx.font = `500 ${small() ? 10.5 : 11.5}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const n of nodes) {
        const x = n.x - n.w / 2, y = n.y - n.h / 2;
        if (n.glow > 0.02) {
          ctx.save(); ctx.shadowColor = rgba(n.glowCol, 0.55 * n.glow); ctx.shadowBlur = 18 * n.glow;
          rr(x, y, n.w, n.h, 7); ctx.fillStyle = col.box; ctx.fill(); ctx.restore();
        }
        rr(x, y, n.w, n.h, 7);
        ctx.fillStyle = col.box; ctx.fill();
        ctx.strokeStyle = n.kind === "orch" ? rgba(col.accent, 0.55 + 0.45 * n.glow)
          : n.glow > 0.02 ? rgba(n.glowCol, 0.25 + 0.6 * n.glow) : col.boxLine;
        ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = n.kind === "orch" ? "#e9e7e0" : n.kind === "out" ? rgba(col.warm, 0.85) : col.text;
        ctx.fillText(n.label, n.x, n.y + 0.5);
        n.glow *= 0.93;
      }
      // corner readout
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
      ctx.font = `400 ${small() ? 10 : 11}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillStyle = col.dim;
      const m = vertical ? 12 : 14;
      ctx.fillText(`routed ${stats.routed} · filed ${stats.filed}`, m, H - m);
    }

    function frame(now) {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - (lastFrame || now)) / 1000);
      if (small() && now - lastFrame < 30) return; // ~30fps on phones
      lastFrame = now;
      if (now - lastSpawn > (small() ? 1100 : 720)) { lastSpawn = now; trace(); }
      for (const p of pulses) {
        p.t += dt * p.speed;
        p.e.heat = Math.min(1, p.e.heat + 0.08);
        if (p.t >= 1 && !p.done) {
          p.done = true;
          p.e.b.glow = 1;
          p.e.b.glowCol = p.color;
          p.then && p.then();
        }
      }
      pulses = pulses.filter((p) => !p.done);
      draw(now);
    }

    function start() { if (running || reduceMotion) return; running = true; lastFrame = 0; raf = requestAnimationFrame(frame); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    const ready = document.fonts && document.fonts.load ? document.fonts.load('500 11px "JetBrains Mono"') : Promise.resolve();
    ready.catch(() => {}).then(() => {
      resize();
      if (reduceMotion) {
        // a still frame with a few pulses mid-flight
        const keys = Object.keys(edges);
        [0, 5, 9, 12].forEach((i, n) => { const e = edges[keys[i % keys.length]]; pulses.push({ e, t: 0.3 + n * 0.15, color: n === 3 ? col.warm : col.accent }); e.heat = 0.6; });
        stats = { routed: 128, filed: 41 };
        draw(0);
        return;
      }
      let onScreen = false;
      const io = new IntersectionObserver((ents) => {
        onScreen = ents.some((x) => x.isIntersecting);
        onScreen && !document.hidden ? start() : stop();
      }, { rootMargin: "80px" });
      io.observe(canvas);
      document.addEventListener("visibilitychange", () => (document.hidden || !onScreen ? stop() : start()));
    });
    if ("ResizeObserver" in window) {
      let lastW = 0, lastH = 0;
      new ResizeObserver(() => {
        const r = canvas.getBoundingClientRect();
        if (Math.abs(r.width - lastW) > 1 || Math.abs(r.height - lastH) > 1) { lastW = r.width; lastH = r.height; resize(); }
      }).observe(canvas);
    } else addEventListener("resize", resize);
  }

  /* ---------------- command palette ---------------- */
  function palette(term) {
    const root = $("#palette"), input = $("#palette-input"), list = $("#palette-list");
    let items = [], shown = [], sel = 0, lastFocus = null;

    const go = (hash) => () => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
    };
    const open = (url) => () => window.open(url, "_blank", "noopener");
    function build() {
      items = [
        { g: "Go to", label: "Things I've built", hint: "01", run: go("#projects") },
        { g: "Go to", label: "How I build", hint: "02", run: go("#about") },
        { g: "Go to", label: "Work & experience", hint: "03", run: go("#work") },
        { g: "Go to", label: "Stack & certifications", hint: "04", run: go("#stack") },
        { g: "Go to", label: "Get in touch", hint: "05", run: go("#contact") },
        { g: "Go to", label: "Terminal", hint: "top", run: () => { go("#top")(); setTimeout(() => term && !coarse && term.focus(), 400); } },
        { g: "Actions", label: "Download resume", hint: "pdf", run: open(S.resume) },
        { g: "Actions", label: "Copy email address", hint: S.email, run: copyEmail },
        { g: "Actions", label: "Send an email", hint: "mailto", run: () => { location.href = "mailto:" + S.email; } },
        { g: "Links", label: "GitHub", hint: "Peduro", run: open(S.github) },
        { g: "Links", label: "LinkedIn", hint: "invenscien", run: open(S.linkedin) },
        ...S.projects.filter((p) => p.links && p.links.live).map((p) => ({
          g: "Projects", label: `${p.title} (live)`, hint: "try it", run: open(p.links.live),
        })),
        ...S.projects.filter((p) => p.links && p.links.code).map((p) => ({
          g: "Projects", label: `${p.title} source`, hint: "github", run: open(p.links.code),
        })),
      ];
    }
    const score = (q, s) => {
      s = s.toLowerCase();
      if (!q) return 1;
      if (s.includes(q)) return 10 - s.indexOf(q) / 100;
      let i = 0;
      for (const ch of s) if (ch === q[i]) i++;
      return i === q.length ? 1 : 0;
    };
    function paint() {
      const q = input.value.trim().toLowerCase();
      shown = items.map((it) => ({ it, s: Math.max(score(q, it.label), score(q, it.g + " " + it.label) * 0.5) }))
        .filter((x) => x.s > 0).sort((a, b) => (q ? b.s - a.s : 0)).map((x) => x.it);
      sel = Math.min(sel, Math.max(0, shown.length - 1));
      if (!shown.length) { list.innerHTML = `<li class="pal-empty">Nothing matches "${esc(input.value)}".</li>`; return; }
      let html = "", g = "";
      shown.forEach((it, i) => {
        if (!q && it.g !== g) { g = it.g; html += `<li class="pal-group" role="presentation">${esc(g)}</li>`; }
        html += `<li role="presentation"><button type="button" class="pal-item" role="option" id="pal-${i}" data-i="${i}" aria-selected="${i === sel}">
          <span>${esc(it.label)}</span><span class="pal-hint">${esc(it.hint || "")}</span></button></li>`;
      });
      list.innerHTML = html;
      input.setAttribute("aria-activedescendant", "pal-" + sel);
    }
    function move(d) {
      if (!shown.length) return;
      sel = (sel + d + shown.length) % shown.length;
      list.querySelectorAll(".pal-item").forEach((b) => b.setAttribute("aria-selected", String(+b.dataset.i === sel)));
      const cur = $("#pal-" + sel);
      cur && cur.scrollIntoView({ block: "nearest" });
      input.setAttribute("aria-activedescendant", "pal-" + sel);
    }
    function show() {
      if (!root.hidden) return;
      lastFocus = document.activeElement;
      build(); input.value = ""; sel = 0; paint();
      root.hidden = false;
      document.documentElement.style.overflow = "hidden";
      if (!coarse) input.focus(); else list.querySelector(".pal-item")?.focus({ preventScroll: true });
    }
    function hide() {
      if (root.hidden) return;
      root.hidden = true;
      document.documentElement.style.overflow = "";
      lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
    }
    function choose(i) { const it = shown[i]; if (!it) return; hide(); setTimeout(it.run, 10); }

    if (coarse) $("#palette-close").textContent = "Close";
    $("#palette-btn").addEventListener("click", show);
    $("#palette-close").addEventListener("click", hide);
    root.addEventListener("click", (e) => { if (e.target === root) hide(); });
    list.addEventListener("click", (e) => { const b = e.target.closest(".pal-item"); if (b) choose(+b.dataset.i); });
    list.addEventListener("mousemove", (e) => {
      const b = e.target.closest(".pal-item");
      if (b && +b.dataset.i !== sel) { sel = +b.dataset.i; move(0); }
    });
    input.addEventListener("input", () => { sel = 0; paint(); });
    root.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); hide(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
      else if (e.key === "Enter" && document.activeElement === input) { e.preventDefault(); choose(sel); }
      else if (e.key === "Tab") { e.preventDefault(); move(e.shiftKey ? -1 : 1); }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); root.hidden ? show() : hide(); }
    });
  }

  /* ---------------- scroll: reveal, count-up, nav, progress ---------------- */
  function scrollBits() {
    const bar = $("#bar"), prog = $("#progress");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
        bar.classList.toggle("scrolled", y > 8);
        prog.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        ticking = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach((e) => e.classList.add("in"));
      document.querySelectorAll(".count").forEach((c) => (c.textContent = (+c.dataset.to).toLocaleString("en-IN")));
    } else {
      const io = new IntersectionObserver((ents) => {
        for (const en of ents) {
          if (!en.isIntersecting) continue;
          const el = en.target;
          // stagger siblings that come in together
          const sibs = [...el.parentElement.children].filter((x) => x.hasAttribute("data-reveal"));
          el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 4) * 70}ms`;
          el.classList.add("in");
          el.querySelectorAll(".count").forEach(countUp);
          io.unobserve(el);
        }
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      els.forEach((e) => io.observe(e));
    }

    function countUp(el) {
      const to = +el.dataset.to, t0 = performance.now(), dur = 1300;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(2, -10 * p);
        el.textContent = Math.round(to * (p === 1 ? 1 : eased)).toLocaleString("en-IN");
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = "0";
      requestAnimationFrame(step);
    }

    // active nav link
    const links = [...document.querySelectorAll("[data-nav]")];
    const secIO = new IntersectionObserver((ents) => {
      for (const en of ents) {
        if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.dataset.nav === en.target.id));
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["projects", "about", "work", "stack", "contact"].forEach((id) => { const s = document.getElementById(id); s && secIO.observe(s); });
  }

  /* ---------------- boot ---------------- */
  render();
  clock();
  const term = terminal();
  agentGraph();
  palette(term);
  scrollBits();
  $("#copy").addEventListener("click", copyEmail);
})();
