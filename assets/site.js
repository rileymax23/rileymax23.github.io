/* =====================================================================
   1) YOUR INFO. Edit this block and every page updates.
   ===================================================================== */
const CONFIG = {
  name: "Max Williams",                       // the name you go by
  legalName: "Riley Maxwell Williams",            // shown on the home page so it matches your resume
  initials: "MW",
  headline: "Finance graduate building forecasts, valuations, and models across industries with impact.",
  location: "Austin, TX",
  timezone: "America/Chicago",
  status: "Open to work",
  email: "rmaxwilliams04@gmail.com",
  phone: "",                                   // optional, e.g. "(512) 555-0100"; leave "" to hide
  linkedin: "https://www.linkedin.com/in/rmaxw04/",
  github: "",                                  // optional; leave "" to hide
  resume: "files/resume.pdf",
  headshot: "files/headshot.jpg"
};

/* =====================================================================
   2) YOUR PROJECTS. Shared by the home page and the projects page.
   id:     short name used in the link (projects.html#ecolab)
   video:  paste the YouTube link exactly as YouTube gives it (Share button
           or the address bar). Unlisted videos work. Any of these are fine:
             https://youtu.be/VIDEO_ID
             https://www.youtube.com/watch?v=VIDEO_ID
             https://youtu.be/VIDEO_ID?t=45   (starts at 0:45)
           Leave "" until the walkthrough is recorded.
   files:  type is shown on the file tile (XLSX, PDF, PPTX ...)
   ===================================================================== */
const PROJECTS = [
  {
    id: "clean-energy-risk-return",
    title: "Clean Energy Stocks: Risk vs. Return",
    category: "01 · Market",
    year: "Dec 2026",
    role: "Solo build",
    deliverables: "SQL database, Python notebook, Power BI page, video",
    status: "In progress",
    data: "10 years of daily stock prices; 10-year Treasury yields (FRED)",
    feeds: "Beta and cost of equity → Project 02",
    summary: "Did clean-energy stocks pay investors enough for the risk? Compares 10 clean-energy stocks and ETFs with the S&P 500 over 10 years, finds the mix with the best return for the risk taken, and estimates the sector's beta and cost of equity used to value Canadian Solar in Project 02.",
    findings: [
      "Ten years of real daily prices loaded into SQL and queried into monthly and yearly returns",
      "Python calculates return, volatility, Sharpe ratio and beta for each stock, then finds the best-balanced mix",
      "CAPM cost of equity for the clean-energy sector, with a Power BI page comparing everything to the S&P 500"
    ],
    tools: ["SQL", "Python", "CAPM", "Sharpe ratio", "Power BI"],
    video: "",
    files: []
  },
  {
    id: "canadian-solar-valuation",
    title: "Canadian Solar (NASDAQ: CSIQ) DCF & Sum-of-the-Parts",
    category: "02 · Company",
    year: "Dec 2026",
    role: "Solo build",
    deliverables: "Excel valuation model, one-page summary, video",
    status: "In progress",
    data: "Canadian Solar SEC filings; peer market data",
    feeds: "WACC and storage pricing → Project 03",
    summary: "A valuation of Canadian Solar, parent of Austin-based Recurrent Energy, built from its SEC filings. It values the manufacturing business and the Recurrent Energy project-development business separately, then adds them up to compare with the share price and end in a buy/hold/sell view.",
    findings: [
      "Historical financials pulled from Canadian Solar's filings into Excel with Power Query so the model refreshes each quarter",
      "WACC built with the beta from Project 01; manufacturing valued with a DCF, Recurrent Energy valued from its project pipeline",
      "Sum-of-the-parts bridge to a share price, WACC vs. terminal growth sensitivity, peer comps and a football-field chart"
    ],
    tools: ["Excel", "Power Query", "DCF", "WACC", "Sum-of-the-parts"],
    video: "",
    files: []
  },
  {
    id: "solar-storage-fpa",
    title: "Texas Solar + Storage Operator: Budget, Close & Reforecast",
    category: "03 · Operations",
    year: "Jan 2027",
    role: "Solo build",
    deliverables: "Excel budget & forecast model, Power BI dashboard, video",
    status: "In progress",
    data: "Fictional company built on real ERCOT prices and EIA / NREL cost benchmarks",
    feeds: "Uses Projects 01–02 → capstone memo",
    summary: "The FP&A work for a fictional Texas operator running a solar farm with a battery, built on real ERCOT prices and public cost data: an annual budget, a 12-month close cycle with variance commentary, a mid-year reforecast, and a decision on whether to build a second site.",
    findings: [
      "Driver-based budget (MW, capacity factor, power prices, battery revenue, O&M, headcount) with an integrated P&L and cash flow",
      "12 monthly closes: actuals stored in SQL, budget vs. actual with written variance commentary, accrual checks, a reforecast and a 13-week cash forecast",
      "Second-site capital request: NPV and IRR at the WACC from Project 02, with KPIs in a Power BI dashboard built with DAX"
    ],
    tools: ["Excel", "SQL", "Power BI", "DAX", "Variance analysis", "NPV / IRR"],
    video: "",
    files: []
  },
  {
    id: "capstone-memo",
    title: "Capstone: Investment Committee Memo & Deck",
    category: "Capstone",
    year: "Jan 2027",
    role: "Solo build",
    deliverables: "One-page memo, 10-slide deck, 5-minute video",
    status: "In progress",
    data: "Results from Projects 01–03",
    feeds: "The final answer",
    summary: "Brings the series together to answer one question: is Texas clean energy worth investing in, and how would a company run it? Delivered the way an FP&A team presents to leadership: a one-page memo, a short slide deck and a video walkthrough.",
    findings: [
      "One-page investment committee memo: the recommendation, three supporting numbers, the key risks and next steps",
      "10-slide deck walking from market (01) to company (02) to operations (03), with one chart per slide",
      "5-minute video presenting the recommendation the way it would be pitched to a CFO"
    ],
    tools: ["PowerPoint", "Executive summary", "Data storytelling", "Power BI"],
    video: "",
    files: []
    /* when ready, e.g.:
    files: [
      { type: "PDF", label: "Memo", url: "files/capstone-memo.pdf" },
      { type: "PDF", label: "Deck", url: "files/capstone-deck.pdf" },
      { type: "PPTX", label: "Deck (editable)", url: "files/capstone-deck.pptx" }
    ] */
  }
];

