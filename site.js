{
const G = window.GAMES || [], N = window.NEWS || [], S = window.SITE || {};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const page = document.body.dataset.page || "home";
const $ = id => document.getElementById(id);

/* ---------- header + footer (same on every page) ---------- */
const links = [["index.html", "home", "الرئيسية"], ["games.html", "games", "الألعاب"], ["news.html", "news", "الأخبار"], ["about.html", "about", "عن الاستوديو"], ["contact.html", "contact", "تواصل معانا"]];
$("top").innerHTML = `<div class="wrap">
  <a class="brand" href="index.html" aria-label="CAZOO GAMES">
    <svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#c2412d"/><path d="M27 13a9 9 0 1 0 0 14" stroke="#ece4d4" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="29" cy="20" r="2.6" fill="#ece4d4"/></svg>CAZOO GAMES</a>
  <nav class="nav" aria-label="القائمة">${links.map(l => `<a href="${l[0]}"${l[1] === page ? ' aria-current="page"' : ""}>${l[2]}</a>`).join("")}</nav></div>`;
$("foot").innerHTML = `<div class="wrap"><div class="ftr">
  <div><h4>CAZOO GAMES</h4><p style="color:var(--mute)">استوديو ألعاب مصري صغير. بنعمل ألعاب عربية بالكامل، للكمبيوتر والموبايل.</p></div>
  <div><h4>الألعاب</h4>${G.map(g => `<a href="game.html#${esc(g.id)}">${esc(g.title)}</a>`).join("")}</div>
  <div><h4>الموقع</h4><a href="news.html">الأخبار</a><a href="faq.html">أسئلة شائعة</a><a href="privacy.html">سياسة الخصوصية</a><a href="contact.html">تواصل معانا</a></div>
  <div><h4>راسلنا</h4><span style="color:var(--mute)">${esc(S.email || "")}</span></div>
  </div><p style="margin-top:22px">© ٢٠٢٦ CAZOO GAMES · كل الصور من داخل الألعاب نفسها</p></div>`;

/* ---------- shared pieces ---------- */
const statusTag = g => g.status === "dev" ? '<span class="status dev">قيد التطوير</span>' : '<span class="status out">متاحة للتحميل</span>';
const tags = g => g.genre.concat(g.platforms).map(t => `<span class="tag">${esc(t)}</span>`).join("");
const card = g => `<a class="card" href="game.html#${esc(g.id)}">
  <div class="shot"><img src="${esc(g.cover)}" alt="${esc(g.title)}" loading="lazy">${statusTag(g)}</div>
  <div class="body"><h3>${esc(g.title)}</h3><p>${esc(g.short)}</p><div class="tags">${tags(g)}</div></div></a>`;
const post = n => { const g = G.find(x => x.id === n.game);
  return `<article class="post"><img src="${esc(n.img)}" alt="" loading="lazy"><div class="in">
    <time>${esc(n.date)}${g ? " · " + esc(g.title) : ""}</time><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p>
    ${g ? `<a class="back" href="game.html#${esc(g.id)}">صفحة اللعبة ←</a>` : ""}</div></article>`; };

/* ---------- pages ---------- */
if (page === "home") {
  const f = G.find(g => g.status === "dev") || G[0];
  const out = G.filter(g => g.status === "out").length;
  $("main").innerHTML = `
  <section class="hero"><img src="${esc(f.hero)}" alt="">
    <div class="wrap"><div class="kicker">${f.status === "dev" ? "قريبًا من CAZOO GAMES" : "متاحة دلوقتي"}</div>
      <h1>${esc(f.title)}</h1><p class="lead">${esc(f.short)}</p>
      <div class="row"><a class="btn primary" href="game.html#${esc(f.id)}">اعرف أكتر</a><a class="btn" href="games.html">كل الألعاب</a></div></div></section>
  <section class="band"><div class="wrap"><div class="head"><h2>الألعاب</h2><p>ألعاب مصرية بنعملها بإيدينا: من الطريق السريع لحد ليالي الصعيد.</p></div>
    <div class="grid">${G.map(card).join("")}</div></div></section>
  <section class="band" style="background:var(--bg2);border-block:1px solid var(--line)"><div class="wrap">
    <div class="head"><h2>آخر الأخبار</h2><a class="btn" href="news.html">كل الأخبار</a></div>
    <div class="news">${N.slice(0, 2).map(post).join("")}</div></div></section>
  <section class="band"><div class="wrap about">
    <div><h2 style="margin-bottom:14px">عن CAZOO GAMES</h2><p>استوديو ألعاب مصري صغير. بنحب نعمل ألعاب تحس فيها إنك في مكان تعرفه: طريق سفر طويل، أو قرية على الترعة بالليل.</p>
      <div class="row"><a class="btn" href="about.html">اعرف أكتر عننا</a></div></div>
    <div class="stats"><div class="stat"><b>${G.length}</b><span>ألعاب</span></div><div class="stat"><b>${out}</b><span>متاحة للتحميل</span></div><div class="stat"><b>${G.length - out}</b><span>قيد التطوير</span></div></div>
  </div></section>`;
}

if (page === "games") {
  const genres = ["الكل", "متاحة", "قيد التطوير"].concat([...new Set(G.flatMap(g => g.genre))]);
  let cur = "الكل";
  const draw = () => {
    const list = G.filter(g => cur === "الكل" || (cur === "متاحة" && g.status === "out") || (cur === "قيد التطوير" && g.status === "dev") || g.genre.includes(cur));
    $("list").innerHTML = list.length ? list.map(card).join("") : '<p style="color:var(--mute)">مفيش ألعاب في التصنيف ده لسه.</p>';
    document.querySelectorAll(".filters button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.f === cur)));
  };
  $("main").innerHTML = `<section class="page-head"><div class="wrap"><h1 style="font-size:clamp(40px,6vw,64px)">كل الألعاب</h1><p>كل لعبة عملناها أو شغالين عليها. اختار تصنيف.</p>
    <div class="filters">${genres.map(x => `<button type="button" data-f="${esc(x)}">${esc(x)}</button>`).join("")}</div></div></section>
    <section class="band" style="padding-top:30px"><div class="wrap grid" id="list"></div></section>`;
  document.querySelectorAll(".filters button").forEach(b => b.addEventListener("click", () => { cur = b.dataset.f; draw(); }));
  draw();
}

if (page === "game") {
  const render = () => {
    const g = G.find(x => x.id === location.hash.slice(1)) || G[0];
    document.title = g.title + " · CAZOO GAMES";
    const dl = g.downloads.length ? `<div class="panel"><h3>التحميل</h3><div class="dl">${g.downloads.map(d => d.url
        ? `<a class="btn primary" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.label)} <small>${esc(d.size)}</small></a>`
        : `<span class="btn" aria-disabled="true">${esc(d.label)} <small>رابط التحميل قريبًا</small></span>`).join("")}</div>
        <p class="note">على الويندوز: لو ظهرت رسالة "Windows protected your PC" دوس More info ثم Run anyway.</p></div>` : "";
    const p = g.progress;
    const prog = p ? `<div class="panel"><h3>التقدم في التطوير</h3><div class="prog" role="progressbar" aria-valuenow="${p.done}" aria-valuemin="0" aria-valuemax="${p.total}"><i style="width:${Math.round(p.done / p.total * 100)}%"></i></div>
        <span style="color:var(--mute);font-size:14px">${p.done} من ${p.total} ليالي خلصت</span>
        <ul class="steps">${p.steps.map(s => `<li class="${s[1] ? "done" : ""}"><span>${esc(s[0])}</span><b>${s[1] ? "خلصت" : "جاية"}</b></li>`).join("")}</ul></div>` : "";
    const news = N.filter(n => n.game === g.id);
    $("main").innerHTML = `
    <section class="ghero"><img src="${esc(g.hero)}" alt=""><div class="wrap"><a class="back" href="games.html">→ كل الألعاب</a>
      <div class="kicker">${esc(g.subtitle)}</div><h1>${esc(g.title)}</h1><div class="tags">${tags(g)}</div></div></section>
    <section class="band"><div class="wrap cols">
      <div class="story"><h2 style="margin-bottom:16px">القصة</h2>${g.story.map(x => `<p>${esc(x)}</p>`).join("")}
        <h3 style="margin-top:34px">المميزات</h3><ul class="feat">${g.features.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <aside class="side">${dl}${prog}<div class="panel"><h3>التفاصيل</h3><table>${g.specs.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}<tr><td>المنصات</td><td>${esc(g.platforms.join("، "))}</td></tr></table></div></aside>
    </div></section>
    <section class="band" style="padding-top:0"><div class="wrap">
      <div class="head"><h2>من داخل اللعبة</h2><div class="galnav"><button type="button" id="gPrev" aria-label="السابق">→</button><button type="button" id="gNext" aria-label="التالي">←</button></div></div>
      <div class="gal" id="gal" tabindex="0">${g.gallery.map(s => `<figure><img src="${esc(s[0])}" alt="${esc(s[1])}" loading="lazy"><figcaption>${esc(s[1])}</figcaption></figure>`).join("")}</div></div></section>
    ${news.length ? `<section class="band" style="padding-top:0"><div class="wrap"><h2 style="margin-bottom:20px">أخبار اللعبة</h2><div class="news">${news.map(post).join("")}</div></div></section>` : ""}`;
    const gal = $("gal");
    const step = d => { const f = gal.querySelector("figure"); gal.scrollBy({ left: d * (f ? f.offsetWidth + 14 : 400), behavior: "smooth" }); };
    $("gNext").addEventListener("click", () => step(-1));
    $("gPrev").addEventListener("click", () => step(1));
    gal.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
    window.scrollTo(0, 0);
  };
  window.addEventListener("hashchange", render);
  render();
}

