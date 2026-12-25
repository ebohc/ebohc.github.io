(() => {
  const { draftFr } = FRENCH, { ALL, PROGRAMS, MODES, LABEL, pack, fields, scope, questions, topics, topicStatus, tally, todo, queue, blank, clean, items, evidence, related, PACKS, draft, HOME, PROVINCES, gapTasks, dates, attached, aiRisks, term, code, renewals } = FW, D_ = DATA, L_ = LETTERS, H_ = CHARTS, T = TOOLS, $ = (s) => document.querySelector(s), provBox = (id) => {
    const p = PROVINCES.find((x) => x[0] === val("d.prov"));
    return `<select id="prov" aria-labelledby="${id}" ${busy ? "disabled" : ""}><option value="">Choose</option>${PROVINCES.map((x) => `<option value="${x[0]}" ${p === x ? "selected" : ""}>${x[1]}</option>`).join("")}</select>${p ? provInfo(p) : ""}`;
  }, provInfo = (p) => `<div class="why" style="margin:16px 0 0"><p><strong>Law.</strong> ${p[2]}.</p><p style="margin-top:8px"><strong>Regulator.</strong> ${p[3]}.</p><p style="margin-top:8px"><strong>If there’s a breach.</strong> ${p[4]}</p><p class="dim sm" style="margin-top:10px">${p[5] ? "A summary, not the full rule. Read the law before you rely on it." : "We couldn’t confirm this from an official source. Check it with the regulator before you rely on it."}</p>${p[0] === "MB" ? '<p style="margin-top:12px"><button data-fw="phia">Open the Manitoba framework</button></p>' : ""}</div>`, E = (s) => String(s).replace(/[&<>"']/g, (m) => "&#" + m.charCodeAt() + ";"), host = window.host;
  let S = null, timer = null, idle = null, armed = "", busy = null, unsaved = !1, mfa = !1, me = { role: "admin", name: "" }, held = "", lang = "en";
  try {
    lang = localStorage.getItem("lang") === "fr" ? "fr" : "en";
  } catch {
  }
  let glass = "full";
  try {
    const g = localStorage.getItem("glass");
    g === "off" && (glass = g);
  } catch {
  }
  document.documentElement.dataset.glass = glass, /Mac/.test(navigator.platform) && (document.documentElement.dataset.os = "mac");
  let theme = "light";
  try {
    const t = localStorage.getItem("grcw-theme");
    ["dark", "auto"].includes(t) && (theme = t);
  } catch {
  }
  const dark = matchMedia("(prefers-color-scheme:dark)"), isDark = () => theme === "dark" || theme === "auto" && dark.matches, paint = () => {
    document.documentElement.dataset.theme = isDark() ? "dark" : "light";
    const b = $("#thm");
    b && (b.textContent = isDark() ? "Light look" : "Dark look");
  }, setTheme = (t) => {
    theme = t;
    try {
      localStorage.setItem("grcw-theme", t);
    } catch {
    }
    host.theme(t), paint();
  };
  dark.addEventListener("change", paint);
  const setLang = (l) => {
    lang = l;
    try {
      localStorage.setItem("lang", l);
    } catch {
    }
  }, VIEW = "!viewer", NOWRITE = "!folder", mine = () => !busy || busy === VIEW, MSG = { NOT_HANDOVER: "That isn’t a handover file from GRC Workbench.", DEMO: "This is switched off in the online demo.", SAMPLE: "This is switched off in the online demo.", WRONG_PASSWORD: "That password didn’t work.", NOT_ATTESDA: "That file isn’t a GRC Workbench backup.", WRONG_CODE: "That code didn’t work. Check that your phone’s clock is right, or wait for the next code.", BAD_EMAIL: "Check the email address.", BAD_FILE: "GRC Workbench couldn’t read that file. Check that it’s the right one and that it isn’t damaged.", NO_REPLY: "No encrypted answers were found. Copy the whole email, from ATTESDA1 to END.", OTHER_REPLY: "These answers belong to a different vendor or an older link.", BAD_REPLY: "These answers are damaged or incomplete. Ask the vendor to send the file instead.", NO_MAIL: "Fill in the mail server and a full address to send from.", MAIL_OFFLINE: "The mail server didn’t answer. Check its name, the port and your internet connection.", MAIL_CERT: "The mail server’s security certificate isn’t valid, so nothing was sent.", MAIL_PLAIN: "That mail server doesn’t offer an encrypted connection, so nothing was sent. Try port 465.", MAIL_LOGIN: "The mail service refused the user name or password.", MAIL_FROM: "The mail service won’t send from that address. Check that your domain is set up there.", MAIL_TO: "The mail service refused that recipient. Check the address.", MAIL_FAILED: "The mail service refused the message. Nothing was sent.", MS_SETUP: "Check the two IDs. Each one is 32 letters and numbers with dashes.", MS_DENIED: "Microsoft didn’t allow it. Check that an administrator gave consent to all five permissions, and that you signed in with an administrator account.", MS_LOGIN: "The sign-in didn’t work. Check both IDs, and that http://localhost is set as a “Public client/native” redirect URI.", MS_TIME: "Nobody signed in within five minutes. Try again.", MS_OFF: "GRC Workbench couldn’t reach Microsoft. Check the internet connection.", PC_FAIL: "This computer didn’t answer. Ask your IT person whether PowerShell is blocked.", PC_OTHER: "The computer check works on Mac and Windows only.", NOTHING: "There’s nothing to put in the package yet. Attach files or link evidence first.", TOO_MUCH: "These files add up to more than 1 GB. Send some of them separately.", LOCKED: "GRC Workbench is locked. Enter your password again.", SHORT_PASSWORD: "Use at least 12 characters.", ALREADY_EXISTS: "A record already exists there.", EXISTS_THERE: "That folder already holds an GRC Workbench record. Nothing was changed.", OFFLINE: "The folder that holds your record can’t be reached.", READ_ONLY: "Someone else has this record open.", LOCK_LOST: "Someone else opened this record.", NOT_ADMIN: "Only an administrator can do that.", NEED_NAME: "Type a name.", NAME_USED: "Someone already has that name.", LAST_ADMIN: "There must always be at least one administrator.", NO_FILE: "That file is missing from the attachments folder, or it was damaged. Restore it from a backup.", TOO_BIG: "Each file can be up to 25 MB.", BAD_TYPE: "That kind of file can’t be attached. Use PDF, Word, Excel, PowerPoint, pictures, text, email or ZIP files." }, why = (r) => MSG[r.error] || "Something went wrong. Nothing was changed.", at = () => S.at[pack(S.mode)];
  let ri = 0, vi = 0, pi = 0, ki = 0, ai = 0, ui = 0, qi = 0, oi = 0, qs = "", cust = 0, opened = "", tf = { v: "board", g: "st", q: "" }, qfmt = "docx", area = "home", pend = null;
  const FWV = ["score", "ssp", "overview", "setup", "scope", "controls", "allq", "gaps", "report", "fill"], TV = ["home", "risks", "risk", "matrix", "vendors", "vendor", "policies", "policy", "dash", "tasks", "task"], lvl = (n) => RISK.band(n, S.rl, S.rd), topic = () => ALL.find((t) => t.id === at()), val = (k) => scope(S, S.mode)[k.slice(2)], st = (t) => topicStatus(S, t, S.mode), today = () => {
    const d = /* @__PURE__ */ new Date();
    return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  }, say = (t) => {
    const m = $("#msg");
    m && (m.textContent = t, t && ["settings", "account"].includes(S?.view) && m.scrollIntoView({ block: "center" }));
  }, note = (b, t) => {
    const at2 = b.closest(".files,.drop,.pf,.box") || b.parentNode;
    at2.nextElementSibling?.classList.contains("nt") && at2.nextElementSibling.remove(), at2.insertAdjacentHTML("afterend", `<p class="nt" role="status">${E(t)}</p>`);
  }, flush = async () => {
    if (clearTimeout(timer), timer = null, !S || busy) return !0;
    const r = await host.save(JSON.stringify(S));
    return unsaved = !r.ok, r.error === "LOCK_LOST" ? (busy = "Someone else", draw()) : r.ok || (timer = setTimeout(flush, 1e4)), bar(), r.ok;
  };
  function bar(note2) {
    const b = $("#bar"), t = busy === VIEW ? "" : busy === NOWRITE ? "Your computer account can read this folder but not change it, so you can look but not edit." : busy ? `${E(busy)} has this record open. You can read it, but not change it.${unsaved ? " Your last changes are kept safely on this computer." : ""} <button id="again">Lock and try again</button>` : unsaved ? "Can’t reach the folder that holds your record. Your changes are kept, encrypted, on this computer, and GRC Workbench is still trying to save them." : note2 || "";
    b.hidden = !t, b.innerHTML = t, b.className = busy || unsaved ? "warn" : "";
  }
  const save = () => {
    bell(), !busy && (clearTimeout(timer), timer = setTimeout(flush, 250));
  };
  addEventListener("pagehide", () => {
    S && !busy && host.saveNow(JSON.stringify(S));
  });
  const lock = async () => {
    if (S) {
      busy || D_.record(S, today()), await flush(), S = null, OPEN.end(), document.body.classList.remove("smp"), $("#smp").hidden = !0, logrows = [], crew = [];
      for (const k of Object.keys(flt)) delete flt[k];
      seek(!1), menu(!1), $("#main").innerHTML = "", held = "", me = { role: "admin", name: "" }, busy = null, unsaved = !1, await host.lock(), qz = null, imp = null, cz = null, pass = null, undo = null, marked.clear(), tf.q = "", $("#toast").hidden = !0, mcache.clear(), reqList = null, gate();
    }
  }, awake = () => {
    clearTimeout(idle), S && (idle = setTimeout(lock, 15 * 6e4));
  };
  ["pointerdown", "keydown"].forEach((n) => addEventListener(n, awake, !0));
  const mark = () => '<div class="mk"><img src="logo.svg" width="56" height="56" alt=""></div>';
  async function gate(restoring) {
    const w = (await host.where()).value, has = w.state === "ready", place2 = `<p class="dim sm" style="margin-top:26px;overflow-wrap:anywhere"><span>Record location:</span> <span translate="no">${E(w.file)}</span></p>${w.synced ? '<p class="err">This looks like a synced folder. The file stays encrypted, but a copy goes to that cloud service.</p>' : ""}<p class="row" style="margin-top:10px"><button type="button" id="choose">Use a different folder</button>${w.custom ? '<button type="button" id="here">Keep it on this computer</button>' : ""}</p>`;
    $("#shell").hidden = !0, bar(), $("#main").innerHTML = "", $("#gate").hidden = !1;
    const pw = (id, l, auto) => `<label>${l}<input id="${id}" type="password" autocomplete="${auto}" required></label>`;
    $("#gate").innerHTML = mark() + (restoring ? `<h2>Restore a backup</h2><p class="lead">Enter the password the backup was made with, then choose the file.</p><form id="fr">${pw("p1", "Backup password", "off")}<label>Your name, only if people had separate logins<input id="nm" autocomplete="off"></label><p class="err" id="err" role="alert"></p><button class="go">Choose the backup file</button><button type="button" id="back">Go back</button></form>` : w.state === "missing" ? '<h2>Can’t find your record</h2><p class="lead">The folder may be offline. Check the server or your network connection, then try again. Nothing has been deleted.</p><p class="row" style="margin-top:24px"><button class="go" id="back">Try again</button><button id="torestore">Restore a backup</button></p>' : has ? `<h2>Welcome back</h2><p class="lead">${w.people ? "Enter your name and password." : "Enter your password to open your record."}</p><form id="fu">${w.people ? `<label>Your name<input id="nm" autocomplete="username" required value="${E(last())}"></label>` : ""}${pw("p1", "Password", "current-password")}<p class="err" id="err" role="alert"></p><button class="go">Open</button><button type="button" id="torestore">Restore a backup</button></form>` : `<h2>Set up GRC Workbench</h2><p class="lead">Choose a password. It locks your record. Nobody can recover it for you, so keep it somewhere safe.</p><form id="fc">${pw("p1", "Password, at least 12 characters", "new-password")}${pw("p2", "Type it again", "new-password")}<p class="err" id="err" role="alert"></p><button class="go">Create my record</button><button type="button" id="torestore">Restore a backup</button></form>`), !restoring && FW.ALL.some((t) => t.id === "m_policy") && $("#gate").insertAdjacentHTML("beforeend", '<p class="smpb"><button type="button" id="smpgo">Look around a sample company</button><span class="dim sm">Everything in it is made up. It opens on its own, and never touches your record.</span></p>'), restoring || $("#gate").insertAdjacentHTML("beforeend", place2), $("#gate").insertAdjacentHTML("beforeend", langs().replace('class="lang', 'class="glang lang')), FRENCH.off(), FRENCH.set(lang === "fr", () => null), ($("#nm") && !$("#nm").value && !restoring ? $("#nm") : $("#p1"))?.focus();
  }
  const last = () => {
    try {
      return localStorage.getItem("name") || "";
    } catch {
      return "";
    }
  }, NOTE = { RECOVERED: "Changes that couldn’t be saved last time have been added back.", CONFLICT: "Some changes couldn’t be saved last time, and the record has changed since. They’re kept in an encrypted file on this computer, not in this record." }, fresh = (x, v) => {
    $("#gate").innerHTML = mark() + `<h2>Choose your own password</h2><p class="lead">Hello ${E(v.name)}. Your administrator gave you a starting password. Replace it with one only you know.</p><form id="fn"><label>New password, at least 12 characters<input id="p1" type="password" autocomplete="new-password" required></label><label>Type it again<input id="p2" type="password" autocomplete="new-password" required></label><p class="err" id="err" role="alert"></p><button class="go">Save and continue</button></form>`, pending = [x, v], $("#p1").focus();
  };
  let pending = null;
  const enter = (x, v) => {
    if (v.temp) return fresh(x, v);
    held = "", pending = null, me = { role: v.role || "admin", name: v.name || "" };
    try {
      me.name && localStorage.setItem("name", me.name);
    } catch {
    }
    S = x, swept = !1, S.view = "home", busy = me.role === "viewer" ? VIEW : v.busy, mfa = v.mfa, unsaved = !1, $("#gate").innerHTML = "", $("#gate").hidden = !0, $("#shell").hidden = !1, busy || (S.tk.push(...renewals(S, today())), T.kSync(S.tk, today()), D_.record(S, today())), me.name && host.people().then((r) => {
      r.ok && (crew = r.value);
    }), go("home"), awake(), bar(NOTE[v.notice]), OPEN.play();
  }, parse = (t) => {
    try {
      return clean(JSON.parse(t));
    } catch {
      return null;
    }
  };
  document.addEventListener("submit", async (e) => {
    if (e.preventDefault(), e.target.id === "evf" && S && !busy) {
      const f = new FormData(e.target), n = f.get("n").trim();
      n && (S.ev.push({ id: AUD.id(), r: +f.get("r") || 0, n, w: f.get("w").trim(), d: f.get("d"), fl: [], q: "", t: [at()] }), again());
      return;
    }
    if (e.target.id === "addp" && S && !busy) {
      const f = new FormData(e.target), r2 = await host.addPerson(f.get("n"), f.get("r"), f.get("p"), JSON.stringify(S));
      return r2.ok && (showPeople(r2.value), logs()), say(r2.ok ? "Added. Give them their name and starting password in person or by phone, not in one email." : why(r2));
    }
    const id = e.target.id;
    if (!["fc", "fu", "fr", "f2", "fn"].includes(id)) return;
    const p = $("#p1").value, b = e.target.querySelector(".go"), err = (t) => {
      $("#err").textContent = t, b.disabled = !1;
    }, nm = $("#nm")?.value.trim() || "";
    if ((id === "fc" || id === "fn") && p !== $("#p2").value) return err("The two passwords don’t match.");
    if (b.disabled = !0, id === "fn") {
      const r2 = await host.changePassword(held, p), [x, v] = pending;
      if (r2.ok) return enter(x, { ...v, temp: !1 });
      if (r2.error === "READ_ONLY") {
        $("#err").innerHTML = "Someone else is working in the record, so your password can’t be changed right now. You can read it and change your password next time.", b.insertAdjacentHTML("afterend", '<button type="button" id="later">Continue for now</button>');
        return;
      }
      return err(why(r2));
    }
    if ((id === "fu" || id === "fr") && (held = p), id === "fc") {
      const s2 = blank(), r2 = await host.create(p, JSON.stringify(s2));
      return r2.ok ? enter(s2, r2.value) : err(why(r2));
    }
    const r = id === "fu" ? await host.unlock(p, nm) : id === "f2" ? await host.code(p) : await host.restore(p, nm);
    if (!r.ok) {
      if (r.error === "LOCKED") {
        await gate(), $("#err").textContent = "Too many wrong codes. Start again with your password.";
        return;
      }
      return err(nm && r.error === "WRONG_PASSWORD" ? "That name and password don’t match." : why(r));
    }
    if (r.value === null) return err("");
    if (r.value.code) {
      $("#gate").innerHTML = mark() + '<h2>Enter your code</h2><p class="lead">Open your authenticator app and type the six-digit code for GRC Workbench. You can use a recovery code instead.</p><form id="f2"><label>Code<input id="p1" autocomplete="one-time-code" required></label><p class="err" id="err" role="alert"></p><button class="go">Continue</button><button type="button" id="cancel">Start again</button></form>', $("#p1").focus();
      return;
    }
    const s = parse(r.value.text);
    s ? enter(s, r.value) : (await host.lock(), err("This record was made by a different version of GRC Workbench. It hasn’t been changed."));
  });
  const fld = (k, l, v, t) => `<label>${l}${t === "area" ? `<textarea data-k="${k}" rows="3">${E(v)}</textarea>` : `<input data-k="${k}" type="${t || "text"}" value="${E(v)}">`}</label>`, programs = () => MODES[S.mode].programs, PNAME = Object.fromEntries(Object.entries(PROGRAMS).map(([k, p]) => [k, p.name])), count = (p) => {
    const r = tally(S, p);
    return [r.ready, r.total, r.rows, r.units];
  }, sum = (k) => {
    const u = FW.units(S, k), z = FW.total(u);
    return { u, done: u.filter((x) => ["ready", "na"].includes(x.status)).length, of: (n) => `${n} ${FW.unit(k)[n === 1 ? 0 : 1]}`, ...z };
  }, SAID = { y: "Yes", p: "Partly", n: "No", x: "Doesn’t apply", "": "No answer" }, FORMNAME = { pledge: "Confidentiality pledge", breach: "Breach record", notice: "Notice", tool: "New tool request", letter: "Breach letter", signin: "Training sign-in sheet" }, guide = (t, k) => {
    const h = TEACH[t.id][k], key = `${t.id}:${k}`, G = GUIDES.ANSWER[key], L = GUIDES.LABELS[G.lb], q = t.q[k], w = GUIDES.words([q.text, q.help, h.mean, h.eg, h.proof, G.tip, G.p, G.n].join(" ")), fm = GUIDES.FORM_FOR[key], chips = refs(t, k).filter((x) => !["Good practice", "Lawyer to confirm"].includes(x));
    return `<div class="tc gd"><div><h4>What it means</h4><p>${h.mean}</p>${w.length ? `<dl class="wd">${w.map(([n, x]) => `<dt>${n}</dt><dd>${x}</dd>`).join("")}</dl>` : ""}<h4>Which answer to pick</h4><dl class="pk"><dt class="y">Yes</dt><dd>${q.help}</dd><dt class="p">Partly</dt><dd>${G.p}.</dd><dt class="n">No</dt><dd>${G.n}.</dd></dl><h4>What a good answer looks like</h4><p class="eg">${h.eg}</p></div><div class="do"><h4>Keep as proof</h4><p>${h.proof}.</p><h4>Who to ask</h4><p>${G.who}.</p><h4>Where to look</h4><p>${G.where}.</p><h4>If you don’t have this yet</h4><ol>${h.steps.map((x) => `<li>${x}</li>`).join("")}</ol>${fm ? `<button data-form="${fm}">Save the blank form: <span>${FORMNAME[fm]}</span></button>` : ""}</div><p class="lbn"><strong>${L[0]}.</strong> ${L[1]}${chips.length ? ` <span class="chips" translate="no">${chips.map((x) => `<span>${x}</span>`).join("")}</span>` : ""}</p></div>`;
  }, plainGuide = (t, k) => {
    const h = TEACH[t.id][k];
    return `<div class="tc gd"><div><h4>When to say yes</h4><p>${t.q[k].help}</p><h4>What a good answer looks like</h4><p class="eg">${h.eg}</p></div><div class="do"><h4>Keep as proof</h4><p>${h.proof}.</p><h4>If you don’t have this yet</h4><ol>${h.steps.map((x) => `<li>${x}</li>`).join("")}</ol></div></div>`;
  }, ask = (t, k, z, r) => {
    const h = TEACH[t.id][k], a = r.a[k], key = `${t.id}:${k}`, G = GUIDES.ANSWER[key], L = G && GUIDES.LABELS[G.lb], q = t.q[k], w = G ? GUIDES.words([q.text, q.help, h.mean, h.eg, h.proof, G.tip, G.p, G.n].join(" ")) : [], fm = G && GUIDES.FORM_FOR[key], gt = GUIDES.GATE[key], g = gt ? r.g[k] : "y", chips = refs(t, k).filter((x) => !L || !["Good practice", "Lawyer to confirm"].includes(x)), id = `q${k}`;
    return `<div class="q" data-s="${a}"><div>${gt ? `<div class="gt"><p class="qt" id="g${k}">${gt[0]}</p><p class="tip">${gt[1]}</p><div class="seg" role="group" aria-labelledby="g${k}">${[["y", "Yes"], ["n", "No"]].map(([v, l]) => `<button data-qg="${k}" data-a="${v === "y" ? "" : "x"}" data-x="${v}" aria-pressed="${g === v}">${l}</button>`).join("")}</div>${g === "n" ? '<p class="hint">Then the rest of this question doesn’t apply. That isn’t a gap.</p>' : ""}</div>` : ""}<p class="qt" id="${id}" ${g === "y" ? "" : "hidden"}>${q.text}</p>${G && g === "y" ? `<p class="tip">${/[?!]$/.test(G.tip) ? G.tip : G.tip + "."}</p>` : ""}<div class="chips">${L ? `<span class="lb ${G.lb}" title="${L[1]}">${L[0]}</span>` : ""}${chips.map((x) => `<span>${x}</span>`).join("")}</div></div><div class="seg" role="group" aria-labelledby="${id}" ${g === "y" ? "" : "hidden"}>${[["y", "Yes"], ["p", "Partly"], ["n", "No"], ...t.na && !gt ? [["x", "N/A"]] : []].map((o) => `<button data-q="${k}" data-a="${o[0]}" aria-pressed="${a === o[0]}">${o[1]}</button>`).join("")}</div>
${t.na ? `<div class="wy"><label>Why doesn’t this apply?<textarea data-wy="${k}" rows="2" maxlength="500">${E(r.w[k])}</textarea></label><p class="hint">Write one sentence. It appears in your report.</p></div>` : ""}<div class="pf"><p><strong>Keep as proof:</strong> ${h.proof}.</p>${S.ev.map((x, i) => x.q === key ? filesOf(x, "ev", i) : "").join("")}<button data-attq="${k}">Attach a document</button></div>
<details ${a === "p" || a === "n" || G && !z ? "open" : ""}><summary>Explain this and help me answer</summary>${G ? guide(t, k) : `<div class="tc"><div><h4>What it means</h4><p>${h.mean}</p><h4>What a good answer looks like</h4><p class="eg">${h.eg}</p><h4>When to say yes</h4><p>${q.help}</p></div><div class="do"><h4>If you don’t have this yet</h4><ol>${h.steps.map((x) => `<li>${x}</li>`).join("")}</ol><h4>What to keep as proof</h4><p>${h.proof}</p></div></div>`}</details></div>`;
  }, codeOf = (t) => code(t, S.mode), ties = (t) => `${tie(t, ["x_vendor", "external", "n_sc", "i_supplier", "m_vendor", "h_ba", "g_share", "q_consent", "p_account", "s_change", "c_watch", "t_people", "v_proc", "k_vendor"], "Your vendors", "Rank vendors, send them questions and record your decision.", "vendors")}${tie(t, ["m_breach", "p_breach"], "Your incidents", "Record each breach here, judge the harm and see who to tell.", "incidents")}${tie(t, ["n_po", "i_policy", "h_docs", "m_policy", "s_comm", "c_scope", "k_rules", "v_context"], "Your policies", "Track approvals, review dates and who has read each policy.", "policies")}${["n_ra", "n_rm", "i_risk", "h_risk", "q_assess", "g_protect", "f_prepare", "f_authorize", "s_risk", "t_risk", "v_plan", "w_plan", "y_risk", "j_manage"].includes(t.id) ? '<div class="box row" style="justify-content:space-between"><div style="flex:1 1 260px"><h3>Your risk register</h3><p class="dim sm" style="margin-top:6px">GRC Workbench walks you through finding, scoring and dealing with risks.</p></div><button class="go" data-v="risks">Open it</button></div>' : ""}`, side = () => topics(S.mode).map((t) => `<button data-t="${t.id}" aria-current="${at() === t.id}"><span class="dot ${st(t)}"></span><span>${codeOf(t) ? `<small translate="no">${codeOf(t)}</small>` : ""}${t.title}</span></button>`).join(""), refs = (t, i) => programs().flatMap((p) => (t.q[i].refs[p] || []).map((r) => PROGRAMS[p].short + " " + PROGRAMS[p].show(r).replace("(b)(1)", ""))), left = () => {
    const m = /^(\d+)-(\d+)-(\d+)$/.exec(val("d.date"));
    if (!m) return "Set a target date in Details.";
    const t = /* @__PURE__ */ new Date(), n = Math.round((new Date(+m[1], m[2] - 1, +m[3]) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5);
    return n < 0 ? "Target date passed" : n === 0 ? "Target date is today" : `${n} ${n === 1 ? "day" : "days"} to your target date`;
  }, COLORS = { ready: "var(--c-ok,#1d7a52)", proof: "var(--c-proof,#f2c14e)", part: "var(--c-prog,#ffb48f)", gap: "var(--c-bad,#c0262d)", new: "var(--c-new,#d9dcda)", na: "var(--c-na,#6b717a)" };
  function charts() {
    const K = Object.keys(COLORS), key = `<ul class="legend">${K.map((k) => `<li><i style="background:${COLORS[k]}"></i>${LABEL[k]}</li>`).join("")}</ul>`, ring = (p) => {
      const [a, n, , r] = count(p);
      let pos = 0;
      const seg = K.map((k) => {
        const v = r.filter((x) => x.status === k).length / r.length * 100, o = v ? `<circle cx="60" cy="60" r="46" pathLength="100" fill="none" stroke="${COLORS[k]}" stroke-width="15" stroke-dasharray="${Math.max(v - (v < 100 ? 1 : 0), 0.4)} 200" stroke-dashoffset="${-pos}" transform="rotate(-90 60 60)"/>` : "";
        return pos += v, o;
      }).join("");
      return `<figure><svg viewBox="0 0 120 120" role="img" aria-label="${PNAME[p]}: ${a} of ${n} ready">${seg}<text x="60" y="66" text-anchor="middle" font-size="27" font-weight="700" fill="currentColor">${a}</text><text x="60" y="79" text-anchor="middle" font-size="9" fill="currentColor">of ${n} ready</text></svg><figcaption>${PNAME[p]}</figcaption></figure>`;
    }, list = FW.units(S, S.mode), groups = [...new Set(list.map((t) => t.group))], most = Math.max(...groups.map((g) => list.filter((t) => t.group === g).length));
    return `<div class="viz"><div class="rings">${programs().map(ring).join("")}</div><div class="areas"><strong>Progress by ${term(S.mode).area}</strong>${groups.map((g) => {
      const x = list.filter((t) => t.group === g), n = (k) => x.filter((t) => t.status === k).length;
      return `<div class="area"><span>${g}</span><div style="width:100%"><div class="stack" style="width:${x.length / most * 100}%">${K.filter(n).map((k) => `<b style="flex:${n(k)};background:${COLORS[k]};color:var(--t-${k},${["ready", "gap", "na"].includes(k) ? "#fff" : "#141414"})" title="${LABEL[k]}: ${n(k)}">${n(k)}</b>`).join("")}</div></div></div>`;
    }).join("")}</div>${key}</div>`;
  }
  const GROUP = [["Security", "Show customers, insurers and auditors that you protect what they trust you with."], ["Privacy", "Handle personal information the way the law and your customers expect."], ["AI", "Use AI safely, treat people fairly and know the rules that are coming."], ["Health", "For anyone who keeps or handles health records."], ["Defence", "For companies that supply the Canadian or United States military."], ["People", "Hire, support and treat people fairly, and be able to show it."]], ic = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`, ICON = { dash: ic("M4 20V10M10 20V4M16 20v-8M21 20H3"), tasks: ic("M4 6l1.5 1.5L8 5M4 13l1.5 1.5L8 12M11 6.5h9M11 13.5h9M4 19.5h16"), risks: ic("M12 4 3 19h18ZM12 10v4M12 16.6v.1"), ai: ic("M7 7h10v10H7ZM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"), vendors: ic("M3 20V9l6-4v15M9 9l6-3v14M15 11h6v9M3 20h18"), policies: ic("M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6"), evidence: ic("M3 7h7l2 2h9v10H3ZM9 14l2 2 4-4"), audits: ic("M8 4h8v3H8ZM6 5.5H4V21h16V5.5h-2M8 12l1.3 1.3L12 11M8 17l1.3 1.3L12 16M14.5 12.5H17M14.5 17.5H17"), answers: ic("M4 5h16v11H11l-4 4v-4H4ZM8 9h8M8 12h5") }, slants = (a, n) => {
    const f = a >= n ? 6 : a ? Math.max(1, Math.min(5, Math.round(a / n * 6))) : 0;
    return `<span class="sl" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map((x) => `<i class="${x <= f ? "on" : ""}"></i>`).join("")}</span>`;
  }, flt = {}, FQ = (k) => flt[k] ||= { f: {}, q: "", s: "", max: 60 };
  let fopen = "", logrows = [], crew = [], ptab = "all", rkind = "reqs", heatw = "now", nall = !1, hide = [];
  try {
    hide = JSON.parse(localStorage.getItem("dashhide") || "[]");
  } catch {
  }
  const listName = (k, both) => {
    const n = D_.LISTS[k].name, x = HE && { evidence: "Proof", access: "Who has access" }[k];
    return x ? both ? `<span class="noprint">${x}</span><span class="po">${n}</span>` : x : n;
  }, rowsOf = (k) => {
    const l = D_.LISTS[k].rows(S, today(), logrows);
    return k === "tasks" && ["tasks", "task"].includes(S.view) && tf.v === "board" ? l.filter((x) => x.leaf) : l;
  }, hits = (k) => D_.sieve(k, rowsOf(k), FQ(k)), shown = (k) => {
    const h = hits(k);
    return { order: h.map((x) => x.id), has: new Set(h.map((x) => x.id)), any: h.length };
  }, fcount = (k) => Object.values(FQ(k).f).filter((x) => x.length).length;
  function fbar(k, extra = "") {
    const L = D_.LISTS[k], x = FQ(k), all = rowsOf(k), n = hits(k).length;
    if (!all.length) return "";
    const on = Object.entries(x.f).flatMap(([key, v]) => v.map((y) => [key, y]));
    return `<div class="fbar noprint free" data-kind="${k}"><div class="find"><input type="search" data-fq="${k}" value="${E(x.q)}" placeholder="Search this list" aria-label="Search this list" autocomplete="off"></div><div class="fbw"><button data-fopen="${k}" aria-expanded="${fopen === k}">Filter${on.length ? ` <b class="cnt">${on.length}</b>` : ""}</button>${fopen === k ? `<div class="fpan">${L.filters.map(([key, l]) => {
      const c = D_.choices(k, all, key);
      return c.length ? `<div><strong>${l}</strong><div class="picks">${c.slice(0, 40).map((y) => `<button data-fv="${E(k + "|" + key + "|" + y)}" aria-pressed="${(x.f[key] || []).includes(y)}">${E(y)}</button>`).join("")}</div></div>` : "";
    }).join("")}<p class="row"><button class="go" data-fopen="${k}">Done</button>${on.length ? `<button data-fclear="${k}">Clear all</button>` : ""}</p></div>` : ""}</div><select data-fs="${k}" aria-label="Sort">${[["", "Sort"], ...L.cols.filter((c) => c[1] !== "q").flatMap(([l, key]) => [[key, l + ", first to last"], ["-" + key, l + ", last to first"]])].map(([v, l]) => `<option value="${v}" ${v === x.s ? "selected" : ""}>${l}</option>`).join("")}</select>${extra}<span class="dim sm fn2">${n === all.length ? `${n} in total` : `${n} of ${all.length}`}</span>${on.length ? `<div class="chosen">${on.map(([key, y]) => `<button data-fv="${E(k + "|" + key + "|" + y)}"><span>${L.filters.find((z) => z[0] === key)[1]}:</span> <span>${E(y)}</span> ×</button>`).join("")}</div>` : ""}</div>`;
  }
  const TRUE = /* @__PURE__ */ new Set(["n", "o", "s", "a", "w", "v", "who", "ref", "ap", "use"]);
  function table(k, rows, link = !0, skip = []) {
    const L = D_.LISTS[k], x = FQ(k), max = x.max;
    if (!rows.length) return '<p class="dim" style="margin:26px 0">Nothing matches. Change the filters or the search.</p>';
    const cols = L.cols.filter(([, key]) => !skip.includes(key) && rows.some((w) => w[key]));
    return `<div class="tw"><table class="lt"><thead><tr>${cols.map(([l, key]) => `<th aria-sort="${x.s === key ? "ascending" : x.s === "-" + key ? "descending" : "none"}"><button data-fsort="${k}|${key}">${l}</button></th>`).join("")}</tr></thead><tbody>${rows.slice(0, max).map((w) => `<tr>${cols.map(([, key], i) => `<td${["u", "o", "fw", "on", "d"].includes(key) ? ' class="nw"' : ""}${TRUE.has(key) && !(k === "reqs" && key === "n") ? ' translate="no"' : ""}>${key === "st" ? `<span class="lv ${w.look}">${w.st}</span>` : key === "n" && link ? `<button class="link" data-row="${k}|${w.id}">${E(w.n)}</button>` : key === "u" && w.due === "Late" ? `<span class="late">${E(w[key])}</span>` : E(w[key] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${rows.length > max ? `<p style="margin-top:14px" class="noprint"><button data-fmore="${k}">Show ${Math.min(100, rows.length - max)} more</button></p>` : ""}`;
  }
  const seen = () => {
    try {
      return new Set(JSON.parse(localStorage.getItem("seen") || "[]"));
    } catch {
      return /* @__PURE__ */ new Set();
    }
  }, setSeen = (l) => {
    try {
      localStorage.setItem("seen", JSON.stringify([...l].slice(-600)));
    } catch {
    }
  }, quiet = () => {
    try {
      return JSON.parse(localStorage.getItem("quiet") || "[]");
    } catch {
      return [];
    }
  }, alerts = () => D_.notices(S, today(), me.name).filter((x) => me.role !== "viewer" || !x.k.startsWith("pk:")), news = () => {
    const q = quiet().filter((x) => !D_.ALWAYS.includes(x));
    return alerts().filter((x) => !q.includes(x.kind));
  }, hushed = () => {
    const n = alerts().filter((x) => x.hot).length - news().filter((x) => x.hot).length;
    return n ? `<p class="dim sm" style="margin-top:12px"><span>${n} urgent ${n === 1 ? "item is" : "items are"} hidden by your notification choices.</span> <button class="link" data-v="account">Change them ›</button></p>` : "";
  }, bell = () => {
    const x = $("#belln");
    if (!x || !S) return;
    const was = seen(), n = news().filter((y) => !was.has(y.k)).length;
    x.hidden = !n, x.textContent = n > 99 ? "99+" : n, $("#bell").setAttribute("aria-label", n ? `Notifications, ${n} new` : "Notifications");
  }, nrow = (x, was) => `<button class="nr ${x.hot ? "hot" : ""}" data-note="${E(x.k)}" data-to="${x.go.join(":")}"><i class="${was.has(x.k) ? "" : "new"}"></i><span><b>${E(x.n)}</b><br><span class="dim sm"><span>${D_.NK[x.kind]}</span><span>, ${x.u}</span></span></span></button>`, HE = !1, WB = !0, ONE = !0, RV = REVIEW;
  function nextUp(k) {
    const l = topics(k).flatMap((t) => questions(t, k).map((i) => ({ t, i, a: S.c[t.id].a[i], q: t.q[i] }))), to = (x, w) => ({ ...x, w }), gap = l.find((x) => x.a === "n") || l.find((x) => x.a === "p"), blank1 = l.find((x) => !x.a);
    if (blank1) return to(blank1, (!S.c[blank1.t.id].g[blank1.i] && GUIDES.GATE[`${blank1.t.id}:${blank1.i}`] || [blank1.q.text])[0]);
    if (gap) return to(gap, gap.q.fix + ".");
    const y = l.find((x) => x.a === "x" && !FW.why(S, x.t, x.i));
    if (y) return to(y, `Say why this doesn’t apply: ${y.q.text}`);
    const e = l.find((x) => x.a === "y" && !FW.proven(S, x.t, x.i));
    return e ? to(e, `Add your proof for: ${e.q.text}`) : null;
  }
  const longDate = (d) => {
    const [y, m, x] = d.split("-").map(Number);
    return new Date(y, m - 1, x).toLocaleDateString("en-CA", { day: "numeric", month: "long", year: "numeric" });
  }, DUE = { late: ["late", "Overdue"], soon: ["late", "Due within 30 days"], near: ["", "Due within 90 days"], never: ["late", "Due now"] };
  let duesay = "", dueopen = !1;
  const dueChip = (z) => DUE[z] ? ` <span class="due ${DUE[z][0]}">${DUE[z][1]}</span>` : "", dueLine = (d, z) => `Next safeguards review: ${d.next ? longDate(d.next) : z === "never" ? "now" : "no date yet"}`, auditBox = () => "", fresh3 = (k) => ![S.s.name, S.s.people, S.s.lead].every((x) => String(x || "").trim()) && !topics(k).some((x) => st(x) !== "new"), SELF = {}, OTHER = { phia: "pipeda", pipeda: "phia" }, fcard = (k) => {
    const m = MODES[k], z = sum(k), begun = z.u.some((x) => x.status !== "new");
    return `<button data-fw="${k}" class="fwc">${begun ? H_.ring(Math.round(z.done / z.u.length * 100)) : ""}<span><span class="fwt">${m.name}</span><span class="dim sm">${begun ? `${z.done} of ${z.of(z.u.length)} done` : m.what}</span></span></button>`;
  }, head2 = (x, y) => `${x}${y ? ` <span class="h2b">${y}</span>` : ""}`, row = (n, x, bt, l, id = "") => `<div class="rw"><div><b ${id}>${n}</b><p>${x}</p></div><button class="link" ${bt}>${l} ›</button></div>`, count2 = (z) => z.ready === z.total && z.total ? ["Everything is ready.", ""] : z.ready ? [`${z.ready} ready.`, `${z.total - z.ready} to go.`] : ["Let’s get you ready.", ""], card2 = (t, x, bt, l) => `<div class="nx"><div><p class="nxl">Do this next</p><h3>${t}</h3><p>${x}</p></div><button ${bt}>${l}</button></div>`, nextCard = (k, l) => {
    const n = nextUp(k);
    return n ? card2(n.t.title, n.w, `data-nq="${k}|${n.t.id}|${n.i}"`, l) : card2("Save your report", "Everything is ready. Keep the proof up to date.", `data-fwr="${k}"`, "Open it");
  }, lawRow = (k) => {
    const z = sum(k), b = z.u.some((x) => x.status !== "new");
    return row(MODES[k].name, b ? `${z.ready} of ${z.total} questions ready.` : MODES[k].what, `data-fw="${k}"`, b ? "Open" : "Start");
  }, newsRow = () => {
    const n = news(), hot = n.filter((x) => x.hot), l = hot.length ? hot : n;
    return n.length ? row(hot.length ? `${hot.length} ${hot.length === 1 ? "thing needs" : "things need"} your attention` : "Notifications", `<span translate="no">${E(l[0].n)}</span>${l.length > 1 ? `, and ${l.length - 1} more.` : "."}`, 'data-v="notices"', l.length > 1 ? "See them" : "See it") : "";
  }, hbar = (v, l) => `<div class="pb hbar" role="img" aria-label="${l}"><i style="width:${v}%"></i></div>`, shortDate = (d) => {
    const [y, m, x] = d.split("-").map(Number);
    return new Date(y, m - 1, x).toLocaleDateString("en-CA", { day: "numeric", month: "short" });
  }, tallyOf = (u) => {
    const n = { ready: 0, gap: 0, part: 0, proof: 0, new: 0, na: 0 };
    return u.forEach((x) => n[x.status]++), n;
  }, segs = (n) => `<span class="sg" role="img" aria-label="${RING.filter((k) => n[k]).map((k) => `${n[k]} ${LAB[k]}`).join(", ")}">${RING.filter((k) => n[k]).map((k) => `<i class="${k}" style="flex:${n[k]}"></i>`).join("")}</span>`, rkey = (n) => `<span class="rk2">${RING.filter((k) => n[k]).map((k) => `<span><i class="dt ${k}"></i><b>${n[k]}</b> <span>${LAB[k]}</span></span>`).join("")}</span>`, areasOf = (k) => {
    const u = sum(k).u;
    return [...new Set(u.map((x) => x.group))].map((g) => {
      const l = u.filter((x) => x.group === g), n = tallyOf(l);
      return { name: g, u: l, n, r: n.ready, t: l.length - n.na };
    });
  };
  function dotRings(laws) {
    const one = laws.map((k, j) => {
      const l = RING.flatMap((x) => Array(tallyOf(sum(k).u)[x]).fill(x)), R = j ? 152 : 212, dot = Math.min(14.5, Math.PI * R / l.length * 0.8).toFixed(3);
      return l.map((x, i) => {
        const t = 2 * Math.PI * i / l.length - Math.PI / 2;
        return `<circle class="${x}" cx="${(230 + R * Math.cos(t)).toFixed(2)}" cy="${(230 + R * Math.sin(t)).toFixed(2)}" r="${dot}"/>`;
      }).join("");
    }).join(""), z = sum(laws[0]);
    return `<svg class="dts" viewBox="-20 -20 500 500" role="img" aria-label="${laws.map((k) => `${MODES[k].name}: ${sum(k).ready} of ${sum(k).total} ready`).join(". ")}"><g class="gl" aria-hidden="true">${one}</g><g>${one}</g><text x="230" y="246" class="big">${z.ready}</text><text x="230" y="280" class="sml">of ${z.total} ready for ${MODES[laws[0]].name.replace("Manitoba ", "")}</text></svg>`;
  }
  const lawSide = (k, where) => {
    const z = sum(k), [x, y] = [`${z.ready} ready`, `${z.total - z.ready} to go`];
    return `<div class="lsd"><p><b>${MODES[k].name.replace("Manitoba ", "")}</b> <span class="dim">${where}</span></p><p class="lsn">${x}</p><p class="dim">${y}</p>${rkey(tallyOf(z.u))}</div>`;
  }, RW = HE ? { t: "Privacy report", w: "Your company", c: "the company", b: "GRC Workbench", f: "privacy report" } : { t: "Readiness report", w: "Your company", c: "the company", b: EDITION.name, f: "readiness report" }, RNOTE = `${RW.c[0].toUpperCase() + RW.c.slice(1)} filled this in about itself. Nobody outside ${RW.c} checked it, and it isn’t a certification.`, LAW = (k) => MODES[k].name.replace("Manitoba ", ""), areaLines = (k) => `<div class="crd arl"><h3>${MODES[k].name.replace("Manitoba ", "")} by area</h3>${areasOf(k).map((g) => `<div><span>${g.name}</span>${segs(g.n)}<span class="dim">${g.r} of ${g.t}</span></div>`).join("")}</div>`;
  function reportBody(k, two2) {
    const L = two2 ? `${LAW(k)}: ` : "", low = (x) => two2 ? x[0].toLowerCase() + x.slice(1) : x, none = (t) => `<span class="dim">${t}</span>`, q = queue(S, k);
    return `<h3 class="rbh">${L}${low("Question by question")}</h3>${areasOf(k).map((g) => `<div class="crd rqb"><div class="rqh"><h4>${g.name}</h4><span class="dim">${g.r} of ${g.t} ready</span></div>${g.u.map((x) => `<div class="rqr"><div><b>${x.title}</b><span class="dim sm" translate="no">${x.id}</span>${x.qs.filter((e) => e.a === "x" && FW.why(S, e.t, e.i)).map((e) => `<span class="sm">Why: ${E(FW.why(S, e.t, e.i))}</span>`).join("")}</div><span class="stt"><i class="dt ${x.status}"></i>${LAB[x.status]}</span><span>${[...new Set((x.qs.length === 1 ? [evidence(S, x.qs[0].t, x.qs[0].i)] : x.topics.map((t) => evidence(S, t))).filter(Boolean))].map(E).join("; ") || none("None recorded")}</span></div>`).join("")}</div>`).join("")}
<h3 class="rbh">${L}${low("What’s left to do")}</h3><div class="crd rqb">${q.map((t) => `<div class="rqr"><div><b>${t.title}</b>${todo(S, t, k).map((x) => `<span>${x}</span>`).join("")}</div><span>${E(S.c[t.id].o) || none("No owner yet")}</span><span>${S.c[t.id].d ? longDate(S.c[t.id].d) : none("No date yet")}</span></div>`).join("") || '<div class="rqr"><div>Nothing is left to do.</div></div>'}</div>
<h3 class="rbh">${L}${low(`About ${RW.c}`)}</h3><div class="crd rqb">${fields(k).slice(1).map((f) => `<div class="rqr two2"><span class="dim">${f[1]}</span><span>${E(val(f[0])).replace(/\n/g, "<br>") || none("Not recorded")}</span></div>`).join("")}</div><p class="dim sm" style="margin-top:20px">${MODES[k].note}</p>`;
  }
  let repPick = "both";
  try {
    const x = localStorage.getItem("replaw");
    ["phia", "pipeda"].includes(x) && (repPick = x);
  } catch {
  }
  const usedLaws = () => Object.keys(OTHER).filter((k) => sum(k).u.some((x) => x.status !== "new")), repLaws = () => {
    if (WB) return [S.mode];
    const u = usedLaws();
    return u.length < 2 ? [u[0] || S.mode] : u.includes(repPick) ? [repPick] : u;
  };
  function printBook(laws) {
    const two2 = laws.length > 1, name = S.s.name.trim() || RW.w, safe = name.replace(/[^\p{L}\p{N} .,&()-]/gu, ""), none = (t) => `<span class="pd">${t}</span>`, box = (t, b) => `<div class="ps"><h3>${t}</h3>${b}</div>`, side2 = (k, w) => {
      const z = sum(k);
      return `<div><p><b>${LAW(k)}</b> <span class="pd">${w}</span></p><p class="pn">${z.ready} ready. <span class="pd">${z.total - z.ready} to go.</span></p>${rkey(tallyOf(z.u))}</div>`;
    }, area2 = (k) => `<div><b>${LAW(k)} by area</b>${areasOf(k).map((g) => `<div class="pa"><span>${g.name}</span><span class="pd">${g.r} of ${g.t}</span>${segs(g.n)}</div>`).join("")}</div>`, asks = (k) => `<div class="pp"><h2>${LAW(k)}, question by question</h2><p class="pd">${sum(k).ready} of ${sum(k).total} ready.</p>${areasOf(k).map((g) => `<div class="ps"><h3><span>${g.name}</span><span>${g.r} of ${g.t} ready</span></h3>${g.u.map((x) => {
      const ev = [...new Set((x.qs.length === 1 ? [evidence(S, x.qs[0].t, x.qs[0].i)] : x.topics.map((t) => evidence(S, t))).filter(Boolean))];
      return `<div class="pq"><div><b>${x.title}</b><span class="pl">${x.id}</span>${x.qs.filter((e) => e.a === "x" && FW.why(S, e.t, e.i)).map((e) => `<span>Why: ${E(FW.why(S, e.t, e.i))}</span>`).join("")}</div><span class="pt"><i class="dt ${x.status}"></i>${LAB[x.status]}</span><span>${ev.map(E).join("; ") || none("None recorded")}</span></div>`;
    }).join("")}</div>`).join("")}</div>`, left2 = (k) => {
      const q = queue(S, k);
      return `<div class="ps"><h3 class="p3"><span>${two2 ? LAW(k) : "What to do"}</span><span>Owner</span><span>Due</span></h3>${q.map((t) => `<div class="pq p3"><div><b>${t.title}</b>${todo(S, t, k).map((x) => `<span>${x}</span>`).join("")}${code(t, k) ? `<span class="pl">${code(t, k)}</span>` : ""}</div><span>${E(S.c[t.id].o) || none("Not set")}</span><span>${S.c[t.id].d ? longDate(S.c[t.id].d) : none("Not set")}</span></div>`).join("") || '<p style="padding:10px 0">Nothing is left to do.</p>'}</div>`;
    }, about = (k) => box(two2 ? LAW(k) : "Details", fields(k).slice(1).map((f) => `<div class="pq p2"><span class="pd">${f[1]}</span><span>${E(FW.scope(S, k)[f[0].slice(2)] || "").replace(/\n/g, "<br>") || none("Not recorded")}</span></div>`).join(""));
    return `<div class="prn"><style media="print">@page{size:8.5in 11in;margin:.74in .62in .74in;@top-left{content:"${RW.b}";font:600 10px Inter,-apple-system,"Segoe UI",Arial,sans-serif;color:#1d1d1f}@bottom-left{content:"${safe} ${RW.f}. Self-check, not a certification.";font:400 10px Inter,-apple-system,"Segoe UI",Arial,sans-serif;color:#55585e}@bottom-right{content:"Page " counter(page) " of " counter(pages);font:400 10px Inter,-apple-system,"Segoe UI",Arial,sans-serif;color:#55585e}}@page:first{@top-left{content:none}}</style>
<div class="pc"><div class="ph">${S.lo ? `<img class="plo" src="${S.lo}" alt="">` : '<img src="logo.svg" width="32" height="32" alt=""><b>' + RW.b + "</b>"}</div><h1>${RW.t}</h1><p class="pw"><b>${E(name)}</b><span class="pd">, ${longDate(today())}</span></p><p class="pd">${RNOTE}</p>
<div class="pg">${dotRings(laws)}<div>${side2(laws[0], two2 ? "outer ring" : "")}${two2 ? side2(laws[1], "inner ring") : ""}</div></div><div class="pz ${two2 ? "" : "one"}">${laws.map(area2).join("")}</div></div>
${laws.map(asks).join("")}<div class="pp"><h2>What’s left to do</h2><p class="pd">Open actions, who owns each one, and when it’s due.</p>${laws.map(left2).join("")}<h2 class="pm">About ${RW.c}</h2>${laws.map(about).join("")}<div class="ps pd">${laws.map((k) => `<p>${two2 ? `<b>${LAW(k)}.</b> ` : ""}${MODES[k].note}</p>`).join("")}</div></div></div>`;
  }
  function reportTop() {
    const laws = repLaws(), [k, o] = laws, two2 = !!o, pick = HE && usedLaws().length > 1 ? `<div class="sub rpk" role="group" aria-label="Laws in this report">${[].map(([v, l]) => `<button data-replaw="${v}" aria-pressed="${v === (two2 ? "both" : k)}">${l}</button>`).join("")}</div>` : "";
    return `<div class="scr rpx"><div class="rpt1"><div class="rpn">${S.lo ? `<img src="${S.lo}" alt="">` : ""}<div><h2>${RW.t}</h2><p class="lead"><span translate="no">${E(S.s.name || RW.w)}</span>, ${longDate(today())}</p></div></div><div class="row"><button class="go" data-out="pdf">Save as PDF</button></div></div><p class="dim">${RNOTE}</p>${pick}<p id="msg" role="status" style="font-weight:600"></p>
<div class="rgs ${two2 ? "" : "solo"}">${lawSide(k, two2 ? "outer ring" : "")}${dotRings(laws)}${two2 ? lawSide(o, "inner ring") : ""}</div>${laws.map(areaLines).join("")}${laws.map((x) => reportBody(x, two2)).join("")}</div>${printBook(laws)}`;
  }
  const homeHE = () => "";
  let qk = null;
  const flat = () => topics(S.mode).flatMap((t) => questions(t, S.mode).map((i) => ({ t, i }))), whichQ = () => {
    const l = flat(), mine2 = l.filter((x) => x.t.id === at()), a = (x) => S.c[x.t.id].a[x.i];
    return mine2.length ? ((qk == null || !mine2.some((x) => x.i === qk)) && (qk = (mine2.find((x) => !a(x)) || mine2.find((x) => "pn".includes(a(x))) || mine2[0]).i), l.findIndex((x) => x.t.id === at() && x.i === qk)) : (S.at[pack(S.mode)] = l[0].t.id, qk = l[0].i, 0);
  }, LAB = { ...LABEL, proof: "Needs proof", na: "Doesn’t apply" };
  WB && Object.assign(LABEL, LAB);
  const gapLine = (key) => {
    const i = S.tk.findIndex((k2) => k2.k === key), k = S.tk[i];
    return `<div class="gpl"><p><b>This needs work.</b> <span class="dim">${k ? k.st === "done" ? "Its task is marked as done." : "It’s on your task list." : "Do you want it on your task list?"}</span></p>${k ? `<button class="link" data-task="${i}">Open the task ›</button>` : `<button data-pull="q:${key}">Add it to my tasks</button>`}</div>`;
  };
  function onePage() {
    const l = flat(), n = whichQ(), { t, i } = l[n], r = S.c[t.id], a = r.a[i], key = `${t.id}:${i}`, G = GUIDES.ANSWER[key], gt = GUIDES.GATE[key], g = gt ? r.g[i] : "y", q = t.q[i], mine2 = S.ev.map((x, j) => [x, j]).filter(([x]) => x.q === key), ld = GUIDES.LEAD[key], boxes = (l0) => `<div class="ans" role="group" aria-labelledby="qh">${l0}</div>`, body = g === "y" ? `${gt ? `<p class="qld">${gt[0]} Yes. <button class="link" data-qg="${i}" data-a="" data-x="y">Change</button></p>` : ld ? `<p class="qld">${ld}</p>` : WB ? `<p class="qld"><span>${t.title}</span> <span class="chips" translate="no">${refs(t, i).map((c) => `<span>${c}</span>`).join("")}</span></p>` : ""}<h2 id="qh">${q.text}</h2>${G ? `<p class="lead">${/[?!]$/.test(G.tip) ? G.tip : G.tip + "."}</p>` : `<p class="lead">${TEACH[t.id][i].mean}</p>`}${boxes([["y", "Yes"], ["p", "Partly"], ["n", "No"], ...t.na && !gt ? [["x", "Doesn’t apply"]] : []].map(([v, w]) => `<button data-q="${i}" data-a="${v}" aria-pressed="${a === v}">${w}</button>`).join(""))}
<div class="wy"><label>Why doesn’t this apply?<textarea data-wy="${i}" rows="2" maxlength="500">${E(r.w[i])}</textarea></label><p class="hint">Write one sentence. It appears in your report.</p></div>${gapLine(key)}${WB ? V.also(t, i) : ""}` : `<h2 id="qh">${gt[0]}</h2><p class="lead">${gt[1]}</p>${boxes([["y", "Yes"], ["n", "No"]].map(([v, w]) => `<button data-qg="${i}" data-a="${v === "y" ? "" : "x"}" data-x="${v}" aria-pressed="${g === v}">${w}</button>`).join(""))}${g === "n" ? '<p class="hint">Then the rest of this question doesn’t apply. That isn’t a gap.</p>' : ""}`, DO = GUIDES.ANSWER[key] ? "" : t.id;
    return `<section class="onq"><div class="qtop"><b>Question ${n + 1} of ${l.length}</b><button class="link" data-v="allq">See all questions ›</button></div><div class="pb qbar" role="img" aria-label="Question ${n + 1} of ${l.length}"><i style="width:${(n / l.length * 100).toFixed(2)}%"></i></div>
<div class="q1" data-s="${a}">${body}<details class="hlp" ${keepA("help")}><summary>Help me answer</summary><p>${t.why}</p>${DO ? plainGuide(t, i) : guide(t, i)}</details>
<div class="rws"><div class="rw"><div><b>Have proof?</b><p>${mine2.length ? "You can attach more." : "Attach it now or later."}</p>${mine2.map(([x, j]) => filesOf(x, "ev", j)).join("")}</div><button class="link" data-attq="${i}">Attach a file ›</button></div>
<details class="rwd" ${keepA("more")}><summary><span><b>Notes, owner and documents</b><span class="dim">For the whole topic: ${t.title}.</span></span><span class="opn">Open ›</span></summary><div class="two">${fld("c.o", "Owner", r.o)}${fld("c.d", "Due date", r.d, "date")}</div><div>${fld("c.n", "Notes", r.n, "area")}</div><div class="box" id="ev">${proof(t)}</div>${ties(t)}${askedBy(t)}<div class="box row" style="justify-content:space-between"><div style="flex:1 1 260px"><h3>${TEMPLATES[t.tpl].title}</h3><p class="dim" style="margin-top:6px">Don’t have this document? Fill in a few blanks and GRC Workbench writes the first version in Word, with notes to guide you.</p></div><button data-fill="${t.id}">Create this document</button></div></details></div><p id="msg" role="status"></p></div>
<div class="qnav">${n ? '<button data-qgo="-1">Back</button>' : "<span></span>"}${l[n + 1] ? '<button class="go" data-main data-qgo="1">Next</button>' : '<button class="go" data-main data-v="gaps">See what’s left</button>'}</div><p class="qft">${HE ? "Saved as you go. Never write a person’s name or details here." : "This is a demo. Please don’t enter real information."}</p></section>`;
  }
  function allPage() {
    const l = flat(), z = sum(S.mode), by = new Map(z.u.flatMap((u) => u.qs.map((q) => [`${q.t.id}:${q.i}`, u.status]))), ts = topics(S.mode);
    return `<section class="alq"><h2>${head2(...count2(z))}</h2><p class="lead">Every question in ${MODES[S.mode].name}. Open one to answer it.</p>${ts.map((t) => `<h3>${t.title}</h3><div class="rws">${l.map((x, n) => [x, n]).filter(([x]) => x.t === t).map(([x, n]) => {
      const s1 = by.get(`${t.id}:${x.i}`) || "new";
      return `<button class="qrow" data-qat="${t.id}|${x.i}"><span class="n">${n + 1}</span><span>${t.q[x.i].text}</span><span class="stt"><i class="dt ${s1}"></i>${s1 === "new" ? "No answer yet" : LAB[s1]}</span></button>`;
    }).join("")}</div>`).join("")}</section>`;
  }
  function step(by) {
    const l = flat(), n = whichQ() + by, x = l[n];
    if (!x) return;
    const was = $(".qbar i")?.style.width;
    S.at[pack(S.mode)] = x.t.id, qk = x.i, kept.clear(), draw(), scrollTo(0, 0), save(), slide(by, was);
  }
  const slide = (by, was) => {
    move($(".q1"), [{ opacity: 0, transform: `translateX(${by > 0 ? 28 : -28}px)` }, { opacity: 1, transform: "none" }], 240);
    const b = $(".qbar i");
    b && was && move(b, [{ width: was }, { width: b.style.width }], 350);
  }, RING = ["ready", "part", "proof", "gap", "new", "na"];
  function ringSvg(n, all, ready, total, unit) {
    const C = 2 * Math.PI * 160, W = 18, GAP = 6, on = RING.filter((k) => n[k]), least = W + GAP + 1, one = on.length === 1;
    let len = on.map((k) => n[k] / all * C);
    for (let r = 0; r < 4; r++) {
      const low = len.reduce((s, x) => s + (x < least ? least - x : 0), 0), big = len.reduce((s, x) => s + (x > least ? x - least : 0), 0);
      low > 0 && big > 0 && (len = len.map((x) => x < least ? least : x - (x - least) * Math.min(1, low / big)));
    }
    let at0 = 0;
    const p = (d) => {
      const t = d / 160 - Math.PI / 2;
      return `${(169 + 160 * Math.cos(t)).toFixed(2)} ${(169 + 160 * Math.sin(t)).toFixed(2)}`;
    }, arcs = one ? `<circle class="${on[0]}" cx="169" cy="169" r="160"/>` : on.map((k, i) => {
      const a = at0 + (W + GAP) / 2, b = at0 + len[i] - (W + GAP) / 2;
      return at0 += len[i], `<path class="${k}" d="M${p(a)}A160 160 0 ${b - a > C / 2 ? 1 : 0} 1 ${p(Math.max(b, a + 0.5))}"/>`;
    }).join("");
    return `<svg class="rng" viewBox="0 0 338 338" role="img" aria-label="${RING.filter((k) => n[k]).map((k) => `${n[k]} ${LAB[k]}`).join(", ")}"><defs><mask id="rm" maskUnits="userSpaceOnUse" x="0" y="0" width="338" height="338"><circle class="rmc" cx="169" cy="169" r="160" fill="none" stroke="#fff" stroke-width="30" pathLength="100" stroke-dasharray="100 200" transform="rotate(-92.500 169 169)"/></mask></defs><g mask="url(#rm)">${arcs}</g><text x="169" y="185" class="big">${ready}</text><text x="169" y="224" class="sml">of ${unit(total)}</text></svg>`;
  }
  let swept = !1;
  function sweep() {
    if (swept || S.view !== "overview") return;
    swept = !0;
    const c = $(".rmc");
    c && (move(c, [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], 900, { easing: "cubic-bezier(.45,0,.15,1)" }), document.querySelectorAll("#main .ovw>*:not(:first-child)").forEach((e, i) => move(e, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], 400, { delay: 700 + i * 150 })));
  }
  const mailOn = () => !!(S.em.host && S.em.from), KLOOK = { todo: "none", doing: "part", blocked: "high", done: "low" }, shut = /* @__PURE__ */ new Set(), ICO = { epic: "M8.500 1 3 9h4.500L6.500 15 13 6.500H8.500Z", story: "M4 2h8v12l-4-3-4 3Z", task: "M3.500 3.500h9v9h-9ZM5.800 8l1.700 1.700 3-3.400" }, kIcon = (k) => `<svg class="ki ${k.ty}" viewBox="0 0 16 16" width="15" height="15" role="img" aria-label="${T.TY[k.ty]}"><path d="${ICO[k.ty]}"/></svg>`, who2 = (n) => n.trim() ? `<span class="av2" title="${E(n)}" translate="no">${E(n.trim().split(/\s+/).map((x) => x[0]).slice(0, 2).join("").toUpperCase())}</span>` : '<span class="av2 no" title="No owner yet"></span>', hue = (e) => S.tk.filter((k) => k.ty === "epic").indexOf(e) % 6, kLate = (k, d) => k.st !== "done" && k.u && k.u < d, kMv = (k, i) => `<select class="st-${k.st}" data-tst="${i}" aria-label="Move ${E(k.n)}">${T.COLS.map(([c, l]) => `<option value="${c}" ${k.st === c ? "selected" : ""}>${l}</option>`).join("")}</select>`, PRX = { high: "M3 10l5-5 5 5", med: "M3 6h10M3 10h10", low: "M3 6l5 5 5-5" }, pri = (k) => `<svg class="pri ${k.p}" viewBox="0 0 16 16" width="15" height="15" role="img" aria-label="${T.PRI[k.p]}"><title>${T.PRI[k.p]}</title><path d="${PRX[k.p]}"/></svg>`, tick1 = (k, i) => `<button data-ed class="tick1 ${k.st === "done" ? "on" : ""}" data-kdone="${i}" aria-label="${k.st === "done" ? "Open it again" : "Mark as done"}: ${E(k.n)}"></button>`;
  function kBoard(d, sh) {
    const rank = { high: 0, med: 1, low: 2 }, all = S.tk.map((k, i) => ({ k, i })).filter(({ k, i }) => sh.has.has(i) && T.leaf(S.tk, k));
    FQ("tasks").s ? all.sort((a, b) => sh.order.indexOf(a.i) - sh.order.indexOf(b.i)) : all.sort((a, b) => rank[a.k.p] - rank[b.k.p] || (a.k.u || "9").localeCompare(b.k.u || "9"));
    const card1 = ({ k, i }) => {
      const e = T.epicOf(S.tk, k), n = k.ck.filter((x) => x.ok).length;
      return `<div class="tk ${k.st === "done" ? "dn" : ""}" draggable="${!busy}" data-drag="${i}">${e && tf.g !== "ep" ? `<span class="ep h${hue(e)}" translate="no">${E(e.n || "Epic")}</span>` : ""}<div class="tk1">${tick1(k, i)}<button data-task="${i}" translate="no">${E(k.n || "Untitled task")}</button></div><div class="tf1"><span class="dim" translate="no">GW-${k.no}</span>${k.st === "blocked" && tf.g !== "st" ? '<span class="late">Blocked</span>' : ""}${k.ck.length ? `<span class="dim" title="Checklist">${SV.check}${n}/${k.ck.length}</span>` : ""}${k.m.length ? `<span class="dim" title="Comments">${SV.talk}${k.m.length}</span>` : ""}${k.rp ? `<span class="dim" title="${PLAN.REP[k.rp]}">${SV.rep}</span>` : ""}<span class="sp"></span>${k.u ? `<span class="${kLate(k, d) ? "late" : "dim"}">${kDate(k.u, d)}</span>` : ""}${pri(k)}${who2(k.o)}</div></div>`;
    }, old = PLAN.add(d, -14), g = tf.g, eps = S.tk.filter((k) => k.ty === "epic"), names = [...new Set(all.map(({ k }) => k.o.trim()))].sort((a, b) => !a - !b || a.localeCompare(b)), cols = g === "o" ? names.map((n) => [`o|${n}`, n || "No owner", ({ k }) => k.o.trim() === n, n ? "who" : "none"]) : g === "p" ? Object.entries(T.PRI).map(([p, l]) => [`p|${p}`, l, ({ k }) => k.p === p, { high: "high", med: "medium", low: "none" }[p]]) : g === "ep" ? [...eps.map((e) => [`ep|${e.id}`, e.n || "Untitled epic", ({ k }) => T.epicOf(S.tk, k) === e, "h" + hue(e)]), ["ep|", "No epic", ({ k }) => !T.epicOf(S.tk, k), "none"]] : T.COLS.map(([c, l]) => [c, l, ({ k }) => k.st === c, KLOOK[c]]);
    return `<div class="board" style="--n:${cols.length}">${cols.map(([c, l, f, look1]) => {
      const x = all.filter(f), hid = c === "done" && !tall ? x.filter(({ k }) => k.end && k.end < old) : [], y = x.filter((z) => !hid.includes(z));
      return `<div class="lane" data-lane="${E(c)}"><h3><i class="${look1}"></i><span ${/^(o|ep)\|./.test(c) ? 'translate="no"' : ""}>${E(l)}</span> <span class="dim">${x.length}</span>${g === "st" ? `<button data-ed class="ib" data-knew="${c}" aria-label="Add a task in ${l}">+</button>` : ""}</h3>${y.slice(0, 200).map(card1).join("") || (hid.length ? "" : '<p class="dim sm emp">Drop a task here</p>')}${hid.length ? `<button class="link sm" data-kall>${hid.length} finished earlier</button>` : ""}</div>`;
    }).join("")}</div>`;
  }
  const kDate = (u, d) => u === d ? "<span>Today</span>" : u === PLAN.add(d, 1) ? "<span>Tomorrow</span>" : `<span><span>${MONTHS[+u.slice(5, 7) - 1]}</span> ${+u.slice(8)}${u.slice(0, 4) !== d.slice(0, 4) && Math.abs(Date.parse(u) - Date.parse(d)) > 15e9 ? `, ${u.slice(0, 4)}` : ""}</span>`, sv = (p) => `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="${p}"/></svg>`, SV = { check: sv("M3 8.500l3.200 3L13 4.500"), talk: sv("M2.500 3h11v8h-6l-3 2.500V11h-2Z"), rep: sv("M3 7.500A5 5 0 0 1 12.500 6M13 3v3h-3M13 8.500A5 5 0 0 1 3.500 10M3 13v-3h3") }, kRow = (k, dep, d, bare) => {
    const i = S.tk.indexOf(k), ch = T.kids(S.tk, k), r = ch.length && T.roll(S.tk, k);
    return `<div class="kr ${k.st === "done" ? "dn" : ""} ${marked.has(k.id) ? "mk1" : ""}" style="--d:${dep}">${bare ? "" : `<button class="mk2" data-kpick="${k.id}" role="checkbox" aria-checked="${marked.has(k.id)}" aria-label="Choose ${E(k.n)}"></button>`}<span class="ind">${bare ? "" : `<span class="tw1">${ch.length ? `<button class="ib" data-kfold="${k.id}" aria-expanded="${!shut.has(k.id)}" aria-label="${shut.has(k.id) ? "Open" : "Close"}">›</button>` : ""}</span>`}${ch.length || k.ty !== "task" ? kIcon(k) : tick1(k, i)}<button class="link" data-task="${i}" translate="no">${E(k.n || "Untitled " + k.ty)}</button></span>${bare ? "" : `<span class="dim num" translate="no">GW-${k.no}</span>`}<span class="pg1">${r ? `<span class="pb"><i style="width:${r.n ? r.d / r.n * 100 : 0}%"></i></span><span class="dim sm">${r.d}/${r.n}</span>` : ""}</span><span class="${kLate(k, d) ? "late" : "dim"} sm du">${k.u ? kDate(k.u, d) : ""}</span><span class="pr1">${ch.length ? "" : pri(k)}</span><span class="ow1">${ch.length && !k.o.trim() ? "" : who2(k.o)}</span>${ch.length ? `<span class="lv st-${k.st}">${T.COLS.find((c) => c[0] === k.st)[1]}</span>` : kMv(k, i)}</div>`;
  };
  function kList(d, sh, plain) {
    if (!plain) {
      const l = sh.order.map((i) => S.tk[i]);
      return l.length ? `<div class="kl">${l.map((k) => kRow(k, 0, d)).join("")}</div>` : '<p class="dim">Nothing matches. Change the filters or the search.</p>';
    }
    const walk = (k, n) => kRow(k, n, d) + (shut.has(k.id) ? "" : T.kids(S.tk, k).map((x) => walk(x, n + 1)).join("")), top = S.tk.filter((k) => !k.pa), o = { epic: 0, story: 1, task: 2 };
    return `<div class="kl">${[...top].sort((a, b) => o[a.ty] - o[b.ty]).map((k) => walk(k, 0)).join("")}</div>`;
  }
  function kEpics(d) {
    const l = S.tk.filter((k) => k.ty === "epic");
    return l.length ? `<div class="cg ek">${l.map((k) => {
      const r = T.roll(S.tk, k), ch = T.kids(S.tk, k), late = T.under(S.tk, k).filter((x) => kLate(x, d)).length;
      return `<div class="box"><div class="et"><i class="h${hue(k)}"></i><button class="link" data-task="${S.tk.indexOf(k)}" translate="no">${E(k.n || "Untitled epic")}</button>${k.o.trim() ? who2(k.o) : ""}</div><div class="pb"><i style="width:${r.n ? r.d / r.n * 100 : 0}%"></i></div><p class="dim sm"><span>${r.d} of ${r.n} done</span>${k.u ? `<span>. Due ${k.u}</span>` : ""}${late ? ` <span class="late">${late} late</span>` : ""}</p>${ch.slice(0, 6).map((c) => {
        const q = T.roll(S.tk, c);
        return `<button class="es" data-task="${S.tk.indexOf(c)}">${kIcon(c)}<span translate="no">${E(c.n || "Untitled")}</span><span class="dim sm">${q.n ? `${q.d}/${q.n}` : T.COLS.find((x) => x[0] === c.st)[1]}</span></button>`;
      }).join("")}${ch.length > 6 ? `<button class="link sm" data-task="${S.tk.indexOf(k)}">${ch.length - 6} more</button>` : ""}</div>`;
    }).join("")}</div>` : '<p class="dim" style="margin-top:24px">No epics yet. Bring in your gaps to get one for each framework, or add your own.</p>';
  }
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function kTime(d) {
    const ms = (x) => Date.parse(x + "T00:00:00Z"), good1 = (x) => /^\d{4}-\d\d-\d\d$/.test(x), span = (k) => {
      const a2 = [k, ...T.under(S.tk, k)], u = a2.map((x) => x.u).filter(good1).sort(), s1 = [...a2.map((x) => x.sd), ...k.c ? [k.c] : []].filter(good1).sort(), to = good1(k.u) && k.u || u[u.length - 1];
      if (!to) return null;
      let from = good1(k.sd) && k.sd || s1[0] || to;
      return from > to && (from = to), [from, to];
    }, rows = [], add = (k, n) => {
      const s1 = span(k);
      s1 && rows.push([k, n, ...s1]), shut.has(k.id) || T.kids(S.tk, k).forEach((x) => add(x, n + 1));
    }, o = { epic: 0, story: 1, task: 2 };
    if (S.tk.filter((k) => !k.pa).sort((a2, b2) => o[a2.ty] - o[b2.ty]).forEach((k) => add(k, 0)), !rows.length) return '<p class="dim" style="margin-top:24px">Nothing has a due date yet. Add one, and it shows here.</p>';
    const lo = [d, ...rows.map((r) => r[2])].sort()[0], hi = [d, ...rows.map((r) => r[3])].sort().slice(-1)[0], a = new Date(ms(lo)), A = Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), 1), b = new Date(ms(hi)), B = Date.UTC(b.getUTCFullYear(), b.getUTCMonth() + 1, 1), pc = (x) => (x - A) / (B - A) * 100, m = [];
    for (let t = new Date(A); +t < B; t = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 1))) m.push(t);
    const step2 = Math.ceil(m.length / 14), none1 = S.tk.filter((k) => T.leaf(S.tk, k) && !k.u && k.st !== "done").length;
    return `<div class="gl"><div class="gh1"><span></span><div>${m.filter((_, i) => i % step2 === 0).map((t) => `<span style="left:${pc(+t)}%"><span>${MONTHS[t.getUTCMonth()]}</span>${t.getUTCMonth() === 0 || +t === A ? ` <span>${t.getUTCFullYear()}</span>` : ""}</span>`).join("")}</div></div>${rows.slice(0, 300).map(([k, n, f, t]) => {
      const e = k.ty === "epic" ? k : T.epicOf(S.tk, k), r = T.kids(S.tk, k).length ? T.roll(S.tk, k) : null;
      return `<div class="gr"><button class="link" style="--d:${n}" data-task="${S.tk.indexOf(k)}" title="${E(k.n)}">${k.ty === "task" ? `<i class="sdot st-${k.st}" role="img" aria-label="${T.COLS.find((c) => c[0] === k.st)[1]}"></i>` : kIcon(k)}<span translate="no">${E(k.n || "Untitled")}</span></button><div><i class="now" style="left:${pc(ms(d))}%"></i><b class="bar ${k.ty} st-${k.st} ${e ? "h" + hue(e) : ""} ${k.st === "done" ? "dn" : ""} ${kLate(k, d) ? "lt1" : ""}" style="left:${pc(ms(f))}%;width:${Math.max(1.2, pc(ms(t) + 864e5) - pc(ms(f)))}%" data-tip="${f} to ${t}">${r && r.n ? `<i style="width:${r.d / r.n * 100}%"></i>` : ""}</b></div></div>`;
    }).join("")}</div>${none1 ? `<p class="dim sm" style="margin-top:14px">${none1} ${none1 === 1 ? "open task has" : "open tasks have"} no due date, so ${none1 === 1 ? "it isn’t" : "they aren’t"} on the timeline.</p>` : ""}<p class="tkey">${T.COLS.map(([c, l]) => `<span><i class="sdot st-${c}"></i>${l}</span>`).join("")}<span><i class="tnow"></i>Today</span></p>`;
  }
  let imp = null, ci = 0, fi = 0, si2 = 0, qz = null;
  const started = () => D_.started(S), colName = (c) => (c > 25 ? String.fromCharCode(64 + Math.floor(c / 26)) : "") + String.fromCharCode(65 + c % 26), impOpen = (name, sheets, na) => {
    imp = { name, sheets, si: 0, inc: /* @__PURE__ */ new Set(), skip: /* @__PURE__ */ new Set(), na };
    let best = -1;
    sheets.forEach((s1, i) => {
      const n = IMPORT.build(s1.rows, IMPORT.detect(s1.rows)).items.length;
      n > best && (best = n, imp.si = i);
    }), impPick(imp.si);
  }, impPick = (i) => {
    imp.si = i, Object.assign(imp, IMPORT.detect(imp.sheets[i].rows)), imp.inc = /* @__PURE__ */ new Set(), impSkip();
  }, impSkip = () => {
    imp.skip = new Set(impRead().items.filter((x) => x.twin || impHas(x)).map((x) => x.row));
  }, impHas = (x) => !imp.na && !!S.au[ui] && S.au[ui].rq.some((r) => r.n === x.n && r.ref === x.ref), impRead = () => {
    const r = IMPORT.build(imp.sheets[imp.si].rows, imp), extra = r.left.filter((x) => imp.inc.has(x.row)).map((x) => ({ row: x.row, ref: "", n: x.t, x: "", g: "", o: "", u: "", twin: !1 }));
    return { items: [...r.items, ...extra].sort((a, b) => a.row - b.row), left: r.left.filter((x) => !imp.inc.has(x.row)) };
  }, prefer = () => {
    const t = `${S.au[ui]?.n || ""} ${imp && S.view === "import" ? imp.name : ""}`.toLowerCase().replace(/[^a-z0-9]/g, ""), hit = Object.keys(MODES).filter((k) => {
      const n = PACKS[pack(k)]?.toLowerCase().replace(/[^a-z0-9]/g, "");
      return n && !["both", "both2"].includes(k) && t.includes(n);
    });
    return [...hit, ...hit.length ? [] : started()];
  }, mcache = /* @__PURE__ */ new Map(), matchOf = (r) => {
    const p = prefer(), key = [r.ref, r.n, r.x, ...p].join("|");
    return mcache.has(key) || (mcache.size > 4e3 && mcache.clear(), mcache.set(key, IMPORT.match(r, p))), mcache.get(key);
  }, suggest = (r) => matchOf(r).filter((m) => !r.lk.includes(m.id) && !r.no.includes(m.id) && FW.on(S, m.id.split(":")[0]) && IMPORT.name(m.id)).slice(0, r.lk.length ? 2 : 3), bestLinks = (a) => a.rq.filter((r) => !r.lk.length).map((r) => [r, suggest(r)[0]]).filter((x) => x[1] && (x[1].by === "number" || x[1].s >= 0.6)), spare = (r) => {
    const ids = new Set(r.lk.map((x) => x.split(":")[1])), d = today();
    return S.ev.filter((x) => !r.ev.includes(x.id) && !T.stale(x, d) && x.t.some((t) => ids.has(t)));
  };
  let reqList = null;
  const allReqs = () => reqList ||= FW.used(S).flatMap((k) => topics(k).map((t) => [`${k}:${t.id}`, `${MODES[k].name}: ${[code(t, k), t.title].filter(Boolean).join(" ")}`])), askedBy = (t) => {
    const l = S.au.flatMap((a, i) => a.rq.map((r, k) => ({ a, r, id: `${i}:${k}` }))).filter(({ r }) => r.lk.some((x) => x.split(":")[1] === t.id));
    return l.length ? `<div class="box"><h3>Auditors asked about this</h3><div class="nl" style="margin-top:12px">${l.slice(0, 12).map(({ a, r, id }) => `<button class="nr" data-row="audits|${id}"><span><b translate="no">${E([r.ref, r.n].filter(Boolean).join(" "))}</b><br><span class="dim sm"><span translate="no">${E(a.n || "New audit")}</span><span>, ${AUD.RST[r.st]}</span></span></span></button>`).join("")}</div></div>` : "";
  }, vsub = (on) => `<div class="sub noprint" role="group" aria-label="Vendor pages"><button data-v="vendors" aria-pressed="${on === "vendors"}">Vendors</button><button data-v="sets" aria-pressed="${on === "sets"}">Questionnaires</button></div>`, setPick = (v) => {
    const cur = v.qk.length || v.qx.length ? [...T.QBANK.SETS, ...S.vs].find((x) => x.n === v.qn)?.id || "keep" : "";
    return `<div class="box"><label>Which questions?<select id="vset"><option value="">Suggested for this vendor’s level</option><optgroup label="Ready-made">${T.QBANK.SETS.map((x) => `<option value="${x.id}" ${cur === x.id ? "selected" : ""}>${x.n}</option>`).join("")}</optgroup>${S.vs.length ? `<optgroup label="Yours">${S.vs.map((x) => `<option value="${x.id}" translate="no" ${cur === x.id ? "selected" : ""}>${E(x.n)}</option>`).join("")}</optgroup>` : ""}${cur === "keep" ? `<option value="keep" selected translate="no">${E(v.qn || "Chosen earlier")}</option>` : ""}</select></label><p class="dim sm" style="margin-top:10px">${v.sent && !v.back ? "You already sent these. If you choose others, send a new link. The old link stops working." : cur ? `${T.QBANK.SETS.find((x) => x.id === cur)?.w || "You chose this set for this vendor."}` : "Based on your answers in step 2."} <button class="link" data-v="sets">See or make questionnaires ›</button></p></div>`;
  }, CLOOK = { cert: "low", rep: "low", self: "sentl", work: "part", late: "high", new: "none" }, SEAL = '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><path d="M24 4l5 3.600 6.100-.300 2 5.800 5 3.500-1.700 5.900 1.700 5.900-5 3.500-2 5.800-6.100-.300L24 41l-5-3.600-6.100.300-2-5.800-5-3.500 1.700-5.900-1.700-5.900 5-3.500 2-5.800 6.100.300Z"/><path class="t" d="M16.500 23l5 5 10-10.500"/></svg>', drill = (id) => PRAC.READY.find((f) => f.id === id) || S.tr.fw.find((f) => f.id === id), press2 = (b, k, t = "Press again to delete") => armed === k ? !0 : (armed = k, b.textContent = t, b.classList.add("armed"), !1);
  async function newer(d, b) {
    if (busy && (d.ed != null || d.undo != null)) return !0;
    const has = (k2) => d[k2] != null, a = S.au[ui];
    if (await AU.press(d, b) || SF && (await SF.press(d, b) || await TU.press(d, b)) || await DK.press(d, b) || await MO.press(d, b)) return !0;
    if (has("goon"))
      return S.mode = d.goon, go("controls"), !0;
    if (has("knt"))
      return S.tk.push({ ...T.kEmpty(), ty: d.knt, c: today() }), ki = S.tk.length - 1, T.kSync(S.tk, today()), go("task"), !0;
    if (has("undo"))
      return undo && (S.tk = JSON.parse(undo), undo = null, $("#toast").hidden = !0, S.view === "task" && !S.tk[ki] && (S.view = "tasks"), stay()), !0;
    if (has("fwt")) {
      const i = S.off.indexOf(d.fwt);
      return i < 0 ? S.off.push(d.fwt) : S.off.splice(i, 1), mcache.clear(), reqList = null, stay(), !0;
    }
    if (has("fwall"))
      return S.off = [], mcache.clear(), reqList = null, stay(), !0;
    if (has("kq")) {
      const r = kRead();
      return r.n ? (snap(), S.tk.push({ ...T.kEmpty(), n: r.n, o: r.o || (tf.q === "mine" ? me.name : ""), u: r.u, p: r.p || "med", pa: r.pa, c: today() }), ["", "mine"].includes(tf.q) || (tf.q = ""), stay(), toast("Task added.", !0), $("#kqi").focus(), !0) : ($("#kqi").focus(), !0);
    }
    if (has("kqf"))
      return tf.q = d.kqf, look(), !0;
    if (has("kclose"))
      return go("tasks"), !0;
    if (has("kdone")) {
      const k2 = S.tk[d.kdone];
      return kDo(k2, k2.st === "done" ? "todo" : "done"), stay(), !0;
    }
    if (has("kall"))
      return tall = !0, look(), !0;
    if (has("kcopy")) {
      const k2 = S.tk[ki];
      return snap(), S.tk.push({ ...T.kEmpty(), ...JSON.parse(JSON.stringify(k2)), id: T.kEmpty().id, no: 0, k: "", st: "todo", end: "", m: [], c: today() }), ki = S.tk.length - 1, T.kSync(S.tk, today()), go("task"), toast("Copied.", !0), !0;
    }
    if (has("kdel")) {
      snap(), S.tk.splice(ki, 1), T.kSync(S.tk, today());
      const y = scrollY;
      return go("tasks"), scrollTo(0, y), toast("Deleted.", !0), !0;
    }
    if (has("kpick"))
      return marked.has(d.kpick) ? marked.delete(d.kpick) : marked.add(d.kpick), look(), !0;
    if (has("blkc"))
      return marked.clear(), look(), !0;
    if (has("blkx")) {
      snap();
      const n = marked.size;
      return S.tk = S.tk.filter((k2) => !marked.has(k2.id)), marked.clear(), stay(), toast(n === 1 ? "Deleted." : `${n} tasks deleted.`, !0), !0;
    }
    if (has("plan")) {
      snap();
      const g = (x) => lang === "fr" && FRENCH.french(x) || x, e = PLAN.use(S.tk, +d.plan, today(), g);
      return tf.v = "list", tf.q = "", go("tasks"), toast(`${T.kids(S.tk, e).length} tasks added.`, !0), !0;
    }
    if (has("crs"))
      return crs = d.crs, go("course"), !0;
    if (has("cz"))
      return S.view === "training" && (crs = ""), cz = { id: d.cz, how: d.x, seed: AUD.id(), a: {}, done: !1, kept: !1 }, go("lesson"), !0;
    if (has("ca")) {
      cz.a[d.ca] = +d.x;
      const who = $("#qzn")?.value;
      return look(), who && $("#qzn") && ($("#qzn").value = who), !0;
    }
    if (has("czend")) {
      const l = COURSE.exam(cz.id, cz.seed), w = ($("#qzn").value || me.name).trim(), n = l.filter((x) => cz.a[x.id] == null).length;
      if (n)
        return say(`${n} ${n === 1 ? "question has" : "questions have"} no answer yet.`), !0;
      if (!w && !busy)
        return say("Type your name first."), $("#qzn").focus(), !0;
      const r = COURSE.mark(l, cz.a);
      return cz.done = !0, busy || (S.tr.rs.push({ f: "c:" + cz.id, n: `Security awareness: ${COURSE.course(cz.id).n}`, who: S.pp.find((x) => x.toLowerCase() === w.toLowerCase()) || w, on: today(), ok: r.ok, of: r.of }), cz.kept = !0), stay(), scrollTo(0, 0), !0;
    }
    if (has("trc"))
      return trc = d.trc, look(), !0;
    if (has("trn"))
      return COURSE.setNeed(S.tr.nd, trc, d.trn), stay(), !0;
    if (has("trp")) {
      const n = $("#trp").value.trim();
      return n && !S.pp.some((x) => x.toLowerCase() === n.toLowerCase()) && S.pp.push(n), stay(), $("#trp").focus(), !0;
    }
    if (has("gnew")) {
      const g = GUEST.empty(today()), a2 = S.au.find((x) => x.id === d.gnew);
      return a2 && (g.au = a2.id, g.org = a2.by, g.rq = a2.rq.filter((r) => GUEST.contents(S, { au: a2.id, rq: [r.id], pl: [], ev: [] })[0].fl.length).map((r) => r.id)), S.gs.push(g), gi = S.gs.length - 1, pass = null, go("guest"), !0;
    }
    if (has("gs"))
      return gi = +d.gs, go("guest"), !0;
    const gg = S.gs[gi];
    if (has("gp")) {
      const [k2, id] = d.gp.split("|"), l = gg[k2], i = l.indexOf(id);
      return i < 0 ? l.push(id) : l.splice(i, 1), keepOpen(stay), !0;
    }
    if (has("gall"))
      return gg.rq = d.gall === "none" ? [] : S.au.find((x) => x.id === gg.au).rq.filter((r) => GUEST.contents(S, { au: gg.au, rq: [r.id], pl: [], ev: [] })[0].fl.length).map((r) => r.id), keepOpen(stay), !0;
    if (has("gw"))
      return gg[d.gw] = !gg[d.gw], keepOpen(stay), !0;
    if (has("gmake")) {
      await flush(), b.disabled = !0, say("Making the file.");
      const r = await host.guestOut(gg.id, JSON.stringify(S), lang);
      return r.ok ? r.value ? (Object.assign(gg, { on: today(), n: r.value.files, lk: r.value.lk, back: "", ended: !1 }), pass = { id: gg.id, code: r.value.code, plain: r.value.plain, unseen: r.value.unseen }, go("guest"), !0) : (b.disabled = !1, say(""), !0) : (b.disabled = !1, say(why(r)), !0);
    }
    if (has("gcopy"))
      return await host.copy(pass.code), say("Copied."), !0;
    if (has("gdone"))
      return pass = null, stay(), !0;
    if (has("gin")) {
      if (gg.ended)
        return say("This access has ended. Open it again first."), !0;
      const r = await host.guestIn(d.gin === "file" ? null : $("#gpaste").value, gg.lk);
      if (!r.ok)
        return say(r.error === "OTHER_REPLY" ? "These answers belong to a different guest or an older file." : r.error === "BAD_REPLY" ? "These answers are damaged or incomplete. Ask your guest to send them again." : why(r)), !0;
      if (!r.value) return !0;
      const n = GUEST.apply(S, gg, r.value, today());
      return stay(), say(`${n.ok} accepted, ${n.more} ${n.more === 1 ? "needs" : "need"} more. Comments are in the notes of each request.`), !0;
    }
    if (has("gend"))
      return gg.ended = !gg.ended, stay(), !0;
    if (has("gdel"))
      return press2(b, "gdel") && (S.gs.splice(gi, 1), go("guests")), !0;
    const k = S.tk[ki];
    if (has("kkid")) {
      const n = $("#kidn").value.trim();
      return n ? (S.tk.push({ ...T.kEmpty(), ty: d.kkid, n, pa: k.id, f: k.f, c: today() }), stay(), $("#kidn")?.focus(), !0) : ($("#kidn").focus(), !0);
    }
    if (has("kca")) {
      const t = $("#ckn").value.trim();
      return t && (k.ck.push({ t, ok: !1 }), stay()), $("#ckn")?.focus(), !0;
    }
    if (has("kck"))
      return k.ck[d.kck].ok = !k.ck[d.kck].ok, stay(), !0;
    if (has("kcx"))
      return k.ck.splice(+d.kcx, 1), stay(), !0;
    if (has("kfold"))
      return shut.has(d.kfold) ? shut.delete(d.kfold) : shut.add(d.kfold), look(), !0;
    if (has("ufirst")) {
      const r = await host.tables();
      return r.ok ? r.value && (impOpen(r.value.name, r.value.sheets, !0), go("import")) : say(why(r)), !0;
    }
    if (has("imsh"))
      return impPick(+d.imsh), look(), !0;
    if (has("imskip")) {
      const n = +d.imskip;
      return imp.skip.has(n) ? imp.skip.delete(n) : imp.skip.add(n), look(), !0;
    }
    if (has("iminc"))
      return imp.inc.add(+d.iminc), look(), !0;
    if (has("imgo")) {
      const l = impRead().items.filter((x) => !imp.skip.has(x.row));
      return imp.na && (S.au.push({ ...AUD.aEmpty(), n: imp.name.replace(/\.\w+$/, "").slice(0, 200) }), ui = S.au.length - 1), S.au[ui].rq.push(...l.map((x) => ({ ...AUD.rEmpty(x.n), ref: x.ref, x: x.x, g: x.g, o: x.o, u: x.u }))), imp = null, opened = "", go("audit"), say(`${l.length} ${l.length === 1 ? "request" : "requests"} added.`), !0;
    }
    if (has("lkgo")) {
      const [m, t] = d.lkgo.split(":");
      return S.mode = m, go("controls", t), !0;
    }
    if (has("lkadd")) {
      const [i, id] = d.lkadd.split("|"), r = a.rq[i];
      return r.lk.push(id), opened = r.id, stay(), !0;
    }
    if (has("lkno")) {
      const [i, id] = d.lkno.split("|"), r = a.rq[i];
      return r.no.push(id), opened = r.id, stay(), !0;
    }
    if (has("lkx")) {
      const [i, id] = d.lkx.split("|"), r = a.rq[i];
      return r.lk = r.lk.filter((x) => x !== id), r.no.push(id), opened = r.id, stay(), !0;
    }
    if (has("lkall")) {
      const l = bestLinks(a).filter((x) => d.lkall === "all" || x[1].by === "number");
      for (const [r, m] of l) r.lk.push(...new Set(m.by === "number" ? suggest(r).filter((x) => x.by === "number").map((x) => x.id) : [m.id]));
      return stay(), say(`${l.length} ${l.length === 1 ? "request" : "requests"} linked. Read them over, and unlink any that don’t fit.`), !0;
    }
    if (has("lkuse")) {
      const l = d.lkuse === "all" ? a.rq : [a.rq[d.lkuse]];
      let n = 0;
      for (const r of l) {
        const x = spare(r);
        x.length && (r.ev.push(...x.map((y) => y.id)), n++);
      }
      return d.lkuse !== "all" && (opened = l[0].id), stay(), d.lkuse === "all" && say(`Evidence added to ${n} ${n === 1 ? "request" : "requests"}. Check that each one is what the auditor wants.`), !0;
    }
    if (has("setcopy")) {
      const x = T.QBANK.SETS.find((y) => y.id === d.setcopy);
      return S.vs.push({ id: AUD.id(), n: `${lang === "fr" && FRENCH.french(x.n) || x.n} (2)`, w: "", k: [...x.k], x: [] }), si2 = S.vs.length - 1, go("setx"), !0;
    }
    if (has("setnew"))
      return S.vs.push({ id: AUD.id(), n: lang === "fr" ? "Mon questionnaire" : "My questionnaire", w: "", k: [], x: [] }), si2 = S.vs.length - 1, go("setx"), !0;
    if (has("setx"))
      return si2 = +d.setx, go("setx"), !0;
    const vs = S.vs[si2];
    if (has("setdel"))
      return press2(b, "setdel") && (S.vs.splice(si2, 1), go("sets")), !0;
    if (has("sxa")) {
      const t = $("#sxn").value.trim();
      return t && vs.x.length < 60 && (vs.x.push({ id: "u" + AUD.id(), t }), stay()), $("#sxn")?.focus(), !0;
    }
    if (has("sxx"))
      return vs.x.splice(+d.sxx, 1), stay(), !0;
    if (has("skq")) {
      const i = vs.k.indexOf(d.skq);
      i < 0 ? vs.k.push(d.skq) : vs.k.splice(i, 1);
      const op = [...document.querySelectorAll("#main details.more")].map((x) => x.open);
      return stay(), document.querySelectorAll("#main details.more").forEach((x, j) => {
        x.open = op[j];
      }), !0;
    }
    if (has("ctnew"))
      return S.tc.c.push(TRUST.empty()), ci = S.tc.c.length - 1, go("cert"), !0;
    if (has("ct"))
      return ci = +d.ct, go("cert"), !0;
    const c = S.tc.c[ci];
    if (has("cts"))
      return c.st = c.st === d.cts ? "" : d.cts, stay(), !0;
    if (has("ctpub"))
      return c.pub = !c.pub, stay(), !0;
    if (has("ctx"))
      return press2(b, "ctx") && (await removing(() => S.tc.c.splice(ci, 1)), go("trust")), !0;
    if (has("tcp")) {
      const l = S.tc[d.tcp], i = l.indexOf(d.x);
      return i < 0 ? l.push(d.x) : l.splice(i, 1), stay(), !0;
    }
    if (has("tcout")) {
      const r = await host.trustPage(JSON.stringify(S), lang);
      return say(r.ok ? r.value ? "Page saved. Put it on your own website." : "" : why(r)), !0;
    }
    if (has("qz"))
      return qz = { id: d.qz, how: d.x, a: {}, done: !1, kept: !1 }, go("quiz"), !0;
    if (has("qa")) {
      qz.a[d.qa] === d.x ? delete qz.a[d.qa] : qz.a[d.qa] = d.x;
      const who = $("#qzn")?.value;
      return look(), who && $("#qzn") && ($("#qzn").value = who), !0;
    }
    if (has("qzend")) {
      const f2 = drill(qz.id), l = PRAC.usable(f2), w = ($("#qzn").value || me.name).trim(), n = l.filter((x) => !qz.a[x.id]).length;
      if (n)
        return say(`${n} ${n === 1 ? "question has" : "questions have"} no answer yet.`), !0;
      if (!w && !busy)
        return say("Type your name first."), $("#qzn").focus(), !0;
      const r = PRAC.score(f2, qz.a);
      return qz.done = !0, busy || (S.tr.rs.push({ f: f2.id, n: f2.n, who: w, on: today(), ok: r.ok, of: r.of }), qz.kept = !0), stay(), scrollTo(0, 0), !0;
    }
    if (has("trnew"))
      return S.tr.fw.push({ ...PRAC.fresh(), it: [PRAC.item()] }), fi = S.tr.fw.length - 1, go("drill"), !0;
    if (has("trcopy")) {
      const f2 = drill(d.trcopy), g = (x) => lang === "fr" && FRENCH.french(x) || x;
      S.tr.fw.push({ ...PRAC.copy(f2, `${g(f2.n)} (2)`), x: g(f2.x) }), fi = S.tr.fw.length - 1;
      for (const x of S.tr.fw[fi].it) for (const y of ["t", "e", "w"]) x[y] = g(x[y]);
      return go("drill"), !0;
    }
    if (has("trx"))
      return fi = +d.trx, go("drill"), !0;
    if (has("trdel"))
      return press2(b, "trdel" + d.trdel, "Press again") && (S.tr.rs.splice(+d.trdel, 1), stay()), !0;
    const f = S.tr.fw[fi];
    if (has("dnew"))
      return f.it.push(PRAC.item()), stay(), !0;
    if (has("dadd")) {
      const l = AUD.lines($("#dlist").value).map((r) => PRAC.item([r.ref, r.n].filter(Boolean).join(" ")));
      return f.it.push(...l), stay(), say(`${l.length} ${l.length === 1 ? "question" : "questions"} added. Write a situation for each one.`), !0;
    }
    if (has("dx"))
      return f.it.splice(+d.dx, 1), stay(), !0;
    if (has("da")) {
      const x = f.it[d.da];
      return x.a = x.a === d.x ? "" : d.x, stay(), !0;
    }
    return has("ddel") ? (press2(b, "ddel") && (S.tr.fw.splice(fi, 1), go("training")), !0) : !1;
  }
  function newerIn(q, v, el) {
    if (AU.type(q, v, el) || SF && (SF.type(q, v, el) || TU.type(q, v, el)) || DK.type(q, v, el) || MO.type(q, v, el)) return !0;
    if (q.gk) {
      const g = S.gs[gi];
      g[q.gk] = v, q.gk === "who" && ($("#rt").textContent = v || "New guest");
      const n = GUEST.needs(S, g, today());
      return $("#rn").innerHTML = todoBox(n, "Ready to share."), $("[data-gmake]").disabled = n.length > 0, !0;
    }
    if (q.ctk) {
      const c = S.tc.c[ci];
      return c[q.ctk] = v, q.ctk === "n" && ($("#rt").textContent = v || "New certificate"), $("#rn").innerHTML = todoBox(TRUST.needs(c, today()), "Complete."), !0;
    }
    if (q.tck)
      return S.tc[q.tck] = v, !0;
    if (q.sk)
      return S.vs[si2][q.sk] = v, q.sk === "n" && ($("#rt").textContent = v), !0;
    if (q.sx)
      return S.vs[si2].x[q.sx].t = v, !0;
    if (q.dk)
      return S.tr.fw[fi][q.dk] = v, q.dk === "n" && ($("#rt").textContent = v || "New practice framework"), !0;
    if (q.di) {
      const [i, k] = q.di.split(":"), f = S.tr.fw[fi];
      return f.it[i][k] = v, $("#dok").textContent = `${PRAC.usable(f).length} of ${f.it.length}`, !0;
    }
    return !1;
  }
  function newerPick(e) {
    const q = e.target.dataset, v = e.target.value, i = e.target.id;
    if (q.immap) {
      imp.map[q.immap] = +v;
      for (const k of Object.keys(imp.map)) k !== q.immap && imp.map[k] === +v && (imp.map[k] = -1);
      return impSkip(), look(), document.querySelector("#main details.more").open = !0, !0;
    }
    if (i === "imhead")
      return imp.head = +v, impSkip(), look(), !0;
    if (i === "imday")
      return imp.dayFirst = v === "1", look(), !0;
    if (i === "kgrp")
      return tf.g = v, look(), !0;
    if (busy) return !1;
    if (q.blk) {
      if (!v) return !0;
      snap();
      const l = S.tk.filter((k) => marked.has(k.id)), n = l.length;
      for (const k of l)
        if (q.blk === "st") {
          if (T.leaf(S.tk, k) && k.st !== v) {
            T.kMove(k, v, today());
            const x = v === "done" ? PLAN.again(k, today()) : null;
            x && S.tk.push(x);
          }
        } else k[q.blk] = v;
      return stay(), toast(n === 1 ? "Changed." : `${n} tasks changed.`, !0), !0;
    }
    if (i === "krp")
      return S.tk[ki].rp = v, stay(), !0;
    if (i === "gau") {
      const g = S.gs[gi], a = S.au.find((x) => x.id === v);
      return g.au = v, g.rq = a ? a.rq.filter((r) => GUEST.contents(S, { au: v, rq: [r.id], pl: [], ev: [] })[0].fl.length).map((r) => r.id) : [], keepOpen(stay), !0;
    }
    if (q.lkin != null) {
      const r = S.au[ui].rq[q.lkin], x = allReqs().find((y) => y[1] === v);
      return x && !r.lk.includes(x[0]) && (r.lk.push(x[0]), r.no = r.no.filter((y) => y !== x[0]), opened = r.id, stay()), !0;
    }
    if (i === "kty")
      return S.tk[ki].ty = v, stay(), !0;
    if (i === "kpa")
      return S.tk[ki].pa = v, stay(), !0;
    if (i === "vset") {
      if (v === "keep") return !0;
      const x = S.vd[vi], set = [...T.QBANK.SETS, ...S.vs].find((y) => y.id === v);
      return T.vPick(x, set || null), x.lk && !x.back && (x.lk = null, x.sent = ""), stay(), !0;
    }
    if (i === "nset" && v) {
      const x = T.QBANK.SETS.find((y) => y.id === v), l = x.k.map((k) => {
        const t = T.QMAP.get(k)[2];
        return lang === "fr" && FRENCH.french(t) || t;
      }), n = S.qs[oi];
      n.it.push(...l.map(AUD.item));
      const c = AUD.suggest(n, S.qa, today());
      return stay(), say(`${l.length} questions added. ${c} matched your answer book.`), !0;
    }
    if (i === "trfw" && v) {
      const g = (x) => lang === "fr" && FRENCH.french(x) || x;
      return S.tr.fw.push({ ...PRAC.fresh(`${MODES[v].name} (2)`), it: topics(v).flatMap((t) => questions(t, v).map((n) => PRAC.item([code(t, v), g(t.q[n].text)].filter(Boolean).join(" ")))).slice(0, 300) }), S.tr.fw[S.tr.fw.length - 1].n = lang === "fr" ? `Exercice : ${g(MODES[v].name)}` : `Practice: ${MODES[v].name}`, fi = S.tr.fw.length - 1, go("drill"), !0;
    }
    return q.ctk && e.target.type === "date" || q.kk && e.target.type === "date" ? (stay(), !0) : !1;
  }
  let trc = "staff", gi = 0, crs = "", cz = null, pass = null, undo = null, marked = /* @__PURE__ */ new Set(), tall = !1;
  const { SHOW } = FW, folk = () => [.../* @__PURE__ */ new Set([...S.pp, ...crew.map((u) => u.name), ...S.tk.map((x) => x.o)])].filter(Boolean), QUICK = { mine: (k) => !!me.name && k.o.trim().toLowerCase() === me.name.toLowerCase() && k.st !== "done", late: (k, d) => !!kLate(k, d), week: (k, d) => k.st !== "done" && !!k.u && k.u <= PLAN.add(d, 7), free: (k) => !k.o.trim() && k.st !== "done" }, KQH = 'Add @name, !high or a date like "friday" or "jan 15", and GRC Workbench fills in the rest.', kRead = () => PLAN.read($("#kqi").value, folk(), S.tk.filter((k) => k.ty === "epic"), today()), planCards = () => `<div class="cg plans">${PLAN.PLANS.map((p, i) => `<div class="box set1"><h3>${p.n}</h3><p class="dim sm">${p.x}</p><details><summary>${p.it.length} tasks</summary><ol>${p.it.map((x) => `<li>${x[0]}</li>`).join("")}</ol></details><p class="row"><button data-ed class="link" data-plan="${i}">Use this plan</button></p></div>`).join("")}</div>`, bulk = () => (marked = new Set([...marked].filter((id) => S.tk.some((k) => k.id === id))), marked.size && tf.v === "list" ? `<div class="bulk" role="group" aria-label="Change the chosen tasks"><b>${marked.size} chosen</b><select data-blk="st" aria-label="Status"><option value="">Status</option>${T.COLS.map(([a, l]) => `<option value="${a}">${l}</option>`).join("")}</select><select data-blk="p" aria-label="Priority"><option value="">Priority</option>${Object.entries(T.PRI).map(([a, l]) => `<option value="${a}">${l}</option>`).join("")}</select><input data-blk="o" list="ppl2" placeholder="Owner" aria-label="Owner"><input data-blk="u" type="date" aria-label="Due date"><button data-ed data-blkx>Delete</button><button class="ib" data-blkc aria-label="Clear">×</button><datalist id="ppl2">${folk().map((x) => `<option value="${E(x)}">`).join("")}</datalist></div>` : "");
  let tt = null;
  const toast = (t, can) => {
    const m = $("#toast");
    m.innerHTML = `<span>${E(t)}</span>${can ? "<button data-undo>Undo</button>" : ""}`, m.hidden = !1, clearTimeout(tt), tt = setTimeout(() => {
      m.hidden = !0, undo = null;
    }, 8e3);
  }, snap = () => {
    undo = JSON.stringify(S.tk);
  }, kDo = (k, to) => {
    if (k.st === to) return;
    snap(), T.kMove(k, to, today());
    const x = to === "done" ? PLAN.again(k, today()) : null;
    x && S.tk.push(x), toast(x ? `Done. The next one is due ${x.u}.` : { done: "Done.", todo: "Moved to To do.", doing: "Moved to In progress.", blocked: "Moved to Blocked." }[to], !0);
  }, V = {
    home() {
      const live = started(), was = seen(), nw = news(), hello = me.name ? me.name.split(" ")[0] : "";
      return WB ? V.board() : HE ? SF ? SF.home({ row, card2, head2, hbar, lawRow, newsRow, hushed }) : homeHE() : live.length ? `<section class="hm0"><h2>${hello ? `<span>Welcome back,</span> <span translate="no">${E(hello)}</span>.` : "Welcome back"}</h2><p class="lead">${nw.filter((x) => x.hot).length ? `${nw.filter((x) => x.hot).length} ${nw.filter((x) => x.hot).length === 1 ? "thing needs" : "things need"} your attention.` : "Nothing urgent today."}</p>
<div class="hd"><h3>Keep going</h3><button class="link" data-v="progress">See all ›</button></div><div class="fwg">${live.slice(0, 6).map(fcard).join("")}</div>
<div class="hd"><h3>Needs your attention</h3>${nw.length ? '<button class="link" data-v="notices">See all ›</button>' : ""}</div>${nw.length ? `<div class="nl">${nw.slice(0, 5).map((x) => nrow(x, was)).join("")}</div>` : '<p class="dim">You’re all caught up.</p>'}${hushed()}</section>` : `<section class="hero0"><h2>${hello ? `<span>Welcome,</span> <span translate="no">${E(hello)}</span>` : "Welcome."}</h2><p class="lead">Pick a framework, answer in plain language, and know what to fix.</p><p><button class="go" data-v="frameworks">Choose a framework</button></p></section>${nw.length ? `<h3 class="hh">Needs your attention</h3><div class="nl">${nw.slice(0, 5).map((x) => nrow(x, was)).join("")}</div>` : ""}`;
    },
    frameworks() {
      const off = SHOW.filter((k) => !FW.on(S, k)).length;
      return `<section class="wide"><h2>Frameworks</h2><p class="lead">Pick the one someone is asking about. Switch off any you don’t need, and they disappear from the rest of GRC Workbench.</p>${off ? `<p class="dim sm" style="margin-top:12px"><span>${off} switched off.</span> <span>Your answers are kept.</span> <button class="link" data-ed data-fwall>Switch all on</button></p>` : ""}${HOME.map(([name, ks]) => `<div class="hd"><h3>${name}</h3></div><div class="fwl">${ks.map((k) => {
        const x = FW.on(S, k);
        return `<div class="fwr ${x ? "" : "is-off"}"><button data-ed data-fwt="${k}" role="switch" aria-checked="${x}" aria-label="Use ${MODES[k].name}"></button><button data-fw="${k}" ${x ? "" : "disabled"}><span class="fwt">${MODES[k].name}</span><span class="dim sm">${MODES[k].what}</span></button></div>`;
      }).join("")}</div>`).join("")}</section>`;
    },
    progress() {
      return "";
    },
    tasks() {
      const d = today(), sh = shown("tasks"), L = S.tk, gaps = gapTasks(S).filter((x) => !L.some((k) => k.k === x.k)).length, v = tf.v, plain = !fcount("tasks") && !FQ("tasks").q && !FQ("tasks").s && !tf.q, body = { board: kBoard, list: kList, epics: kEpics, time: kTime }[v] || kBoard, lv = L.filter((k) => T.leaf(L, k));
      return tf.q && (sh.has = new Set([...sh.has].filter((i) => QUICK[tf.q](S.tk[i], d)))), sh.order = sh.order.filter((i) => sh.has.has(i)), `<section class="wide kc"><div class="kh"><h2>Tasks</h2>${L.length ? `<div class="sub kv" role="group" aria-label="View">${[["board", "Board"], ["list", "List"], ["epics", "Epics"], ["time", "Timeline"]].map(([k, l]) => `<button data-tv="${k}" aria-pressed="${v === k}">${l}</button>`).join("")}</div>` : ""}</div>
<div class="kqa"><input id="kqi" maxlength="1000" autocomplete="off" aria-label="Add a task" placeholder="Add a task, such as: Review the firewall alerts friday @Isaac !high" data-w><button class="go" data-ed data-kq>Add</button><details class="pop"><summary aria-label="More ways to add">More</summary><div><button data-knew="">Blank task</button><button data-ed data-knt="story">Story</button><button data-ed data-knt="epic">Epic</button><button data-v="plans">Start from a plan</button>${L.length ? '<button data-out="taskxlsx">Save as Excel</button>' : ""}</div></details></div><p id="kqp" class="dim sm" aria-live="polite">${KQH}</p><p id="msg" role="status"></p>
${gaps ? `<div class="kg"><p><b>${gaps} ${gaps === 1 ? "No or Partly answer isn’t" : "No or Partly answers aren’t"} on your list yet.</b> <span class="dim">You can turn each one into a task.</span></p><button data-pull="all">Bring in my gaps</button></div>` : ""}
${L.length ? `${v === "board" || v === "list" ? `<div class="kt"><div class="picks" role="group" aria-label="Show">${[["", "All", () => !0], ...me.name ? [["mine", "Mine", QUICK.mine]] : [], ["late", "Late", QUICK.late], ["week", "Due this week", QUICK.week], ["free", "No owner", QUICK.free]].map(([k, l, f]) => {
        const n = k ? lv.filter((x) => f(x, d)).length : lv.length;
        return `<button data-kqf="${k}" aria-pressed="${tf.q === k}">${l} <span class="n">${n}</span></button>`;
      }).join("")}</div>${v === "board" ? `<label class="inl"><span>Group by</span><select id="kgrp">${[["st", "Status"], ["o", "Owner"], ["p", "Priority"], ["ep", "Epic"]].map(([k, l]) => `<option value="${k}" ${tf.g === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>` : ""}</div>${fbar("tasks")}` : ""}${body(d, sh, plain)}` : `<div class="ke"><h3>Nothing to do yet</h3><p class="dim">Type a task above, bring in your gaps, or start from a plan that is ready to use.</p></div>${planCards()}`}${bulk()}</section>`;
    },
    plans() {
      return `<section class="wide"><p class="row"><button data-v="tasks">Back to tasks</button></p><h2 style="margin-top:26px">Plans</h2><p class="lead">Ready-made lists for jobs that come up often. Each task gets a date, counted from today.</p>${planCards()}</section>`;
    },
    task() {
      const k = S.tk[ki];
      if (!k)
        return S.view = "tasks", V.tasks();
      const L = S.tk, gap = /^[a-z0-9_]+:\d+$/i.test(k.k) && ALL.find((x) => x.id === k.k.split(":")[0]), ch = T.kids(L, k), box = !T.leaf(L, k), up = [];
      for (let p = L.find((x) => x.id === k.pa); p && up.length < 3; p = L.find((x) => x.id === p.pa)) up.unshift(p);
      const may = L.filter((x) => x !== k && T.mayHold(x, k)), r = T.roll(L, k), done = k.ck.filter((x) => x.ok).length, canBe = Object.keys(T.TY).filter((t) => !ch.length || ch.every((c) => T.mayHold({ ty: t }, c)));
      return `${V.tasks()}<div class="veil" data-kclose></div><aside class="dr" role="dialog" aria-label="Task"><header><p class="kid">${kIcon(k)} <span>${T.TY[k.ty]}</span> <span translate="no">GW-${k.no}</span></p><span class="sp"></span>${box ? "" : `<button data-ed data-kdone="${ki}" class="${k.st === "done" ? "" : "go"}">${k.st === "done" ? "Open it again" : "Mark as done"}</button>`}<button class="ib" data-v="tasks" aria-label="Close">×</button></header><div class="drb">
${up.length ? `<p class="crumbs">${up.map((p) => `<button class="link" data-task="${L.indexOf(p)}">${kIcon(p)} <span translate="no">${E(p.n || T.TY[p.ty])}</span></button>`).join("<i>›</i>")}</p>` : ""}<span id="rt" hidden></span><textarea class="kn" data-kk="n" rows="1" maxlength="1000" aria-label="Name" placeholder="${k.ty === "epic" ? "For example: Get ready for ISO 27001" : k.ty === "story" ? "For example: Everyone uses a second sign-in step" : "For example: Turn on the second step for email"}">${E(k.n)}</textarea>
<div class="kside"><label>Status${box ? `<span class="lv st-${k.st}">${T.COLS.find((c) => c[0] === k.st)[1]}</span>` : `<select class="st-${k.st}" data-kk="st">${T.COLS.map(([a, l]) => `<option value="${a}" ${k.st === a ? "selected" : ""}>${l}</option>`).join("")}</select>`}</label><label>Owner<input data-kk="o" value="${E(k.o)}" list="ppl" placeholder="One person"></label><label>Due date<input type="date" data-kk="u" value="${E(k.u)}"></label><label>Priority<select data-kk="p">${Object.entries(T.PRI).map(([a, l]) => `<option value="${a}" ${k.p === a ? "selected" : ""}>${l}</option>`).join("")}</select></label><label>Start date<input type="date" data-kk="sd" value="${E(k.sd)}"></label>${box ? "" : `<label>Repeat<select id="krp">${Object.entries(PLAN.REP).map(([a, l]) => `<option value="${a}" ${k.rp === a ? "selected" : ""}>${l}</option>`).join("")}</select></label>`}<label>Type<select id="kty">${canBe.map((t) => `<option value="${t}" ${k.ty === t ? "selected" : ""}>${T.TY[t]}</option>`).join("")}</select></label>${k.ty === "epic" ? "" : `<label>Part of<select id="kpa"><option value="">Nothing</option>${may.map((x) => `<option value="${x.id}" translate="no" ${k.pa === x.id ? "selected" : ""}>${T.TY[x.ty]}: ${E(x.n || "GW-" + x.no)}</option>`).join("")}</select></label>`}</div>
${gap ? `<div class="why"><strong>From ${PACKS[gap.pack]}: ${gap.title}.</strong> ${E(k.x)} <p style="margin-top:12px"><button data-kgo="${k.k}">Open the question</button></p></div>${k.st === "done" ? '<p class="why"><strong>Nice work.</strong> Now open the question, change your answer to Yes and add the proof under Evidence.</p>' : ""}` : `<label class="big">Details<textarea data-kk="x" rows="3" placeholder="What does finished look like?">${E(k.x)}</textarea></label>`}
${k.ty !== "task" ? `<div class="hd"><h3>${k.ty === "epic" ? "Stories and tasks" : "Tasks"}</h3>${ch.length ? `<span class="dim sm">${r.d} of ${r.n} done</span>` : ""}</div>${ch.length ? `<div class="pb"><i style="width:${r.n ? r.d / r.n * 100 : 0}%"></i></div><div class="kl">${ch.map((c) => kRow(c, 0, today(), !0)).join("")}</div>` : ""}<div class="kq"><input id="kidn" maxlength="300" placeholder="${k.ty === "epic" ? "Name a story" : "Name a task"}" aria-label="${k.ty === "epic" ? "Name a story" : "Name a task"}"><button data-ed data-kkid="${k.ty === "epic" ? "story" : "task"}">Add</button></div>` : ""}
<div class="hd"><h3>Checklist</h3>${k.ck.length ? `<span class="dim sm">${done} of ${k.ck.length} done</span>` : ""}</div>${k.ck.length ? `<div class="pb"><i style="width:${done / k.ck.length * 100}%"></i></div>` : ""}<div class="ck">${k.ck.map((c, i) => `<div><button data-ed data-kck="${i}" role="checkbox" aria-checked="${c.ok}" aria-label="${E(c.t)}"></button><span translate="no" class="${c.ok ? "was" : ""}">${E(c.t)}</span><button data-ed class="ib" data-kcx="${i}" aria-label="Remove">×</button></div>`).join("")}</div><div class="kq"><input id="ckn" maxlength="300" placeholder="Add a step" aria-label="Add a step"><button data-ed data-kca>Add</button></div>
<div class="hd"><h3>Comments</h3></div>${k.m.map((m) => `<div class="cm">${m.who ? `<b translate="no">${E(m.who)}</b> ` : ""}<span class="dim sm">${E(m.on)}</span><p translate="no">${E(m.t)}</p></div>`).join("")}<textarea id="note" rows="2" aria-label="Add a comment" placeholder="What happened, or what is blocking it?"></textarea><p style="margin-top:12px"><button data-kadd>Add comment</button></p>
<datalist id="ppl">${folk().map((x) => `<option value="${E(x)}">`).join("")}</datalist><p class="dim sm" style="margin-top:32px">${k.c ? `Added on ${E(k.c)}` : ""}${k.end ? `. Finished on ${E(k.end)}` : ""}</p><p class="row" style="margin-top:12px">${k.ty === "task" ? "<button data-ed data-kcopy>Make a copy</button>" : ""}<button data-ed data-kdel>Delete</button>${box ? '<span class="dim sm">Deleting it keeps everything inside.</span>' : ""}</p></div></aside>`;
    },
    audits() {
      return "";
    },
    import() {
      return "";
    },
    audit() {
      return "";
    },
    sets() {
      const c = (x, mine1, i) => `<div class="box set1"><h3 ${mine1 ? 'translate="no"' : ""}>${E(x.n)}</h3><p class="dim sm" ${mine1 ? 'translate="no"' : ""}>${E(x.w)}</p><details><summary>${x.k.length + (x.x || []).length} ${x.k.length + (x.x || []).length === 1 ? "question" : "questions"}</summary><ol>${x.k.map((k) => `<li>${T.QMAP.get(k)[2]}</li>`).join("")}${(x.x || []).map((y) => `<li translate="no">${E(y.t)}</li>`).join("")}</ol></details><p class="row">${mine1 ? `<button data-setx="${i}">Change it</button>` : `<button data-ed data-setcopy="${x.id}">Copy and change</button>`}</p></div>`;
      return `<section>${vsub("sets")}<h2>Vendor questionnaires</h2><p class="lead">Ready-made questions for different kinds of vendors. Use one as it is, or make your own.</p><p class="row" style="margin-top:24px"><button class="go" data-ed data-setnew>Make my own</button></p>${S.vs.length ? `<div class="hd"><h3>Yours</h3></div><div class="cg">${S.vs.map((x, i) => c(x, !0, i)).join("")}</div>` : ""}<div class="hd"><h3>Ready-made</h3></div><div class="cg">${T.QBANK.SETS.map((x) => c(x)).join("")}</div><p class="dim sm" style="margin-top:20px">To send one, open a vendor and choose it under "Ask them".</p></section>`;
    },
    setx() {
      const x = S.vs[si2];
      return x ? `<section class="rk"><p class="row"><button data-v="sets">Back to all questionnaires</button></p><h2 id="rt" style="margin:26px 0 18px" translate="no">${E(x.n)}</h2><div class="two"><label>Name<input data-sk="n" maxlength="100" value="${E(x.n)}"></label><label>When to use it<input data-sk="w" maxlength="300" value="${E(x.w)}" placeholder="For example: Vendors who come on site"></label></div>
<h3>Your own questions</h3>${x.x.map((y, i) => `<div class="kq"><textarea data-sx="${i}" rows="2" maxlength="500" aria-label="Question ${i + 1}">${E(y.t)}</textarea><button data-ed class="ib" data-sxx="${i}" aria-label="Remove">×</button></div>`).join("")}<div class="kq"><input id="sxn" maxlength="500" placeholder="For example: Do your drivers carry photo ID?" aria-label="New question"><button data-ed data-sxa>Add</button></div>
<div class="hd"><h3>Ready-made questions</h3><span class="dim sm">${x.k.length} chosen</span></div>${T.QBANK.SETS.filter((g) => g.id !== "quick").map((g) => `<details class="more" ${g.k.some((k) => x.k.includes(k)), ""}><summary>${g.n} <span class="dim sm">${g.k.filter((k) => x.k.includes(k)).length} of ${g.k.length}</span></summary><div class="ck">${g.k.map((k) => `<div><button data-ed data-skq="${k}" role="checkbox" aria-checked="${x.k.includes(k)}" aria-label="${T.QMAP.get(k)[2]}"></button><span>${T.QMAP.get(k)[2]}</span></div>`).join("")}</div></details>`).join("")}
<div class="row" style="margin-top:36px"><button class="go" data-v="sets">Done</button><button data-ed data-setdel>Delete</button></div></section>` : (S.view = "sets", V.sets());
    },
    trust() {
      return "";
    },
    cert() {
      return "";
    },
    training() {
      const c = (f, i) => {
        const n = PRAC.usable(f).length, best = S.tr.rs.filter((r) => r.f === f.id && (!me.name || r.who === me.name)).slice(-1)[0];
        return `<div class="box set1"><h3 ${f.ready ? "" : 'translate="no"'}>${E(f.n || "New practice framework")}</h3><p class="dim sm" ${f.ready ? "" : 'translate="no"'}>${E(f.x)}</p><p class="sm" style="margin-top:8px">${n} ${n === 1 ? "question" : "questions"}${best ? `<span class="dim">. Last result ${Math.round(best.ok / best.of * 100)}%</span>` : ""}</p><p class="row">${n ? `<button data-qz="${f.id}" data-x="learn">Practise</button><button data-qz="${f.id}" data-x="test">Take the test</button>` : ""}${f.ready ? `<button data-ed class="link" data-trcopy="${f.id}">Copy and change</button>` : `<button data-trx="${i}">Change it</button>`}</p></div>`;
      }, rs = S.tr.rs.map((r, i) => ({ r, i })).reverse(), d = today(), ppl = [...new Map([...S.pp, ...S.tr.rs.filter((r) => r.f.startsWith("c:")).map((r) => r.who)].map((x) => [x.trim().toLowerCase(), x.trim()])).values()].filter(Boolean).sort((a, b) => a.localeCompare(b)), st1 = Object.fromEntries(COURSE.COURSES.map((x) => [x.id, COURSE.standing(ppl, S.tr.rs, x.id, d)])), CL = { ok: "low", late: "high", again: "medium", todo: "none" }, need2 = (id) => ppl.filter((w) => COURSE.needs(S.tr.nd, id, w)), up = (id, w) => st1[id][ppl.indexOf(w)].st, short = COURSE.COURSES.filter((x) => {
        const l = need2(x.id);
        return l.length && l.some((w) => up(x.id, w) !== "ok");
      }), took = (id) => S.tr.rs.some((r) => r.f === "c:" + id), nextc = (short[0] || COURSE.COURSES.find((x) => !took(x.id)) || COURSE.COURSES[0]).id;
      return `<section class="wide"><h2>Training</h2><p class="lead">Teach your staff to spot trouble, test them, and keep the proof your frameworks ask for.</p><p id="msg" role="status"></p>
<div class="hd"><h3>Security awareness</h3></div><div class="lst">${COURSE.COURSES.map((x) => {
        const l1 = need2(x.id), p = l1.filter((w) => up(x.id, w) === "ok").length;
        return `<div class="lrow"><div><b>${x.n}</b><p class="dim sm">${x.x} <span>${x.t.length} short topics.</span>${l1.length ? ` <span>${p} of ${l1.length} up to date.</span>` : ""}</p></div><div class="row"><button class="link" data-cz="${x.id}" data-x="test">Take the test</button><button ${x.id === nextc ? 'class="go" ' : ""}data-crs="${x.id}">Learn</button></div></div>`;
      }).join("")}</div>
<details class="more"><summary>Which frameworks ask for this?</summary><div class="tw"><table class="lt"><thead><tr><th>Framework</th><th>Number</th><th>What it helps with</th></tr></thead><tbody>${COURSE.ASKED.map(([a, b, y]) => `<tr><td>${a}</td><td translate="no">${b}</td><td>${y}</td></tr>`).join("")}</tbody></table></div><p class="dim sm" style="margin-top:12px">CPCSC Level 1 don’t ask for awareness training. Level 2 does. People with special duties, such as managers, system administrators and developers, also need training for their own role. That is what their courses are for.</p></details>
<div class="hd"><h3>Who is up to date</h3></div>${ppl.length ? `<div class="chipr" role="group" aria-label="Course">${COURSE.COURSES.map((x) => {
        const l = need2(x.id), n = l.filter((w) => up(x.id, w) === "ok").length;
        return `<button data-trc="${x.id}" aria-pressed="${trc === x.id}">${x.n}${l.length ? ` <span>${n}/${l.length}</span>` : ""}</button>`;
      }).join("")}</div><div class="tw"><table class="lt trt"><thead><tr><th>Needs it</th><th>Person</th><th>Status</th><th>Passed on</th><th>Good until</th></tr></thead><tbody>${ppl.slice(0, 500).map((w, i) => {
        const y = st1[trc][i], on = COURSE.needs(S.tr.nd, trc, w);
        return `<tr><td><button role="checkbox" data-ed data-trn="${E(w)}" aria-checked="${on}" aria-label="Needs it"></button></td><td translate="no">${E(w)}</td><td>${on || y.st === "ok" ? `<span class="lv ${CL[y.st]}">${{ ok: "Up to date", late: "Due again", again: "Try again", todo: "Not done" }[y.st]}</span>` : '<span class="dim sm">Not needed</span>'}</td><td class="nw">${y.on || ""}</td><td class="nw">${y.till || ""}</td></tr>`;
      }).join("")}</tbody></table></div>` : '<p class="dim">Add your staff to see who still has to take it.</p>'}<div class="kq" style="max-width:560px"><input id="trp" maxlength="200" placeholder="Add a person" aria-label="Add a person"><button data-ed data-trp>Add</button></div><p class="dim sm" style="margin-top:10px">Tick the people who need each course. A pass is good for one year. This is the same list of people as your policies.</p>
<div class="hd"><h3>Learn to judge a requirement</h3></div><p class="dim" style="max-width:42em;margin-bottom:16px">For the people who run your program. Each one is about a made-up company, and nothing here touches your real answers.</p><div class="cg">${PRAC.READY.map((f) => c(f)).join("")}</div>
<div class="hd"><h3>Made by your company</h3></div>${S.tr.fw.length ? `<div class="cg">${S.tr.fw.map(c).join("")}</div>` : '<p class="dim">Write your own, with situations your staff will recognize.</p>'}<p class="row" style="margin-top:16px"><button data-ed data-trnew>Start with a blank one</button><label class="inl"><span>Or copy the questions from</span><select id="trfw"><option value="">Choose a framework</option>${FW.used(S).map((k) => `<option value="${k}">${MODES[k].name}</option>`).join("")}</select></label></p>
<div class="hd"><h3>Test results</h3>${rs.length ? '<button data-out="trainxlsx">Save as Excel</button>' : ""}</div>${rs.length ? `<div class="tw"><table class="lt res1"><thead><tr><th>Person</th><th>Test</th><th>Date</th><th>Score</th><th>Result</th><th></th></tr></thead><tbody>${rs.slice(0, 200).map(({ r, i }) => {
        const p = Math.round(r.ok / r.of * 100);
        return `<tr><td translate="no">${E(r.who)}</td><td>${E(r.n)}</td><td>${E(r.on)}</td><td>${p}%</td><td><span class="lv ${p >= PRAC.PASS ? "low" : "medium"}">${p >= PRAC.PASS ? "Passed" : "Try again"}</span></td><td><button data-ed class="mini" data-trdel="${i}">Delete</button></td></tr>`;
      }).join("")}</tbody></table></div>${proveBox("Staff training results", "Training", ["n_at", "i_people", "h_people", "t_people", "m_staff", "k_rules", "a_prepare", "v_plan", "y_support"].filter((x) => {
        const t = ALL.find((y) => y.id === x);
        return t && FW.inUse(S, t);
      }), "Link these results to the requirements that ask for staff training.")}` : '<p class="dim">Nobody has taken a test yet.</p>'}</section>`;
    },
    course() {
      const x = COURSE.course(crs);
      return x ? `<section class="rk"><p class="row"><button data-v="training">Back to training</button></p><h2 class="h2s">${x.n}</h2><p class="lead">${x.x}</p><div class="tpl">${x.t.map((id, i) => {
        const t = COURSE.topic(id);
        return `<div class="box"><span class="num1">${i + 1}</span><div><h3>${t.n}</h3><p class="dim sm">${t.x}</p><ul>${t.key.map((y) => `<li>${y}</li>`).join("")}</ul></div><button data-cz="${id}" data-x="learn">Practise</button></div>`;
      }).join("")}</div><div class="kg"><p><b>Ready?</b> <span class="dim">The test has ${x.t.length * 2} questions. ${COURSE.PASS}% is a pass.</span></p><button class="go" data-cz="${x.id}" data-x="test">Take the test</button></div></section>` : (S.view = "training", V.training());
    },
    lesson() {
      if (!cz)
        return S.view = "training", V.training();
      const test = cz.how === "test", x = test ? COURSE.course(cz.id) : COURSE.topic(cz.id), l = test ? COURSE.exam(cz.id, cz.seed) : COURSE.lesson(cz.id, cz.seed), n = l.filter((q) => cz.a[q.id] != null).length, r = COURSE.mark(l, cz.a);
      return `<section class="rk"><p class="row"><button data-v="${test && !crs ? "training" : crs ? "course" : "training"}">Back</button></p><h2 class="h2s">${x.n}</h2><p class="lead">${test ? `<span>${l.length} questions.</span> <span>${COURSE.PASS}% is a pass, and you see the answers at the end.</span>` : x.x}</p>
${cz.done ? `<div class="box res"><b>${r.pct}%</b><div><h3>${r.pct >= COURSE.PASS ? "You passed." : "Not there yet."}</h3><p class="dim">${r.ok} of ${r.of} right. ${r.pct >= COURSE.PASS ? "Read the ones you missed below." : "Read the explanations below, practise, then try again."}</p>${cz.kept ? "" : '<p class="dim sm">This result was not saved, because you can only read this record right now.</p>'}</div></div>` : ""}
<ol class="qz">${l.map((q) => {
        const a = cz.a[q.id], s1 = test ? cz.done : a != null;
        return `<li class="box"><h3>${q.t}</h3><div class="opts" role="group" aria-label="Your answer">${q.op.map((o) => `<button data-ca="${q.id}" data-x="${o}" aria-pressed="${a === o}" ${s1 ? `disabled data-is="${o === 0 ? "right" : a === o ? "wrong" : ""}"` : ""}><i></i><span>${q.o[o]}</span></button>`).join("")}</div>${s1 ? `<div class="ex"><b>${a === 0 ? "Right." : "Not this time."}</b> <span>${q.w}</span></div>` : ""}</li>`;
      }).join("")}</ol>
${test && !cz.done ? `<div class="box"><label>Your name<input id="qzn" maxlength="100" value="${E(me.name || "")}" ${me.name ? "readonly" : ""} list="ppl" autocomplete="off"></label><datalist id="ppl">${S.pp.map((y) => `<option value="${E(y)}">`).join("")}</datalist><p class="row" style="margin-top:16px"><button class="go" data-czend>Finish the test</button><span class="dim sm">${n} of ${l.length} answered</span></p></div><p id="msg" role="status"></p>` : ""}${!test && n === l.length ? `<div class="box res"><b>${r.pct}%</b><div><h3>Practice finished</h3><p class="dim">${r.ok} of ${r.of} right.</p></div></div>` : ""}
<p class="row" style="margin-top:26px">${cz.done || !test && n ? `<button data-cz="${cz.id}" data-x="${cz.how}">Start over</button>` : ""}</p></section>`;
    },
    guests() {
      return "";
    },
    guest() {
      return "";
    },
    quiz() {
      const f = qz && drill(qz.id);
      if (!f)
        return S.view = "training", V.training();
      const l = PRAC.usable(f), test = qz.how === "test", n = l.filter((x) => qz.a[x.id]).length, r = PRAC.score(f, qz.a), no = f.ready ? "" : 'translate="no"', show = (x) => test ? qz.done : !!qz.a[x.id];
      return `<section class="rk"><p class="row"><button data-v="training">Back to training</button></p><h2 style="margin:26px 0 8px" ${no}>${E(f.n)}</h2><p class="lead" ${no}>${E(f.x)}</p><p class="why" style="margin-top:18px">${test ? `<strong>This is a test.</strong> Read what you find, then judge the requirement. You see the answers at the end. ${PRAC.PASS}% is a pass.` : "<strong>This is practice.</strong> Read what you find, then judge the requirement. You see the answer right away."}</p>
${qz.done ? `<div class="box res"><b>${r.pct}%</b><div><h3>${r.pct >= PRAC.PASS ? "You passed." : "Not there yet."}</h3><p class="dim">${r.ok} of ${r.of} right. ${r.pct >= PRAC.PASS ? "Read the ones you missed below." : "Read the explanations below, practise, then try again."}</p>${qz.kept ? "" : '<p class="dim sm">This result was not saved, because you can only read this record right now.</p>'}</div></div>` : ""}
<ol class="qz">${l.map((x) => {
        const a = qz.a[x.id], s1 = show(x);
        return `<li class="box"><h3 ${no}>${E(x.t)}</h3><p class="dim sm" style="margin-top:14px">What you find</p><p ${no}>${E(x.e)}</p><div class="picks" role="group" aria-label="Your answer">${Object.entries(PRAC.VIEW).map(([k, v]) => `<button data-qa="${x.id}" data-x="${k}" aria-pressed="${a === k}" ${s1 ? `disabled data-is="${k === x.a ? "right" : a === k ? "wrong" : ""}"` : ""}>${v}</button>`).join("")}</div>${s1 ? `<div class="ex ${a === x.a ? "right" : "wrong"}"><b>${a === x.a ? "Right." : `The better answer is ${PRAC.VIEW[x.a]}.`}</b> <span ${no}>${E(x.w)}</span></div>` : ""}</li>`;
      }).join("")}</ol>
${test && !qz.done ? `<div class="box"><label>Your name<input id="qzn" maxlength="100" value="${E(me.name || "")}" ${me.name ? "readonly" : ""} autocomplete="off"></label><p class="row" style="margin-top:16px"><button class="go" data-qzend>Finish the test</button><span class="dim sm">${n} of ${l.length} answered</span></p></div><p id="msg" role="status" style="font-weight:600;margin-top:12px"></p>` : ""}${!test && n === l.length ? `<div class="box res"><b>${r.pct}%</b><div><h3>Practice finished</h3><p class="dim">${r.ok} of ${r.of} right.</p></div></div>` : ""}
<p class="row" style="margin-top:26px">${qz.done || !test && n ? `<button data-qz="${f.id}" data-x="${qz.how}">Start over</button>` : ""}${test ? "" : `<button data-qz="${f.id}" data-x="test">Take the test</button>`}</p></section>`;
    },
    drill() {
      const f = S.tr.fw[fi];
      if (!f)
        return S.view = "training", V.training();
      const ok = PRAC.usable(f).length;
      return `<section class="rk"><p class="row"><button data-v="training">Back to training</button></p><h2 id="rt" style="margin:26px 0 18px" translate="no">${E(f.n || "New practice framework")}</h2><div class="two"><label>Name<input data-dk="n" maxlength="200" value="${E(f.n)}" placeholder="For example: Front desk privacy"></label><label>The made-up company<textarea data-dk="x" rows="2" maxlength="1000" placeholder="For example: Riverside Supply is a made-up company with 10 staff.">${E(f.x)}</textarea></label></div>
<p class="why" style="margin-top:22px"><strong><span id="dok">${ok} of ${f.it.length}</span> ready to use.</strong> A question needs a requirement, a situation and the right answer. Use made-up names, never a real person or customer.</p>
${f.it.map((x, i) => `<div class="box dq"><div class="hd" style="margin:0 0 12px"><h4>Question ${i + 1}</h4><button data-ed class="mini" data-dx="${i}">Remove</button></div><label>The requirement<textarea data-di="${i}:t" rows="2">${E(x.t)}</textarea></label><label>What the person finds<textarea data-di="${i}:e" rows="2" placeholder="For example: Two people share one login at the front desk.">${E(x.e)}</textarea></label><div><span class="lb">Right answer</span><div class="picks" role="group" aria-label="Right answer">${Object.entries(PRAC.VIEW).map(([k, v]) => `<button data-ed data-da="${i}" data-x="${k}" aria-pressed="${x.a === k}">${v}</button>`).join("")}</div></div><label>Why<textarea data-di="${i}:w" rows="2">${E(x.w)}</textarea></label></div>`).join("")}
<p class="row" style="margin-top:16px"><button data-ed data-dnew>Add a question</button></p><details class="more"><summary>Paste a list of requirements</summary><textarea id="dlist" rows="4" style="margin-top:12px" placeholder="One on each line" aria-label="One on each line"></textarea><p style="margin-top:12px"><button data-ed data-dadd>Add these</button></p></details><p id="msg" role="status" style="font-weight:600;margin-top:12px"></p>
<div class="row" style="margin-top:30px">${ok ? `<button class="go" data-qz="${f.id}" data-x="learn">Try it</button>` : ""}<button data-v="training">Done</button><button data-ed data-ddel>Delete</button></div></section>`;
    },
    reqs() {
      const rows = hits("reqs");
      return `<section class="rep"><h2>Requirements</h2><p class="lead">Every requirement in the frameworks you’ve started, and where each one stands.</p>${rowsOf("reqs").length ? fbar("reqs") + table("reqs", rows) : '<p style="margin-top:26px"><button class="go" data-v="frameworks">Choose a framework to start</button></p>'}</section>`;
    },
    notices() {
      const was = seen(), all = news(), l = nall ? all : all.filter((x) => !was.has(x.k));
      return `<section class="nar"><h2>Notifications</h2><div class="row" style="margin:22px 0"><div class="sub" role="group" aria-label="Show"><button data-nall="" aria-pressed="${!nall}">New</button><button data-nall="1" aria-pressed="${nall}">All</button></div>${all.some((x) => !was.has(x.k)) ? "<button data-nseen>Mark all as read</button>" : ""}<button data-v="account" class="tl">Choose what you hear about ›</button></div>${l.length ? `<div class="nl">${l.map((x) => nrow(x, was)).join("")}</div>` : `<p class="dim">${nall ? "Nothing to report." : "Nothing new."}</p>`}${hushed()}</section>`;
    },
    account() {
      const q = quiet();
      return `<section class="set nar"><h2>Your account</h2><p id="msg" role="status" class="msg"></p>
<div class="box row"><span class="ava big2" translate="no">${E(initials())}</span><div><h3 translate="no">${E(me.name || S.s.lead || "Shared login")}</h3><p class="dim"><b>${ROLE[me.role][0]}.</b> <span>${ROLE[me.role][1]}</span></p>${me.name ? "" : '<p class="dim sm">Everyone shares one password. An administrator can turn on separate logins in Settings.</p>'}</div></div>
${lookBox()}
<div class="box" id="mfa">${two()}</div>
<div class="box"><h3>Change your password</h3><div class="two" style="margin-block:18px"><label>Current password<input type="password" id="o1" autocomplete="off"></label><label>New password, at least 12 characters<input type="password" id="n1" autocomplete="off"></label><label>New password again<input type="password" id="n2" autocomplete="off"></label></div><button id="chg">Change password</button><p class="dim sm" style="margin-top:14px">Old backups keep their old password.</p></div>
<div class="box"><h3>What you hear about</h3><p class="dim" style="margin:6px 0 14px">Turning one off only hides its messages, for you, on this computer. Tasks, dates, the dashboard and reports stay the same.</p><div class="ticks">${Object.entries(D_.NK).filter(([k]) => !D_.ALWAYS.includes(k)).map(([k, l]) => `<button data-quiet="${k}" aria-pressed="${!q.includes(k)}">${l}</button>`).join("")}</div><p class="dim sm" style="margin-top:14px">Policies waiting for your approval are always shown, because someone is waiting for you.</p></div></section>`;
    },
    log() {
      return me.role !== "admin" ? '<section><h2>Activity log</h2><p class="lead">Only an administrator can read this. Ask one if you need to know who changed something.</p></section>' : `<section class="rep"><h2>Activity log</h2><p class="lead">Who changed what, and when. It names the item that changed, not what was written.</p><p id="msg" role="status" class="noprint" style="font-weight:600"></p>${logrows.length ? fbar("log", '<button data-tout="log|xlsx">Save as Excel</button>') + table("log", hits("log"), !1) : '<p class="dim">Nothing yet.</p>'}</section>`;
    },
    reports() {
      const k = rkind, L = D_.LISTS[k], rows = hits(k), kinds = Object.keys(D_.LISTS).filter((x) => (x !== "log" || me.role === "admin") && (!EDITION.lists || EDITION.lists.includes(x))), f = Object.entries(FQ(k).f).filter((x) => x[1].length);
      return `<section class="rep"><div class="noprint"><h2>Reports</h2><p class="lead">Choose what to report on, narrow it down, then save it.</p>
<div class="rkp" role="group" aria-label="Report on">${kinds.map((x) => `<button data-rk="${x}" aria-pressed="${x === k}">${listName(x)}</button>`).join("")}</div></div>
<div class="po"><h2><span translate="no">${E(S.s.name || "Unnamed company")}</span></h2></div><h3 class="hh">${listName(k, !0)}</h3><p class="dim noprint" style="margin-top:-8px">${L.what}</p><p class="po dim">${today()}. ${f.length ? f.map(([key, v]) => `${L.filters.find((z) => z[0] === key)[1]}: ${v.map(E).join(", ")}`).join(". ") + ". " : ""}${rows.length} ${rows.length === 1 ? "row" : "rows"}.</p>
${fbar(k)}<div class="row noprint" style="margin:4px 0 6px"><button class="go" data-tout="${k}|pdf" ${rows.length ? "" : "disabled"}>Save as PDF</button><button data-tout="${k}|xlsx" ${rows.length ? "" : "disabled"}>Save as Excel</button><button data-tout="${k}|csv" ${rows.length ? "" : "disabled"}>Save as CSV</button><span class="inl"><input id="svn" maxlength="100" placeholder="Name this report" aria-label="Name this report"><button data-sv>Keep it</button></span></div><p id="msg" role="status" class="noprint" style="font-weight:600"></p>
${rowsOf(k).length ? table(k, rows, !1) : '<p class="dim" style="margin:26px 0">There’s nothing here to report on yet.</p>'}
<div class="noprint">${S.sv.length ? `<div class="hd"><h3>Reports you kept</h3></div><div class="nl">${S.sv.map((v, i) => `<div class="nr"><span><button class="link" data-svo="${i}" translate="no">${E(v.n)}</button><br><span class="dim sm">${D_.LISTS[v.k] ? listName(v.k) : ""}</span></span><button class="mini" data-svx="${i}">Remove</button></div>`).join("")}</div>` : ""}<div class="hd"><h3>Ready-made reports</h3></div><div class="fwg">${HE ? '<button class="fwc" data-v="proof"><span><span class="fwt">Proof package</span><span class="dim sm">Policies, training, breach log and latest review in one file, for an insurer or a complaint.</span></span></button>' : ""}<button class="fwc" data-v="dash"><span><span class="fwt">Program summary</span><span class="dim sm">One page for leaders, as PDF or Excel.</span></span></button><button class="fwc" data-v="risks"><span><span class="fwt">Risk register</span><span class="dim sm">With the risk map and every detail.</span></span></button>${D_.started(S).slice(0, 7).map((x) => `<button class="fwc" data-fwr="${x}"><span><span class="fwt">${MODES[x].name}</span><span class="dim sm">Readiness report with charts and evidence.</span></span></button>`).join("")}</div></div></section>`;
    },
    overview() {
      const z = sum(S.mode), n = { ready: 0, gap: 0, part: 0, proof: 0, new: 0, na: 0 };
      z.u.forEach((t) => n[t.status]++);
      const x = HE ? null : queue(S, S.mode)[0], [h1, h2] = count2(z), T4 = PATH.steps(S, S.mode, today()).filter((s) => !gone(s.to)), nx = HE ? nextCard(S.mode, "Open it") : x ? card2(x.title, todo(S, x, S.mode)[0], `data-t="${x.id}"`, "Open it") : card2(pack(S.mode) === "def" ? "Complete the official self-assessment" : L2.is2(S.mode) ? "Save your security plan" : "Share your report", "", L2.is2(S.mode) ? 'data-v="ssp"' : 'data-v="report"', "Open it");
      return `<section class="ovw"><div class="ovt"><div><p class="eyb">${S.s.name.trim() ? `<span translate="no">${E(S.s.name.trim())}</span>` : "<span>New assessment</span>"}<span>, ${HE ? MODES[S.mode].name.replace("Manitoba ", "") : MODES[S.mode].name}</span></p><h2>${head2(h1, h2)}</h2>${HE ? "" : `<p class="lead">${left()}</p>`}<ul class="rkey">${RING.filter((k) => n[k]).map((k) => `<li><i class="dt ${k}"></i><b>${n[k]}</b> <span>${LAB[k]}</span></li>`).join("")}</ul></div>${ringSvg(n, z.u.length, n.ready, z.total, z.of)}</div>
${nx}<div class="tls">${T4.map((s) => `<button data-v="${s.to}"><span class="tln"><span>${s.n}</span>${s.done ? '<svg class="tck" viewBox="0 0 22 22" width="22" height="22" role="img" aria-label="Done"><circle cx="11" cy="11" r="11"/><path d="M6.500 11.300l3 3 6-6.300"/></svg>' : ""}</span><strong>${s.w}</strong><span class="dim">${s.x}</span></button>`).join("")}</div>
${pack(S.mode) === "phia" ? auditBox() : ""}${HE ? `<div class="rws">${lawRow(OTHER[S.mode])}</div>` : `<div class="rws">${programs().map((p) => {
        const [y, b] = count(p);
        return `<div class="rw"><div><b>${PNAME[p]}</b><p>${y} of ${b} ${FW.unit(p)[1]} ready</p></div></div>`;
      }).join("")}</div>`}<p class="dim ovn">${MODES[S.mode].note}</p></section>`;
    },
    scope: () => `<section><h2>Your details</h2><p class="lead">This sets the scope: what you are protecting, and which people, systems and places are part of it. Every question after this is about the things you list here.</p><p class="dim" style="margin:12px 0 40px;max-width:40em">Take your time and ask colleagues. You don’t need to finish it in one go, and you can change it later.${FW.isDef(S.mode) ? " Describe things in general terms. Don’t paste the contract information itself." : ""}</p>${fields(S.mode).map((f, i) => {
      const k = f[0].slice(2), g = detail(k, pack(S.mode)), id = "d" + i;
      return `<div class="fd"><div><label for="${id}" class="fl">${f[1]}${String(val(f[0]) || "").trim() ? "" : ' <span class="due">Still to do</span>'}</label>${f[2] === "prov" ? provBox(id) : f[2] === "area" ? `<textarea id="${id}" data-k="${f[0]}" rows="4" placeholder="${E(`For example:
` + g.eg)}">${E(val(f[0]))}</textarea>` : `<input id="${id}" data-k="${f[0]}" type="${f[2] || "text"}" value="${E(val(f[0]))}" ${f[2] ? "" : `placeholder="For example: ${E(g.eg)}"`}>`}${g.picks ? `<div class="picks"><span class="dim sm">Add:</span>${g.picks.map((x) => `<button data-pick="${id}" data-x="${E(x)}">${x}</button>`).join("")}<button class="own" data-pickown="${id}">Something else</button><span class="ownb" hidden><input maxlength="200" data-ownin="${id}" aria-label="Type your own" placeholder="Type your own"><button data-ownadd="${id}">Add it</button></span></div>` : ""}</div><div class="fh"><p><strong>Why we ask.</strong> ${g.why}</p><p><strong>How to work it out</strong></p><ol>${g.how.map((x) => `<li>${x}</li>`).join("")}</ol></div></div>`;
    }).join("")}${S.mode === "hr" ? "" : `<div class="box"><h3>Your scope, as a first draft</h3><p class="dim sm" style="margin:6px 0 16px">Written from your answers above. Read it aloud. If a new colleague would understand it, it’s good enough. Ask a leader to agree to it.</p><p id="draft">${E(draft(S, S.mode))}</p><div class="row" style="margin-top:18px"><button id="copy">Copy it</button><span id="msg" role="status"></span></div></div>`}<p style="margin-top:32px"><button class="go" ${ONE ? 'data-v="controls"' : `data-t="${at()}"`}>Go to the questions</button></p></section>`,
    setup: () => {
      const f = fields(S.mode), x = nextUp(S.mode);
      return `<section class="onq stu"><h2>Three things to start.</h2><p class="lead">You can fill in the rest later, under Details.</p>${[0, 1, 2].map((i) => `<label>${f[i][1]}<input data-k="${f[i][0]}" type="text" ${i === 1 ? 'inputmode="numeric"' : ""} value="${E(val(f[i][0]))}"></label>`).join("")}<div class="qnav"><span></span><button class="go" data-qat="${x ? `${x.t.id}|${x.i}` : ""}">Go to the first question</button></div><p class="qft">Saved as you go. Never write a person’s name or details here.</p></section>`;
    },
    allq: () => allPage(),
    controls() {
      if (ONE) return onePage();
      const list = topics(S.mode);
      let i = list.findIndex((t2) => t2.id === at());
      i < 0 && (i = 0, S.at[pack(S.mode)] = list[0].id);
      const t = list[i], r = S.c[t.id];
      return `<section class="ctl"><div id="side">${side()}</div><div><label id="pickw">Go to<select id="pick">${list.map((x) => `<option value="${x.id}" ${x === t ? "selected" : ""}>${x.title}</option>`).join("")}</select></label>
<p class="dim"><span>${t.group}</span>${codeOf(t) ? ` <span class="code" translate="no">${codeOf(t)}</span>` : ""}</p><h2 style="margin-block:6px 14px">${t.title}</h2>${t.plain ? `<p class="dim plain"><span>In plain words:</span> <span>${t.plain}.</span></p>` : ""}<p style="margin-bottom:22px"><span id="tag" class="tag ${st(t)}">${LABEL[st(t)]}</span></p><p class="why"><strong>Why this matters.</strong> ${t.why}</p>
${t.id === "k_breach" ? PROVINCES.find((x) => x[0] === val("d.prov")) ? provInfo(PROVINCES.find((x) => x[0] === val("d.prov"))) : '<p class="why"><strong>Choose your province or territory</strong> on the Details page to see its breach rules here.</p>' : ""}
${questions(t, S.mode).map((k, z) => ask(t, k, z, r)).join("")}
${ties(t)}<div class="box" id="ev">${proof(t)}</div>${askedBy(t)}
<div class="box row" style="justify-content:space-between"><div style="flex:1 1 260px"><h3>${TEMPLATES[t.tpl].title}</h3><p class="dim sm" style="margin-top:6px">Don’t have this document? Fill in a few blanks and GRC Workbench writes the first version in Word, with notes to guide you.</p></div><button data-fill="${t.id}">Create this document</button></div><p id="msg" role="status" style="font-weight:600;margin-bottom:18px"></p>
<div class="two">${fld("c.o", "Owner", r.o)}${fld("c.d", "Due date", r.d, "date")}</div><div style="margin-top:22px">${fld("c.n", t.na && !GUIDES.ANSWER[`${t.id}:0`] ? "Notes, and why if something doesn’t apply" : "Notes", r.n, "area")}</div>
<div class="row" style="margin-top:32px">${i ? `<button data-t="${list[i - 1].id}">Previous</button>` : ""}${list[i + 1] ? `<button class="go" data-main data-t="${list[i + 1].id}">Next</button>` : '<button class="go" data-v="gaps">See the gap list</button>'}</div></div></section>`;
    },
    fill() {
      const t = topic(), T2 = TEMPLATES[t.tpl], seen2 = /* @__PURE__ */ new Set(), line = (x) => {
        let had = !1, hints = "";
        const h = E(x).replace(/\[([^\]]+)\]/g, (m, k) => {
          const key = slotKey(t.tpl, k), b = BLANK[k.toLowerCase()], v = S.f[key] || "";
          return had = !0, hints += seen2.has(key) || !b ? "" : `<span class="hint">${b[0]}. Example: ${b[1]}</span>`, seen2.add(key), `<input class="slot" data-f="${key}" value="${E(v)}" placeholder="${k}" aria-label="${b ? b[0] : "Suggested: " + k}" style="width:${Math.max(b ? 15 : 6, (v || k).length + 3)}ch">`;
        });
        return `<li class="${had ? "has" : ""}">${h}${hints}</li>`;
      };
      return `<section class="fill"><p><button data-t="${t.id}">Back to ${t.title}</button></p><h2 style="margin-top:26px">${T2.title}</h2><p class="lead">${T2.purpose}</p><ol class="how"><li><b>Fill in the boxes</b> Grey text is our suggestion. Leave it if it suits you. Names you type once are reused in your other documents.</li><li><b>Read each line and ask: do we really do this?</b> If not, change it in Word, or decide when you will start.</li><li><b>Save it, then get it approved</b> Send it to a senior leader. Their signature or reply is your proof.</li></ol>
<h3>Rules</h3><ul class="lines">${T2.rules.map(line).join("")}</ul><h3>Steps</h3><ol class="lines">${T2.steps.map(line).join("")}</ol>${T2.more ? `<p class="dim">The Word file also has these sections, with starter text you can edit: ${T2.more.map((x) => x[0].toLowerCase()).join(", ")}.</p>` : ""}
<h3>The record it asks you to keep</h3><p class="dim sm" style="margin:6px 0 10px">An example row, so you can see what goes where.</p><table><thead><tr>${T2.log.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody><tr>${T2.eg.map((x) => `<td>${x}</td>`).join("")}</tr></tbody></table><p class="why" style="margin-top:26px"><strong>Common mistake.</strong> ${T2.slip}</p>
<div class="row"><button class="go" data-doc="${t.id}" data-g="1">Save in Word, with guidance notes</button><button data-doc="${t.id}">Save a clean copy</button></div><p id="msg" role="status" style="font-weight:600;margin-top:16px"></p></section>`;
    },
    evidence: (sh = shown("evidence")) => `<section><h2>Your evidence</h2><p class="lead" style="margin-bottom:34px">One list for every framework. Add a document once, then link it everywhere it helps.</p>${staleBox()}${S.ev.length ? fbar("evidence") + S.ev.map((x, i) => [x, i]).filter((x) => sh.has.has(x[1])).sort((a, b) => (FQ("evidence").s ? sh.order.indexOf(a[1]) - sh.order.indexOf(b[1]) : 0) || (T.due(a[0]) || "9").localeCompare(T.due(b[0]) || "9")).map(([x, i]) => `<div class="box">${card(x, i)}<p class="sm" style="margin-top:14px"><strong>Used for</strong></p><div class="links">${x.t.map((id) => ALL.find((t) => t.id === id)).filter(Boolean).map((t) => `<button data-ln="${i}" data-id="${t.id}" aria-pressed="true">${PACKS[t.pack]}: ${t.title}</button>`).join("") || '<span class="dim sm">Nothing yet</span>'}</div><div class="row" style="margin-top:16px"><label style="flex:1 1 280px">Link it to another requirement<select data-more="${i}"><option value="">Choose one</option>${Object.keys(PACKS).map((p) => `<optgroup label="${PACKS[p]}">${ALL.filter((t) => t.pack === p && !x.t.includes(t.id)).map((t) => `<option value="${t.id}">${t.title}</option>`).join("")}</optgroup>`).join("")}</select></label></div></div>`).join("") : '<p class="dim">Nothing here yet. Open a framework, choose a requirement and add your first item under Evidence.</p>'}<p id="msg" role="status" style="font-weight:600"></p></section>`,
    answers() {
      return "";
    },
    answer() {
      return "";
    },
    quests() {
      return "";
    },
    quest() {
      return "";
    },
    risks() {
      const L = S.rl, sh = shown("risks"), all = S.rk.map((r, i) => ({ r, i, n: RISK.now(r) })), open = all.filter((x) => RISK.needs(x.r, L).length), gaps = new Set(ALL.filter((t) => S.c[t.id].a.some((a) => a === "n" || a === "p")).map((t) => t.id)), more = RISK.STARTERS.filter((x) => !S.rk.some((r) => r.k === x.k)).map((x) => ({ x, g: x.t.filter((id) => gaps.has(id)).map((id) => ALL.find((t) => t.id === id).title) })).sort((a, b) => b.g.length - a.g.length), used = S.ev.find((x) => x.n === "Risk register" && x.w === "GRC Workbench, Risks page");
      return `<section class="rep"><div class="po"><h2>${E(S.s.name || "Unnamed company")}</h2><p class="lead">Risk register, ${today()}. Scores of ${L} or more need action.</p></div>${sub("risks")}<h2 class="noprint">Risk management</h2><p class="lead noprint">A risk is something bad that could happen. Write down the main ones, decide which matter most, and give each one to a person. One list serves every framework.</p>
${S.rk.length ? "" : '<ol class="how noprint"><li><b>Pick from the common risks below</b> Choose the ones that could really happen to you. Ten to fifteen is plenty to start.</li><li><b>Score each one</b> GRC Workbench asks two questions: how likely is it, and how bad would it be?</li><li><b>Decide what to do</b> Start with the highest scores, and give each an owner and a date.</li><li><b>Look again</b> Go through the list at least once a year, and after a big change.</li></ol><p class="dim noprint" style="max-width:42em;margin-bottom:30px">Don’t do this alone. Sit with three or four people from different teams for 90 minutes. You will get a better list, and people will believe it.</p>'}
${S.rk.length ? `<p class="row noprint" style="margin-top:24px"><button class="go" data-new>Add your own risk</button><button data-out="riskpdf">Save as PDF</button><button data-out="riskxlsx">Save as Excel</button></p><p id="msg" role="status" class="noprint" style="font-weight:600;margin-top:12px"></p>
<div class="viz rv"><div>${heat(all)}</div><div><strong>Where things stand now</strong><ul class="bandl">${["high", "medium", "low", "none"].map((b) => `<li><span class="lv ${b}">${RISK.BAND[b]}</span><b>${all.filter((x) => lvl(x.n) === b).length}</b></li>`).join("")}</ul><p class="dim sm">${open.length ? `${open.length} of ${all.length} still need something from you.` : "Every risk has been dealt with. Check them again within a year."}</p><label class="noprint" style="margin-top:18px">Scores that need action<select id="limit" ${busy ? "disabled" : ""}>${RISK.scores(S.rm.l.length, S.rm.i.length).slice(1).map((n) => `<option ${n === L ? "selected" : ""} value="${n}">${n} or more</option>`).join("")}</select></label><p class="dim sm noprint" style="margin-top:8px">This is your limit. Leaders should agree to it.</p></div></div>
${fbar("risks")}<div class="rl">${all.filter((x) => sh.has.has(x.i)).sort((a, b) => FQ("risks").s ? sh.order.indexOf(a.i) - sh.order.indexOf(b.i) : b.n - a.n).map(({ r, i, n }) => {
        const q = RISK.needs(r, L), late = r.u && r.u < today() && !r.done && r.d !== "accept";
        return `<button data-risk="${i}"><span class="lv ${lvl(n)}">${n || "?"}</span><span><b>${i + 1}. ${E(r.n || "Untitled risk")}</b><br><span class="dim sm"><span>${r.g}</span>. ${r.o ? "Owner: " + E(r.o) : "No owner"}${r.u ? ". Due " + E(r.u) : ""}${r.d ? ". " + RISK.DECIDE[r.d][0] : ""}</span>${late ? ' <span class="late">Overdue</span>' : ""}<br><span class="sm">${q.length ? "Next: " + q[0] : "Dealt with"}</span><span class="po sm">${[["Why", r.w], ["Effect", r.x], ["In place today", r.h], ["Plan", r.d && r.d !== "accept" ? r.p.split(`
`).filter(Boolean).join("; ") : ""], ["Score before", RISK.score(r) && RISK.score(r) !== n ? String(RISK.score(r)) : ""], ["Accepted by", r.ok]].filter((x) => x[1]).map((x) => `<br><b>${x[0]}:</b> ${E(x[1])}`).join("")}</span></span></button>`;
      }).join("")}</div>
<div class="noprint">${proveBox("Risk register", "Risks", ["n_ra", "i_risk", "h_risk", "s_risk", "t_risk"], "Link this register to the requirements that ask for a risk assessment. Do it once the risks are scored and a leader has seen them.")}</div>` : ""}
<details class="more noprint" ${S.rk.length ? "" : "open"}><summary>${S.rk.length ? "More common risks" : "Common risks to start from"}</summary><p class="dim" style="margin:6px 0 18px">Written for a small or medium company. Add one, then change the words to fit yours.${more.some((m) => m.g.length) ? " The first ones match gaps in your answers." : ""}</p>${more.map(({ x, g }) => `<div class="st"><div><b>${x.n}</b><p class="dim sm">${x.w}.</p>${g.length ? `<p class="sm hit">Matches your answers in: ${[...new Set(g)].slice(0, 3).join(", ")}</p>` : ""}</div><button data-start="${x.k}">Add</button></div>`).join("") || '<p class="dim">You’ve added them all.</p>'}${S.rk.length ? "" : '<p style="margin-top:22px"><button data-new>Write your own instead</button></p>'}</details></section>`;
    },
    matrix() {
      const m = S.rm, L = m.l.length, I = m.i.length, all = RISK.scores(L, I), row2 = (a, x, i) => `<tr><td class="nn">${i + 1}</td><td><input data-ms="${a},${i},0" maxlength="40" value="${E(x[0])}" aria-label="Name of level ${i + 1}"></td><td><input data-ms="${a},${i},1" maxlength="200" value="${E(x[1])}" aria-label="Meaning of level ${i + 1}"></td></tr>`;
      return `<section>${sub("matrix")}<h2>Matrix and scales</h2><p class="lead">The matrix turns two questions, how likely and how bad, into one score. Choose the size that suits you. If your company or a customer already has one, copy it here.</p>
<h3 class="hh">1. Choose a size</h3><p class="dim sm" style="margin:-6px 0 14px">Likelihood first, then impact.</p><div class="sc" style="--n:5">${RISK.PRESETS.map(([l, i, t]) => `<button data-size="${l},${i}" aria-pressed="${l === L && i === I}"><b>${l} by ${i}</b><span>${t}</span></button>`).join("")}</div>
<div class="picks" style="margin-top:16px"><span class="dim sm">Other sizes:</span>${[3, 4, 5].flatMap((l) => [3, 4, 5].map((i) => [l, i])).filter(([l, i]) => !RISK.PRESETS.some((p) => p[0] === l && p[1] === i)).map(([l, i]) => `<button data-size="${l},${i}" aria-pressed="${l === L && i === I}">${l} by ${i}</button>`).join("")}</div><p id="msg" role="status" style="font-weight:600;margin-top:14px"></p>
<h3 class="hh">2. Decide what the scores mean</h3><div class="viz rv"><div>${heat()}</div><div><label>High, needs action, from<select id="limit" ${busy ? "disabled" : ""}>${all.slice(1).map((n) => `<option ${n === S.rl ? "selected" : ""} value="${n}">${n} and up</option>`).join("")}</select></label><label style="margin-top:16px">Medium, keep an eye on it, from<select id="medium" ${busy ? "disabled" : ""}>${all.filter((n) => n <= S.rl).map((n) => `<option ${n === S.rd ? "selected" : ""} value="${n}">${n} and up</option>`).join("")}</select></label><p class="dim sm" style="margin-top:14px">Anything lower is low. This line is your risk appetite: how much risk you’re willing to live with. Leaders should choose it, not IT.</p></div></div>
<h3 class="hh">3. Use words your people understand</h3><p class="dim" style="margin:-6px 0 14px;max-width:42em">Change any name or meaning. Use amounts and examples from your own company, so two people would choose the same level.</p><div class="ms"><div><h4>How likely</h4><table>${m.l.map((x, i) => row2("l", x, i)).join("")}</table></div><div><h4>How bad</h4><table>${m.i.map((x, i) => row2("i", x, i)).join("")}</table></div></div>
<h3 class="hh">4. Get it approved</h3><p class="dim" style="margin:-6px 0 14px;max-width:42em">An auditor will ask who agreed to this method.</p><div class="two"><label>Approved by<input data-ra="by" value="${E(S.ra.by)}" placeholder="For example: Ana Silva, CEO"></label><label>Approved on<input type="date" data-ra="on" value="${E(S.ra.on)}"></label><label>Next review<input type="date" data-ra="nx" value="${E(S.ra.nx)}"></label></div><p style="margin-top:32px"><button class="go" data-v="risks">Go to the risk register</button></p></section>`;
    },
    vendors() {
      const d = today(), sh = shown("vendors"), all = S.vd.map((v, i) => ({ v, i, r: T.vRank(v), q: T.vNeeds(v, d) })).filter((x) => sh.has.has(x.i)), o = { critical: -1, high: 0, none: 1, medium: 2, low: 3 };
      return `<section>${vsub("vendors")}<h2>Vendor assessments</h2><p class="lead">A vendor is any outside company you pay or depend on. If they hold your information or can reach your systems, their problem can become yours.</p>
${S.vd.length ? "" : '<ol class="how"><li><b>List your vendors</b> Ask accounting for everyone you pay. Start with your IT company, payroll and cloud services.</li><li><b>Rank each one</b> Four yes or no questions tell you how much checking they need.</li><li><b>Send the questions</b> GRC Workbench writes the questionnaire in Word. For each answer, it shows what good looks like and what should worry you.</li><li><b>Decide and set a date</b> Approve, approve with conditions, or don’t use them. Then check again when it’s due.</li></ol>'}
<p class="row" style="margin-top:24px"><button class="go" data-vnew>Add a vendor</button>${S.vd.length ? '<button data-out="vendorxlsx">Save as Excel</button>' : ""}</p><p id="msg" role="status" style="font-weight:600;margin-top:12px"></p>
${fbar("vendors")}<div class="rl">${all.sort((a, b) => (FQ("vendors").s ? sh.order.indexOf(a.i) - sh.order.indexOf(b.i) : 0) || a.v.ended - b.v.ended || o[a.r] - o[b.r] || b.q.length - a.q.length).map(({ v, i, r, q }) => `<button data-vendor="${i}"><span class="lv ${r}">${T.RANK[r]}</span><span><b>${E(v.n || "New vendor")}</b><br><span class="dim sm">${[v.s && E(v.s), v.d && T.VERDICT[v.d][0], v.nx && "Next review " + E(v.nx)].filter(Boolean).join(". ") || "Nothing recorded yet"}</span>${v.nx && v.nx < d && !v.ended ? ' <span class="late">Overdue</span>' : ""}<br><span class="sm">${v.ended ? "No longer used" : q.length ? "Next: " + q[0] : "Up to date"}</span></span></button>`).join("")}</div>
${S.vd.length ? proveBox("Vendor list", "Vendors", ["external", "n_sc", "i_supplier", "p_account", "q_consent", "g_share", "m_vendor", "h_ba"], "Link this list to the requirements that ask how you check suppliers.") : ""}</section>`;
    },
    vendor() {
      const v = S.vd[vi];
      if (!v)
        return S.view = "vendors", V.vendors();
      const r = T.vRank(v), q = T.vQuestions(v), bad = T.concerns(v), txt = (k, l, h, eg, type) => `<label>${l}<span class="hint">${h}</span><input data-vk="${k}" ${type ? `type="${type}"` : ""} value="${E(v[k])}" ${eg ? `placeholder="For example: ${E(eg)}"` : ""}></label>`;
      return `<section class="rk"><p class="row"><button data-v="vendors">Back to all vendors</button></p><h2 style="margin:26px 0 8px" id="rt">${E(v.n || "New vendor")}</h2><div id="rn">${todoBox(T.vNeeds(v, today()), v.ended ? "No longer used." : "Up to date.")}</div>
<h3>1. Who are they?</h3><div class="two">${txt("n", "Vendor name", "The company name on their invoice.", "Northern IT")}${txt("s", "What do they do for you?", "A few words.", "Looks after our computers and firewall")}${txt("u", "Who manages them here?", "The person they deal with inside your company.", "Priya Nair")}${txt("ct", "Their contact", "Their name, and how to reach them if something goes wrong.", "Sam Lee, 204-555-0100")}</div><label class="big">What information of yours do they hold or see?<span class="hint">General names are enough. Write "None" if they hold nothing.</span><textarea data-vk="i" rows="2" placeholder="For example: Staff names, pay and bank details">${E(v.i)}</textarea></label>
<h3>2. How much checking do they need?</h3>${T.RANKQ.map(([k, x, h]) => `<div class="q"><div>${x}<span class="hint" style="margin-top:4px">${h}</span></div><div class="seg" role="group" aria-label="Answer">${[["y", "Yes"], ["n", "No"]].map((o) => `<button data-vr="${k}" data-x="${o[0]}" data-a="neutral" aria-pressed="${v.r[k] === o[0]}">${o[1]}</button>`).join("")}</div></div>`).join("")}<div class="q"><div>Does their product use AI?<span class="hint" style="margin-top:4px">Yes adds questions about AI. It doesn’t change the level.</span></div><div class="seg" role="group" aria-label="Answer">${[["y", "Yes"], ["n", "No"]].map((o) => `<button data-vr="ai" data-x="${o[0]}" data-a="neutral" aria-pressed="${v.r.ai === o[0]}">${o[1]}</button>`).join("")}</div></div><p class="tot"><span class="lv ${r}">${T.RANK[r]}</span> ${T.RANKWHY[r]}</p>
${r !== "none" ? `<h3>3. Ask them</h3>${setPick(v)}` : ""}${q.length ? `<div class="ms ask"><div class="box sendl"><h4>${v.sent && !v.back ? `<span>Sent on ${E(v.sent)}</span>` : "Send the questions"}</h4><p class="sm dim" style="margin:6px 0 14px">They get a friendly email that explains why you’re asking. They click, answer in their browser and send the answers back. No account needed.</p><div class="two" style="gap:12px"><label>Send to<input data-vk="em" type="email" value="${E(v.em)}" placeholder="security@vendor.com"></label><label>Answers come back to<input id="rp" type="email" value="${E(S.rp)}" placeholder="you@yourcompany.com"></label></div><details class="more"><summary>Read the message, or add a note</summary><label>Your note<textarea id="vnote" rows="2" placeholder="For example: It was great to meet you last week"></textarea></label><p id="vprev" class="letter" translate="no">${E(vendorLetter(v))}</p></details>${mailOn() ? `<p class="row" style="margin:16px 0 8px"><button class="go" data-vlink="send">${v.sent && !v.back ? "Send it again" : "Send"}</button>${v.sent && !v.back ? '<button data-vlink="nudge">Send a friendly reminder</button>' : ""}<button data-vlink="copy">Copy the link</button></p><p class="dim sm"><span>GRC Workbench sends it for you, from</span> <span translate="no">${E(S.em.from)}</span>.</p>` : '<p class="why sm" style="margin:16px 0 12px"><strong>Want to send from here?</strong> Set up email sending once, and this button sends straight to the vendor. <button class="link" data-v="settings">Set it up ›</button></p><p class="row"><button class="go" data-vlink="mail">Open it in my email</button><button data-vlink="copy">Copy the link</button></p>'}</div><div class="box"><h4>Or send a file</h4><p class="sm" style="margin:6px 0 12px">Choose a format. All three can be read back in.</p><div class="picks" role="group" aria-label="Format">${[["docx", "Word"], ["xlsx", "Excel"], ["pdf", "Fillable PDF"]].map(([k, n]) => `<button data-fmt="${k}" aria-pressed="${qfmt === k}">${n}</button>`).join("")}</div><p class="row" style="margin:16px 0 10px"><button class="go" data-vask="mail">Save and email it</button><button data-vask="save">Just save it</button></p><p class="dim sm">Email opens a ready message in your own email program. Attach the file you just saved, then send.</p>${v.sent ? `<p class="sm" style="margin-top:8px"><b>Saved to send on ${E(v.sent)}</b></p>` : ""}</div><div class="box"><h4>Bring back the reply</h4><p class="sm" style="margin:6px 0 12px">GRC Workbench puts each answer beside its question, ready for you to judge.</p><label>Paste the whole email here<textarea id="vpaste" rows="3"></textarea></label><p class="row" style="margin-top:14px"><button class="go" data-vpaste>Add their answers</button><button data-vback>Choose the completed file</button></p>${v.back ? `<p class="sm" style="margin-top:12px"><b>Answers added on ${E(v.back)}</b></p>` : ""}</div></div><p id="msg" role="status" style="font-weight:600"></p>${q.map(([k, , x, w, good2, warn]) => `<div class="q vq"><div ${w ? "" : 'translate="no"'}>${E(x)}</div><div class="seg" role="group" aria-label="Your view">${[["y", "Good"], ["p", "Some concern"], ["n", "Not OK"], ["x", "N/A"]].map((o) => `<button data-va="${k}" data-x="${o[0]}" data-a="${o[0]}" aria-pressed="${v.a[k] === o[0]}">${o[1]}</button>`).join("")}</div><details ${v.a[k] === "p" || v.a[k] === "n" || v.t[k] && !v.a[k] ? "open" : ""}><summary>What to look for, and notes</summary><div class="tc">${w ? `<div><h4>Why it matters</h4><p>${w}</p><h4>A good answer</h4><p class="eg">${good2}</p><h4>A warning sign</h4><p>${warn}</p></div>` : ""}<div><label>Their answer and your notes<textarea data-vt="${k}" rows="6">${E(v.t[k] || "")}</textarea></label></div></div></details></div>`).join("")}
<h3>4. Check the contract</h3><p class="dim" style="max-width:42em">Open the contract and tick each term you can find. If one is missing, ask for it at renewal or in a short added agreement.</p><div class="ticks">${T.CONTRACT.map(([k, x]) => `<button data-vc="${k}" aria-pressed="${v.c.includes(k)}">${x}</button>`).join("")}</div>${v.c.length < T.CONTRACT.length ? `<label class="big">What will you do about the missing ones?<span class="hint">For example: ask at renewal in June, or accept it because they hold no sensitive information.</span><textarea data-vk="cn" rows="2">${E(v.cn)}</textarea></label>` : ""}` : ""}
${r !== "none" ? `<h3>${q.length ? 5 : 4}. Decide</h3>${bad.length ? `<p class="why"><strong>${bad.length} ${bad.length === 1 ? "concern" : "concerns"} to weigh:</strong> ${bad.map((x) => E(x[2])).join(" ")}</p>` : ""}<div class="sc" style="--n:3" role="group" aria-label="Decision">${Object.entries(T.VERDICT).map(([k, x]) => `<button data-vd="${k}" aria-pressed="${v.d === k}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join("")}</div>${v.d === "cond" ? `<label class="big">What must they fix, and by when?<textarea data-vk="cond" rows="2" placeholder="For example: Turn on a second sign-in step for all their staff by 1 March">${E(v.cond)}</textarea></label>` : ""}${v.d === "no" ? `<label class="big">Why not?<textarea data-vk="no" rows="2">${E(v.no)}</textarea></label>` : ""}<div class="two" style="margin-top:22px">${txt("by", "Who decided?", "Someone who can answer for it.", "Tom Reid, operations director")}${txt("on", "When?", "The date of the decision.", "", "date")}${v.d === "no" ? "" : txt("nx", "Next review", `${v.auto ? "Set by GRC Workbench" : "You chose this date"}. We suggest ${T.YEARS[r] === 1 ? "every year" : "every two years"} for this level. Change it if you like.`, "", "date")}${txt("w", "Where are the contract and answers kept?", "A folder or a link. You can also attach the files below.", "SharePoint > Vendors > Northern IT")}</div>${bad.length ? '<p style="margin-top:20px"><button data-vrisk>Add this to the risk register</button></p>' : ""}` : ""}
${attachBox(v, "vd", vi, "Contracts, certificates and completed questionnaires.")}<div class="row" style="margin-top:36px"><button class="go" data-v="vendors">Done</button><button data-vend>${v.ended ? "We use them again" : "We no longer use them"}</button>${v.d ? "<button data-vagain>Start the next review</button>" : ""}<button data-vx>Delete</button></div>${v.hist.length ? `<table style="margin-top:28px"><thead><tr><th>Earlier review</th><th>Decision</th><th>Decided by</th><th>Conditions</th></tr></thead><tbody>${v.hist.map((h) => `<tr><td>${E(h.on)}</td><td>${E(h.d)}</td><td>${E(h.by)}</td><td>${E(h.c)}</td></tr>`).join("")}</tbody></table>` : ""}${v.ended ? '<p class="dim sm" style="margin-top:12px">Check that their access is off, and that your information was returned or deleted.</p>' : ""}</section>`;
    },
    dash() {
      return "";
    },
    policies() {
      const d = today(), left2 = T.PSTART.filter((x) => !S.pl.some((p) => p.n === x[0])), sh = shown("policies"), want = { all: () => !0, wait: (x) => x === "review", fix: (x) => ["draft", "back", "late"].includes(x) }[ptab], list = sh.order.map((i) => ({ p: S.pl[i], i })).filter(({ p }) => want(T.pState(p, d))), n = (f) => S.pl.filter((p) => f(T.pState(p, d))).length;
      return `<section><h2>Policies</h2><p class="lead">Write it, send it for approval, then ask people to read it.</p><p class="row" style="margin-top:22px"><button class="go" data-pnew="">Add a document</button>${S.pl.length ? '<button data-out="policyxlsx">Save as Excel</button>' : ""}</p><p id="msg" role="status" style="font-weight:600;margin-top:12px"></p>
${S.pl.length ? `<div class="sub" role="group" aria-label="Show">${[["all", "All", S.pl.length], ["wait", "Waiting for approval", n((x) => x === "review")], ["fix", "Needs work", n((x) => ["draft", "back", "late"].includes(x))]].map(([k, l, c]) => `<button data-pt="${k}" aria-pressed="${ptab === k}"><span>${l}</span> <span class="dim">${c}</span></button>`).join("")}</div>${fbar("policies")}<div class="rl">${list.map(({ p, i }) => {
        const x = T.pState(p, d), q = T.pNeeds(p, S.pp, d), m = T.pMust(p, S.pp).length;
        return `<button data-policy="${i}"><span class="lv ${{ live: "low", late: "high", draft: "none", review: "medium", back: "high" }[x]}">${T.PSTATE[x]}</span><span><b>${E(p.n || "New document")}</b><br><span class="dim sm">Version ${E(p.v)}${p.o ? ". Owner: " + E(p.o) : ""}${m && ["live", "late"].includes(x) ? `. Read by ${T.pRead(p, S.pp)} of ${m}` : ""}</span>${q.length ? `<br><span class="sm">Next: ${q[0]}</span>` : ""}</span></button>`;
      }).join("")}</div>${list.length ? "" : '<p class="dim">Nothing here.</p>'}` : ""}
${HE || FW.inUse(S, ALL.find((t) => t.id === "m_policy")) && D_.started(S).includes("phia") ? `<div class="hd"><h3>Ready forms</h3></div><p class="dim">Six Word forms with your company’s name filled in. Once one is completed, attach it as proof to the question it helps with.</p><div class="lst">${Object.entries(BLANKS.FORMS).map(([k, f]) => `<div class="lrow"><div><b>${f.n}</b><p class="dim sm">${f.x}${f.keep ? "" : " <strong>Keep completed letters out of GRC Workbench, because they name people.</strong>"}</p></div><div class="row"><button class="link" data-jump="${f.helps.split(":")[0]}">See the question</button><button data-form="${k}">Save the form</button></div></div>`).join("")}</div>` : ""}
${left2.length ? `<details class="more" ${S.pl.length ? "" : "open"}><summary>Common documents to start from</summary>${left2.map((x) => `<div class="st"><div><b>${x[0]}</b><p class="dim sm">${x[3]}</p></div><button data-pnew="${E(x[0])}">Add</button></div>`).join("")}</details>` : ""}
<details class="more"><summary>People who read policies</summary><p class="dim sm" style="margin:6px 0 14px">Add staff and contractors once. Paste a list, with one name on each line.</p><textarea id="names" rows="3" aria-label="Names to add" placeholder="Dana Fox&#10;Leo Park"></textarea><p style="margin:12px 0"><button data-addp>Add these people</button></p>${S.pp.length ? `<p class="sm"><b>${S.pp.length} ${S.pp.length === 1 ? "person" : "people"} on the list</b></p><div class="picks">${S.pp.map((x) => `<button data-delp="${E(x)}" title="Remove ${E(x)}">${E(x)} ×</button>`).join("")}</div>` : ""}</details>
${S.pl.length ? `<details class="more"><summary>Use this list as evidence</summary>${proveBox("Policy list", "Policies", ["n_po", "i_policy", "i_lead", "m_policy", "h_docs"], "Link this list to the requirements that ask for approved policies that people have read.")}</details>` : ""}</section>`;
    },
    risk() {
      const r = S.rk[ri], L = S.rl;
      if (!r)
        return S.view = "risks", V.risks();
      const area2 = (k, l, hint, eg, rows = 2) => `<label class="big">${l}<span class="hint">${hint}</span><textarea data-r="${k}" rows="${rows}" placeholder="${E("For example: " + eg)}">${E(r[k])}</textarea></label>`, scale = (k, list, l, hint) => `<div class="big"><span>${l}</span><span class="hint">${hint}</span><div class="sc" style="--n:${list.length}" role="group" aria-label="${l}">${list.map((x, i) => `<button data-rs="${k}" data-n="${i + 1}" aria-pressed="${r[k] === i + 1}"><b>${i + 1}. ${E(x[0])}</b><span>${E(x[1])}</span></button>`).join("")}</div></div>`, total = (a, b) => `<p class="tot">${a * b ? `Score: ${a} times ${b} is <span class="lv ${lvl(a * b)}">${a * b}</span> ${{ high: `This is at or above your limit of ${L}, so it needs action.`, medium: "This is below your limit. Fix it if it’s cheap, or keep an eye on it.", low: "This is low. Accepting it is often reasonable." }[lvl(a * b)]}` : "Choose one of each to see the score."}</p>`, s = RISK.STARTERS.find((x) => x.k === r.k), act = r.d && r.d !== "accept";
      return `<section class="rk"><p class="row"><button data-v="risks">Back to all risks</button></p><h2 style="margin:26px 0 8px" id="rt">${E(r.n || "New risk")}</h2><div id="rn">${need(r)}</div>
<h3>1. Describe it</h3>${area2("n", "What could happen?", 'One sentence. Say what goes wrong, not "hackers" or "cyber attack".', "Someone types their password into a fake sign-in page")}${area2("w", "Why could it happen here?", "What makes it possible? This points to the fix.", "Staff get fake emails every week, and a password is enough to get in")}${area2("x", "What would it do to us?", "Think about money, customers, lost work, the law and your name.", "An attacker reads our email and writes to customers as us")}
<label class="big">What kind of risk is it?<select id="rg" ${busy ? "disabled" : ""}>${RISK.CATS.map((g) => `<option ${g === r.g ? "selected" : ""}>${g}</option>`).join("")}</select></label>
<h3>2. Score it as things are today</h3>${area2("h", "What do you already have in place?", "Only what really works today, not what is planned. If there is nothing, say so.", "Spam filter. Training once, two years ago")}${scale("l", S.rm.l, "How likely is it?", "Has it happened to you, or to a company like yours? If two people disagree, talk about why, then take the higher one.")}${scale("i", S.rm.i, "How bad would it be?", "Picture a realistic bad day, not the worst thing you can imagine. Choose the first line that fits.")}<div id="t1">${total(r.l, r.i)}</div>
<h3>3. Decide what to do</h3><div class="sc four" role="group" aria-label="Decision">${Object.entries(RISK.DECIDE).map(([k, x]) => `<button data-rd="${k}" aria-pressed="${r.d === k}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join("")}</div>
<div class="two" style="margin-top:22px"><label>Who owns it?<span class="hint">One person who can get it done. Not a team.</span><input data-r="o" value="${E(r.o)}" placeholder="For example: Priya Nair"></label>${act ? `<label>When will it be done?<span class="hint">A date you can keep.</span><input type="date" data-r="u" value="${E(r.u)}"></label>` : ""}</div>
${act ? area2("p", "What will you do?", s ? "We started this list for you. Keep what fits, and remove the rest." : "Short actions, one on each line. Start with the one that helps most.", "Require a second sign-in step for email", 4) : ""}
${r.d === "accept" ? `<label class="big">Who accepted it?<span class="hint">A leader who can answer for the cost if it happens. ${RISK.score(r) >= L ? "This one is above your limit, so keep their approval in writing." : ""}</span><input data-r="ok" value="${E(r.ok)}" placeholder="For example: Ana Silva, CEO, 15 January 2027"></label>` : ""}
${act ? `<h3>4. Check that it worked</h3><p><button data-rdone aria-pressed="${r.done}" class="ck">${r.done ? "✓ The work is done" : "Mark the work as done"}</button></p>${r.done ? `${scale("l2", S.rm.l, "How likely is it now?", "Score it again, with the new protection in place.")}${scale("i2", S.rm.i, "How bad would it be now?", "Many fixes make a risk less likely but no less harmful, so this may not change.")}<div id="t2">${total(r.l2, r.i2)}</div>${RISK.after(r) >= L ? `<label class="big">Who accepted what is left?<span class="hint">It is still at or above your limit. Do more, or have a leader accept it.</span><input data-r="ok" value="${E(r.ok)}"></label>` : ""}` : ""}` : ""}
<div class="two" style="margin-top:26px"><label>Last reviewed<span class="hint">Look at every risk at least once a year.</span><input type="date" data-r="v" value="${E(r.v)}"></label></div>
${r.t.length ? `<h3>Related questions</h3><p class="dim sm" style="margin:4px 0 0">Answering these well also lowers this risk.</p><div class="links">${ALL.filter((t) => r.t.includes(t.id)).map((t) => `<button data-jump="${t.id}">${PACKS[t.pack]}: ${t.title}</button>`).join("")}</div>` : ""}
<div class="row" style="margin-top:36px"><button class="go" data-v="risks">Done</button><button data-rx>Delete this risk</button></div></section>`;
    },
    gaps() {
      const g = queue(S, S.mode);
      return `<section><h2>${g.length ? "What still needs work." : "Nothing left to fix."}</h2><p class="lead" style="margin-bottom:34px">${g.length ? "Gaps come first, then the earliest due date." : "Every question is a yes, with evidence on record."}</p>${gapTasks(S, S.mode).length ? '<p style="margin-bottom:20px"><button class="go" data-pull="mode">Send these gaps to the task center</button></p>' : ""}<p id="msg" role="status" style="font-weight:600"></p>${g.map((t) => {
        const r = S.c[t.id];
        return `<div class="g"><div><p style="margin-bottom:10px"><span class="tag ${st(t)}">${ONE ? LAB[st(t)] : LABEL[st(t)]}</span>${r.d && r.d < today() ? ' <span class="late">Overdue</span>' : ""}</p><h3>${codeOf(t) && !HE ? `<small class="code" translate="no">${codeOf(t)}</small> ` : ""}${t.title}</h3><ul>${todo(S, t, S.mode).map((x) => `<li>${x}</li>`).join("")}</ul>${questions(t, S.mode).some((k) => "pn".includes(r.a[k] || "-")) ? `<details><summary>Show me how</summary>${questions(t, S.mode).filter((k) => "pn".includes(r.a[k] || "-")).map((k) => `<p><strong>${t.q[k].text}</strong></p><ol>${TEACH[t.id][k].steps.map((x) => `<li>${x}</li>`).join("")}</ol>`).join("")}</details>` : ""}<div class="row"><button data-t="${t.id}">Open it</button><button data-fill="${t.id}">Create the document</button></div></div><div class="f">${fld(t.id + ".o", "Owner", r.o)}${fld(t.id + ".d", "Due date", r.d, "date")}</div></div>`;
      }).join("")}</section>`;
    },
    report: () => `<section class="rep ${SELF[S.mode] || WB ? "selfc" : ""}">${ONE ? reportTop() : `<div>${SELF[S.mode] ? `<div class="slh">${S.lo ? `<img src="${S.lo}" alt="">` : ""}<div><h2>${SELF[S.mode]}</h2><p class="lead"><b translate="no">${E(S.s.name || "Unnamed company")}</b>, <span class="report-date">${today()}</span></p></div></div><p class="dim">The company filled this in about itself. Nobody outside the company checked it, and it isn’t a certification.</p>` : `<h2>${E(S.s.name || "Unnamed company")}</h2><p class="lead">${MODES[S.mode].name} readiness report, <span class="report-date">${today()}</span>. Preparation record only, not a certification.</p>`}${ONE ? "" : '<p class="row noprint" style="margin-top:24px"><button class="go" data-out="pdf">Save as PDF</button><button data-out="xlsx">Save as Excel</button><button data-out="csv">Save as CSV</button></p><p id="msg" role="status" class="noprint" style="font-weight:600;margin-top:12px"></p>'}${charts()}
${programs().map((p) => {
      const [a, b, r] = count(p);
      return `<h3 style="margin-top:34px">${PNAME[p]}: ${a} of ${b} ${FW.unit(p)[1]} ready</h3><table style="margin-top:8px"><thead><tr><th>Requirement</th><th>Status</th><th>Evidence</th></tr></thead><tbody>${r.map((x) => `<tr><td><strong>${x.title}</strong><br><span class="dim sm" translate="no">${x.id}</span>${x.qs.length > 1 ? `<ul class="rqs">${x.qs.map((q) => `<li class="${q.a || "o"}"><b>${SAID[q.a]}</b> <span>${q.t.q[q.i].text}</span></li>`).join("")}</ul>` : ""}</td><td>${LABEL[x.status]}${x.qs.filter((q) => q.a === "x" && FW.why(S, q.t, q.i)).map((q) => `<br><span class="dim sm">Why: ${E(FW.why(S, q.t, q.i))}</span>`).join("")}</td><td>${[...new Set((x.qs.length === 1 ? [evidence(S, x.qs[0].t, x.qs[0].i)] : x.topics.map((t) => evidence(S, t))).filter(Boolean))].map(E).join("; ") || '<span class="dim">None recorded</span>'}</td></tr>`).join("")}</tbody></table>`;
    }).join("")}
<h3>Details</h3><table style="margin-top:8px"><tbody>${fields(S.mode).slice(1).map((f) => `<tr><td>${f[1]}</td><td>${E(val(f[0])) || '<span class="dim">Not recorded</span>'}</td></tr>`).join("")}</tbody></table>
<h3>Open actions</h3><table class="acts" style="margin-top:8px"><thead><tr><th>Section</th><th>Action</th><th>Owner</th><th>Due</th></tr></thead><tbody>${queue(S, S.mode).map((t) => `<tr><td>${codeOf(t) ? `<span class="dim sm" translate="no">${codeOf(t)}</span><br>` : ""}${t.title}</td><td>${todo(S, t, S.mode).join("<br>")}</td><td>${E(S.c[t.id].o) || "Not set"}</td><td>${E(S.c[t.id].d) || "Not set"}</td></tr>`).join("") || '<tr><td colspan="4">None</td></tr>'}</tbody></table><p class="dim sm">${MODES[S.mode].note}</p></div>`}</section>`,
    settings: () => ""
  };
  let advo = !1;
  document.addEventListener("toggle", (e) => {
    e.target.classList?.contains("adv") && (advo = e.target.open), e.target.classList?.contains("aude") && (dueopen = e.target.open);
  }, !0);
  const lookBox = () => "", ROLE = { admin: ["Administrator", "Can change everything, and add or remove people."], editor: ["Editor", "Can answer questions, attach documents and use every tool."], viewer: ["Viewer", "Can read and save reports, but not change anything."] }, roleBox = (v, attr) => `<select ${attr}>${Object.entries(ROLE).map(([k, x]) => `<option value="${k}" ${k === v ? "selected" : ""}>${x[0]}</option>`).join("")}</select>`, MAILS = { cloudflare: ["Cloudflare", "smtp.mx.cloudflare.net", 465, "api_token", "In Cloudflare, turn on Email Sending for your domain, then make an API token that may send email. Paste the token as the password."], resend: ["Resend", "smtp.resend.com", 465, "resend", "In Resend, add your domain, then make an API key. Paste the key as the password."], google: ["Google", "smtp.gmail.com", 465, "", "Use your full address as the user name. The password is an app password from your Google account, not your normal one."], microsoft: ["Microsoft 365", "smtp.office365.com", 587, "", "Microsoft is turning this kind of sign-in off by default from the end of December 2026. An administrator may have to allow it for this mailbox."], other: ["Other", "", 465, "", "Ask your email provider for its outgoing mail (SMTP) settings. The connection must be encrypted."] }, mailKind = () => Object.keys(MAILS).find((k) => k !== "other" && MAILS[k][1] === S.em.host) || "other";
  function mailBox() {
    if (me.role !== "admin") return `<div class="box"><h3>Email sending</h3><p class="dim">${mailOn() ? "On. GRC Workbench can send for you." : "Off. An administrator can turn it on."}</p></div>`;
    const k = mailKind(), f = (key, l, ph, type) => `<label>${l}<input data-em="${key}" type="${type || "text"}" value="${E(S.em[key])}" placeholder="${E(ph)}" autocomplete="off"></label>`;
    return `<div class="box" id="mailbox"><h3>Email sending ${mailOn() ? '<span class="lv low">On</span>' : '<span class="lv none">Off</span>'}</h3><p class="dim" style="margin:6px 0 14px">Set this up once, and GRC Workbench sends vendor questions and approval requests itself, from an address you choose. It connects only to this mail service, and only when someone presses Send.</p><div class="picks" role="group" aria-label="Mail service">${Object.entries(MAILS).map(([x, y]) => `<button data-mk="${x}" aria-pressed="${k === x}">${y[0]}</button>`).join("")}</div><p class="dim sm" style="margin:12px 0">${MAILS[k][4]}</p><div class="two">${f("from", "Send from", "security@yourcompany.com", "email")}${f("name", "Name people see", S.s.name || "Your company")}${f("host", "Mail server", "smtp.yourprovider.com")}${f("port", "Port", "465")}${f("user", "User name", "Often the full address")}${f("pass", "Password or key", "", "password")}</div><p class="dim sm" style="margin:12px 0">The password is kept inside your encrypted record. Everyone who can open the record can send with it, so use a key made only for this.</p><div class="row"><span class="inl"><input id="mt" type="email" placeholder="Your email, for a test" aria-label="Your email, for a test"><button class="go" data-mtest>Send a test</button></span>${mailOn() ? "<button data-moff>Turn it off</button>" : ""}</div></div>`;
  }
  function peopleBox() {
    return me.name && me.role !== "admin" ? `<h3>You are signed in as <span translate="no">${E(me.name)}</span></h3><p class="dim" style="margin-top:6px"><b>${ROLE[me.role][0]}.</b> <span>${ROLE[me.role][1]}</span> <span>Ask an administrator to change your access.</span></p>` : me.name ? '<h3>People and access</h3><p class="dim" style="margin:6px 0 16px">Each person signs in with their own name and password. Remove someone here, and their password stops working at once.</p><div id="plist"></div>' : `<h3>People and access</h3><p class="dim" style="margin:6px 0 16px">Right now everyone shares one password. Turn on separate logins to give each person their own name, password and level of access, and to see who changed what.</p><ul class="roles">${Object.values(ROLE).map((x) => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join("")}</ul><div class="two" style="margin-bottom:16px"><label>Your name<input id="an" maxlength="100" autocomplete="off" placeholder="For example: Dana Fox"></label><label>Your current password<input type="password" id="ap" autocomplete="off"></label></div><button class="go" id="pon">Turn on separate logins</button><p class="dim sm" style="margin-top:14px">You become the first administrator and keep your password. Anyone else who uses the shared password will need a login from you. This can’t be turned off later. Backups made before today still open with the old shared password.</p>`;
  }
  function showPeople(list) {
    const el = $("#plist");
    el && (el.innerHTML = `<table class="tl"><thead><tr><th>Name</th><th>Access</th><th>2FA</th><th></th></tr></thead><tbody>${list.map((u) => `<tr><td><span translate="no">${E(u.name)}</span>${u.me ? ' <span class="dim">(you)</span>' : ""}${u.temp ? '<br><span class="dim sm">Hasn’t chosen a password yet</span>' : ""}</td><td>${u.me ? ROLE[u.role][0] : roleBox(u.role, `data-role="${u.id}" aria-label="Access for ${E(u.name)}"`)}</td><td>${u.mfa ? "On" : "Off"}</td><td>${u.me ? "" : `<div class="row"><button class="mini" data-reset="${u.id}">Reset sign-in</button><button class="mini" data-out1="${u.id}">Remove</button></div>`}</td></tr>`).join("")}</tbody></table><form id="addp"><h4>Add someone</h4><div class="two"><label>Name<input name="n" required maxlength="100" autocomplete="off"></label><label>Access${roleBox("editor", 'name="r"')}</label><label>Starting password, at least 12 characters<input name="p" required minlength="12" autocomplete="off"></label></div><p style="margin-top:16px"><button class="go">Add this person</button></p></form><p class="dim sm" style="margin-top:12px">They choose their own password the first time they sign in. When someone leaves, remove them here and take away their access to the folder too. Backups they already copied will still open with their old password.</p>`, freeze());
  }
  const people = async () => {
    if (me.name && me.role === "admin") {
      const r = await host.people();
      r.ok && showPeople(r.value);
    }
  }, logs = async () => {
    if (me.role !== "admin") return;
    const r = await host.log();
    r.ok && (logrows = r.value, S && (S.view === "log" || S.view === "reports" && rkind === "log") && look());
  }, heat = (all, was) => {
    const R = S.rm.l.map((_, i) => i + 1).reverse(), C = S.rm.i.map((_, i) => i + 1);
    return `<strong>Risk map</strong><div class="hm" style="--n:${C.length}" role="group" aria-label="Risk map, likelihood by impact">${R.map((y) => `<span class="ax">${E(S.rm.l[y - 1][0])}</span>` + C.map((x) => `<div class="cell ${lvl(x * y)}">${all ? all.filter(({ r }) => {
      const a = !was && r.done && RISK.after(r);
      return (a ? r.l2 : r.l) === y && (a ? r.i2 : r.i) === x;
    }).map(({ r, i }) => `<button data-risk="${i}" title="${E(r.n)}">${i + 1}</button>`).join("") : `<b>${x * y}</b>`}</div>`).join("")).join("")}<span></span>${S.rm.i.map((x) => `<span class="ax b">${E(x[0])}</span>`).join("")}</div>`;
  }, sub = (on) => `<div class="sub noprint" role="group" aria-label="Risk pages"><button data-v="risks" aria-pressed="${on === "risks"}">Risk register</button><button data-v="matrix" aria-pressed="${on === "matrix"}">Matrix and scales</button></div>`, todoBox = (q, done) => q.length ? `<div class="why"><strong>Still to do:</strong> ${q.map((x) => x[0].toLowerCase() + x.slice(1)).join("; ")}.</div>` : `<div class="why"><strong>${done}</strong></div>`, proveBox = (name, page, ids, when) => {
    const used = S.ev.find((x) => x.n === name && x.w === `GRC Workbench, ${page} page`);
    return `<div class="box"><h3>Use it as evidence</h3><p class="dim sm" style="margin:6px 0 14px">${when}</p><div class="links">${ids.map((id) => ALL.find((x) => x.id === id)).filter(Boolean).map((t) => `<button data-re="${t.id}" data-en="${name}" data-ep="${page}" aria-pressed="${!!used && used.t.includes(t.id)}">${PACKS[t.pack]}: ${t.title}</button>`).join("")}</div></div>`;
  }, vendorLetter = (v, note2 = "") => {
    const l = L_.vendor({ us: S.s.name || "us", v, n: T.vQuestions(v).length, who: v.u || S.s.lead, note: note2 });
    return `${l.text}

[ ${l.button} ]

${l.after}`;
  }, myTurn = (p) => p.rv && (!me.name || p.rv.to.toLowerCase() === me.name.toLowerCase());
  function approval(p, d) {
    const say1 = { ask: "asked for approval", ok: "approved it", back: "asked for changes" }, hist = p.cm.length ? `<details class="more" ${p.rv ? "open" : ""}><summary>What was said</summary>${p.cm.map((c) => `<div class="cm"><b translate="no">${E(c.who || "Someone")}</b> <span>${say1[c.k]}</span>${c.k === "ask" && c.to ? ` <span>from</span> <span translate="no">${E(c.to)}</span>` : ""}<span class="dim sm">, ${c.on}</span>${c.t ? `<br><span translate="no">${E(c.t)}</span>` : ""}</div>`).join("")}</details>` : "", f = (k, l, h, eg, type) => `<label>${l}<span class="hint">${h}</span><input data-pk="${k}" ${type ? `type="${type}"` : ""} value="${E(p[k])}" ${eg ? `placeholder="For example: ${E(eg)}"` : ""}></label>`, others = crew.filter((u) => u.role !== "viewer");
    return p.rv ? `<h3>2. Approval</h3><div class="box"><p><b><span>Waiting for</span> <span translate="no">${E(p.rv.to)}</span></b> <span class="dim">since ${p.rv.on}</span></p>${p.rv.note ? `<p class="dim" style="margin-top:6px" translate="no">${E(p.rv.note)}</p>` : ""}${myTurn(p) ? '<label style="margin-top:16px">Your comment<textarea id="pnote" rows="2" placeholder="Optional if you approve. Say what to change if you don’t."></textarea></label><p class="row" style="margin-top:14px"><button class="go" data-pok>Approve</button><button data-pback>Ask for changes</button></p>' : '<p class="dim sm" style="margin-top:10px">Only the person named here can approve it. They need to sign in to GRC Workbench.</p>'}<p class="row" style="margin-top:14px"><button class="mini" data-premind>Send a reminder</button><button class="mini" data-pcancel>Cancel the request</button></p></div>${hist}` : `<h3>2. Approval</h3>${p.by && p.on ? `<p class="why"><strong><span>Approved by</span> <span translate="no">${E(p.by)}</span></strong> <span>on ${E(p.on)}.</span></p><div class="two" style="margin-top:16px">${f("nx", "Next review", "Within a year, or sooner after a big change.", "", "date")}</div>` : `<div class="box"><p class="dim">Choose a leader, not the person who wrote it. ${me.name ? "They get a notification in GRC Workbench" : "They get an email"}${mailOn() ? "" : ", and you can email them too"}.</p><div class="two" style="margin-top:14px"><label>Who should approve it?${me.name && others.length ? `<select id="apw"><option value="">Choose</option>${others.map((u) => `<option>${E(u.name)}</option>`).join("")}</select>` : '<input id="apw" maxlength="200" placeholder="For example: Ana Silva">'}</label><label>Their email<input id="ape" type="email" placeholder="ana@yourcompany.com"></label></div><label style="margin-top:14px">Message<textarea id="apt" rows="2" placeholder="For example: The password rules changed on page 2"></textarea></label><p class="row" style="margin-top:14px"><button class="go" data-psend>Send for approval</button></p></div><details class="more"><summary>It was approved outside GRC Workbench</summary><p class="dim sm" style="margin:6px 0 14px">Keep the email or signature. It’s your proof.</p><div class="two">${f("by", "Approved by", "A leader, not the person who wrote it.", "Ana Silva, CEO")}${f("on", "Approved on", "The date on the email or signature.", "", "date")}${f("nx", "Next review", "Within a year, or sooner after a big change.", "", "date")}</div></details>`}${hist}`;
  }
  const initials = () => (me.name || S?.s.lead || "A").split(/\s+/).map((x) => x[0]).slice(0, 2).join("").toUpperCase();
  async function post(to, l, link, files = [], page = !1) {
    if (mailOn()) {
      const m2 = await host.sendMail({ ...S.em, reply: S.rp }, { to, subject: l.subject, text: l.text, button: link ? [l.button, link] : null, after: l.after || "", files, page });
      return m2.ok && save(), m2;
    }
    const m = await host.mail(to, l.subject, [l.text, link || "", link ? l.after.split(`

`).slice(-1)[0] : l.after || ""].filter(Boolean).join(`

`), !page);
    return m.ok ? { ok: !0, mine: !0 } : m;
  }
  const sent = (m, who) => m.ok ? m.mine ? "Your email program has the message ready. Press Send there." : `Sent to ${who}.` : why(m), ansBox = (q) => {
    const s = AUD.qState(q, today());
    return todoBox({ empty: ["Write the answer"], draft: ["Have someone approve it"], late: ["Check that it is still true, then update the approval date"], ok: [] }[s], "Approved and ready to use.");
  }, need = (r) => {
    const q = RISK.needs(r, S.rl);
    return q.length ? `<div class="why"><strong>Still to do:</strong> ${q.map((x) => x[0].toLowerCase() + x.slice(1)).join("; ")}.</div>` : '<div class="why"><strong>Dealt with.</strong> Look at it again within a year, or sooner if something changes.</div>';
  }, soon = (max) => {
    const d = today(), all = dates(S), end = T.later(d, 1), x = all.filter((y) => y[0] <= end).slice(0, max);
    return x.length ? `<div class="box soon" style="margin-top:28px"><h3>Coming up</h3>${x.map(([a, w, k, i]) => `<button data-date="${k}:${i}"><span class="${a < d ? "late" : "dim"}">${a < d ? "Late, " : ""}${a}</span><span>${E(w)}</span></button>`).join("")}${all.length > x.length ? `<p class="dim sm" style="margin-top:8px">${all.length - x.length} more later.</p>` : ""}</div>` : "";
  }, tie = (t, ids, h, x, v) => ids.includes(t.id) ? `<div class="box row" style="justify-content:space-between"><div style="flex:1 1 260px"><h3>${h}</h3><p class="dim sm" style="margin-top:6px">${x}</p></div><button data-v="${v}">Open</button></div>` : "", size = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1)} MB`, filesOf = (x, kind, i) => x.fl.length ? `<ul class="files" translate="no">${x.fl.map((f, j) => `<li><span class="ft">${E((/\.(\w+)$/.exec(f.n) || ["", "file"])[1].toUpperCase())}</span><span class="fn">${E(f.n)} <span class="dim">${size(f.s)}</span></span><button class="go" data-see="${kind}:${i}:${j}">View</button><button data-keep="${kind}:${i}:${j}">Save a copy</button><button data-fx="${kind}:${i}:${j}">Remove</button></li>`).join("")}</ul>` : "", attachBox = (x, kind, i, what) => `<div class="box"><h3>Documents</h3><p class="dim sm" style="margin:6px 0 14px">${what} Files are encrypted and kept with your record, on your own computer or server.</p>${filesOf(x, kind, i)}<button data-att="${kind}:${i}">Attach a document</button></div>`, holder = (kind, i) => ({ ev: S.ev, vd: S.vd, pl: S.pl, ct: S.tc.c, as: S.as, ic: S.ic, rq: (S.au[ui] || { rq: [] }).rq })[kind][+i], removing = async (fn) => {
    const was = attached(S);
    fn();
    const now = new Set(attached(S)), gone2 = was.filter((x) => !now.has(x));
    gone2.length && await flush() && await host.dropFiles(gone2);
  }, card = (x, i) => `<div class="card"><div><strong>${E(x.n)}</strong><br><span class="dim sm">${x.w ? E(x.w) : x.fl.length ? "Kept in GRC Workbench" : "No location recorded"}${x.d ? ". Checked " + E(x.d) : ""}</span>${good(x)}</div><button data-rm="${i}">Delete</button></div>${filesOf(x, "ev", i)}<div class="row evr"><button class="mini" data-att="ev:${i}">Attach a document</button><button class="mini" data-now="${i}">I checked it today</button><label class="inl"><span>Check again</span><select data-renew="${i}">${Object.entries(AUD.RENEW).map(([k, l]) => `<option value="${k}" ${+k === x.r ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>`, good = (x) => {
    const u = T.due(x), d = today();
    return u ? `<br><span class="bdg ${u < d ? "bad" : u <= T.plus(d, 1) ? "soon1" : "fine"}">${u < d ? "Out of date since" : "Good until"} ${u}</span>` : "";
  }, staleBox = () => {
    const d = today(), n = S.ev.filter((x) => T.stale(x, d)).length;
    return n ? `<p class="why"><strong>${n} ${n === 1 ? "item is" : "items are"} out of date.</strong> They don’t count as proof until you check them again.</p>` : "";
  }, esub = (on) => `<div class="sub noprint" role="group" aria-label="Evidence pages">${[["answers", "Answer book"], ["quests", "Customer questionnaires"]].map(([v, l]) => `<button data-v="${v}" aria-pressed="${on === v}">${l}</button>`).join("")}</div>`;
  function proof(t) {
    const mine2 = S.ev.map((x, i) => [x, i]).filter(([x]) => x.t.includes(t.id)), rest = S.ev.map((x, i) => [x, i]).filter(([x]) => !x.t.includes(t.id)), near = related(t);
    return `<h3>Evidence</h3><p style="margin:8px 0 10px;max-width:42em">Evidence is something you could show another person to prove your answer is true: a signed policy, a screenshot, a report, a filled-in log or an email. It isn’t the same as your scope in Details. The scope says what you protect. Evidence proves you protect it.</p><details><summary>Where should I keep it?</summary><p>You have two choices. Attach the file, and GRC Workbench keeps an encrypted copy with your record on your own computer or server. Or keep the file where it already is, such as SharePoint, and write down the place.</p><p>Put the date in the file name, such as "2027-01-15 access review". Hide passwords and private details in screenshots.</p></details><p class="dim sm" style="margin:16px 0">Useful here: ${t.ev[0].toLowerCase() + t.ev.slice(1)}.</p>${mine2.map(([x, i]) => `<div class="item">${card(x, i).replace("data-rm=", "data-un=").replace(">Delete</button></div>", ">Unlink</button></div>")}${near.length ? `<p class="sm" style="margin-top:12px">Does it also prove these? Link it only if it covers the same people and systems.</p><div class="links">${near.map((n) => `<button data-ln="${i}" data-id="${n.id}" aria-pressed="${x.t.includes(n.id)}">${PACKS[n.pack]}: ${n.title}</button>`).join("")}</div>` : ""}</div>`).join("")}
<div class="drop"><div><strong>Attach a document</strong><p class="dim sm">PDF, Word, Excel, pictures and more, up to 25 MB each. View them here any time.</p></div><button class="go" data-attnew>Choose files</button></div><p class="sm" style="margin:20px 0 12px"><strong>Or record where it is kept</strong></p><form id="evf"><div class="two"><label>What is it?<input name="n" required maxlength="300" placeholder="For example: Access review, January"></label><label>Where is it kept?<input name="w" maxlength="500" placeholder="For example: SharePoint > Security evidence > Access"></label><label>Date you last checked it<input name="d" type="date" value="${today()}"></label><label>Check it again<select name="r">${Object.entries(AUD.RENEW).map(([k, l]) => `<option value="${k}" ${k === "12" ? "selected" : ""}>${l}</option>`).join("")}</select></label></div><p style="margin-top:18px"><button class="go">Add evidence</button></p></form>${rest.length ? `<label style="margin-top:20px">Or link something you’ve already added<select id="evl"><option value="">Choose</option>${rest.map(([x, i]) => `<option value="${i}">${E(x.n)}</option>`).join("")}</select></label>` : ""}`;
  }
  const stay = () => {
    T.kSync(S.tk, today());
    const y = scrollY;
    draw(), scrollTo(0, y), save();
  }, again = () => {
    if (S.view === "evidence") {
      const y = scrollY;
      draw(), scrollTo(0, y);
    } else
      $("#ev").innerHTML = proof(topic()), freeze();
    tick();
  };
  function two() {
    return `<h3>Two-factor authentication (2FA) <span class="lv ${mfa ? "low" : "none"}">${mfa ? "On" : "Off"}</span></h3><p class="dim" style="margin:6px 0 18px">After the password, GRC Workbench asks for a code from an authenticator app on your phone. It works without internet. It protects signing in to GRC Workbench. Your password is still what encrypts the file, so keep it strong.${me.name ? " This setting is only for you." : ""}</p>` + (mfa ? '<div class="two" style="margin-bottom:16px"><label>Password, to turn it off<input type="password" id="offp" autocomplete="off"></label></div><button id="mfaoff">Turn off 2FA</button>' : `<button class="go" id="mfago" ${mine() ? "" : "disabled"}>Turn on 2FA</button>`);
  }
  const PARENT = { ...WB ? { atlas: "atlas" } : {}, setup: "scope", allq: "controls", month: "home", fromrev: EDITION.hide.includes("safes") ? "home" : "safes", tool: "tools", proof: "reports", safe: "safes", plans: "tasks", course: "training", lesson: "training", guest: "guests", import: "audits", sets: "vendors", setx: "vendors", cert: "trust", quiz: "training", drill: "training", risk: "risks", matrix: "risks", vendor: "vendors", policy: "policies", task: "tasks", fill: "controls", audit: "audits", answer: "answers", quests: "answers", quest: "answers", round: "attest", asset: "assets", cloud: "assets", incident: "incidents", review: "reviews", maps: "assets", map: "assets", pcs: "assets", ms365: "assets" }, nav = () => {
    const fw = FWV.includes(S.view), on = document.querySelector(`#mainnav [data-v=${S.view}]`) ? S.view : PARENT[S.view] || S.view, name = S.mode === "both" ? "" : S.mode === "both2" ? "Level 2, both" : PROGRAMS[S.mode].name;
    area = fw ? "fw" : "home", $("#fwbar").hidden = !fw, $("#fwbar").classList.toggle("solo", HE), $("#fwname").textContent = fw ? name : "", $("#fwbar [data-v=controls]").textContent = term(S.mode).tab, document.querySelectorAll("#fwbar .l2").forEach((x) => {
      x.hidden = !L2.is2(S.mode);
    }), $("#fwbar [data-v=score]") && ($("#fwbar [data-v=score]").textContent = S.mode === "ca2" ? "Progress" : "Score"), document.querySelectorAll("#top [data-v]:not(#logo),#fwbar nav [data-v]").forEach((b) => {
      b.dataset.v === on || fw && b.dataset.v === "frameworks" ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current");
    }), menu(!1), seek(!1), fit(), bell();
  }, MAIN = EDITION.menu.map((v) => $(`#mainnav [data-v=${v}]`)).filter(Boolean), REST = [...document.querySelectorAll("#mainnav>[data-v]")].filter((b) => !MAIN.includes(b));
  function fit() {
    const top = $("#top"), n = $("#mainnav"), m = $("#moremenu"), more = $("#more");
    if (!top.offsetWidth) return;
    for (const b of MAIN) n.insertBefore(b, more);
    const room = () => {
      const w = top.clientWidth - parseFloat(getComputedStyle(top).paddingLeft) - parseFloat(getComputedStyle(top).paddingRight);
      return top.classList.contains("two") ? w + 22 : w - $("#logo").offsetWidth - $("#caps").offsetWidth - 40;
    }, need2 = () => {
      const l = [...n.children].filter((b) => b !== m && !b.hidden);
      return l.reduce((w, b) => w + b.offsetWidth, 0) + (l.length - 1) * (parseFloat(getComputedStyle(n).columnGap) || 0);
    };
    top.classList.toggle("two", innerWidth < 1e3), need2() > room() && top.classList.add("two");
    for (let i = MAIN.length - 1; i > 0 && need2() > room(); i--) m.prepend(MAIN[i]);
    more.classList.toggle("on", !!m.querySelector("[aria-current]")), document.documentElement.style.setProperty("--top", top.offsetHeight + "px");
  }
  addEventListener("resize", () => {
    S && fit();
  });
  const menu = (open, back) => {
    const m = $("#moremenu"), b = $("#more"), was = !m.hidden;
    if (m.hidden = !open, b.setAttribute("aria-expanded", !!open), open && (m.style.insetInlineStart = Math.max(0, Math.min(b.offsetLeft, $("#mainnav").clientWidth - m.offsetWidth)) + "px"), open && $("#lgt")) {
      const x = $("#lgt"), fr = lang === "fr";
      x.dataset.lg = fr ? "en" : "fr", x.lang = x.dataset.lg, x.textContent = fr ? "English" : "Français";
    }
    was && !open && back && b.focus();
  }, seek = (open, back) => {
    const f = $("#findbox"), b = $("#sch"), was = !f.hidden;
    f.hidden = !open, b.setAttribute("aria-expanded", !!open), open ? $("#find").focus() : ($("#find").value = "", $("#found").hidden = !0, was && back && b.focus());
  }, GOTO = { reqs: (id) => {
    const [k, t] = id.split(":");
    S.mode = k, go("controls", t);
  }, risks: (i) => {
    ri = +i, go("risk");
  }, vendors: (i) => {
    vi = +i, go("vendor");
  }, policies: (i) => {
    pi = +i, MO.fresh(), go("policy");
  }, tasks: (i) => {
    ki = +i, go("task");
  }, evidence: (i) => {
    flt.evidence = { f: {}, q: S.ev[+i].n, s: "", max: 60 }, go("evidence");
  }, audits: (id) => {
    const [a, k] = id.split(":");
    ui = +a, opened = S.au[ui].rq[+k].id, go("audit");
  }, answers: (i) => {
    qi = +i, go("answer");
  }, assets: (i) => {
    MO.at("asset", +i), go("asset");
  }, attest: (id) => {
    MO.at("round", +id.split(":")[0]), go("round");
  }, l2: (id) => {
    const [k, t] = id.split(":");
    S.mode = k, go("controls", t);
  }, poam: (id) => GOTO.l2(id), incidents: (i) => {
    DK.at("incident", +i), go("incident");
  }, access: (i) => {
    DK.at("review", +i), go("review");
  }, flows: (i) => {
    DK.at("map", +i), go("map");
  } };
  function find(q) {
    const box = $("#found");
    if (q.trim().length < 2) {
      box.hidden = !0;
      return;
    }
    const d = today(), out = [];
    for (const k of ["reqs", "risks", "vendors", "policies", "tasks", "evidence", "audits", "assets", "incidents", "access"].filter((x) => x === "reqs" || !gone(x))) for (const x of D_.sieve(k, D_.LISTS[k].rows(S, d, k === "reqs" ? !0 : void 0), { q }).slice(0, 4)) out.push([k, x.id, x.n, k === "reqs" ? [x.fw, x.ref].filter(Boolean).join(", ") : listName(k)]);
    S.qa.forEach((a, i) => {
      out.length < 40 && (a.q + " " + a.a).toLowerCase().includes(q.trim().toLowerCase()) && out.push(["answers", i, a.q, "Answer book"]);
    }), box.hidden = !1, box.innerHTML = out.length ? out.slice(0, 18).map(([k, i, n, w]) => `<button data-hit="${k}|${i}"><b translate="no">${E(n)}</b><span class="dim sm">${E(w)}</span></button>`).join("") : '<p class="dim sm">Nothing found.</p>';
  }
  const $$ = (q) => document.querySelectorAll(q).forEach((x) => {
    x.disabled = !0;
  }), place = async () => {
    const w = (await host.where()).value, l = $("#loc");
    l && (people(), $("#ver").textContent = `${EDITION.name}, version ${w.v}`, l.textContent = w.file + (w.synced ? " (This looks like a synced folder. The file stays encrypted, but a copy goes to that cloud service.)" : ""), $("#home") && ($("#home").hidden = !w.custom || !!busy));
  }, freeze = () => {
    busy && $$("#main [data-ed]"), busy && $$("#main [data-att],#main [data-attq],#main [data-attnew],#main [data-fx],#people input,#people select,#people button"), busy && !mine() && $$("#chg,#mfaoff"), busy && document.querySelectorAll("#main input:not(#o1,#n1,#n2,#offp,#onc,#qs,.fbar *,#svn),#main textarea,#main select:not(#pick,.fbar *),#main [data-q],#main [data-un],#main [data-rm],#main [data-ln],#main [data-pick],#main [data-size],#main [data-now],#main [data-unew],#main [data-uadd],#main [data-ufile],#main [data-ust],#main [data-uunl],#main [data-udel],#main [data-uready],#main [data-udone],#main [data-unext],#main [data-ux],#main [data-qnew],#main [data-qall],#main [data-qx],#main [data-nnew],#main [data-nadd],#main [data-nfile],#main [data-nfill],#main [data-nok],#main [data-nx],#main [data-nuse],#main [data-nkeep],#main [data-nsent],#main [data-ndel],#main [data-vlink],#main [data-psend],#main [data-pok],#main [data-pback],#main [data-pcancel],#main [data-premind],#main [data-sv],#main [data-svx],#main [data-mk],#main [data-mtest],#main [data-moff],#main [data-vpaste],#main [data-vnew],#main [data-vr],#main [data-va],#main [data-vc],#main [data-vd],#main [data-vend],#main [data-vback],#main [data-vagain],#main [data-pull],#main [data-knew],#main [data-kx],#main [data-kadd],#main [data-tst],#main [data-vrisk],#main [data-vx],#main [data-pnew],#main [data-ack],#main [data-skip],#main [data-pver],#main [data-px],#main [data-addp],#main [data-delp],#main [data-start],#main [data-new],#main [data-rs],#main [data-rd],#main [data-rdone],#main [data-rx],#main [data-re],#evf button,#backup,#clear,#move").forEach((x) => {
      x.disabled = !0;
    });
  }, langs = () => `<div class="lang noprint" role="group" aria-label="Language"><button type="button" data-lg="en" lang="en" aria-pressed="${lang !== "fr"}">English</button><button type="button" data-lg="fr" lang="fr" aria-pressed="${lang === "fr"}">Français</button></div>`, partFr = () => lang === "fr" && FWV.includes(S.view) && !["law25", "def", "l2"].includes(pack(S.mode)) ? '<p class="why noprint" style="margin-top:24px">The questions in this framework are still in English. Their French version comes after the English wording is reviewed.</p>' : "", grow = (x) => {
    x.style.height = "auto", x.style.height = x.scrollHeight + "px";
  }, keepOpen = (fn) => {
    const op = [...document.querySelectorAll("#main details.more")].map((x) => x.open);
    fn(), document.querySelectorAll("#main details.more").forEach((x, j) => {
      op[j] && (x.open = !0);
    });
  }, gone = (v) => EDITION.hide.includes(v) || EDITION.hide.includes(PARENT[v]), trim = () => {
    if (EDITION.hide.length) {
      for (const b of document.querySelectorAll("#main [data-v]")) if (gone(b.dataset.v)) {
        const w = b.closest(".sub");
        b.remove(), w && w.children.length < 2 && w.remove();
      }
    }
  }, oneMain = () => {
    for (const box of ["#main", ".dr"]) {
      const l = [...document.querySelectorAll(`${box} button.go`)].filter((b) => box === ".dr" || !b.closest(".dr")), keep = l.find((b) => b.dataset.main != null) || l[0];
      for (const b of l) b.classList.toggle("calm", b !== keep);
    }
  }, sigOf = (el) => !el || !$("#main").contains(el) ? "" : el.id ? "#" + CSS.escape(el.id) : [...el.attributes].filter((x) => x.name.startsWith("data-") && !["data-ed", "data-main"].includes(x.name)).map((x) => `[${x.name}="${CSS.escape(x.value)}"]`).join("");
  let shown0 = "", pressed = "";
  const tone = () => document.querySelectorAll("#main .lv.high,#main .lv.critical").forEach((x) => {
    /^(Gap|Late|Overdue|Out of date|Past|Due|Expired|Écart|En retard)/.test(x.textContent.trim()) && x.classList.add("rd");
  }), kept = /* @__PURE__ */ new Set(), keepA = (k) => `data-keep="${k}" ${kept.has(k) ? "open" : ""}`;
  document.addEventListener("toggle", (e) => {
    const k = e.target.dataset?.keep;
    k && (e.target.open ? kept.add(k) : e.target.isConnected && kept.delete(k));
  }, !0);
  const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches, move = (el, frames, ms, o = {}) => el && !calm() ? el.animate(frames, { duration: ms, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards", ...o }) : null, draw = () => {
    armed = "";
    {
      const z = $("#smp");
      z.hidden = !S.smp, S.smp && !z.innerHTML && (z.innerHTML = '<b>Demo</b><span>A made-up company. Nothing you change is kept.</span><button id="smpend">Start again</button>'), document.body.classList.toggle("smp", S.smp);
    }
    const dr0 = $(".dr .drb"), dy = dr0 && dr0.dataset.k === String(ki) ? dr0.scrollTop : 0, ac = dr0 && document.activeElement, fk = ac && dr0.contains(ac) && (ac.dataset.kk ? `[data-kk=${ac.dataset.kk}]` : ac.id && "#" + ac.id), same = shown0 === S.view, fs = same ? sigOf(document.activeElement) : "";
    shown0 = S.view, nav(), FRENCH.off(), $("#main").innerHTML = V[S.view](), $("#main").insertAdjacentHTML("afterbegin", partFr()), trim(), oneMain(), FRENCH.set(lang === "fr", () => S && S.mode === "law25" ? draftFr(S) : null);
    for (const y of document.querySelectorAll("#mainnav [data-v],#more")) y.dataset.t = y.textContent;
    if (lang === "fr" && fit(), (S.view === "settings" || S.view === "account") && place(), freeze(), tone(), fs) {
      const x = $("#main " + fs);
      x && x.focus({ preventScroll: !0 });
    }
    if (same && pressed) {
      const x = $("#main " + pressed);
      x && x.getAttribute("aria-pressed") === "true" && x.classList.add("fresh");
    }
    pressed = "";
    {
      const dr = $(".dr .drb");
      document.body.classList.toggle("over", !!dr), dr && (dr.dataset.k = ki, dr.scrollTop = dy, grow($(".kn")), fk && $(fk) ? $(fk).focus() : !dr0 && !S.tk[ki].n && $(".kn").focus());
    }
  }, look = () => {
    const y = scrollY;
    draw(), scrollTo(0, y);
  }, go = (v, id) => {
    gone(v) && (v = "home"), HE && v === "frameworks" && (v = "overview"), pend = null, fopen = "", kept.clear(), qk = null, (v === "log" || v === "reports") && flush().then(logs), v === "dash" && D_.record(S, today()), S.view = v, id && (S.at[pack(S.mode)] = id), shown0 = "", draw(), scrollTo(0, 0), v === "overview" && sweep(), save();
  }, tick = () => {
    const l = $("#side"), g = $("#tag");
    l && (l.innerHTML = side()), g && (g.className = "tag " + st(topic()), g.textContent = LABEL[st(topic())]), save();
  };
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("button,[data-t]");
    if (!b || b.disabled) return;
    if (b.id === "torestore") return gate(!0);
    if (b.id === "thm") {
      setTheme(isDark() ? "light" : "dark"), S?.view === "account" && look();
      return;
    }
    if (b.dataset.th) {
      setTheme(b.dataset.th), b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      return;
    }
    if (b.dataset.gl) {
      glass = b.dataset.gl, document.documentElement.dataset.glass = glass;
      try {
        localStorage.setItem("glass", glass);
      } catch {
      }
      b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      return;
    }
    if (b.dataset.lg) {
      if (setLang(b.dataset.lg), S) {
        const y = scrollY;
        return draw(), scrollTo(0, y);
      }
      return gate();
    }
    if (b.id === "back") return gate();
    if (b.id === "cancel")
      return await host.lock(), gate();
    if (b.id === "smpgo") {
      b.disabled = !0;
      const r = await host.sample(), x = r.ok && parse(r.value.text);
      if (x) return enter(x, r.value);
      b.disabled = !1, $("#err").textContent = why(r);
      return;
    }
    if (b.id === "smpend") return lock();
    if (b.id === "choose")
      return await host.choose(), gate();
    if (b.id === "here")
      return await host.useHere(), gate();
    if (b.id === "later") return enter(pending[0], { ...pending[1], temp: !1 });
    if (!S) return;
    const d = b.dataset;
    if (pressed = sigOf(b), await newer(d, b)) return;
    if (b.id === "more") return menu($("#moremenu").hidden);
    if (b.id === "sch") return seek($("#findbox").hidden);
    if (d.hit) {
      const [k, i] = d.hit.split("|");
      return seek(!1), GOTO[k](i);
    }
    if (d.row) {
      const [k, i] = d.row.split("|");
      return GOTO[k](i);
    }
    if (d.note) {
      const l = seen();
      l.add(d.note), setSeen(l);
      const [k, i] = d.to.split(":");
      return k === "vendor" && (vi = +i), k === "policy" && (pi = +i), k === "risk" && (ri = +i), k === "task" && (ki = +i), k === "cert" && (ci = +i), k === "guest" && (gi = +i), MO.at(k, +i), DK.at(k, +i), SF && SF.at(k, +i), k === "ssp" && !L2.is2(S.mode) && (S.mode = ["us2", "ca2"].find((x) => D_.started(S).includes(x)) || "us2"), k === "policy" && MO.fresh(), k === "audit" && (ui = +i, opened = ""), k === "answer" && (qi = +i), k === "quest" && (oi = +i), go(k);
    }
    if (d.nseen != null) {
      const l = seen();
      return news().forEach((x) => l.add(x.k)), setSeen(l), look();
    }
    if (d.nall != null)
      return nall = !!d.nall, look();
    if (d.quiet) {
      const q = quiet(), i = q.indexOf(d.quiet);
      i < 0 ? q.push(d.quiet) : q.splice(i, 1);
      try {
        localStorage.setItem("quiet", JSON.stringify(q));
      } catch {
      }
      return look();
    }
    if (d.wd) {
      const i = hide.indexOf(d.wd);
      i < 0 ? hide.push(d.wd) : hide.splice(i, 1);
      try {
        localStorage.setItem("dashhide", JSON.stringify(hide));
      } catch {
      }
      look(), $(".wpick").open = !0;
      return;
    }
    if (d.hw)
      return heatw = d.hw, look();
    if (d.fopen)
      return fopen = fopen === d.fopen ? "" : d.fopen, look();
    if (d.fv) {
      const [k, key, ...v] = d.fv.split("|"), l = FQ(k).f[key] ||= [], x = v.join("|"), i = l.indexOf(x);
      return i < 0 ? l.push(x) : l.splice(i, 1), FQ(k).max = 60, look();
    }
    if (d.fclear)
      return FQ(d.fclear).f = {}, look();
    if (d.fsort) {
      const [k, key] = d.fsort.split("|"), x = FQ(k);
      return x.s = x.s === key ? "-" + key : x.s === "-" + key ? "" : key, look();
    }
    if (d.fmore)
      return FQ(d.fmore).max += 100, look();
    if (d.pt)
      return ptab = d.pt, look();
    if (d.rk)
      return rkind = d.rk, fopen = "", rkind === "log" && await logs(), look();
    if (d.fwr)
      return S.mode = d.fwr, go("report");
    if (d.replaw) {
      repPick = d.replaw;
      try {
        localStorage.setItem("replaw", repPick);
      } catch {
      }
      return look();
    }
    if (d.sv != null) {
      const n = $("#svn").value.trim();
      if (!n) return say("Type a name first.");
      const x = FQ(rkind);
      return S.sv.push({ n, k: rkind, q: x.q, s: x.s, f: JSON.parse(JSON.stringify(x.f)) }), stay(), say("Kept. Find it at the bottom of this page.");
    }
    if (d.svo) {
      const v = S.sv[d.svo];
      return rkind = D_.LISTS[v.k] ? v.k : "reqs", flt[rkind] = { q: v.q, s: v.s, f: JSON.parse(JSON.stringify(v.f)), max: 60 }, look(), scrollTo(0, 0);
    }
    if (d.svx)
      return S.sv.splice(+d.svx, 1), stay();
    if (d.tout) {
      const [k, how] = d.tout.split("|"), L = D_.LISTS[k], rows = hits(k);
      if (how === "pdf") {
        const x = FQ(k), was = x.max;
        x.max = 5e3, look();
        const r2 = await host.report("listpdf", JSON.stringify(S), { name: L.name });
        return x.max = was, look(), say(r2.ok ? r2.value ? "Report saved." : "" : why(r2));
      }
      const f = Object.entries(FQ(k).f).filter((x) => x[1].length).map(([key, v]) => `${L.filters.find((z) => z[0] === key)[1]}: ${v.join(", ")}`).join(". "), r = await host.table({ name: L.name, us: S.s.name, note: f, how, cols: L.cols.map((c) => c[0]), look: rows.map((x) => x.look || ""), rows: rows.map((x) => L.cols.map((c) => String(x[c[1]] ?? ""))) });
      return say(r.ok ? r.value ? "Report saved." : "" : why(r));
    }
    if (d.mk) {
      const m = MAILS[d.mk];
      return S.em.host = m[1], S.em.port = m[2], S.em.user = m[3], stay();
    }
    if (d.moff != null)
      return S.em = { host: "", port: 465, user: "", pass: "", from: "", name: "" }, stay(), say("Email sending is off.");
    if (d.mtest != null) {
      const to = $("#mt").value.trim();
      if (!to) return note(b, "Type your own email address first.");
      b.disabled = !0, b.textContent = "Sending";
      const r = await host.sendMail({ ...S.em, reply: S.rp }, { to, ...L_.test({ us: S.s.name || "your company" }) });
      return look(), note($("[data-mtest]"), r.ok ? `Sent to ${to}. Check your inbox, and your junk folder too.` : why(r));
    }
    if (d.psend != null) {
      if (T.pHeld(S.pl[pi])) return note(b, "First mark each comment from GRC Workbench as Done. Part of the Word file isn’t in this text.");
      const to = $("#apw").value.trim(), email = $("#ape").value.trim(), msg = $("#apt").value.trim(), P = S.pl[pi];
      if (!to) return note(b, "Choose who should approve it.");
      if (!P.n.trim()) return note(b, "Name the document first.");
      if (!P.fl.length && !P.w.trim()) return note(b, "Attach the document, or write where it is kept, so they can read it.");
      if (!me.name && !email) return note(b, "Type their email address, so they hear about it.");
      if (to.toLowerCase() === P.o.trim().toLowerCase() && armed !== "psend")
        return armed = "psend", note(b, "This person also owns the document. An auditor may question that. Press Send for approval again to go ahead.");
      b.disabled = !0;
      let m = null;
      return email && (m = await post(email, L_.policy({ us: S.s.name || "", p: P, to, by: me.name || S.s.lead, note: msg, inside: crew.some((u) => u.name === to) }), "", P.fl)), m && !m.ok ? (b.disabled = !1, note(b, why(m))) : (D_.ask(P, to, email, me.name || S.s.lead, msg, today()), stay(), say(m ? sent(m, to) : `${to} will see it in GRC Workbench.`));
    }
    if (d.premind != null) {
      const P = S.pl[pi], e2 = P.rv.email || "";
      if (!e2) return note(b, "There’s no email address on this request. Remind them in person, or cancel it and send it again.");
      const m = await post(e2, L_.policy({ us: S.s.name || "", p: P, to: P.rv.to, by: P.rv.by, note: P.rv.note, inside: crew.some((u) => u.name === P.rv.to) }), "", P.fl);
      return note(b, sent(m, P.rv.to));
    }
    if (d.pcancel != null)
      return S.pl[pi].rv = null, S.pl[pi].cm.pop(), stay();
    if (d.pok != null || d.pback != null) {
      const P = S.pl[pi], t = $("#pnote").value.trim(), ok = d.pok != null;
      return myTurn(P) ? !ok && !t ? (note(b, "Say what should change."), $("#pnote").focus()) : D_.decide(P, ok, me.name || P.rv.to, t, today()) ? stay() : note(b, "First mark each comment from GRC Workbench as Done. Part of the Word file isn’t in this text.") : void 0;
    }
    if (d.scroll) return $("#" + d.scroll).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    if (d.see || d.keep) {
      const [k, i, j] = (d.see || d.keep).split(":"), f = holder(k, i).fl[j], r = await (d.see ? host.view : host.saveFile)(f.id, f.n);
      return r.ok ? d.see && r.value === !1 ? note(b, "GRC Workbench can’t show this kind of file. Save a copy to open it.") : d.keep && r.value ? note(b, "Copy saved. It isn’t encrypted, so delete it when you’re done.") : void 0 : note(b, why(r));
    }
    if (d.att || d.attq != null || d.attnew != null) {
      const r = await host.attach();
      if (!r.ok) return note(b, why(r));
      if (!r.value.length) return;
      const fl = r.value, title = fl[0].n.replace(/\.\w+$/, "");
      if (d.att) holder(...d.att.split(":")).fl.push(...fl);
      else if (d.attq != null) {
        const q = `${at()}:${d.attq}`, x = S.ev.find((y) => y.q === q);
        x ? (x.fl.push(...fl), x.t.includes(at()) || x.t.push(at())) : S.ev.push({ id: AUD.id(), r: 12, n: title, w: "", d: today(), fl, q, t: [at()] });
      } else S.ev.push({ id: AUD.id(), r: 12, n: $("#evf [name=n]").value.trim() || title, w: "", d: today(), fl, q: "", t: [at()] });
      return stay();
    }
    if (d.fx) {
      if (armed !== d.fx) {
        armed = d.fx, b.textContent = "Press again to remove", b.classList.add("armed");
        return;
      }
      const [k, i, j] = d.fx.split(":");
      return await removing(() => holder(k, i).fl.splice(+j, 1)), stay();
    }
    if (b.id === "pon") {
      b.disabled = !0;
      const n = $("#an").value.trim().replace(/\s+/g, " "), r = await host.peopleOn(n, $("#ap").value, JSON.stringify(S));
      if (b.disabled = !1, !r.ok) return say(why(r));
      me = { role: "admin", name: r.value[0].name };
      try {
        localStorage.setItem("name", me.name);
      } catch {
      }
      return draw(), say("Separate logins are on. Add the other people below, then save a new backup.");
    }
    if (d.reset) {
      if (armed !== d.reset) {
        armed = d.reset, b.closest("td").innerHTML = `<label>New starting password<input id="rp" minlength="12" autocomplete="off"></label><label class="ckl"><input type="checkbox" id="rpk" checked> <span>Also change the keys, in case someone else knew the old password</span></label><button class="mini" data-reset="${d.reset}" style="margin-top:8px">Set it</button>`, $("#rp").focus();
        return;
      }
      const r = await host.resetPerson(d.reset, $("#rp").value, JSON.stringify(S), $("#rpk").checked);
      return r.ok && (armed = "", showPeople(r.value), logs()), say(r.ok ? "Done. They choose a new password when they next sign in, and 2FA is off until they turn it on again." : why(r));
    }
    if (d.out1) {
      if (armed !== d.out1) {
        armed = d.out1, b.textContent = "Press again to remove", b.classList.add("armed");
        return;
      }
      const r = await host.removePerson(d.out1, JSON.stringify(S));
      return r.ok && (armed = "", showPeople(r.value), logs()), say(r.ok ? "Removed. Take away their access to the folder too." : why(r));
    }
    if (d.nq) {
      const [k, t, i] = d.nq.split("|");
      if (S.mode = k, HE && fresh3(k)) return go("setup");
      go("controls", t), qk = +i, look();
      return;
    }
    if (d.qgo) return step(+d.qgo);
    if (d.qat != null) {
      const [t, i] = d.qat.split("|");
      go("controls", t || void 0), t && (qk = +i, look());
      return;
    }
    if (d.fwq)
      return S.mode = d.fwq, go("allq");
    if (d.rvx != null)
      return S.rv.never = !S.rv.never, dueopen = !0, duesay = "", stay();
    if (d.form) {
      const r = await host.blankForm(d.form, JSON.stringify(S));
      return note(b, r.ok ? r.value ? "Saved. Print it, or fill it in Word." : "Not saved." : why(r));
    }
    if (d.torest != null)
      return await lock(), gate(!0);
    if (d.logox != null)
      return S.lo = "", stay();
    if (d.alsoyes) {
      for (const x of d.alsoyes.split(" ")) {
        const [t, i] = x.split(":");
        S.c[t].a[+i] = "y";
      }
      return save(), go("home");
    }
    if (d.mapat) {
      S.mode = d.mapat;
      const y = scrollY;
      return draw(), scrollTo(0, y), save();
    }
    if (d.fw)
      return S.mode = d.fw, go(HE ? fresh3(d.fw) ? "setup" : "overview" : topics(S.mode).some((t) => st(t) !== "new") ? "overview" : "scope");
    if (d.v) return go(d.v);
    if (d.fill) return go("fill", d.fill);
    if (d.risk != null)
      return ri = +d.risk, go("risk");
    if (d.start)
      return S.rk.push(RISK.start(d.start)), ri = S.rk.length - 1, go("risk");
    if (d.new != null)
      return S.rk.push(RISK.empty()), ri = S.rk.length - 1, go("risk");
    if (d.jump) {
      const t = ALL.find((x) => x.id === d.jump);
      return S.mode = FW.modeFor(S, t), go("controls", d.jump);
    }
    if (d.re) {
      const w = `GRC Workbench, ${d.ep} page`;
      let x = S.ev.find((y) => y.n === d.en && y.w === w);
      x || (x = { id: AUD.id(), r: 12, n: d.en, w, d: today(), fl: [], q: "", t: [] }, S.ev.push(x));
      const i = x.t.indexOf(d.re);
      return i < 0 ? x.t.push(d.re) : x.t.splice(i, 1), x.t.length || S.ev.splice(S.ev.indexOf(x), 1), stay();
    }
    if (d.size) {
      const [l, i] = d.size.split(",").map(Number);
      return l === S.rm.l.length && i === S.rm.i.length ? void 0 : S.rk.some((r) => r.l || r.i) && pend !== d.size ? (pend = d.size, say(`This changes your matrix to ${l} by ${i} and moves ${S.rk.length === 1 ? "your risk" : `your ${S.rk.length} risks`} to the closest scores. Check them afterward. Press the same choice again to go ahead.`)) : (pend = null, RISK.resize(S, l, i), stay(), say(`Your matrix is now ${l} by ${i}.${S.rk.length ? " Look through your risks and check the scores." : ""}`));
    }
    if (d.task != null) {
      const on = ["tasks", "task"].includes(S.view), y = scrollY;
      ki = +d.task, go("task"), on && scrollTo(0, y);
      return;
    }
    if (d.knew != null)
      return S.tk.push({ ...T.kEmpty(), st: d.knew || "todo", o: "", c: today() }), ki = S.tk.length - 1, T.kSync(S.tk, today()), go("task");
    if (d.kadd != null) {
      const x = $("#note").value.trim();
      x && (S.tk[ki].m.push({ on: today(), t: x, who: me.name }), stay());
      return;
    }
    if (d.pull) {
      const add = T.kPlan(S.tk, gapTasks(S, d.pull === "mode" ? S.mode : "").filter((x) => !d.pull.startsWith("q:") || x.k === d.pull.slice(2)), (id) => {
        const t = ALL.find((x) => x.id === id), g = (x) => lang === "fr" && FRENCH.french(x) || x;
        return { pack: t.pack, epic: lang === "fr" ? `Combler les écarts : ${g(PACKS[t.pack])}` : `Close the gaps in ${PACKS[t.pack]}`, story: g(t.title) };
      }, today());
      return stay(), say(add ? `${add} ${add === 1 ? "task" : "tasks"} added to the task center.` : "Every gap is already in the task center.");
    }
    if (d.tv)
      return tf.v = d.tv, stay();
    if (d.kgo) {
      const id = d.kgo.split(":")[0], t = ALL.find((x) => x.id === id);
      return S.mode = FW.modeFor(S, t), go("controls", id);
    }
    if (d.date) {
      const [k, i] = d.date.split(":");
      return k === "vendor" && (vi = +i), k === "policy" && (pi = +i), k === "risk" && (ri = +i), k === "task" && (ki = +i), k === "cert" && (ci = +i), k === "guest" && (gi = +i), MO.at(k, +i), DK.at(k, +i), SF && SF.at(k, +i), k === "ssp" && !L2.is2(S.mode) && (S.mode = ["us2", "ca2"].find((x) => D_.started(S).includes(x)) || "us2"), k === "policy" && MO.fresh(), k === "audit" && (ui = +i, opened = ""), k === "quest" && (oi = +i), go(k);
    }
    if (d.vendor != null)
      return vi = +d.vendor, go("vendor");
    if (d.vnew != null)
      return S.vd.push(T.vEmpty()), vi = S.vd.length - 1, go("vendor");
    if (d.policy != null)
      return pi = +d.policy, MO.fresh(), go("policy");
    if (d.pnew != null)
      return S.pl.push(d.pnew ? T.pStart(d.pnew) : T.pEmpty()), pi = S.pl.length - 1, MO.fresh(), go("policy");
    const vv = S.vd[vi], pp = S.pl[pi], flip = (o, k, x) => {
      o[k] === x ? delete o[k] : o[k] = x;
    };
    if (d.vr)
      return flip(vv.r, d.vr, d.x), T.vDate(vv), stay();
    if (d.va)
      return flip(vv.a, d.va, d.x), stay();
    if (d.vc) {
      const i = vv.c.indexOf(d.vc);
      return i < 0 ? vv.c.push(d.vc) : vv.c.splice(i, 1), stay();
    }
    if (d.vd)
      return vv.d = vv.d === d.vd ? "" : d.vd, vv.d && !vv.on && (vv.on = today()), T.vDate(vv), stay();
    if (d.vagain != null) {
      if (armed !== "vagain") {
        armed = "vagain", b.textContent = "Press again to start";
        return;
      }
      return T.vAgain(vv), go("vendor");
    }
    if (d.fmt) {
      qfmt = d.fmt, b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      return;
    }
    if (d.vlink) {
      const to = $("#rp").value.trim(), good1 = /^[^\s@<>"',;:?&]+@[^\s@<>"',;:?&]+\.[^\s@<>"',;:?&]+$/;
      if (!good1.test(to))
        return say("Type the email address the answers should come back to."), $("#rp").focus();
      const by = d.vlink;
      if (by !== "copy" && !good1.test(vv.em)) return say(MSG.BAD_EMAIL);
      if (!S.fm && !EDITION.formLive) return say("The page vendors answer on isn’t online yet, so a link wouldn’t work. Save the questions as a Word, Excel or PDF file and send that instead.");
      const r = await host.vendorLink(S.fm, vv.lk, { us: S.s.name || "us", vendor: vv.n || "Vendor", service: vv.s, to, who: vv.u, own: vv.qx, ids: T.vQuestions(vv).map((q) => q[0]) });
      if (!r.ok) return say(why(r));
      if (by !== "copy" && !mailOn() && r.value.url.length > 1400) return say("These questions are too long for your own email program. Copy the link instead, or save them as a file.");
      if (vv.lk || (vv.lk = { ...r.value.lk, on: today() }), S.rp = to, !await flush()) return say("The link can’t be sent until your record is saved. The folder can’t be reached right now.");
      if (by === "copy") {
        const c = await host.copy(r.value.url);
        return c.ok && (vv.sent = today()), stay(), say(c.ok ? "Link copied. Paste it into an email to the vendor." : why(c));
      }
      const l = L_[by === "nudge" ? "nudge" : "vendor"]({ us: S.s.name || "us", v: vv, n: T.vQuestions(vv).length, who: vv.u || S.s.lead, note: $("#vnote")?.value.trim() });
      b.disabled = !0, say(mailOn() ? "Sending." : "");
      const m = await post(vv.em, l, r.value.url);
      return b.disabled = !1, m.ok && (vv.sent = today(), stay()), say(sent(m, vv.em));
    }
    const takeReply = (r) => {
      if (!r.ok) return say(why(r));
      if (!r.value) return;
      const ids = T.vQuestions(vv).map((x) => x[0]).filter((k) => r.value[k]);
      if (!ids.length) return say("No answers were found. Check that it’s the reply to the questions you sent.");
      ids.forEach((k) => {
        vv.t[k] = r.value[k];
      }), vv.back = today(), stay(), say(`${ids.length} ${ids.length === 1 ? "answer" : "answers"} added${r.value.$by ? `, from ${r.value.$by}` : ""}. Read each one and choose Good, Some concern or Not OK.`);
    };
    if (d.vpaste != null) return takeReply(await host.readReply($("#vpaste").value, vv.lk, vv.qx));
    if (d.vback != null) return takeReply(await host.reply(vv.lk, vv.qx));
    if (d.now) {
      const x = S.ev[d.now];
      return x.d = today(), S.tk.forEach((k) => {
        k.k.startsWith(`ev:${x.id}:`) && k.st !== "done" && T.kMove(k, "done", today());
      }), again();
    }
    if (d.unew != null)
      return S.au.push(AUD.aEmpty()), ui = S.au.length - 1, opened = "", go("audit");
    if (d.audit != null)
      return ui = +d.audit, opened = "", go("audit");
    const uu = S.au[ui], more = (l) => (uu.rq.push(...l), stay(), say(l.length ? `${l.length} ${l.length === 1 ? "request" : "requests"} added.` : "No requests were found."));
    if (d.uadd != null) {
      const rows = IMPORT.paste($("#ulist").value);
      return rows.some((x) => x.length > 1) ? (impOpen("", [{ name: "", rows }]), go("import")) : more(AUD.lines($("#ulist").value));
    }
    if (d.ufile != null) {
      const r = await host.tables();
      if (!r.ok) return say(why(r));
      r.value && (impOpen(r.value.name, r.value.sheets), go("import"));
      return;
    }
    if (d.ust) {
      const r = uu.rq[d.ust];
      return (d.x === "ready" || d.x === "sent") && !r.ev.length && !r.fl.length ? (opened = r.id, note(b, "Attach a file or link evidence first.")) : (r.st = d.x, opened = r.id, stay());
    }
    if (d.uunl) {
      const [i, k] = d.uunl.split(":");
      return uu.rq[i].ev = uu.rq[i].ev.filter((x) => x !== k), opened = uu.rq[i].id, stay();
    }
    if (d.udel) {
      if (armed !== "ud" + d.udel) {
        armed = "ud" + d.udel, b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      return await removing(() => uu.rq.splice(+d.udel, 1)), stay();
    }
    if (d.uready != null) {
      const l = uu.rq.filter((r) => r.st === "ready");
      return l.forEach((r) => {
        r.st = "sent";
      }), stay(), say(l.length ? `${l.length} marked as sent.` : "Nothing is marked ready to send yet.");
    }
    if (d.upack != null) {
      const r = await host.auditPack(uu.id, JSON.stringify(S));
      return say(r.ok ? r.value ? `Package saved.${uu.rq.some((x) => x.st === "open" || x.st === "back") ? " Some requests aren’t ready yet. The index shows which." : ""}` : "" : why(r));
    }
    if (d.udone != null)
      return uu.done = !uu.done, stay();
    if (d.unext != null)
      return S.au.push(AUD.again(uu)), ui = S.au.length - 1, opened = "", go("audit");
    if (d.ux != null) {
      if (armed !== "ux") {
        armed = "ux", b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      return await removing(() => S.au.splice(ui, 1)), go("audits");
    }
    if (d.ans != null)
      return qi = +d.ans, go("answer");
    if (d.qnew != null)
      return S.qa.push(d.qnew === "" ? AUD.qEmpty() : AUD.common(+d.qnew)), qi = S.qa.length - 1, go("answer");
    if (d.qall != null)
      return AUD.COMMON.forEach((c, n) => {
        S.qa.some((q) => q.q === c[0]) || S.qa.push(AUD.common(n));
      }), stay();
    if (d.qcopy != null) {
      const c = await host.copy(S.qa[qi].a);
      return say(c.ok ? "Copied." : why(c));
    }
    if (d.qx != null) {
      if (armed !== "qx") {
        armed = "qx", b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      const k = S.qa[qi].id;
      return S.qa.splice(qi, 1), S.qs.forEach((n) => n.it.forEach((x) => {
        x.k === k && (x.k = "");
      })), go("answers");
    }
    if (d.quest != null)
      return oi = +d.quest, go("quest");
    if (d.nnew != null)
      return S.qs.push(AUD.nEmpty()), oi = S.qs.length - 1, go("quest");
    const nn = S.qs[oi], asks = (l) => {
      nn.it.push(...l.map(AUD.item));
      const c = AUD.suggest(nn, S.qa, today());
      stay(), say(l.length ? `${l.length} ${l.length === 1 ? "question" : "questions"} added. ${c} matched your answer book.` : "No questions were found.");
    };
    if (d.nadd != null) return asks(AUD.ask($("#nlist").value));
    if (d.nfile != null) {
      const r = await host.lines("questions");
      return r.ok ? r.value && asks(AUD.ask(r.value.join(`
`))) : say(why(r));
    }
    if (d.nfill != null) {
      const c = AUD.suggest(nn, S.qa, today());
      return stay(), say(c ? `${c} ${c === 1 ? "answer" : "answers"} filled in. Check each one.` : "No more close matches were found.");
    }
    if (d.nok) {
      const x = nn.it[d.nok];
      return x.a.trim() ? (x.ok = !x.ok, stay()) : note(b, "Write an answer first.");
    }
    if (d.nx)
      return nn.it.splice(+d.nx, 1), stay();
    if (d.nuse) {
      const [i, k] = d.nuse.split(":"), q = S.qa.find((y) => y.id === k);
      return Object.assign(nn.it[i], { a: q.a, k, ok: !1 }), stay();
    }
    if (d.nkeep) {
      const x = nn.it[d.nkeep], q = { ...AUD.qEmpty(x.q), a: x.a };
      return S.qa.push(q), x.k = q.id, stay(), say("Saved to your answer book as a draft. Have someone approve it.");
    }
    if (d.nsent != null) {
      const n = nn.it.filter((x) => !x.ok).length;
      return n && armed !== "ns" ? (armed = "ns", say(`${n} ${n === 1 ? "answer hasn’t" : "answers haven’t"} been checked. Press again to mark it as sent anyway.`)) : (nn.sent = today(), stay());
    }
    if (d.nout != null) {
      const r = await host.questOut(nn.id, JSON.stringify(S));
      return say(r.ok ? r.value ? "Saved. Unchecked answers are marked, so finish those before you send it." : "" : why(r));
    }
    if (d.ndel != null) {
      if (armed !== "nd") {
        armed = "nd", b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      return S.qs.splice(oi, 1), go("quests");
    }
    if (b.id === "saveform") {
      const r = await host.saveForm();
      return say(r.ok ? r.value ? "Form page saved. Put it on your own website, then enter its address here." : "" : why(r));
    }
    if (d.vend != null)
      return vv.ended = !vv.ended, stay();
    if (d.vask) {
      const mail = d.vask === "mail";
      if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vv.em)) return say(MSG.BAD_EMAIL);
      const r = await host.report("ask", JSON.stringify(S), { i: vi, fmt: qfmt });
      if (!r.ok || !r.value) return say(r.ok ? "" : why(r));
      if (busy || (vv.sent = today()), mail) {
        const l = L_.file({ us: S.s.name || "us", v: vv, n: T.vQuestions(vv).length, who: vv.u || S.s.lead }), m = await host.mail(vv.em, l.subject, l.text);
        return stay(), say(m.ok ? "Your email program has a message ready. Attach the file you just saved, then send it." : m.error === "BAD_EMAIL" ? why(m) : "The file is saved, but no email program opened. Email it to them yourself.");
      }
      return stay(), say("Saved. Send it to the vendor when you’re ready.");
    }
    if (d.vrisk != null)
      return S.rk.push({ ...RISK.empty(), n: `Something goes wrong at ${vv.n || "a vendor"}`, w: T.concerns(vv).map((x) => x[2]).join(`
`) || "They hold our information or reach our systems", x: vv.i ? `They hold: ${vv.i}` : "", p: vv.cond, o: vv.u, t: ["external", "n_sc", "i_supplier"] }), ri = S.rk.length - 1, go("risk");
    if (d.vx != null) {
      if (armed !== "vx") {
        armed = "vx", b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      return await removing(() => S.vd.splice(vi, 1)), go("vendors");
    }
    if (d.ack)
      return pp.ack[d.ack] ? delete pp.ack[d.ack] : pp.ack[d.ack] = today(), stay();
    if (d.skip) {
      pp.skip = pp.skip || [];
      const i = pp.skip.indexOf(d.skip);
      return i < 0 ? (pp.skip.push(d.skip), delete pp.ack[d.skip]) : pp.skip.splice(i, 1), stay();
    }
    if (d.pver != null)
      return armed !== "pver" ? (armed = "pver", say("This starts a new version. It needs approval again, and everyone confirms again. Press again to go ahead.")) : (T.pNext(pp, S.pp), MO.fresh(), stay());
    if (d.px != null) {
      if (armed !== "px") {
        armed = "px", b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      return await removing(() => S.pl.splice(pi, 1)), go("policies");
    }
    if (d.pdoc) {
      const t = (area === "fw" ? topics(S.mode) : []).concat(ALL).find((x) => x.tpl === d.pdoc);
      return S.mode = FW.modeFor(S, t), go("fill", t.id);
    }
    if (d.pcopy != null) {
      const n = $("#mail"), g = getSelection(), R = document.createRange();
      R.selectNodeContents(n), g.removeAllRanges(), g.addRange(R), say(document.execCommand("copy") ? "Copied. Paste it into an email to your staff." : "Press Command or Control and C to copy it.");
      return;
    }
    if (d.addp != null) {
      const n = T.peopleClean([...S.pp, ...$("#names").value.split(/\n|;/)]), k = n.length - S.pp.length;
      return S.pp = n, stay(), say(k ? `${k} ${k === 1 ? "person" : "people"} added.` : "No new names found.");
    }
    if (d.delp) {
      if (armed !== "p" + d.delp) {
        armed = "p" + d.delp, b.textContent = "Remove?";
        return;
      }
      return S.pp = S.pp.filter((x) => x !== d.delp), S.pl.forEach((p) => {
        delete p.ack[d.delp], p.skip && (p.skip = p.skip.filter((x) => x !== d.delp));
      }), stay();
    }
    const rr = S.rk[ri];
    if (d.rs) {
      const n = +d.n;
      return rr[d.rs] = rr[d.rs] === n ? 0 : n, stay();
    }
    if (d.rd)
      return rr.d = rr.d === d.rd ? "" : d.rd, stay();
    if (d.rdone != null)
      return rr.done = !rr.done, stay();
    if (d.rx != null) {
      if (armed !== "rx") {
        armed = "rx", b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      return S.rk.splice(ri, 1), go("risks");
    }
    if (d.pickown) {
      const w = b.nextElementSibling;
      return b.hidden = !0, w.hidden = !1, w.firstElementChild.focus();
    }
    if (d.ownadd) return ownAdd(b.previousElementSibling);
    if (d.pick) {
      const x = $("#" + d.pick), l = x.value.split(`
`).filter((y) => y.trim());
      return l.includes(d.x) || (x.value = [...l, d.x].join(`
`), x.dispatchEvent(new Event("input", { bubbles: !0 }))), x.focus();
    }
    if (b.id === "copy") {
      const g = getSelection(), n = document.createRange();
      n.selectNodeContents($("#draft")), g.removeAllRanges(), g.addRange(n), say(document.execCommand("copy") ? "Copied." : "Press Command or Control and C to copy it.");
      return;
    }
    if (d.ln) {
      const x = S.ev[d.ln].t, i = x.indexOf(d.id);
      return i < 0 ? x.push(d.id) : x.splice(i, 1), again();
    }
    if (d.un)
      return S.ev[d.un].t = S.ev[d.un].t.filter((x) => x !== at()), again();
    if (d.rm) {
      if (armed !== "rm" + d.rm) {
        armed = "rm" + d.rm, b.textContent = "Press again to delete", b.classList.add("armed");
        return;
      }
      return await removing(() => S.ev.splice(d.rm, 1)), again();
    }
    if (d.t) return go("controls", d.t);
    if (d.qg != null) {
      const c = S.c[at()], i = +d.qg, key = `${at()}:${i}`, on = c.g[i] === d.x ? "" : d.x;
      return c.g[i] = on, c.a[i] = on === "n" ? "x" : "", on === "n" ? c.w[i] = GUIDES.GATE[key][2] : c.w[i] === GUIDES.GATE[key][2] && (c.w[i] = ""), stay(), tick();
    }
    if (d.q != null) {
      const a = S.c[at()].a;
      a[d.q] = a[d.q] === d.a ? "" : d.a, b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", a[d.q] === x.dataset.a));
      const q = b.closest(".q,.q1");
      return q.dataset.s = a[d.q], !ONE && "pn".includes(a[d.q] || "-") && (q.querySelector("details").open = !0), a[d.q] === "x" && q.querySelector(".wy textarea")?.focus(), tick();
    }
    if (b.id === "lock" || b.id === "again") return lock();
    if (b.id === "mfago") {
      const r = await host.mfaStart();
      if (!r.ok) return say(why(r));
      const q = r.value.qr;
      $("#mfa").innerHTML = `<h3>Set up 2FA</h3><p class="dim" style="margin:6px 0 18px">Scan this with an authenticator app, then type the code it shows.${me.name ? "" : " If other people share this record, each of them needs to scan it now."}</p><svg class="qr" viewBox="-4 -4 45 45" shape-rendering="crispEdges" role="img" aria-label="Setup code for an authenticator app"><rect x="-4" y="-4" width="45" height="45" fill="#fff"/><path fill="#000" d="${q.map((row2, y) => [...row2].map((c, x) => c === "1" ? `M${x} ${y}h1v1h-1z` : "").join("")).join("")}"/></svg><p class="sm" style="margin:14px 0">Can’t scan it? Type this key: <b id="key" style="overflow-wrap:anywhere">${r.value.secret.replace(/(.{4})(?=.)/g, "$1 ")}</b></p><div class="two" style="margin-bottom:16px"><label>Six-digit code<input id="onc" inputmode="numeric" autocomplete="off"></label></div><div class="row"><button class="go" id="mfayes">Confirm</button><button data-v="account">Cancel</button></div>`;
      return;
    }
    if (b.id === "mfayes") {
      const r = await host.mfaOn($("#onc").value, JSON.stringify(S));
      if (!r.ok) return say(why(r));
      mfa = !0, say("2FA is on."), $("#mfa").innerHTML = `<h3>Save your recovery codes</h3><p class="dim" style="margin:6px 0 18px">If you lose your phone, each code works once. Write them down or print them, and keep them away from this computer. They won’t be shown again.</p><ul class="codes">${r.value.map((c) => `<li>${c}</li>`).join("")}</ul><button class="go" data-v="account">I’ve saved them</button>`;
      return;
    }
    if (b.id === "mfaoff") {
      const r = await host.mfaOff($("#offp").value, JSON.stringify(S));
      return r.ok && (mfa = !1, draw()), say(r.ok ? "2FA is off." : why(r));
    }
    if (d.out) {
      const r = await host.report(d.out, JSON.stringify(S), ONE ? { laws: repLaws() } : void 0);
      return say(r.ok ? r.value ? "Report saved." : "" : why(r));
    }
    if (d.doc) {
      const r = await host.template(d.doc, JSON.stringify(S), !!d.g);
      say(r.ok ? r.value ? "Saved. Open it in Word, finish anything in square brackets, then ask a leader to approve it." : "" : why(r)), r.value && $("#msg").scrollIntoView({ block: "center" });
      return;
    }
    if (b.id === "move" || b.id === "home") {
      if (!await flush()) return say("Save your changes first. The folder can’t be reached right now.");
      const r = await host.move(b.id === "home");
      return r.ok && r.value && await place(), say(r.ok ? r.value ? "Record moved. The old copy was renamed and kept." : "" : why(r));
    }
    if (b.id === "backup") {
      await flush();
      const r = await host.backup();
      return say(r.ok ? r.value ? "Backup saved." : "" : why(r));
    }
    if (b.id === "clear")
      return armed !== "clear" ? (armed = "clear", say("This erases every answer. Save a backup first, then press again to confirm.")) : (await removing(() => {
        S = blank();
      }), go("home"));
    if (b.id === "chg") {
      if ($("#n1").value !== $("#n2").value) return say("The two new passwords don’t match.");
      b.disabled = !0, await flush();
      const r = await host.changePassword($("#o1").value, $("#n1").value);
      b.disabled = !1, r.ok && ["#o1", "#n1", "#n2"].forEach((x) => {
        $(x).value = "";
      }), say(r.ok ? "Password changed. Save a new backup now." : why(r));
    }
  }), document.addEventListener("input", (e) => {
    const q = e.target.dataset;
    if (S && e.target.id === "find") return find(e.target.value);
    if (S && e.target.id === "kqi") {
      const r = kRead(), w = [r.o && `<span class="chip2" translate="no">${E(r.o)}</span>`, r.u && `<span class="chip2">Due ${r.u}</span>`, r.p && `<span class="chip2">${T.PRI[r.p]}</span>`, r.pa && `<span class="chip2" translate="no">${E(S.tk.find((k2) => k2.id === r.pa).n)}</span>`].filter(Boolean);
      $("#kqp").innerHTML = w.length ? w.join("") : KQH;
      return;
    }
    if (S && q.fq) {
      FQ(q.fq).q = e.target.value;
      const at2 = e.target.selectionStart;
      look();
      const n = $(`[data-fq=${q.fq}]`);
      n && (n.focus(), n.setSelectionRange(at2, at2));
      return;
    }
    if (S && e.target.id === "vnote") {
      $("#vprev").textContent = vendorLetter(S.vd[vi], e.target.value.trim());
      return;
    }
    if (S && e.target.id === "qs") {
      qs = e.target.value;
      const at2 = e.target.selectionStart;
      draw();
      const n = $("#qs");
      n && (n.focus(), n.setSelectionRange(at2, at2));
      return;
    }
    if (S && !busy) {
      if (newerIn(q, e.target.value, e.target)) return save();
      if (q.usn != null)
        return S.s.name = e.target.value, save();
      if (q.wy) {
        S.c[at()].w[q.wy] = e.target.value, tick();
        return;
      }
      if (q.vk) {
        const v = S.vd[vi];
        if (v[q.vk] = e.target.value, q.vk === "nx" && (v.auto = !e.target.value), q.vk === "on") {
          T.vDate(v);
          const nx = $("[data-vk=nx]");
          nx && (nx.value = v.nx);
        }
        return $("#rn").innerHTML = todoBox(T.vNeeds(v, today()), v.ended ? "No longer used." : "Up to date."), q.vk === "n" && ($("#rt").textContent = v.n || "New vendor"), save();
      }
      if (q.uk) {
        const a2 = S.au[ui];
        return a2[q.uk] = e.target.value, q.uk === "n" && ($("#rt").textContent = a2.n || "New audit"), save();
      }
      if (q.uq) {
        const [i2, k2] = q.uq.split(":");
        return S.au[ui].rq[i2][k2] = e.target.value, save();
      }
      if (q.qk) {
        const x = S.qa[qi];
        if (x[q.qk] = q.qk === "r" ? +e.target.value : e.target.value, q.qk === "a" && x.by) {
          x.by = "", x.on = "";
          for (const k2 of ["by", "on"]) $(`[data-qk=${k2}]`).value = "";
        }
        return $("#rn").innerHTML = ansBox(x), q.qk === "q" && ($("#rt").textContent = x.q || "New question"), save();
      }
      if (q.nk)
        return S.qs[oi][q.nk] = e.target.value, q.nk === "n" && ($("#rt").textContent = e.target.value || "New customer"), save();
      if (q.nt) {
        const x = S.qs[oi].it[q.nt];
        x.a = e.target.value, x.ok = !1;
        const b = e.target.closest(".ni");
        b.dataset.ok = "false";
        const k2 = b.querySelector("[data-nok]");
        return k2.setAttribute("aria-pressed", "false"), (k2.textContent === "Checked" || k2.textContent === "Vérifiée") && (k2.textContent = "Mark as checked"), save();
      }
      if (e.target.id === "fm") {
        const v = e.target.value.trim();
        return !v || /^https:\/\/[^\s"'<>#?]{3,200}$/.test(v) ? (S.fm = v, say(""), save()) : say("Use an address that starts with https:// and has no # or ? in it.");
      }
      if (q.em)
        return S.em[q.em] = q.em === "port" ? parseInt(e.target.value, 10) || 465 : e.target.value.trim(), save();
      if (e.target.id === "rp")
        return S.rp = e.target.value.trim().slice(0, 200), save();
      if (q.kk && e.target.tagName !== "SELECT")
        return S.tk[ki][q.kk] = e.target.value, q.kk === "n" && ($("#rt").textContent = e.target.value || "New task"), q.kk === "n" && grow(e.target), save();
      if (q.vt)
        return S.vd[vi].t[q.vt] = e.target.value, save();
      if (q.pk) {
        const p = S.pl[pi];
        return p[q.pk] = e.target.value, $("#rn").innerHTML = todoBox(T.pNeeds(p, S.pp, today()), "Up to date."), q.pk === "n" && ($("#rt").textContent = p.n || "New document"), save();
      }
      if (q.ms) {
        const [a2, i2, j] = q.ms.split(",");
        return S.rm[a2][i2][j] = e.target.value, save();
      }
      if (q.ra)
        return S.ra[q.ra] = e.target.value, save();
    }
    const rk = e.target.dataset.r;
    if (S && rk && !busy) {
      const r = S.rk[ri];
      return r[rk] = e.target.value, $("#rn").innerHTML = need(r), rk === "n" && ($("#rt").textContent = r.n || "New risk"), save();
    }
    const fk = e.target.dataset.f;
    if (S && fk && !busy)
      return S.f[fk] = e.target.value, document.querySelectorAll(".slot").forEach((x) => {
        x.dataset.f === fk && (x !== e.target && (x.value = e.target.value), x.style.width = Math.max(6, (x.value || x.placeholder).length + 3) + "ch");
      }), save();
    const k = e.target.dataset.k;
    if (!S || !k || busy) return;
    const i = k.lastIndexOf("."), a = k.slice(0, i), f = k.slice(i + 1);
    (a === "s" ? S.s : a === "d" ? S.d[pack(S.mode)] : S.c[a === "c" ? at() : a])[f] = e.target.value;
    const dr = $("#draft");
    dr && (dr.textContent = draft(S, S.mode)), tick();
  });
  const readLogo = (f) => new Promise((done) => {
    const rd = new FileReader();
    rd.onerror = () => done(""), rd.onload = () => {
      const im = new Image();
      im.onerror = () => done(""), im.onload = () => {
        const k = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.width * k)), c.height = Math.max(1, Math.round(im.height * k)), c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        const u = c.toDataURL("image/png");
        done(u.length < 9e5 ? u : "");
      }, im.src = rd.result;
    }, rd.readAsDataURL(f);
  });
  document.addEventListener("change", async (e) => {
    if (!S) return;
    if (!busy && e.target.id === "logof") {
      const f = e.target.files[0];
      if (!f) return;
      const u = await readLogo(f);
      return u ? (S.lo = u, stay()) : say("Choose a PNG or JPEG picture.");
    }
    if (!busy && (e.target.dataset.rvl != null || e.target.dataset.rvn != null)) {
      if (e.target.value && e.target.value < "1990") return;
      duesay = e.target.dataset.rvl != null ? RV.setLast(S, e.target.value, today()) : RV.setNext(S, e.target.value), dueopen = !0, stay();
      return;
    }
    if (DK.pick(e) || MO.pick(e) || newerPick(e)) return;
    if (e.target.dataset.fs)
      return FQ(e.target.dataset.fs).s = e.target.value, look();
    if (e.target.id === "rg" && !busy)
      return S.rk[ri].g = e.target.value, save();
    if (e.target.dataset.role && !busy) {
      const r = await host.setRole(e.target.dataset.role, e.target.value, JSON.stringify(S));
      say(r.ok ? "Access changed." : why(r)), r.ok ? (showPeople(r.value), logs()) : people();
      return;
    }
    if (e.target.dataset.tf)
      return tf[e.target.dataset.tf] = e.target.value, stay();
    if (e.target.id === "pick" && go("controls", e.target.value), busy) return;
    {
      const q = e.target.dataset;
      if (q.renew)
        return S.ev[q.renew].r = +e.target.value, again();
      if (q.ulink && e.target.value) {
        const r = S.au[ui].rq[q.ulink];
        return r.ev.push(e.target.value), opened = r.id, stay();
      }
      if (e.target.id === "ufw" && e.target.value) {
        const m2 = e.target.value, l = topics(m2).map((t) => ({ ...AUD.rEmpty(`${t.title}: ${t.ev[0].toLowerCase() + t.ev.slice(1)}`), ref: code(t, m2), lk: [`${m2}:${t.id}`], g: t.group, o: S.c[t.id].o, ev: S.ev.filter((x) => x.t.includes(t.id)).map((x) => x.id) }));
        return S.au[ui].rq.push(...l), stay(), say(`${l.length} requests added, with the evidence you already have.`);
      }
      if ((q.uq || q.uk && q.uk === "u") && (q.uq && (opened = S.au[ui].rq[q.uq.split(":")[0]].id), e.target.type === "date"))
        return stay();
    }
    if (e.target.id === "limit")
      return S.rl = +e.target.value, S.rd > S.rl && (S.rd = S.rl), stay();
    if (e.target.id === "pg")
      return S.pl[pi].g = e.target.value, save();
    if (e.target.id === "prov")
      return S.d.hca.prov = e.target.value, stay();
    if (e.target.dataset.tst)
      return kDo(S.tk[e.target.dataset.tst], e.target.value), stay();
    if (e.target.dataset.kk === "p" || e.target.dataset.kk === "st") {
      const k = S.tk[ki];
      return e.target.dataset.kk === "p" ? k.p = e.target.value : kDo(k, e.target.value), stay();
    }
    if (e.target.id === "medium")
      return S.rd = Math.min(+e.target.value, S.rl), stay();
    if (e.target.dataset.pk && ["on", "nx"].includes(e.target.dataset.pk) || e.target.dataset.ms) return stay();
    const m = e.target.dataset.more;
    m && e.target.value && (S.ev[m].t.push(e.target.value), again()), e.target.id === "evl" && e.target.value && (S.ev[e.target.value].t.push(at()), again());
  }), document.addEventListener("toggle", (e) => {
    e.target.dataset?.rq && e.target.open && (opened = e.target.dataset.rq);
  }, !0);
  const tip = $("#tip");
  document.addEventListener("pointermove", (e) => {
    const t = e.target.closest?.("[data-tip]");
    if (!t) {
      tip.hidden = !0;
      return;
    }
    tip.dataset.t !== t.dataset.tip && (tip.dataset.t = t.dataset.tip, tip.textContent = lang === "fr" && FRENCH.french(t.dataset.tip) || t.dataset.tip), tip.hidden = !1, tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 10) + "px", tip.style.top = Math.max(e.clientY - tip.offsetHeight - 12, 8) + "px";
  }), document.addEventListener("pointerdown", (e) => {
    e.target.closest("#more,#moremenu") || menuOff(), S && !e.target.closest("#findbox,#sch") && seek(!1), fopen && S && !e.target.closest(".fbw") && (fopen = "", document.querySelector(".fpan")?.remove());
  });
  const ownAdd = (n) => {
    const v = n.value.replace(/\s+/g, " ").trim(), x = $("#" + n.dataset.ownin), l = x.value.split(`
`).filter((y) => y.trim());
    n.focus(), v && (n.value = "", !l.some((y) => y.trim().toLowerCase() === v.toLowerCase()) && (x.value = [...l, v].join(`
`), x.dispatchEvent(new Event("input", { bubbles: !0 }))));
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset?.ownin && !e.isComposing)
      return e.preventDefault(), ownAdd(e.target);
    if (e.key === "Escape") {
      const shown2 = !$("#moremenu").hidden || !$("#findbox").hidden;
      if (menuOff(!0), $("#findbox").hidden || seek(!1, !0), shown2) return;
      if (S?.view === "task") {
        const y = scrollY;
        return go("tasks"), scrollTo(0, y);
      }
    }
    if (e.key === "Enter" && e.target.id === "kqi")
      return e.preventDefault(), $("[data-kq]").click();
    if (e.key === "Enter" && e.target.classList?.contains("kn") && (e.preventDefault(), e.target.blur()), e.key === "Enter" && ["kidn", "ckn", "trp"].includes(e.target.id))
      return e.preventDefault(), e.target.nextElementSibling.click();
    if (e.key === "n" && !e.metaKey && !e.ctrlKey && !e.altKey && S?.view === "tasks" && !e.target.closest("input,textarea,select") && (e.preventDefault(), $("#kqi").focus()), (e.metaKey || e.ctrlKey) && e.key === "k" && S && (e.preventDefault(), seek(!0)), $("#more").contains(e.target) || $("#moremenu").contains(e.target)) {
      const l = [...$("#moremenu").querySelectorAll("button")], k = l.indexOf(document.activeElement), to = { ArrowDown: k + 1, ArrowUp: k < 0 ? l.length - 1 : k - 1, Home: 0, End: l.length - 1 }[e.key];
      to !== void 0 && (e.preventDefault(), $("#moremenu").hidden && menu(!0), l[(to + l.length) % l.length].focus());
    }
    e.key === "Enter" && e.target.id === "find" && $("#found button")?.click();
  });
  const menuOff = (back) => {
    $("#moremenu").hidden || menu(!1, back);
  };
  let drag = null;
  document.addEventListener("dragstart", (e) => {
    const c = e.target.closest?.("[data-drag]");
    c && !busy && (drag = c.dataset.drag, e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", drag));
  }), document.addEventListener("dragover", (e) => {
    const l = e.target.closest?.("[data-lane]");
    l && drag != null && (e.preventDefault(), document.querySelectorAll(".lane").forEach((x) => x.classList.toggle("over", x === l)));
  }), document.addEventListener("drop", (e) => {
    const l = e.target.closest?.("[data-lane]");
    if (e.preventDefault(), l && drag != null && S && !busy) {
      const k = S.tk[drag], [w, v] = l.dataset.lane.split("|");
      drag = null, v === void 0 ? kDo(k, w) : (snap(), w === "o" && (k.o = v), w === "p" && (k.p = v), w === "ep" && (T.epicOf(S.tk, k) || { id: "" }).id !== v && (k.pa = v), toast("Moved.", !0)), stay();
    }
  }), document.addEventListener("dragend", () => {
    drag = null, document.querySelectorAll(".lane").forEach((x) => x.classList.remove("over"));
  });
  const MO = MORE({ $, E, T, F: FW, D_, host, today, stay, look, go, say, note, why, save, press2, todoBox, attachBox, fbar, table, hits, rowsOf, post, sent, removing, folk, toast, proveBox, myTurn, ic, approval, flush, V, openReview: (i) => {
    DK.at("review", i), go("review");
  }, openTask: (id) => {
    ki = S.tk.findIndex((k) => k.id === id), go("task");
  }, get S() {
    return S;
  }, get pi() {
    return pi;
  }, get me() {
    return me;
  }, get busy() {
    return busy;
  }, get lang() {
    return lang;
  }, get crew() {
    return crew;
  }, get armed() {
    return armed;
  }, set armed(v) {
    armed = v;
  } }), DK = DESK({ $, E, T, F: FW, D_, host, today, stay, look, go, say, note, why, save, press2, todoBox, attachBox, fbar, table, hits, folk, toast, proveBox, post, sent, removing, flush, sub: MO.sub, get S() {
    return S;
  }, get me() {
    return me;
  }, get busy() {
    return busy;
  }, get lang() {
    return lang;
  }, get crew() {
    return crew;
  } }), SF = window.SAFEUI && SAFEUI({ kept, keepA, move, $, E, T, F: FW, host, today, stay, look, go, say, note, why, press2, todoBox, toast, folk, flush, get S() {
    return S;
  }, get me() {
    return me;
  }, get busy() {
    return busy;
  } }), TU = SF && TOOLUI({ $, E, T, host, today, stay, look, go, say, note, why, press2, todoBox, toast, flush, get S() {
    return S;
  }, get me() {
    return me;
  }, get busy() {
    return busy;
  } }, SF.bits), AU = AFTERUI({ $, E, T, host, today, look, stay, go, say, note, why, toast, flush, get S() {
    return S;
  }, get me() {
    return me;
  }, get busy() {
    return busy;
  } });
  WB && Object.assign(V, BOARD({ E, F: FW, D_, RISK, sum, segs, tallyOf, areasOf, nextUp, news, ringSvg, rkey, head2, count2, shortDate, longDate, today, LAB, go: (v) => go(v), get S() {
    return S;
  } })), Object.assign(V, AU.VIEWS, MO.VIEWS, DK.VIEWS, SF && SF.VIEWS, TU && TU.VIEWS);
  for (const b of document.querySelectorAll("nav [data-v]")) gone(b.dataset.v) && b.remove();
  $("#moremenu").append(...REST.filter((b) => !gone(b.dataset.v))), $("#moremenu").insertAdjacentHTML("beforeend", '<hr><button data-v="account">Your account</button><button data-v="log">Activity log</button><button id="thm"></button><button id="lgt" data-lg="" translate="no"></button>'), ONE && $("#lgt").remove();
  for (const b of document.querySelectorAll("#mainnav [data-v],#more")) b.dataset.t = b.textContent;
  paint(), host.theme(theme), (async () => {
    S = null;
    const r = await host.sample();
    enter(parse(r.value.text), r.value);
  })();
})();
