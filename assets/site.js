/* =====================================================================
   1) YOUR INFO. Edit this block and every page updates.
   ===================================================================== */
const CONFIG = {
  name: "Max Williams",                       // the name you go by
  legalName: "Riley Maxwell Williams",            // shown on the home page so it matches your resume
  initials: "MW",
  headline: "Finance graduate building forecasts, valuations, and models across humanity-focused industries.",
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
    blurb: "Ten years of risk-adjusted returns for eight clean energy stocks and two ETFs against the S&P 500, with an efficient frontier and a test of how the best mix performed in later years.",
    title: "Clean Energy Equities: Risk-Return Analysis",
    category: "01 · Market",
    year: "Dec 2026",
    role: "Equity Research Analyst",
    deliverables: "Research paper, Power BI dashboard, SQL Server database, Python scripts, results tables",
    status: "Draft; final numbers after the Dec 31, 2026 close",
    data: "Daily prices from Yahoo Finance for 8 stocks, 2 ETFs and SPY, January 2017 to December 2026 with dividends; 3-month T-bill yields from FRED (DTB3)",
    feeds: "Peer-group betas and cost of equity → Project 02",
    summary: "Did clean energy stocks pay investors enough for the risk? Compares eight clean energy stocks and two sector ETFs with the S&P 500 over 120 months (2017–2026), builds an efficient frontier from the eight stocks, and tests whether the best mix still performs well in the years after it was picked.",
    findings: [
      "No stock or fund beat the S&P 500 on Sharpe ratio (SPY 0.80; the closest was Enphase at 0.70), and four of the eight stocks fell more than 90% from their highs",
      "The best mix, picked with hindsight, only tied the S&P 500 (0.81 vs. 0.80) with more than twice the volatility. A mix picked on 2017–2021 data lost 9.9% a year from 2022 to 2026 while the S&P 500 gained 10.7%",
      "Equipment makers moved more than the market (betas 1.33 to 1.62) and power plant owners less (0.46 to 0.72), with Sunrun the outlier at 2.29"
    ],
    tools: ["SQL Server", "Python", "Efficient frontier", "Sharpe ratio", "Beta", "Power BI"],
    video: "",
    media: [
      { label: "Paper preview", href: "files/clean-energy-risk-return-paper.pdf",
        pages: ["files/p01/paper-1.jpg", "files/p01/paper-2.jpg", "files/p01/paper-3.jpg", "files/p01/paper-4.jpg", "files/p01/paper-5.jpg"] }
    ],
    files: [
      { type: "PDF",  label: "Research paper",      url: "files/clean-energy-risk-return-paper.pdf" },
      { type: "PDF",  label: "Power BI dashboard",  url: "files/clean-energy-dashboard.pdf" },
      { type: "XLSX", label: "Results tables",      url: "files/clean-energy-results-tables.xlsx" },
      { type: "SQL",  label: "SQL Server queries",  url: "files/clean-energy-sql-queries.sql" },
      { type: "ZIP",  label: "Python scripts",      url: "files/clean-energy-python-code.zip" }
    ]
  },
  {
    id: "canadian-solar-valuation",
    blurb: "Segment DCF built from SEC filings, with a WACC build, sensitivity tables, trading comps and a price target.",
    title: "Canadian Solar (CSIQ) Sum-of-the-Parts Valuation",
    category: "02 · Company",
    year: "Dec 2026",
    role: "Valuation Analyst",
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
    blurb: "Driver-based budget, 12 months of budget vs. actual variance analysis, a mid-year reforecast and a second-site NPV/IRR.",
    title: "Solar-Plus-Storage Operating Budget & Reforecast",
    category: "03 · Operations",
    year: "Jan 2027",
    role: "FP&A Analyst",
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
    blurb: "Investment recommendation drawing on the full series: one-page memo, 10-slide deck and video walkthrough.",
    title: "Texas Clean Energy Investment Committee Memo",
    category: "Capstone",
    year: "Jan 2027",
    role: "Investment Analyst",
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
  when: "Planned for 2027",
  intro: "A second series applying the same FP&A toolkit to public transit: capital decisions, operating costs and long-term funding.",
  projects: [
    {
      title: "CapMetro Fleet Electrification: Total Cost of Ownership",
      role: "Capital Planning Analyst",
      data: "CapMetro budgets and board documents; FTA National Transit Database",
      deliverables: "Excel cost model, Power BI page, video",
      summary: "Did CapMetro's 2024 decision to cap its electric fleet and buy more hybrid and diesel buses make financial sense? A 12-year cost comparison per bus: purchase price, charging infrastructure, energy and fuel, maintenance and federal grants.",
      tools: ["Excel", "NPV", "Scenario analysis", "Power BI"]
    },
    {
      title: "Project Connect Funding Gap Forecast",
      role: "Public Finance Analyst",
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
    title: "UFC Betting Market Efficiency Study",
    course: "FIN 4301 Sports Finance · Fall 2026",
    role: "Four-person team · my part: data verification, regression and backtesting",
    summary: "Tested whether UFC underdogs priced at +200 or longer win more often than their odds imply, using 1,365 fights from Nov 2014 to Sep 2023: a calibration regression, odds buckets, a train/test backtest of three betting rules and a 10,000-run Monte Carlo.",
    results: "Hypothesis rejected: no profitable edge. Underdogs won 22.6% of the time against a 25.1% implied chance, every betting rule lost money out of sample, and the -11.8% ROI had about a 1% chance of being bad luck",
    status: "Solo rebuild planned",
    tools: ["Regression", "Backtesting", "Monte Carlo", "Excel"],
    files: [
      { type: "PDF",  label: "Presentation deck", url: "files/ufc-underdog-deck.pdf" },
      { type: "XLSX", label: "Data & regression model", url: "files/ufc-underdog-model.xlsx" }
    ]
  },
  {
    title: "Ecolab Inc. Valuation & Forecast Model",
    course: "FIN 3313 Financial Management · Fall 2025",
    role: "Valuation Analyst",
    summary: "Forecast Ecolab's financial statements through 2029 and valued the company four ways: a DCF with perpetuity growth, a DCF with an exit multiple, EV/EBITDA and P/E comps against Dover, Xylem and STERIS. The 8.4% WACC uses a beta of 1.11 from my own CAPM regression of five years of monthly returns.",
    results: "Overvalued: the $256.13 share price was well above all four estimates ($113 to $175 per share). Holding the market price, the model implies 6.1% long-term growth, versus about 2% from fundamentals",
    tools: ["Excel", "DCF", "WACC / CAPM", "Regression", "Trading comps", "3-statement forecast"],
    files: [
      { type: "XLSX", label: "DCF model", url: "files/ecolab-dcf-model.xlsx" },
      { type: "PDF",  label: "Valuation write-up", url: "files/ecolab-valuation-writeup.pdf" }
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
    const t = b.textContent; b.textContent = "Copied"; b.classList.add("done");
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
      t.innerHTML = `Secret found. <b>Tulip Sweeper unlocked</b>`;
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

/* ---------- v3 helpers ---------- */
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const cleanCat = c => String(c).replace(/^\d+\s*·\s*/, "");          // "01 · Market" -> "Market"
const fileLinks = files => {
  const ready = (files || []).filter(f => f.url);
  return ready.length
    ? `<p class="files">${ready.map(f => `<a href="${f.url}" download>${esc(f.label)} <span>${f.type}</span></a>`).join("")}</p>`
    : "";
};
const facts = rows => `<dl class="facts">${rows.filter(r => r[1]).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;

/* ---------- home: featured slider (auto-advances, pauses on hover/focus) ---------- */
const SLIDES = [
  { kicker: "Clean energy series", title: "Is clean energy the future of Texas? Four solo projects, from market risk down to one operator's budget.", href: "projects.html#series", cta: "See the series" },
  { kicker: "Valuation", title: "Ecolab came out overvalued: a $256 share price against my $113 to $175 range.", href: "projects.html#school", cta: "See the model" },
  { kicker: "Market efficiency", title: "UFC underdogs won less often than their odds implied: 22.6% against 25.1%.", href: "projects.html#school", cta: "See the study" },
  { kicker: "Next up", title: "An Austin transit series on CapMetro fleet costs and Project Connect funding, planned for 2027.", href: "projects.html#upcoming", cta: "See what's planned" }
];
function slider() {
  const box = $("#slider"); if (!box) return;
  const DUR = 6500;
  box.innerHTML = `
    <div class="slides">${SLIDES.map((s, i) => `
      <a class="slide${i ? "" : " on"}" href="${s.href}" aria-hidden="${i ? "true" : "false"}" ${i ? 'tabindex="-1"' : ""}>
        <span class="kicker">${esc(s.kicker)}</span>
        <span class="stitle">${esc(s.title)}</span>
        <span class="scta">${esc(s.cta)}</span>
      </a>`).join("")}</div>
    <div class="sbar">${SLIDES.map((s, i) => `<button class="sdot" aria-label="Show slide ${i + 1}: ${esc(s.kicker)}"><i></i><span>${esc(s.kicker)}</span></button>`).join("")}</div>`;
  const slides = $$(".slide", box), dots = $$(".sdot", box);
  let cur = 0, timer = null, paused = false;
  const go = n => {
    cur = (n + SLIDES.length) % SLIDES.length;
    slides.forEach((s, i) => { const on = i === cur; s.classList.toggle("on", on); s.setAttribute("aria-hidden", !on); on ? s.removeAttribute("tabindex") : s.setAttribute("tabindex", "-1"); });
    dots.forEach((d, i) => { d.classList.toggle("on", i === cur); d.classList.toggle("past", i < cur); d.querySelector("i").style.animation = "none"; void d.offsetWidth; d.querySelector("i").style.animation = ""; });
    box.style.setProperty("--sdur", DUR + "ms");
    clearTimeout(timer); if (!paused) timer = setTimeout(() => go(cur + 1), DUR);
  };
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  const pause = on => { paused = on; box.classList.toggle("paused", on); if (on) clearTimeout(timer); else go(cur); };
  box.addEventListener("mouseenter", () => pause(true)); box.addEventListener("mouseleave", () => pause(false));
  box.addEventListener("focusin", () => pause(true)); box.addEventListener("focusout", () => pause(false));
  go(0);
}

/* ---------- scroll reveals and counting numbers ---------- */
function reveals() {
  const els = $$(".rv"); const nums = $$("[data-count]");
  const count = el => {
    const end = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || "", t0 = performance.now(), dur = 1400;
    /* Doto's period and comma look alike, so draw the decimal point and thousands gap ourselves */
    const fmt = v => (el.dataset.comma
      ? String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '<i class="sep"></i>')
      : v.toFixed(dec).replace(".", '<i class="pt"></i>')) + suf;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.innerHTML = fmt(end * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in"); io.unobserve(en.target);
    $$("[data-count]", en.target).forEach(count);
  }), { threshold: .2 });
  els.forEach(e => io.observe(e));
  nums.forEach(n => { if (!n.closest(".rv")) count(n); });
}

function initHome() {
  const box = $("#featured");
  if (box) box.innerHTML = PROJECTS.map((p, i) => `
    <li><a href="projects.html#${p.id}">
      <span class="num">${pad(i + 1)}</span>
      <span class="ft">
        <span class="fmeta">${esc(cleanCat(p.category))}, ${esc(p.year)}</span>
        <span class="ftitle">${esc(p.title)}</span>
        <span class="fsum">${esc(p.blurb || p.summary.split(/(?<=[.?!])\s/)[0])}</span>
      </span>
    </a></li>`).join("");
  reveals();
}

/* ---------- projects page ---------- */
function video(p) {
  const v = youtube(p.video);
  if (!v) return `<div class="stage empty"><span>Walkthrough video coming soon</span></div>`;
  return `<div class="stage"><button class="poster" data-embed="${v.embed}" aria-label="Play walkthrough: ${esc(p.title)}">
      <img src="${v.thumb}" alt="" loading="lazy" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${v.thumbSmall}'}">
      <span class="play">Play walkthrough</span></button></div>`;
}
/* a project's preview panel: tabs for each view (images, or a paper shown page by page) */
function mediaPanel(p) {
  const tabs = p.media.map((m, i) => `<button class="mtab${i ? "" : " on"}" data-m="${i}" aria-pressed="${!i}">${esc(m.label)}</button>`).join("");
  const views = p.media.map((m, i) => {
    const body = m.pages
      ? `<div class="pager-view" data-page="0">
           <div class="page-scroll"><img src="${m.pages[0]}" alt="${esc(p.title)}, page 1 of ${m.pages.length}" data-pages='${JSON.stringify(m.pages)}'></div>
           <div class="page-bar"><button class="pg-prev" aria-label="Previous page">Previous</button><span class="pg-count">Page 1 of ${m.pages.length}</span><button class="pg-next" aria-label="Next page">Next</button><a href="${m.href}" target="_blank" rel="noopener">Open full PDF</a></div>
         </div>`
      : `<a class="media-img" href="${m.href}" target="_blank" rel="noopener"><img src="${m.src}" alt="${esc(m.alt || m.label)}" loading="lazy"></a>`;
    return `<div class="mview" data-m="${i}"${i ? " hidden" : ""}>${body}</div>`;
  }).join("");
  const bar = p.media.length > 1
    ? `<div class="mtabs" role="group" aria-label="Preview">${tabs}</div>`
    : `<div class="mtabs"><span class="mtab on">${esc(p.media[0].label)}</span></div>`;   // one view: a plain heading in the tab style
  return `<div class="media">${bar}<div class="mstage">${views}</div></div>`;
}
function initMediaEvents(root) {
  root.addEventListener("click", e => {
    const t = e.target.closest("button.mtab[data-m]");   // only real tabs switch views; the single heading does nothing
    if (t) {
      const box = t.closest(".media");
      $$(".mtab", box).forEach(b => { const on = b === t; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      $$(".mview", box).forEach(v => v.hidden = v.dataset.m !== t.dataset.m);
      return;
    }
    const nav = e.target.closest(".pg-prev, .pg-next");
    if (nav) {
      const view = nav.closest(".pager-view"), img = $("img", view), pages = JSON.parse(img.dataset.pages);
      let n = +view.dataset.page + (nav.classList.contains("pg-next") ? 1 : -1);
      n = (n + pages.length) % pages.length; view.dataset.page = n;
      img.src = pages[n]; img.alt = img.alt.replace(/page \d+/, "page " + (n + 1));
      $(".pg-count", view).textContent = `Page ${n + 1} of ${pages.length}`;
      $(".page-scroll", view).scrollTop = 0;
    }
  });
}

function initProjects() {
  const tabs = $("#vtabs"); if (!tabs) return;
  tabs.innerHTML = PROJECTS.map((p, i) => `<button role="tab" data-id="${p.id}"><span class="num">${pad(i + 1)}</span>${esc(cleanCat(p.category))}</button>`).join("");
  const panel = $("#vproj");
  function show(id) {
    const i = Math.max(0, PROJECTS.findIndex(p => p.id === id)), p = PROJECTS[i];
    $$("button", tabs).forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.classList.toggle("on", k === i); });
    $("#vcount").textContent = `${pad(i + 1)} / ${pad(PROJECTS.length)}`;
    panel.innerHTML = `
      <div class="vmain">
        <p class="vmeta">${esc(cleanCat(p.category))}, ${esc(p.year)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="lede">${esc(p.summary)}</p>
        <ul class="findings">${p.findings.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>
      <div class="vside">
        ${p.media ? mediaPanel(p) : video(p)}
        ${facts([["Role", p.role], ["Status", p.status], ["Data", p.data], ["Delivers", p.deliverables], ["Tools", p.tools.join(", ")]])}
        ${fileLinks(p.files)}
      </div>`;
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    return p;
  }
  initMediaEvents(panel);
  const pick = id => { history.replaceState(null, "", "#" + id); show(id); };
  $$("button", tabs).forEach(b => b.addEventListener("click", () => pick(b.dataset.id)));
  const curIdx = () => Math.max(0, PROJECTS.findIndex(p => p.id === location.hash.slice(1)));
  $("#prev").onclick = () => pick(PROJECTS[(curIdx() - 1 + PROJECTS.length) % PROJECTS.length].id);
  $("#next").onclick = () => pick(PROJECTS[(curIdx() + 1) % PROJECTS.length].id);
  panel.addEventListener("click", e => {
    const b = e.target.closest(".poster"); if (!b) return;
    b.parentElement.innerHTML = `<iframe src="${b.dataset.embed}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Project walkthrough"></iframe>`;
  });
  window.addEventListener("hashchange", () => { const id = location.hash.slice(1); if (PROJECTS.some(p => p.id === id)) { show(id); $("#series").scrollIntoView(); } });
  const h = location.hash.slice(1);
  show(PROJECTS.some(p => p.id === h) ? h : PROJECTS[0].id);
  if (PROJECTS.some(p => p.id === h)) $("#series").scrollIntoView();

  const up = $("#upcoming-list");
  if (up) up.innerHTML = UPCOMING.projects.map((p, i) => `
    <article class="mini">
      <p class="vmeta"><span class="num">${pad(i + 1)}</span> Transit</p>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <p class="tools">${esc(p.tools.join(", "))}</p>
    </article>`).join("");

  const sc = $("#school-list");
  if (sc) sc.innerHTML = SCHOOL.map(p => `
    <article class="mini">
      <p class="vmeta">${esc(p.course.replace(" · ", ", "))}</p>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <p class="result">${esc(p.results)}</p>
      ${facts([["Role", p.role], ["Status", p.status]])}
      ${fileLinks(p.files)}
    </article>`).join("");
}

/* ---------- about page: photo gallery ----------
   Put each photo in files/photos/ and add a line here. Wide photos can take
   two columns with wide: true. Captions are optional. */
const PHOTOS = [
  { src: "files/photos/o2.jpg",  alt: "A 1940 stone tunnel under a foggy, moss-covered forest hillside" },
  { src: "files/photos/p1.jpg",  alt: "Tram tracks curving over cobblestones toward a green-domed baroque church in Prague" },
  { src: "files/photos/p2.jpg",  alt: "An ornate silver tomb under red drapes inside a Gothic cathedral" },
  { src: "files/photos/p3.jpg",  alt: "Sunlight through tall Gothic cathedral windows and ribbed vaulting" },
  { src: "files/photos/p5.jpg",  alt: "Cherry blossoms framing a neo-Renaissance concert hall on a cobblestone square" },
  { src: "files/photos/lm1.jpg", alt: "A limestone bluff over a quiet green river on a misty day" },
  { src: "files/photos/p6.jpg",  alt: "The Charles Bridge and Prague's old town reflected in the Vltava river" },
  { src: "files/photos/s1.jpg",  alt: "A full moon rising over hills at a pink sunset, seen through power lines" },
  { src: "files/photos/s2.jpg",  alt: "Light through tall stained-glass windows in a Gothic library reading room" },
  { src: "files/photos/p4.jpg",  alt: "A carved Gothic cathedral portal above bronze doors" },
  { src: "files/photos/o1.jpg",  alt: "A snow-capped mountain rising behind downtown towers and evergreens" }
];
function initGallery() {
  const g = $("#gallery"); if (!g) return;
  reveals();
  g.innerHTML = PHOTOS.length
    ? PHOTOS.map(p => `<figure class="shot${p.wide ? " wide" : ""}"><button class="zoom" aria-label="Enlarge photo: ${esc(p.alt || "")}"><img src="${p.src}" alt="${esc(p.alt || "")}" loading="lazy" decoding="async"></button>${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>`).join("")
    : Array.from({ length: 6 }, (_, i) => `<figure class="shot empty"><span>Photo ${i + 1}</span></figure>`).join("");
  // click a photo to see it large; click anywhere outside it, press Esc or use Close to go back
  if (PHOTOS.length) {
    const box = document.createElement("div");
    box.className = "lightbox"; box.hidden = true;
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Enlarged photo");
    box.innerHTML = `<button class="lb-close">Close</button><img alt="">`;
    document.body.appendChild(box);
    const big = box.querySelector("img"), closeBtn = box.querySelector(".lb-close");
    let opener = null;
    const close = () => {
      box.classList.remove("open");
      document.body.style.overflow = "";
      setTimeout(() => { box.hidden = true; big.removeAttribute("src"); }, 250);
      if (opener) opener.focus();
    };
    g.addEventListener("click", e => {
      const b = e.target.closest(".zoom"); if (!b) return;
      const img = b.querySelector("img");
      opener = b; big.src = img.currentSrc || img.src; big.alt = img.alt;
      box.hidden = false; document.body.style.overflow = "hidden";
      requestAnimationFrame(() => box.classList.add("open"));
      closeBtn.focus();
    });
    box.addEventListener("click", e => { if (e.target !== big) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !box.hidden) close(); });
  }
  // each photo fades up into place as it scrolls into view
  if (!("IntersectionObserver" in window)) { $$(".shot").forEach(s => s.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
  $$(".shot").forEach(s => io.observe(s));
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
  initHome(); initProjects(); initConnect(); initGallery();
  shortcuts();
  const y = $("#yr"); if (y) y.textContent = new Date().getFullYear();
});