if (page === "news") {
  $("main").innerHTML = `<section class="page-head"><div class="wrap"><h1 style="font-size:clamp(40px,6vw,64px)">الأخبار والتحديثات</h1><p>كل تحديث في ألعابنا، أول بأول.</p></div></section>
    <section class="band"><div class="wrap news">${N.map(post).join("")}</div></section>`;
}

if (page === "contact") {
  const form = $("cform");
  form.querySelector("select").innerHTML = ["سؤال عام"].concat(G.map(g => "عن لعبة " + g.title)).concat(["مشكلة في التشغيل", "تعاون أو شغل"]).map(o => `<option>${esc(o)}</option>`).join("");
  $("mail").textContent = S.email || "";
  form.addEventListener("submit", e => {
    // On Netlify the form posts for real (data-netlify). Elsewhere we just confirm on the page.
    const preview = location.protocol === "file:" || /claude|anthropic|usercontent/.test(location.hostname);
    const onNetlify = /netlify\.app$/.test(location.hostname);
    if (!preview && !onNetlify) {
      // e.g. GitHub Pages: no form backend, so open the visitor's mail app with the message filled in
      e.preventDefault();
      const f = new FormData(form);
      const get = k => (f.get(k) || "").toString();
      const subject = get("subject") || form.querySelector("select").value;
      const body = [...f.entries()].filter(([k]) => !/bot-field|form-name/.test(k)).map(([k, v]) => k + ": " + v).join("\n");
      location.href = "mailto:" + (S.email || "") + "?subject=" + encodeURIComponent("CAZOO GAMES - " + subject) + "&body=" + encodeURIComponent(body);
      $("ok").style.display = "block";
      $("ok").textContent = "هيفتحلك برنامج الإيميل والرسالة جاهزة، دوس إرسال.";
      return;
    }
    if (preview) {
      e.preventDefault();
      $("ok").style.display = "block";
      $("ok").textContent = "الرسالة مش هتتبعت من النسخة دي. لما الموقع يتنشر على Netlify، الفورم ده هيبعتلك الرسايل على الإيميل.";
    }
  });
}
}