/* =====================================================================
   3) NEXT UP: the transit series (planned for 2027). Shown in its own
   section at the bottom of the projects page. When one is finished,
   move it into PROJECTS above.
   ===================================================================== */
const UPCOMING = {
  title: "Next up: Austin Transit Series",
  when: "Planned · 2027",
  intro: "A second series applying the same FP&A toolkit to public transit: capital decisions, operating costs and long-term funding.",
  projects: [
    {
      title: "CapMetro Electric vs. Hybrid Buses: Total Cost of Ownership",
      role: "Solo build",
      data: "CapMetro budgets and board documents; FTA National Transit Database",
      deliverables: "Excel cost model, Power BI page, video",
      summary: "Did CapMetro's 2024 decision to cap its electric fleet and buy more hybrid and diesel buses make financial sense? A 12-year cost comparison per bus: purchase price, charging infrastructure, energy and fuel, maintenance and federal grants.",
      tools: ["Excel", "NPV", "Scenario analysis", "Power BI"]
    },
    {
      title: "Project Connect: Funding vs. Cost Forecast",
      role: "Solo build",
      data: "Austin Transit Partnership and CapMetro budgets; Travis County tax-base data",
      deliverables: "Excel forecast model, one-page summary, video",
      summary: "A long-range forecast of Project Connect's dedicated property-tax revenue against light-rail construction and operating costs, testing how cost growth, interest rates and tax-base growth change the funding gap.",
      tools: ["Excel", "Forecasting", "Debt capacity", "Sensitivity analysis"]
    }
  ]
};

/* =====================================================================
   4) FROM SCHOOL: class projects, shown in their own section at the
   bottom of the projects page.
   ===================================================================== */
