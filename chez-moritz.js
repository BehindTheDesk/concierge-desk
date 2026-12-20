/* Chez Moritz | In index.html vor </body> einfügen:
   <script defer src="./Chez-Moritz.js"></script>
   Keine externen Abhängigkeiten. Für den Rückbau die Script-Zeile entfernen.
   Optional nach erfolgreichem Speichern einer Aufgabe aufrufen:
   document.dispatchEvent(new Event("chez:done"))
   Optional Anzahl verspäteter Flüge aus dem eigenen Flugdatenmodul übergeben:
   document.dispatchEvent(new CustomEvent("chez:flights",{detail:{delayed:2}}))
*/
(() => {
  "use strict";
  if (document.getElementById("cm-theme")) return;
  const $ = (s, p = document) => p.querySelector(s),
    all = (s, p = document) => [...p.querySelectorAll(s)];
  const node = (tag, cls, txt = "") => {
    const e = document.createElement(tag);
    e.className = cls;
    e.textContent = txt;
    return e;
  };
  const style = node(
    "style",
    "",
    /* CSS */ `
.app{--gold:#d4b483;--ink:#f5f1e8;--muted:#bcb8b1;--line:#ffffff17;--panel:#1a1b1e;--ok:#7bb89a;--alert:#e17878;background:#101113;color:var(--ink)}
.app .side{background:#0b0c0e;scrollbar-width:thin;scrollbar-color:#544835 transparent;border-right:1px solid var(--line)}
.side::-webkit-scrollbar{width:5px}.side::-webkit-scrollbar-thumb{background:#544835;border-radius:8px}
.app #nav a,.cm-fav a{color:#d8d5ce;gap:9px;align-items:center;border-radius:9px;transition:background .18s,color .18s}
.app #nav a.on,.side .cm-fav a.on,.side .cm-fav a:hover,.app #nav a:hover{color:var(--ink);background:#d4b48317}
.cm-icon{display:inline-block;vertical-align:middle;width:17px;height:17px;flex:none;color:var(--gold);pointer-events:none}
#nav a .n,.cm-arrow{margin-left:auto}.cm-fav a{display:flex;padding:8px 12px;text-decoration:none;font-size:14px}
.side .cm-toggle{background:transparent;border:0;color:var(--gold);display:flex;align-items:center;width:100%;font:inherit;cursor:pointer;text-align:left;padding:0;gap:8px}
.cm-arrow{font:15px system-ui;transition:transform .2s}.cm-toggle[aria-expanded=false] .cm-arrow{transform:rotate(-90deg)}
.side .cm-hide{display:none!important}
.side .cm-fav .cm-fedit{display:flex;align-items:center;gap:8px;width:100%;margin:2px 0 4px;padding:6px 12px;background:none;border:0;color:#8d877d;font:12px system-ui;cursor:pointer;text-align:left;border-radius:9px}
.side .cm-fav .cm-fedit:hover{color:var(--gold);background:#d4b48312}
.cm-fdlg{position:fixed;inset:0;z-index:99998;background:#000a;display:flex;align-items:center;justify-content:center;padding:16px}
.cm-fbox{background:#17181b;color:#f5f1e8;border:1px solid #ffffff1f;border-radius:16px;width:min(520px,100%);max-height:88vh;display:flex;flex-direction:column;box-shadow:0 20px 60px #000a;font:14px/1.45 system-ui}
.cm-fbox h3{margin:0;padding:18px 20px 4px;font:600 18px system-ui;color:#d4b483}
.cm-fbox p{margin:0;padding:0 20px 10px;color:#bcb8b1;font-size:13px}
.cm-flist{overflow:auto;padding:0 12px;flex:1}
.cm-flist h4{margin:12px 8px 6px;font:600 11px system-ui;letter-spacing:.12em;color:#8d877d;text-transform:uppercase}
.cm-frow{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:9px}
.cm-frow:hover{background:#ffffff08}.cm-frow span{flex:1;min-width:0}
.cm-frow button,.cm-fbar button{background:#ffffff0d;border:1px solid #ffffff1f;color:#f5f1e8;border-radius:8px;min-width:32px;height:32px;cursor:pointer;font:14px system-ui}
.cm-frow button:hover,.cm-fbar button:hover{border-color:#d4b48380}
.cm-frow button:disabled{opacity:.3;cursor:default}
.cm-fbar{display:flex;gap:8px;padding:14px 20px;border-top:1px solid #ffffff17;flex-wrap:wrap}
.cm-fbar .cm-fsave{background:#d4b483;color:#101113;border-color:#d4b483;padding:0 16px;font-weight:600;margin-left:auto}
.cm-fbar button{padding:0 12px}
.app #main:has(.dash){width:100%;max-width:2120px!important;margin-inline:auto;box-sizing:border-box;min-width:0;padding-inline:clamp(16px,3vw,64px);container-type:inline-size}
#main:has(.dash) .head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px;margin-bottom:24px}
#main:has(.dash) .head h2{font-size:clamp(32px,3.2vw,54px);margin-top:0}
#main:has(.dash) :is(.gname,.today,.xml,.dh,h3 a){color:var(--gold)}
#main:has(.dash) .hint,#main .dash .none{color:var(--muted)}
#main .dash{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;align-items:start}
#main .dash>.box{grid-column:auto;order:6;min-width:0;box-sizing:border-box;overflow-wrap:anywhere;margin:0}
#main .dash>.box,#main .fxs .fxt,.cm-live{background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:15px;box-shadow:0 8px 22px #0002;transition:border-color .2s,transform .2s,background .2s}
#main .dash>.box:not(#wxHero){padding:20px}
#main .dash>.box h3{display:flex;gap:9px;align-items:center;font-size:21px;line-height:1.2}
#main .dash>.box h3 a{margin-left:auto;font:13px system-ui;white-space:nowrap}
#main .dash li{border-color:var(--line);line-height:1.45}
#main .dash .trlate{color:var(--alert)}#main .dash li.on .t{color:var(--ok)}
#main .fxs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-bottom:20px}
#main .fxs .fxt{position:relative;padding:16px;min-width:0;text-decoration:none}
.fxt .cm-icon{position:absolute;right:14px;top:16px}
#main .fxs .fxt span{color:var(--muted);letter-spacing:.07em;font-size:11px;overflow-wrap:anywhere}
#main .fxn{font-variant-numeric:tabular-nums}
#main .dash>#wxHero{order:2;overflow:hidden;border-top:2px solid var(--gold);padding:0}
#main .dash>#dienstBox{order:0}#main .dash>.box:has(a[href="#limousinen"]){order:1}
#main .dash>.box:has(a[href="#cuebergabe"]){order:3}
#main .dash>.box:has(a[href="#anfragen"]){order:4}
#main .dash>.box:has(#trMini){order:5}
#main .dash>#amBox{grid-column:1/-1;order:5}
#main #wxHero .wxbd,#main #wxHero .wxfs{display:flex;flex-wrap:wrap;gap:12px}
#main #wxHero .wxcol{flex:1 1 330px;min-width:0}#wxHero .wxhs{overflow-x:auto}
#main #wxHero .wxf{flex:1 1 65px}#wxHero .wxst{min-height:212px}
#wxHero .wxsc{width:100%;overflow:hidden}#wxHero .wxnow{flex-wrap:wrap}
#xmS{display:none!important}
.cm-live{padding:17px 21px;flex:1 1 410px;max-width:680px;min-width:0;background:linear-gradient(115deg,#242323,#17191d);font:14px/1.5 system-ui}
.cm-city,.cm-links,.cm-status{display:flex;align-items:center;gap:9px 15px;flex-wrap:wrap}
.cm-city{font-size:11px;letter-spacing:.16em;color:var(--gold);font-weight:600}
.cm-city time{margin-left:auto;font:18px ui-monospace,monospace;letter-spacing:0;color:var(--ink)}
.cm-status{margin:12px 0;color:#e1ddd6}.cm-status span:first-child:before{content:'●';color:var(--ok);margin-right:6px}
.cm-links a,.cm-retry{font:13px system-ui;color:var(--gold);display:inline-flex;gap:7px;align-items:center;text-decoration:none;padding:7px 9px;border:1px solid #d4b48342;border-radius:8px;background:#d4b48308}
.cm-links a:hover,.cm-retry:hover{background:#d4b48320}
.cm-track{position:relative;height:2px;background:#ffffff12;margin:22px 10px 17px;border-radius:2px}
.cm-track:before{content:'';display:block;background:var(--gold);width:var(--progress);height:2px}
.cm-track svg{position:absolute;bottom:3px;left:var(--progress);transform:translateX(-50%);transition:left 1s}
.cm-cache{padding:10px 18px;color:var(--gold);font:14px system-ui}
.cm-sky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.cm-check{position:fixed;bottom:26px;right:26px;border-radius:12px;padding:14px 22px;z-index:99999;background:#16382a;color:#d9ffeb;font:16px system-ui}
@container(min-width:680px){#main .dash{grid-template-columns:repeat(2,minmax(0,1fr))}#main .fxs{grid-template-columns:repeat(5,minmax(0,1fr))}#main .dash>#wxHero{grid-column:1/-1}}
@container(min-width:1180px){#main .dash{grid-template-columns:repeat(3,minmax(0,1fr))}#main .dash>#wxHero{grid-column:auto}}
@container(max-width:480px){#main .dash>.box:not(#wxHero){padding:14px}.cm-live{padding:14px}.cm-links{gap:6px}.cm-links a{font-size:12px}.cm-city{letter-spacing:.08em}#main .fxs .fxt:last-child{grid-column:1/-1}}
@media(hover:hover){#main .dash>.box:hover,#main .fxs .fxt:hover{border-color:#d4b48380;transform:translateY(-2px);background:#202124}}
@keyframes cm-show{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
@keyframes cm-ring{25%{transform:rotate(16deg)}75%{transform:rotate(-16deg)}}
@media(prefers-reduced-motion:no-preference){.cm-enter,.cm-check{animation:cm-show .32s ease-out}.cm-ring svg{animation:cm-ring .18s ease-in-out 3;transform-origin:top center}}
@media(prefers-reduced-motion:reduce){.app .dash *,.app .fxs *,.cm-track svg{transition:none!important;animation:none!important}}
`,
  );
  style.id = "cm-theme";
  document.head.append(style);
  const paths = {
    car: "M3 17v-5l3-6h12l3 6v5H3M4 12h16M6 17v2m12-2v2M7 14h1m8 0h1",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l4 2",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
    cal: "M4 5h16v16H4zM4 10h16M8 3v4m8-4v4",
    list: "M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1",
    team: "M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 21a8 7 0 0 1 16 0M18 5q5 3 0 6m1 3q3 1 3 5",
    map: "M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    home: "M3 11l9-8 9 8v10h-7v-7h-4v7H3z",
    plane: "M3 13l8-4 1-7h1l1 7 8 4v2l-8-2v5l3 2v1h-9v-1l3-2v-5l-8 2z",
    check: "M4 12l5 5L20 6",
    book: "M5 3h14v18l-7-5-7 5z",
  };
  function icon(key) {
    const id = String(key).replace("#", "");
    const type =
      {
        start: "home",
        karte: "map",
        limousinen: "car",
        taxi: "car",
        anfragen: "mail",
        vips: "star",
        kalender: "cal",
        events: "cal",
        dienstplaene: "team",
        gaeste: "team",
        tram: "clock",
        flug: "plane",
        verkehr: "plane",
        wetterlive: "sun",
        reservierungen: "book",
        heute: "sun",
        urlaub: "sun",
        cuebergabe: "check",
        uebergabe: "check",
      }[id] || id;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    for (const [k, v] of Object.entries({
      class: "cm-icon",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 1.6,
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
      "aria-hidden": true,
    }))
      svg.setAttribute(k, v);
    const p = document.createElementNS(svg.namespaceURI, "path");
    p.setAttribute("d", paths[type] || paths.list);
    svg.append(p);
    return svg;
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const zone = "Europe/Zurich",
    clock = new Intl.DateTimeFormat("de-CH", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
  const labels = {
    limousinen: "Transfers",
    anfragen: "Anfragen",
    cuebergabe: "Übergabe",
    reservierungen: "Reservierungen",
    gaeste: "Gästekartei",
    flug: "Flugstatus",
  };
  const links = (keys) =>
    keys.flatMap((k) => {
      const a = $('#nav > a[href="#' + k + '"]');
      if (!a) return [];
      const l = node("a", "", labels[k] || pageName(a));
      l.href = "#" + k;
      l.prepend(icon(k));
      return [l];
    });
  const FAV_DEFAULT = ["limousinen", "anfragen", "cuebergabe", "reservierungen", "gaeste"];
  const who = () => {
    try { return (firebase.auth().currentUser || {}).email || ""; } catch { return ""; }
  };
  const favKey = () => "cm:fav:" + who().toLowerCase();
  function favList() {
    try {
      const v = JSON.parse(localStorage.getItem(favKey()) || "null");
      if (Array.isArray(v)) return v.filter((k) => typeof k === "string");
    } catch {}
    return FAV_DEFAULT;
  }
  let favLoaded = "";
  function favSync() {
    const mail = who();
    if (!mail || favLoaded === mail) return;
    favLoaded = mail;
    try {
      firebase.firestore().collection("favoriten").doc(mail.toLowerCase()).get().then((d) => {
        const v = d.exists && d.data().seiten;
        if (Array.isArray(v) && JSON.stringify(v) !== JSON.stringify(favList())) {
          localStorage.setItem(favKey(), JSON.stringify(v));
          favRebuild();
        }
      }).catch(() => {});
    } catch {}
  }
  function favSave(list) {
    localStorage.setItem(favKey(), JSON.stringify(list));
    favRebuild();
    const mail = who();
    if (!mail) return;
    try {
      firebase.firestore().collection("favoriten").doc(mail.toLowerCase())
        .set({ seiten: list, stand: new Date().toISOString() }).catch(() => {});
    } catch {}
  }
  function favRebuild() {
    $("#nav .cm-fav")?.remove();
    queue();
  }
  const pageName = (a) => {
    const c = a.cloneNode(true);
    c.querySelectorAll(".n,.ntx,small,svg").forEach((e) => e.remove());
    return c.textContent.trim();
  };
  function navPages() {
    const out = [], seen = new Set();
    all("#nav > a").forEach((a) => {
      const k = a.hash.slice(1);
      if (!k || seen.has(k)) return;
      seen.add(k);
      out.push([k, pageName(a)]);
    });
    return out;
  }
  function favDialog() {
    if ($(".cm-fdlg")) return;
    const pages = navPages(), names = Object.fromEntries(pages);
    let list = favList().filter((k) => names[k]);
    const dlg = node("div", "cm-fdlg"), box = node("div", "cm-fbox");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Favoriten anpassen");
    const body = node("div", "cm-flist");
    box.append(node("h3", "", "Favoriten anpassen"),
      node("p", "", "Deine Favoriten gelten nur für dich und sind auf all deinen Geräten gleich, sobald du angemeldet bist."),
      body);
    const btn = (txt, title, fn, dis) => {
      const b = node("button", "", txt);
      b.type = "button"; b.title = title; b.setAttribute("aria-label", title);
      b.disabled = !!dis; b.onclick = fn; return b;
    };
    function draw() {
      body.replaceChildren(node("h4", "", "Deine Favoriten (" + list.length + ")"));
      if (!list.length) body.append(node("p", "", "Noch keine. Unten mit + hinzufügen."));
      list.forEach((k, i) => {
        const r = node("div", "cm-frow");
        r.append(icon(k), node("span", "", labels[k] || names[k]),
          btn("↑", "Nach oben", () => { [list[i - 1], list[i]] = [list[i], list[i - 1]]; draw(); }, i === 0),
          btn("↓", "Nach unten", () => { [list[i + 1], list[i]] = [list[i], list[i + 1]]; draw(); }, i === list.length - 1),
          btn("✕", "Entfernen", () => { list.splice(i, 1); draw(); }));
        body.append(r);
      });
      body.append(node("h4", "", "Weitere Seiten"));
      pages.filter(([k]) => !list.includes(k)).forEach(([k, n]) => {
        const r = node("div", "cm-frow");
        r.append(icon(k), node("span", "", n), btn("+", "Hinzufügen", () => { list.push(k); draw(); }));
        body.append(r);
      });
    }
    draw();
    const close = () => { dlg.remove(); document.removeEventListener("keydown", esc); };
    const esc = (e) => { if (e.key === "Escape") close(); };
    const bar = node("div", "cm-fbar"), save = node("button", "cm-fsave", "Speichern");
    save.type = "button";
    save.onclick = () => { favSave(list); close(); };
    bar.append(btn("Standard", "Auf Standard zurücksetzen", () => { list = FAV_DEFAULT.filter((k) => names[k]); draw(); }),
      btn("Abbrechen", "Abbrechen", close), save);
    box.append(bar);
    dlg.append(box);
    dlg.onclick = (e) => { if (e.target === dlg) close(); };
    document.addEventListener("keydown", esc);
    document.body.append(dlg);
    save.focus();
  }
  const foldKey = "cm:fold";
  const folded = () => { try { return JSON.parse(localStorage.getItem(foldKey) || "[]"); } catch { return []; } };
  function navigation() {
    const nav = $("#nav");
    if (!nav || !$("a", nav)) return;
    favSync();
    let fav = $(".cm-fav", nav);
    if (!fav) {
      fav = node("div", "cm-fav");
      const edit = node("button", "cm-fedit", "✎  Favoriten anpassen");
      edit.type = "button";
      edit.onclick = favDialog;
      fav.append(node("div", "grp", "Favoriten"), ...links(favList()), edit);
      const first = $(":scope>.grp", nav);
      nav.insertBefore(fav, first);
    }
    all("a", fav).forEach((a) =>
      a.classList.toggle("on", a.hash === location.hash),
    );
    all(":scope>a", nav).forEach((a) => {
      if (!$(".cm-icon,.ntx", a)) a.prepend(icon(a.hash));
    });
    all(".grp", nav).forEach((g) => {
      let b = $(".cm-toggle", g);
      if (!b) {
        b = node("button", "cm-toggle", g.textContent.trim());
        b.type = "button";
        b.append(node("span", "cm-arrow", "⌄"));
        const name = g.textContent.trim();
        b.setAttribute("aria-expanded", String(!folded().includes(name)));
        g.replaceChildren(b);
        b.onclick = () => {
          const open = b.getAttribute("aria-expanded") !== "true";
          b.setAttribute("aria-expanded", String(open));
          const f = folded().filter((x) => x !== name);
          if (!open) f.push(name);
          try { localStorage.setItem(foldKey, JSON.stringify(f)); } catch {}
          fold();
        };
      }
      function fold() {
        for (
          let n = g.nextElementSibling;
          n && !n.matches(".grp,.cm-fav");
          n = n.nextElementSibling
        )
          n.classList.toggle(
            "cm-hide",
            b.getAttribute("aria-expanded") === "false",
          );
      }
      fold();
    });
  }
  let delayed = null;
  document.addEventListener("chez:flights", (e) => {
    const n = e.detail?.delayed;
    delayed = Number.isInteger(n) && n >= 0 ? n : null;
    tick();
  });
  document.addEventListener("chez:done", () => {
    const done = node("div", "cm-check", "✓  Erledigt");
    done.setAttribute("role", "status");
    document.body.append(done);
    setTimeout(() => done.remove(), 2000);
  });
  function live() {
    const head = $("#main .head");
    if (!head || $(".cm-live", head) || !$("#nav a")) return;
    const panel = node("section", "cm-live"),
      city = node("div", "cm-city", "ZÜRICH · LIVE"),
      actions = node("div", "cm-links");
    city.append(node("time", ""));
    actions.append(
      ...links([
        "limousinen",
        "reservierungen",
        "anfragen",
        "cuebergabe",
        "flug",
      ]),
    );
    panel.append(city, node("div", "cm-status"), actions);
    head.append(panel);
  }
  function tick() {
    const panel = $("#main .cm-live");
    if (!panel) return;
    const t = clock.format(new Date());
    $("time", panel).textContent = t;
    const [h, m, s] = t.split(":").map(Number),
      now = 60 * h + m + s / 60;
    const info = [],
      team = $("#dienstBox"),
      car = $('.dash h3 a[href="#limousinen"]')?.closest("section");
    if (team && $("li", team))
      info.push(all("li.on", team).length + " im Dienst");
    const times = car
      ? all("li .t", car)
          .map((e) => e.textContent.match(/(\d{1,2}):(\d{2})/))
          .filter(Boolean)
          .map((v) => 60 * Number(v[1]) + Number(v[2]))
          .sort((a, b) => a - b)
      : [];
    const next = times.find((x) => x >= Math.floor(now));
    if (next != null) {
      const diff = Math.max(0, next - now);
      info.push(
        diff > 60
          ? "Transfer um " +
              String(Math.floor(next / 60)).padStart(2, "0") +
              ":" +
              String(next % 60).padStart(2, "0")
          : diff
            ? "Transfer in " + Math.ceil(diff) + " Min."
            : "Transfer jetzt",
      );
      let track = $(".cm-track", car);
      if (!track) {
        track = node("div", "cm-track");
        track.append(icon("car"));
        $("h3", car).after(track);
      }
      track.style.setProperty(
        "--progress",
        Math.max(0, 100 - (diff / 60) * 100) + "%",
      );
      track.title =
        "Zeit bis zum nächsten gelisteten Transfer · letzte 60 Minuten";
    } else if (car) $(".cm-track", car)?.remove();
    const count = $('.fxs [href="#anfragen"] .fxn')?.textContent.trim();
    if (count)
      info.push(
        count + (count === "1" ? " offene Anfrage" : " offene Anfragen"),
      );
    if (delayed !== null)
      info.push(
        delayed + (delayed === 1 ? " Flug verspätet" : " Flüge verspätet"),
      );
    const status = $(".cm-status", panel);
    if (status.dataset.last !== info.join("|")) {
      status.dataset.last = info.join("|");
      status.replaceChildren(...info.map((v) => node("span", "", v)));
    }
  }
  function weather() {
    const hero = $("#wxHero"),
      stage = $(".wxst");
    if (!hero || !stage) return;
    const temp = $(".wxdeg", hero)?.textContent.trim(),
      desc = $(".wxtx", hero)?.textContent.trim() || "";
    try {
      const key = "cm.zurich.weather.v1";
      if (temp && /\d/.test(temp)) {
        const v = temp + " · " + desc;
        const old = JSON.parse(localStorage.getItem(key) || "null");
        if (old?.v !== v || !hero.dataset.cmWeather) {
          localStorage.setItem(key, JSON.stringify({ v, at: Date.now() }));
          hero.dataset.cmWeather = "1";
        }
        $(".cm-cache", hero)?.remove();
      } else if (
        /nicht erreichbar|unavailable/i.test(stage.textContent) &&
        !$(".cm-cache", hero)
      ) {
        const old = JSON.parse(localStorage.getItem(key) || "null");
        const msg =
          old && Date.now() - old.at < 86400000
            ? "Letzter Stand · " +
              new Date(old.at).toLocaleString("de-CH", { timeZone: zone }) +
              " · " +
              old.v
            : "Keine aktuelle Messung verfügbar";
        const notice = node("div", "cm-cache", msg + " "),
          a = node("a", "cm-retry", "Wetter öffnen");
        a.href = "#wetterlive";
        notice.append(a);
        stage.after(notice);
      }
    } catch {}
    const sky = $(".wxsc", stage) || stage,
      existing = $(".cm-sky", sky);
    const mode = desc + " " + stage.className;
    if (existing?.dataset.mode === mode) return;
    existing?.remove();
    const canvas = node("canvas", "cm-sky");
    canvas.dataset.mode = mode;
    canvas.setAttribute("aria-hidden", "true");
    sky.append(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const snow = /schnee|snow/i.test(desc),
      storm = /gewitter|thunder/i.test(desc),
      rain = storm || /regen|rain|schauer/i.test(desc),
      night = stage.classList.contains("wxdk");
    const dots = Array.from({ length: 55 }, () => [
      Math.random(),
      Math.random(),
      Math.random(),
    ]);
    let last = -100;
    const monthFmt = new Intl.DateTimeFormat("en", {
      timeZone: zone,
      month: "numeric",
    });
    function paint(ms) {
      if (!canvas.isConnected) return;
      if (!reduced.matches) requestAnimationFrame(paint);
      if (
        !reduced.matches &&
        (ms - last < 50 ||
          stage.getBoundingClientRect().bottom < 0 ||
          stage.getBoundingClientRect().top > innerHeight)
      )
        return;
      last = ms;
      const w = sky.clientWidth,
        h = sky.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);
      const t = ms / 1000;
      const hour = Number(clock.format(new Date()).slice(0, 2)),
        month = Number(monthFmt.format(new Date()));
      const sunset = [
        16.85, 17.6, 18.5, 20.2, 20.95, 21.4, 21.25, 20.6, 19.65, 18.6, 16.95,
        16.6,
      ][month - 1];
      if (!night && !rain && !snow) {
        const dusk = Math.abs(hour - sunset) < 1;
        const grad = ctx.createRadialGradient(
          w * 0.77,
          h * 0.32,
          1,
          w * 0.77,
          h * 0.32,
          w * 0.54,
        );
        grad.addColorStop(0, dusk ? "#ff8e5666" : "#ffedbb40");
        grad.addColorStop(1, "#ffffff00");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#fff3ce0b";
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.moveTo(w * 0.77, 0);
          ctx.lineTo(w * (0.12 + i * 0.22), h);
          ctx.lineTo(w * (0.2 + i * 0.22), h);
          ctx.fill();
        }
        ctx.fillStyle = "#ffffff10";
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.ellipse(
            ((t * 6 + i * w * 0.39) % (w + 150)) - 75,
            h * (0.16 + i * 0.09),
            64,
            11,
            0,
            0,
            7,
          );
          ctx.fill();
        }
      }
      if (storm && !reduced.matches) {
        ctx.fillStyle =
          "rgba(190,205,255," +
          0.12 * Math.pow(Math.max(0, Math.sin(t * 0.72)), 32) +
          ")";
        ctx.fillRect(0, 0, w, h);
      }
      for (const [a, b, c] of dots) {
        ctx.fillStyle =
          "rgba(240,245,255," +
          (0.28 + 0.18 * Math.sin(t * 1.8 + a * 100)) +
          ")";
        if (snow) {
          ctx.beginPath();
          ctx.arc(
            a * w + Math.sin(t + b * 60) * 7,
            (b * h + t * (12 + c * 22)) % h,
            1 + c,
            0,
            7,
          );
          ctx.fill();
        } else if (rain) {
          ctx.fillRect(a * w, (b * h + t * (90 + c * 90)) % h, 1, 4 + c * 6);
        } else if (night) ctx.fillRect(a * w, b * h * 0.43, 1 + c, 1 + c);
        if (b < 0.35 && (rain || night)) {
          ctx.fillStyle = "#f2c78132";
          ctx.fillRect(
            a * w + Math.sin(t + b * 10) * 4,
            h * (0.91 + b * 0.22),
            4 + c * 10,
            1,
          );
        }
      }
    }
    requestAnimationFrame(paint);
  }
  let bellCount, previousPage;
  const seen = new WeakSet();
  function update() {
    navigation();
    const main = $("#main");
    if (!main) return;
    const page = main.firstElementChild;
    if (page && previousPage !== page) {
      page.classList.add("cm-enter");
      previousPage = page;
    }
    const count = Number($("#nfc")?.textContent || 0),
      bell = $("#nfb");
    if (bell && count > bellCount) {
      bell.classList.add("cm-ring");
      setTimeout(() => bell.classList.remove("cm-ring"), 600);
    }
    bellCount = count;
    if (!$(".dash", main)) return;
    live();
    tick();
    weather();
    all(".dash>.box h3,.fxs .fxt", main).forEach((el) => {
      if (!$(".cm-icon", el))
        el.prepend(icon(el.hash || $("a", el)?.hash || "list"));
    });
    all(".fxn", main).forEach((el) => {
      if (seen.has(el) || reduced.matches) return;
      seen.add(el);
      const value = Number(el.textContent);
      if (!Number.isInteger(value) || value < 1) return;
      const start = performance.now(),
        raw = el.textContent;
      let last = raw;
      function step(t) {
        if (!el.isConnected || el.textContent !== last) return;
        const f = Math.min(1, Math.max(0, (t - start) / 550));
        const next =
          f === 1 ? raw : String(Math.floor(value * (1 - (1 - f) ** 3)));
        if (last !== next) el.textContent = last = next;
        if (f < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  let pending = false;
  function queue() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      update();
    });
  }
  function init() {
    update();
    new MutationObserver((records) => {
      if (
        records.some(
          (r) =>
            !r.target.closest?.(
              ".cm-live,.fxn,.cm-track,.cm-cache,.cm-toggle,.cm-fav",
            ) &&
            (r.type === "childList" ||
              r.target.parentElement?.closest("#nfc,.wxtx,.wxdeg")),
        )
      )
        queue();
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    window.addEventListener("hashchange", queue);
    reduced.addEventListener("change", () => {
      $(".cm-sky")?.remove();
      queue();
    });
    setInterval(tick, 1000);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
