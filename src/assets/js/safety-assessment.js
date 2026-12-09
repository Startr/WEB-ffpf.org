/* Safety assessment (/resources/safety-assessment/).
   Ported from Alexander's draft (2026-12-09). Everything typed stays in this
   browser: answers autosave to localStorage on every change, the last place
   worked on is remembered, and a draft moves between devices only as a file
   the user saves and opens. Nothing is sent anywhere.
   Styling is startr.style inline props with the kit's colour tokens; no classes. */
(function () {
  "use strict";

  var GROUPS = [
    { key: "H", name: "Health", sub: "Bodies, medication, food, waste, animals.",
      items: [
        { id: "H1", t: "Food and water: safe, in date, reachable",
          h: "Look at what they actually ate this week, not what is stored." },
        { id: "H2", t: "Medications current, refilled, and taken as prescribed",
          h: "Count bottles. Expired or unfilled is a signal, not a moral failure." },
        { id: "H3", t: "Toilet, shower, and hand-washing are usable",
          h: "Working plumbing matters more than a tidy room." },
        { id: "H4", t: "No untreated wounds, sores, or skin breakdown" },
        { id: "H5", t: "Chronic conditions and mobility aids are functional",
          h: "Walker, oxygen, CPAP, glasses, hearing aids, wound care." },
        { id: "H6", t: "Dependents and pets are safe and cared for",
          h: "Pets are often the reason someone accepts help. Include them." },
        { id: "H7", t: "Somewhere safe to sleep, off the floor, warm enough" }
      ] },
    { key: "O", name: "Obstacles", sub: "Getting in, getting out, and reaching anything.",
      items: [
        { id: "O1", crit: true, t: "Primary exit reachable without climbing over or squeezing past",
          h: "If they had to leave in the dark, in sixty seconds, could they?" },
        { id: "O2", crit: true, t: "Secondary exit — window, back door, or stair — usable" },
        { id: "O3", t: "A walking path exists without turning sideways",
          h: "Shoulder-width is the practical test." },
        { id: "O4", t: "Doors and windows open fully, including inward swing",
          h: "An inward-opening door that cannot clear traps people during a fire." },
        { id: "O5", t: "Stairs, railings, and landings clear and sound" },
        { id: "O6", crit: true, t: "Responders could enter and carry someone out",
          h: "Think stretcher, gurney, and hose-line access." },
        { id: "O7", t: "Stored items are not blocking things the person needs daily",
          h: "A blocked fridge, bed, or medication shelf is its own hazard." }
      ] },
    { key: "M", name: "Mental health and capacity", sub: "Record observations. Do not write diagnoses.",
      items: [
        { id: "M1", t: "Person can describe the risks in their own words",
          h: "Insight, partial insight, and disagreement are three different findings." },
        { id: "M2", t: "Decision-making capacity for this specific choice",
          h: "Capacity is decision-specific and can change. It is not a global verdict." },
        { id: "M3", t: "Mood, grief, trauma, psychosis, or substance use noted",
          h: "Write what you saw and heard, in plain language." },
        { id: "M4", t: "Memory, orientation, or executive function concerns",
          h: "Did they know the day, the place, why you were there?" },
        { id: "M5", t: "Willingness to accept any help, at any size",
          h: "One box. One hallway. One appointment. Small yeses count." },
        { id: "M6", t: "What they say they want is on the record",
          h: "Copied nearly verbatim into the section below." },
        { id: "M7", t: "Existing supports: family, clinic, faith, neighbour, case manager" }
      ] },
    { key: "E", name: "Endangerment", sub: "Fire, utilities, contamination, instability.",
      items: [
        { id: "E1", crit: true, t: "Fire load: paper, fabric, or fuel near a heat or ignition source" },
        { id: "E2", crit: true, t: "Working smoke alarms on every level and near sleeping areas",
          h: "Cheapest, highest-yield item on this entire page." },
        { id: "E3", t: "Ignition risks: smoking, candles, space heaters, cooking, damaged cords",
          h: "Cooking and smoking are the leading ignition causes in cluttered homes." },
        { id: "E4", crit: true, t: "Utilities are safe, or intentionally shut off and made safe" },
        { id: "E5", t: "Human waste, sharps, mould, pests, or chemical exposure present" },
        { id: "E6", t: "Trip, fall, and crush hazards from unstable stacks" },
        { id: "E7", t: "Weapons, ammunition, or flammables stored unsafely" },
        { id: "E8", t: "Vents, dryer ducts, or chimney not blocked" }
      ] },
    { key: "S", name: "Structure", sub: "The building, its services, and who holds authority.",
      items: [
        { id: "S1", crit: true, t: "Building is safe to occupy: roof, walls, floors, load-bearing" },
        { id: "S2", t: "Heating and cooling adequate for this season" },
        { id: "S3", t: "Plumbing functional: no leaks, standing water, or backup" },
        { id: "S4", t: "Rooms can still serve their purpose",
          h: "A bedroom is a bedroom only if someone can sleep in it." },
        { id: "S5", t: "Address numbers visible and access path clear for EMS" },
        { id: "S6", t: "Authority identified: owner, tenant, landlord, guardian, trustee" },
        { id: "S7", t: "Anything already scheduled or agreed — repairs, inspections, visits",
          h: "Write it with a date and a name attached." }
      ] }
  ];

  var CIR = {
    1: "No clutter. Furniture used as intended, room functions completely, surfaces clear.",
    2: "A few things out of place. Every surface still usable as a surface.",
    3: "Mild clutter on some surfaces. Room functions fully; nothing needs moving to use it.",
    4: "Clutter on most surfaces. Walking is easy; one seat or worktop may be unusable.",
    5: "Clutter reaching furniture height in places. Movement takes some attention.",
    6: "Clutter covers surfaces and some furniture is unusable. Walking requires care.",
    7: "Clutter to knee or waist height. Pathways narrow. One or more rooms unusable for its purpose.",
    8: "Clutter to shoulder or head height in places. Movement requires turning sideways. Exits at risk.",
    9: "Clutter near the ceiling, stacked and unstable. Rooms unusable. An exit is blocked or nearly so."
  };

  var ROOMS = ["Living room", "Kitchen", "Bedroom", "Bathroom", "Hall / stair", "Entry / exit", "Other"];
  var VALUES = { ok: "OK", watch: "Watch", urgent: "Urgent" };
  var TINT = { ok: "var(--good-bg)", watch: "var(--warn-bg)", urgent: "var(--bad-bg)" };
  var FIELDS = ["date", "where", "who", "present", "want", "worry", "help", "agreed"];
  var KEY = "ffpf-safety-assessment-v1";

  /* Inline prop strings, as in src/_data/ui.js. */
  var S = {
    group: "--mb:2rem",
    rule: "--d:flex; --ai:center; --g:.75rem; --ff:var(--font-mono); --size:.72rem; --tt:uppercase; --ls:.12em; --c:var(--primary-deep); --m:0 0 .4rem",
    letter: "--d:inline-grid; --ai:center; --ji:center; --w:1.9rem; --h:1.9rem; --radius:.45rem; --bgi:linear-gradient(135deg, var(--primary), var(--primary-deep)); --c:var(--button-text); --size:.9rem; --weight:800; --ls:0",
    sub: "--m:0 0 .75rem; --c:var(--text-bright)",
    list: "--d:grid; --g:.6rem; --m:0; --p:0; list-style:none",
    row: "--d:grid; --gtc:1fr; --gtc-md:1fr auto; --ai:center; --g:.6rem 1rem; --p:.85rem 1rem; --radius:.5rem; --b:1px solid var(--sheet-edge); --bg:var(--background); --boxs:var(--paper); --boxs-pt:none; --tn:background var(--dur-1) var(--ease-out)",
    text: "--m:0; --weight:600",
    hint: "--m:.2rem 0 0; --size:.88rem; --c:var(--text-muted)",
    crit: "--d:inline-flex; --p:.1rem .5rem; --mr:.4rem; --radius:999px; --b:1px solid var(--primary-deep); --c:var(--primary-deep); --size:.7rem; --weight:700; --tt:uppercase; --ls:.06em; --va:middle",
    tri: "--d:flex; --g:.35rem; --d-pt:none",
    tbtn: "--p:.45rem .85rem; --radius:999px; --b:1px solid var(--sheet-edge); --bg:var(--background); --c:var(--text-main); --size:.88rem; --weight:600; --oe-focus:2px solid var(--primary); --oo:2px",
    mark: "--d:none; --d-pt:inline; --weight:700",
    cirRow: "--d:grid; --gtc:1fr; --gtc-md:9rem 1fr; --ai:center; --g:.35rem 1rem; --p:.5rem 0; --bb:1px solid var(--sheet-edge)",
    cirName: "--weight:600",
    cirBtns: "--d:grid; --gtc:repeat(9, minmax(0, 1fr)); --g:.3rem",
    cbtn: "--p:.45rem 0; --radius:.4rem; --b:1px solid var(--sheet-edge); --c:var(--text-main); --weight:700; --oe-focus:2px solid var(--primary); --oo:2px",
    li: "--m:0 0 .25rem"
  };

  var state = blank();
  var $ = function (id) { return document.getElementById(id); };
  var homesEl = $("homes"), cirEl = $("cir"), anchorEl = $("cir-anchor");
  var ANCHOR_HINT = "Tap a number to see what it means.";

  function blank() { return { v: 1, savedAt: null, pos: null, items: {}, cir: {}, fields: {} }; }
  function el(tag, style, text) {
    var e = document.createElement(tag);
    if (style) e.setAttribute("style", style);
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---------- render: HOMES groups ---------- */
  GROUPS.forEach(function (g) {
    var sec = el("section", S.group);
    sec.dataset.pos = "group-" + g.key;
    sec.setAttribute("aria-labelledby", "h-" + g.key);
    var h = el("h2", S.rule);
    h.id = "h-" + g.key;
    h.appendChild(el("span", S.letter, g.key)).setAttribute("aria-hidden", "true");
    h.appendChild(document.createTextNode(g.name));
    sec.appendChild(h);
    sec.appendChild(el("p", S.sub, g.sub));
    var ul = el("ul", S.list);
    g.items.forEach(function (it) {
      var row = el("li", S.row);
      row.id = "item-" + it.id;
      row.dataset.id = it.id;
      var main = el("div");
      var t = el("p", S.text);
      if (it.crit) t.appendChild(el("span", S.crit, "life-safety"));
      t.appendChild(document.createTextNode(it.id + " · " + it.t));
      main.appendChild(t);
      if (it.h) main.appendChild(el("p", S.hint, it.h));
      main.appendChild(el("p", S.mark)).dataset.mark = "";
      row.appendChild(main);
      var tri = el("div", S.tri);
      tri.setAttribute("role", "group");
      tri.setAttribute("aria-label", "Status for " + it.id);
      Object.keys(VALUES).forEach(function (v) {
        var b = el("button", S.tbtn, VALUES[v]);
        b.type = "button";
        b.dataset.v = v;
        b.setAttribute("aria-pressed", "false");
        tri.appendChild(b);
      });
      row.appendChild(tri);
      ul.appendChild(row);
    });
    sec.appendChild(ul);
    homesEl.appendChild(sec);
  });

  /* ---------- render: clutter rating ---------- */
  ROOMS.forEach(function (room, i) {
    var row = el("div", S.cirRow);
    row.id = "cir-" + i;
    row.appendChild(el("span", S.cirName, room));
    var btns = el("div", S.cirBtns);
    btns.setAttribute("role", "group");
    btns.setAttribute("aria-label", "Clutter rating for " + room);
    for (var n = 1; n <= 9; n++) {
      var b = el("button", S.cbtn + "; --bg:" + cirTint(n), String(n));
      b.type = "button";
      b.dataset.room = room;
      b.dataset.n = n;
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-label", room + ": " + n);
      btns.appendChild(b);
    }
    row.appendChild(btns);
    cirEl.appendChild(row);
  });
  function cirTint(n) { return n >= 7 ? "var(--bad-bg)" : n >= 4 ? "var(--warn-bg)" : "var(--background)"; }

  /* ---------- events ---------- */
  homesEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-v]");
    if (!btn) return;
    var row = btn.closest("[data-id]");
    var id = row.dataset.id, v = btn.dataset.v;
    state.items[id] = state.items[id] === v ? undefined : v;
    if (!state.items[id]) delete state.items[id];
    paintRow(row);
    changed(row.id);
  });

  cirEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-room]");
    if (!btn) return;
    var room = btn.dataset.room, n = Number(btn.dataset.n);
    if (state.cir[room] === n) delete state.cir[room]; else state.cir[room] = n;
    anchorEl.textContent = state.cir[room] ? room + " at " + n + " — " + CIR[n] : ANCHOR_HINT;
    paintCir();
    changed(btn.closest("[id^='cir-']").id);
  });

  document.querySelectorAll("[data-f]").forEach(function (f) {
    f.addEventListener("input", function () {
      if (f.value) state.fields[f.dataset.f] = f.value; else delete state.fields[f.dataset.f];
      changed(f.id);
    });
  });

  /* ---------- paint ---------- */
  function paintRow(row) {
    var v = state.items[row.dataset.id];
    row.style.setProperty("--bg", v ? TINT[v] : "var(--background)");
    row.style.setProperty("--b", v ? "1px solid var(--text-muted)" : "1px solid var(--sheet-edge)");
    row.querySelector("[data-mark]").textContent = v ? "Status: " + VALUES[v] : "Status: not assessed";
    row.querySelectorAll("button[data-v]").forEach(function (b) {
      var on = b.dataset.v === v;
      b.setAttribute("aria-pressed", String(on));
      b.style.setProperty("--bg", on ? TINT[v] : "var(--background)");
      b.style.setProperty("--b", on ? "2px solid var(--text-main)" : "1px solid var(--sheet-edge)");
      b.style.setProperty("--weight", on ? "800" : "600");
    });
  }

  function paintCir() {
    cirEl.querySelectorAll("button[data-room]").forEach(function (b) {
      var n = Number(b.dataset.n), on = state.cir[b.dataset.room] === n;
      b.setAttribute("aria-pressed", String(on));
      b.style.setProperty("--bg", on ? "var(--text-main)" : cirTint(n));
      b.style.setProperty("--c", on ? "var(--background)" : "var(--text-main)");
      b.style.setProperty("--b", on ? "2px solid var(--text-main)" : "1px solid var(--sheet-edge)");
    });
  }

  function paintAll() {
    homesEl.querySelectorAll("[data-id]").forEach(paintRow);
    document.querySelectorAll("[data-f]").forEach(function (f) { f.value = state.fields[f.dataset.f] || ""; });
    anchorEl.textContent = ANCHOR_HINT;
    paintCir();
    update();
  }

  /* ---------- summary ---------- */
  function label(it) { return it.id + " — " + it.t; }
  function fillList(id, items, empty) {
    var ul = $(id);
    ul.textContent = "";
    if (!items.length) { ul.appendChild(el("li", S.li + "; list-style:none; --ml:-1.2rem; --c:var(--text-muted)", empty)); return; }
    items.forEach(function (it) { ul.appendChild(el("li", S.li, label(it))); });
  }

  function update() {
    var u = [], w = [], o = [], n = [], total = 0;
    GROUPS.forEach(function (g) {
      g.items.forEach(function (it) {
        total++;
        var v = state.items[it.id];
        (v === "urgent" ? u : v === "watch" ? w : v === "ok" ? o : n).push(it);
      });
    });
    $("t-u").textContent = u.length + " urgent";
    $("t-w").textContent = w.length + " watch";
    $("t-o").textContent = o.length + " ok";
    $("t-n").textContent = n.length + " not assessed";
    $("fill").style.setProperty("--w", ((total - n.length) / total * 100) + "%");

    var box = $("actions");
    box.textContent = "";
    if (!u.length) {
      box.setAttribute("style", "--p:1rem; --radius:.5rem; --bg:var(--good-bg)");
      box.appendChild(el("h3", "--size:1.05rem; --m:0 0 .3rem", "No urgent items flagged"));
      box.appendChild(el("p", "--m:0", n.length
        ? n.length + " line" + (n.length === 1 ? "" : "s") + " still not assessed — an unmarked box is not a pass."
        : "Every line has been assessed. Re-check the life-safety items before you finish."));
    } else {
      box.setAttribute("style", "--p:1rem; --radius:.5rem; --bg:var(--bad-bg); --b:1px solid var(--primary-deep)");
      box.appendChild(el("h3", "--size:1.05rem; --m:0 0 .3rem", "Act on these today, not at the next appointment"));
      var ul = el("ul", "--m:0; --pl:1.2rem");
      u.forEach(function (it) {
        var li = el("li", S.li, label(it));
        if (it.crit) li.appendChild(el("em", null, " (life-safety)"));
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }
    fillList("watch-list", w, "Nothing flagged yet.");
    fillList("ok-list", o, "Nothing marked yet.");
  }

  /* ---------- report ---------- */
  function buildReport() {
    var f = state.fields, L = [];
    L.push("SAFETY ASSESSMENT — NOT A CLEARANCE");
    L.push("--------------------------------");
    L.push("Date:     " + (f.date || ""));
    L.push("Where:    " + (f.where || ""));
    L.push("Assessor: " + (f.who || ""));
    L.push("Present:  " + (f.present || ""));
    L.push("");
    L.push("HOMES");
    GROUPS.forEach(function (g) {
      L.push("");
      L.push("[" + g.key + "] " + g.name);
      g.items.forEach(function (it) {
        var v = state.items[it.id];
        var tag = v === "urgent" ? "URGENT" : v === "watch" ? "watch " : v === "ok" ? "ok    " : "—     ";
        L.push("  " + tag + " | " + it.id + "  " + it.t);
      });
    });
    L.push("");
    L.push("CLUTTER (verbal anchors — pair with the photographic card)");
    var max = 0, maxRoom = "";
    ROOMS.forEach(function (r) {
      if (!state.cir[r]) return;
      L.push("  " + r + ": " + state.cir[r] + (state.cir[r] >= 4 ? "  (at or above the clinical marker of 4)" : ""));
      if (state.cir[r] > max) { max = state.cir[r]; maxRoom = r; }
    });
    L.push(max ? "  Highest: " + max + " in " + maxRoom + "." : "  No rooms rated.");
    L.push("");
    L.push("IN THEIR OWN WORDS");
    L.push("Wants:   " + (f.want || ""));
    L.push("Worries: " + (f.worry || ""));
    L.push("Would accept: " + (f.help || ""));
    L.push("Agreed today: " + (f.agreed || ""));
    L.push("");
    L.push("ACTIONS TAKEN FROM THIS FORM");
    var none = true;
    GROUPS.forEach(function (g) {
      g.items.forEach(function (it) {
        if (state.items[it.id] !== "urgent") return;
        none = false;
        L.push("  • " + it.id + " " + it.t + (it.crit ? "  [life-safety]" : ""));
      });
    });
    if (none) L.push("  None flagged urgent.");
    L.push("");
    L.push("THIS DOES NOT DECIDE housing status, case status, or global capacity.");
    L.push("Escalate separately for fire, gas, structural collapse, or medical instability.");
    return L.join("\n");
  }

  /* ---------- autosave and the place they were at ---------- */
  var timer = null;
  function hasData(s) {
    return Object.keys(s.items).length + Object.keys(s.cir).length + Object.keys(s.fields).length > 0;
  }
  function changed(posId) {
    if (posId) state.pos = posId;
    update();
    clearTimeout(timer);
    timer = setTimeout(save, 300);
  }
  function save() {
    state.savedAt = new Date().toISOString();
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      $("saved").textContent = "Saved on this device at " + clock(state.savedAt);
    } catch (e) {
      $("saved").textContent = "Could not save here; use “Save to a file”";
    }
  }
  function clock(iso) {
    var d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  function when(iso) {
    var d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleString([], { weekday: "long", hour: "2-digit", minute: "2-digit" });
  }

  /* Where they were: the last row, rating or field they touched. */
  document.addEventListener("focusin", function (e) {
    /* Scoped: Google Translate adds its own [data-id] element to the page. */
    var t = e.target.closest("[data-f], #homes [data-id], #cir [id^='cir-']");
    if (t && t.id) state.pos = t.id;
  });
  function posLabel(id) {
    var t = id && $(id);
    if (!t) return "";
    if (t.closest("#homes") && t.dataset.id) return "item " + t.dataset.id;
    if (t.id.indexOf("cir-") === 0) return "the clutter rating";
    var lab = document.querySelector("label[for='" + t.id + "']");
    return lab ? "“" + lab.textContent + "”" : "";
  }
  function goToPos() {
    var t = state.pos && $(state.pos);
    if (!t) t = firstUnassessed() || homesEl;
    t.scrollIntoView({ behavior: "smooth", block: "center" });
    var f = t.matches("input, textarea, button") ? t : t.querySelector("button, input, textarea");
    if (f) f.focus({ preventScroll: true });
  }
  function firstUnassessed() {
    var rows = homesEl.querySelectorAll("[data-id]");
    for (var i = 0; i < rows.length; i++) if (!state.items[rows[i].dataset.id]) return rows[i];
    return null;
  }

  /* ---------- loading a saved draft ---------- */
  function clean(s) {
    if (!s || typeof s !== "object") return null;
    var out = blank();
    var ids = {};
    GROUPS.forEach(function (g) { g.items.forEach(function (it) { ids[it.id] = true; }); });
    Object.keys(s.items || {}).forEach(function (k) {
      if (ids[k] && VALUES[s.items[k]]) out.items[k] = s.items[k];
    });
    Object.keys(s.cir || {}).forEach(function (k) {
      var n = Number(s.cir[k]);
      if (ROOMS.indexOf(k) >= 0 && n >= 1 && n <= 9 && n % 1 === 0) out.cir[k] = n;
    });
    FIELDS.forEach(function (k) {
      var v = (s.fields || {})[k];
      if (typeof v === "string" && v) out.fields[k] = v.slice(0, 20000);
    });
    out.pos = typeof s.pos === "string" && /^[\w-]+$/.test(s.pos) ? s.pos : null;
    out.savedAt = typeof s.savedAt === "string" ? s.savedAt : null;
    return out;
  }

  function restore() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { return; }
    var s = null;
    try { s = clean(JSON.parse(raw)); } catch (e) { s = null; }
    if (!s || !hasData(s)) return;
    state = s;
    paintAll();
    var where = posLabel(state.pos);
    $("resume-text").textContent = "Your answers from " + when(state.savedAt) + " are here" +
      (where ? ". You were last at " + where + "." : ".");
    $("resume").hidden = false;
    $("saved").textContent = "Saved on this device at " + clock(state.savedAt);
  }

  function clearAll() {
    state = blank();
    try { localStorage.removeItem(KEY); } catch (e) {}
    $("report").value = "";
    $("resume").hidden = true;
    $("saved").textContent = "Saves as you go, on this device";
    paintAll();
  }

  /* ---------- buttons ---------- */
  $("btn-resume").addEventListener("click", function () { $("resume").hidden = true; goToPos(); });
  $("btn-new").addEventListener("click", function () {
    if (!confirm("Start a new assessment? This clears every answer saved on this device.")) return;
    clearAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("btn-copy").addEventListener("click", function () {
    var text = buildReport();
    $("report").value = text;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { flash("btn-copy", "Copied ✓"); },
        function () { $("report").select(); flash("btn-copy", "See the box below"); });
    } else {
      $("report").select();
      flash("btn-copy", "See the box below");
    }
  });

  function flash(id, msg) {
    var b = $(id), old = b.textContent;
    b.textContent = msg;
    setTimeout(function () { b.textContent = old; }, 1600);
  }

  $("btn-print").addEventListener("click", function () { window.print(); });

  $("btn-export").addEventListener("click", function () {
    save();
    var day = (state.fields.date || new Date().toISOString().slice(0, 10)).replace(/[^\d-]/g, "");
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var a = el("a");
    a.href = URL.createObjectURL(blob);
    a.download = "safety-assessment-" + day + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    $("file-note").textContent = "Saved as " + a.download + ". It holds everything you typed; keep it somewhere safe.";
  });

  $("btn-import").addEventListener("click", function () { $("file-import").click(); });
  $("file-import").addEventListener("change", function () {
    var file = this.files && this.files[0];
    this.value = "";
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var s = null;
      try { s = clean(JSON.parse(reader.result)); } catch (e) { s = null; }
      if (!s || !hasData(s)) { $("file-note").textContent = "That file is not a saved safety assessment."; return; }
      if (hasData(state) && !confirm("Replace the answers on this page with the ones in " + file.name + "?")) return;
      state = s;
      paintAll();
      save();
      $("file-note").textContent = "Opened " + file.name + ".";
      goToPos();
    };
    reader.readAsText(file);
  });

  $("btn-reset").addEventListener("click", function () {
    if (!confirm("Clear every rating and every note in this form, on this device?")) return;
    clearAll();
  });

  restore();
  update();
})();