const SCHOOL = [
  {
    title: "UFC Underdog Betting Market Efficiency",
    course: "FIN 4301 Sports Finance · Fall 2026",
    role: "Four-person team · my part: data verification, regression and backtesting",
    summary: "Tested whether UFC underdogs priced at +200 or longer win more often than their betting odds imply, using a regression and a flat-stake, out-of-sample backtest.",
    results: "The market was efficient: underdogs at +200 or longer won about as often as their odds implied, so betting on them showed no reliable edge",
    status: "Solo rebuild planned",
    tools: ["Regression", "Backtesting", "Monte Carlo", "Excel"],
    // put each file in the files folder, then fill in its url, e.g. "files/ufc-deck.pdf"
    files: [
      { type: "PDF",  label: "Presentation deck", url: "" },
      { type: "XLSX", label: "Data & regression model", url: "" }
    ]
  },
  {
    title: "Ecolab Inc. Valuation & Forecast Model",
    course: "FIN 3313 Financial Management · Fall 2025",
    role: "Solo build",
    summary: "Forecast Ecolab's financial statements through 2029 and valued the company four ways: a DCF with perpetuity growth, a DCF with an exit multiple, EV/EBITDA and P/E comps against Dover, Xylem and STERIS. The 8.4% WACC uses a beta of 1.11 from my own CAPM regression of five years of monthly returns.",
    results: "Overvalued: the $256.13 share price was well above all four estimates ($113 to $175 per share). Holding the market price, the model implies 6.1% long-term growth, versus about 2% from fundamentals",
    tools: ["Excel", "DCF", "WACC / CAPM", "Regression", "Trading comps", "3-statement forecast"],
    files: [
      { type: "XLSX", label: "DCF model", url: "files/ecolab-dcf-model.xlsx" },
      { type: "PDF",  label: "Valuation write-up", url: "files/ecolab-valuation-writeup.pdf" }
    ]
  },
  {
    title: "[Company] Valuation",
    course: "FIN 3316 Financial Information Technologies · Fall 2025",
    role: "[Solo build / team and your part]",
    summary: "[One or two sentences on what you valued, how, and the question it answered.]",
    results: "[Your key result]",
    tools: ["Excel", "DCF", "Valuation"],
    files: [
      { type: "XLSX", label: "DCF model", url: "" }
    ]
  }
];

/* =====================================================================
   Below here runs the site. No need to edit.
   ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const pad = n => String(n).padStart(2, "0");

/* Turns any YouTube link into an ID, start time, embed URL and thumbnail */
function youtube(url) {
  if (!url) return null;
  url = url.trim();
  let id = null, start = 0;
  if (/^[\w-]{11}$/.test(url)) id = url;
  else {
    let u; try { u = new URL(url); } catch { return null; }
    const host = u.hostname.replace(/^www\.|^m\./, "");
    const parts = u.pathname.split("/").filter(Boolean);
    if (host === "youtu.be") id = parts[0];
    else if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      id = u.searchParams.get("v") || (["embed", "shorts", "live", "v"].includes(parts[0]) ? parts[1] : null);
    }
    const t = u.searchParams.get("t") || u.searchParams.get("start");
    if (t) {
      const m = t.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?/);
      start = /^\d+$/.test(t) ? +t : (+(m[1] || 0) * 3600 + +(m[2] || 0) * 60 + +(m[3] || 0));
    }
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return null;
  return {
    id, start,
    embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1${start ? "&start=" + start : ""}`,
    watch: `https://www.youtube.com/watch?v=${id}${start ? "&t=" + start + "s" : ""}`,
    thumb: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
    thumbSmall: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
  };
}

/* fill any element with data-cfg="email" etc. */
function fillConfig() {
  $$("[data-cfg]").forEach(el => { const v = CONFIG[el.dataset.cfg]; if (v) el.textContent = v; });
  $$("[data-href]").forEach(el => {
    const k = el.dataset.href, v = CONFIG[k];
    if (!v) { el.closest("[data-optional]")?.remove(); return; }
    el.href = k === "email" ? `mailto:${v}` : k === "phone" ? `tel:${v.replace(/[^\d+]/g, "")}` : v;
  });
  document.title = document.title.replace("{name}", CONFIG.name);
}

/* headshot with initials fallback */
function headshots() {
  $$(".portrait").forEach(p => {
    const img = $("img", p);
    $(".initials", p).textContent = CONFIG.initials;
    img.alt = `Headshot of ${CONFIG.name}`;
    img.onerror = () => p.classList.add("missing");
    img.src = CONFIG.headshot;
  });
}

/* live local clock in the top bar */
function clock() {
  const el = $("#clock"); if (!el) return;
  const tick = () => el.textContent = new Date().toLocaleTimeString("en-US", { timeZone: CONFIG.timezone, hour: "2-digit", minute: "2-digit", hour12: false }) + " CT";
  tick(); setInterval(tick, 15000);
}

/* keyboard shortcuts shown on buttons as [R] [L] ... */
function shortcuts() {
  const map = {};
  $$("[data-key]").forEach(el => map[el.dataset.key.toLowerCase()] = el);
  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
    const el = map[e.key.toLowerCase()]; if (el) { e.preventDefault(); el.click(); }
  });
}

/* scattered pixel motif */
function pixels() {
  $$(".pixels").forEach(box => {
    const n = +box.dataset.n || 90, cols = ["var(--olivewood)", "var(--bark)", "var(--sage)", "var(--parchment)"];
    let html = "";
    for (let i = 0; i < n; i++) {
      const x = Math.pow(Math.random(), 1.6) * 100, y = Math.random() * 100;
      const s = [4, 6, 8, 12][Math.floor(Math.random() * 4)];
      html += `<i style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;background:${cols[i % cols.length]}"></i>`;
    }
    box.innerHTML = html;
  });
}

function copyButtons() {
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const v = CONFIG[b.dataset.copy];
    try { await navigator.clipboard.writeText(v); } catch { prompt("Copy:", v); return; }
    const t = b.textContent; b.textContent = "COPIED"; b.classList.add("done");
    setTimeout(() => { b.textContent = t; b.classList.remove("done"); }, 1400);
  }));
}

/* ---------- the three hidden marks on the home page ---------- */
function secrets() {
  const spots = $$("[data-secret]"); if (!spots.length) return;
  const found = new Set();
  spots.forEach(el => el.addEventListener("click", e => {
    e.stopPropagation();
    if (found.has(el.dataset.secret)) return;
    found.add(el.dataset.secret);
    el.classList.add("found");
    if (found.size === spots.length) {
      try { localStorage.setItem("dd-unlocked", "1"); } catch {}
      const t = document.createElement("a");
      t.className = "toast"; t.href = "dd.html#unlock";
      t.innerHTML = `<span class="label">Secret found</span><b>Tulip Sweeper unlocked →</b>`;
      document.body.appendChild(t);
      setTimeout(() => location.href = "dd.html#unlock", 1600);
    }
  }));
}

/* ---------- ticker: repeat the set so it fills any screen and loops seamlessly ---------- */
function ticker() {
  const track = $(".ticker-track"); if (!track) return;
  const set = $(".ticker-set", track);
  const build = () => {
    $$(".ticker-set", track).slice(1).forEach(n => n.remove());
    const w = set.getBoundingClientRect().width || 1;
    const perHalf = Math.max(1, Math.ceil(window.innerWidth / w) + 1);   // one half must cover the screen
    for (let i = 1; i < perHalf * 2; i++) track.appendChild(set.cloneNode(true));
    track.style.setProperty("--tick-dur", (w * perHalf / 60).toFixed(1) + "s"); // ~60px per second
  };
  build();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  let t; window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(build, 200); });
}

/* ---------- home page ---------- */
function initHome() {
  const box = $("#featured"); if (!box) return;
  box.innerHTML = PROJECTS.map((p, i) => `
    <a class="slot${youtube(p.video) ? " has-thumb" : ""}" href="projects.html#${p.id}">
      ${youtube(p.video) ? `<img class="slot-thumb" src="${youtube(p.video).thumbSmall}" alt="" loading="lazy">` : ""}
      <span class="slot-idx">${pad(i + 1)}</span>
      <span class="slot-cat">${p.category}</span>
      <span class="slot-title">${p.title}</span>
      <span class="slot-foot"><span>${p.video ? "▶ Walkthrough" : "Walkthrough soon"}</span><span>→</span></span>
    </a>`).join("");
  $("#projCount").textContent = pad(PROJECTS.length);
}

/* ---------- projects page ---------- */
function initProjects() {
  const list = $("#plist"); if (!list) return;
  list.innerHTML = PROJECTS.map((p, i) => `
    <button class="prow" data-id="${p.id}">
      <span class="prow-idx">${pad(i + 1)}</span>
      <span><span class="prow-title">${p.title}</span><span class="prow-cat">${p.category} · ${p.year}</span></span>
    </button>`).join("");
  $$(".prow", list).forEach(b => b.addEventListener("click", () => { history.replaceState(null, "", "#" + b.dataset.id); show(b.dataset.id); }));
  $("#ptotal").textContent = pad(PROJECTS.length);

  function show(id) {
    const i = Math.max(0, PROJECTS.findIndex(p => p.id === id)), p = PROJECTS[i];
    $$(".prow").forEach(b => b.classList.toggle("active", b.dataset.id === p.id));
    $("#pcur").textContent = pad(i + 1);
    $("#ptitle").textContent = p.title;
    $("#psummary").textContent = p.summary;
    $("#pfind").innerHTML = p.findings.map(f => `<li>${f}</li>`).join("");
    $("#pspec").innerHTML = [["Level", p.category], ["Timeline", p.year], ["Role", p.role], ["Status", p.status], ["Data", p.data], ["Delivers", p.deliverables], ["Feeds", p.feeds]].filter(r => r[1])
      .map(([k, v]) => `<div class="spec-row"><span>${k}</span><b>${v}</b></div>`).join("");
    $("#ptools").innerHTML = p.tools.map(t => `<span class="tag">${t}</span>`).join("");
    const slots = Math.max(6, Math.ceil(p.files.length / 3) * 3);
    $("#pfiles").innerHTML = Array.from({ length: slots }, (_, k) => {
      const f = p.files[k];
      return f ? `<a class="file" href="${f.url}" target="_blank" rel="noopener"><b>${f.type}</b><span>${f.label}</span></a>`
               : `<span class="file empty"></span>`;
    }).join("");
    $("#pcount").textContent = p.files.length ? `${p.files.length}/${slots}` : "Uploading soon";
    const v = youtube(p.video), stage = $("#stage"), ext = $("#ytlink");
    if (v) {
      stage.innerHTML = `<button class="poster" aria-label="Play walkthrough: ${p.title}">
          <img src="${v.thumb}" alt="" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${v.thumbSmall}'}">
          <span class="play">▶ PLAY WALKTHROUGH</span></button>`;
      $(".poster", stage).onclick = () => stage.innerHTML =
        `<iframe src="${v.embed}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="${p.title} walkthrough"></iframe>`;
      ext.href = v.watch; ext.hidden = false;
    } else {
      stage.innerHTML = `<div class="nosignal"><div class="pixels" data-n="70"></div><span>WALKTHROUGH RECORDING<br>IN PROGRESS</span></div>`;
      ext.hidden = true;
      pixels();
    }
  }
  const step = d => {
    const i = PROJECTS.findIndex(p => p.id === location.hash.slice(1));
    const n = PROJECTS[(Math.max(0, i) + d + PROJECTS.length) % PROJECTS.length];
    history.replaceState(null, "", "#" + n.id); show(n.id);
  };
  $("#prev").onclick = () => step(-1);
  $("#next").onclick = () => step(1);
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  const school = $("#school");
  if (school && typeof SCHOOL !== "undefined") {
    school.innerHTML = `
      <div class="up-head"><h2>From school</h2><span class="label">Class projects</span></div>
      <div class="up-grid">${SCHOOL.map(p => `
        <article class="up-card done">
          <span class="label">${p.course}</span>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="up-spec">${[["Role", p.role], ["Result", p.results], ["Status", p.status]].filter(r => r[1]).map(([k, v]) => `<div class="spec-row"><span>${k}</span><b>${v}</b></div>`).join("")}</div>
          <div class="tags">${p.tools.map(t => `<span class="tag">${t}</span>`).join("")}</div>
          ${p.files && p.files.length ? `<div class="up-files"><span class="label">Downloads</span><div class="dl-row">${p.files.map(f => f.url
              ? `<a class="dl" href="${f.url}" download><b>${f.type}</b><span>${f.label}</span><i>↓</i></a>`
              : `<span class="dl soon" title="Uploading soon"><b>${f.type}</b><span>${f.label}</span><i>soon</i></span>`).join("")}</div></div>` : ""}
        </article>`).join("")}</div>`;
  }
  // side jump menu: highlight the section in view
  const jumps = $$(".jump a");
  if (jumps.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) jumps.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-40% 0px -55% 0px" });
    jumps.forEach(a => { const t = document.querySelector(a.getAttribute("href")); if (t) io.observe(t); });
  }
  const up = $("#upcoming");
  if (up && typeof UPCOMING !== "undefined") {
    up.innerHTML = `
      <div class="up-head"><h2>${UPCOMING.title}</h2><span class="label">${UPCOMING.when}</span></div>
      <p class="up-intro">${UPCOMING.intro}</p>
      <div class="up-grid">${UPCOMING.projects.map((p, i) => `
        <article class="up-card">
          <span class="label">T${pad(i + 1)} · Planned</span>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="up-spec">${[["Timeline", "2027"], ["Role", p.role], ["Data", p.data], ["Delivers", p.deliverables]].filter(r => r[1]).map(([k, v]) => `<div class="spec-row"><span>${k}</span><b>${v}</b></div>`).join("")}</div>
          <div class="tags">${p.tools.map(t => `<span class="tag">${t}</span>`).join("")}</div>
        </article>`).join("")}</div>`;
  }
  show(location.hash.slice(1));
}

/* ---------- connect page ---------- */
/* Messages are delivered by Web3Forms (free, 250/month). The access key is safe to be public. */
const FORM_KEY = "9fa146f6-57ff-4cd2-b503-1874bb59cc08";
function initConnect() {
  const f = $("#compose"); if (!f) return;
  const st = $("#f-status"), btn = f.querySelector('button[type="submit"]');
  const say = (msg, kind) => { st.textContent = msg; st.dataset.kind = kind || ""; };
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const d = new FormData(f);
    if (d.get("botcheck")) return;
    const name = (d.get("name") || "").trim(), email = (d.get("email") || "").trim(), msg = (d.get("message") || "").trim();
    if (!name || !msg) return say("Please add your name and a message.", "err");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say("Please enter a valid email so I can reply.", "err");
    if (FORM_KEY.startsWith("PASTE")) return say(`Messaging isn't switched on yet. Email me at ${CONFIG.email}.`, "err");
    btn.disabled = true; say("Sending...");
    const company = (d.get("company") || "").trim(), phone = (d.get("phone") || "").trim();
    const payload = {
      access_key: FORM_KEY,
      subject: `Portfolio: ${(d.get("subject") || "").trim() || "New message"} (from ${name})`,
      from_name: "Max Williams Portfolio",
      replyto: email,
      name, email, phone: phone || "Not given", company: company || "Not given",
      message: msg, botcheck: ""
    };
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const out = await r.json().catch(() => ({}));
      if (!r.ok || !out.success) throw new Error(out.message || "failed");
      f.reset(); say(`Thanks, ${name.split(" ")[0]}. Your message is on its way, and I'll reply to ${email}.`, "ok");
    } catch (err) {
      say(`That didn't go through. Try again, or email me at ${CONFIG.email}.`, "err");
    } finally { btn.disabled = false; }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  fillConfig(); headshots(); secrets(); ticker(); clock(); pixels(); copyButtons();
  initHome(); initProjects(); initConnect();
  shortcuts();
  const y = $("#yr"); if (y) y.textContent = new Date().getFullYear();
});
