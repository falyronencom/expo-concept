/* Набросок «Афиша»: всё содержимое берётся из ../live_common/data.js. */
(function () {
  "use strict";
  var E = window.EXPO, U = window.EXPO_UTIL;
  var IMG = "../live_common/img/";
  var ARR = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
  var PIN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.5s-4.6-4.1-4.6-7.7a4.6 4.6 0 0 1 9.2 0c0 3.6-4.6 7.7-4.6 7.7z"/><circle cx="8" cy="6.8" r="1.6"/></svg>';
  var GOLD = "#ffd100", BLUE = "#004a8f", INK = "#0f1a44";
  var params = new URLSearchParams(location.search);
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function domain(url) { return url.replace(/^https?:\/\//, "").replace(/\/.*$/, ""); }
  function byStart(a, b) { return U.date(a.start) - U.date(b.start); }

  var all = E.exhibitions.slice().sort(byStart);
  var events = all.filter(function (e) { return !e.group; });          /* 8 событий афиши */
  var forum = all.filter(function (e) { return e.group === "bpf"; });  /* 6 выставок промышленного форума */

  /* ---------- Узорная лента: плитки из цветов знаков выставок, синего и золотого ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var PALETTE = events.map(function (e) { return e.color; }).concat([GOLD, GOLD, BLUE, "#ffffff", INK]);
  var MOTIFS = [0, 0, 1, 1, 1, 2, 3, 4, 5, 6, 7, 8];
  function r2(v) { return Math.round(v * 100) / 100; }
  function motif(k, s, c) {
    var h = s / 2;
    switch (k) {
      case 0: /* четверть круга */
        return '<path d="M0 ' + s + "V0A" + s + " " + s + " 0 0 1 " + s + " " + s + 'Z" fill="' + c + '"/>';
      case 1: /* арка — проход в зал */
        return '<path d="M' + r2(s * .16) + " " + s + "V" + h + "A" + r2(s * .34) + " " + r2(s * .34) + " 0 0 1 " + r2(s * .84) + " " + h + "V" + s + 'Z" fill="' + c + '"/>';
      case 2: /* полукруг */
        return '<path d="M0 ' + s + "A" + h + " " + h + " 0 0 1 " + s + " " + s + 'Z" fill="' + c + '"/>';
      case 3: /* треугольник */
        return '<path d="M0 0H' + s + "L0 " + s + 'Z" fill="' + c + '"/>';
      case 4: /* кольцо */
        return '<circle cx="' + h + '" cy="' + h + '" r="' + r2(s * .29) + '" fill="none" stroke="' + c + '" stroke-width="' + r2(s * .13) + '"/>';
      case 5: /* четыре точки */
        var a = r2(s * .28), b = r2(s * .72), rr = r2(s * .1);
        return [[a, a], [b, a], [a, b], [b, b]].map(function (p) {
          return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + rr + '" fill="' + c + '"/>';
        }).join("");
      case 6: /* шевроны */
        return '<path d="M' + r2(s * .2) + " " + r2(s * .3) + "L" + h + " " + r2(s * .52) + "L" + r2(s * .8) + " " + r2(s * .3) +
          "M" + r2(s * .2) + " " + r2(s * .55) + "L" + h + " " + r2(s * .77) + "L" + r2(s * .8) + " " + r2(s * .55) +
          '" fill="none" stroke="' + c + '" stroke-width="' + r2(s * .1) + '"/>';
      case 7: /* полосы */
        return [.14, .43, .72].map(function (y) {
          return '<rect y="' + r2(s * y) + '" width="' + s + '" height="' + r2(s * .14) + '" fill="' + c + '"/>';
        }).join("");
      default: /* круг */
        return '<circle cx="' + h + '" cy="' + h + '" r="' + r2(s * .36) + '" fill="' + c + '"/>';
    }
  }
  /* Спокойная лента для первого экрана, рядом с фото: плитки тёмно-синие, фигуры — цвета выставки
     на экране (переменная --acc, меняется вместе с выставкой), золотые и тон в тон. */
  var CALM_BG = ["#16225a", "#1c2b6c", INK];
  var CALM_FG = ["@acc", "@acc", "@acc", "@acc", GOLD, GOLD, "#2f4296", "#2f4296"];
  function drawRibbon(svg, seed, calm) {
    var box = svg.getBoundingClientRect();
    var W = Math.round(box.width), H = Math.round(box.height);
    if (!W || !H) return;
    var vertical = H > W, s = vertical ? W : H;
    var count = Math.ceil((vertical ? H : W) / s);
    var rnd = mulberry32(seed), out = "", prev = null;
    for (var i = 0; i < count; i++) {
      var bg, fg;
      if (calm) {
        bg = CALM_BG[Math.floor(rnd() * CALM_BG.length)];
        if (bg === prev) bg = CALM_BG[(CALM_BG.indexOf(bg) + 1) % CALM_BG.length];
        fg = CALM_FG[Math.floor(rnd() * CALM_FG.length)];
      } else {
        bg = PALETTE[Math.floor(rnd() * PALETTE.length)];
        if (bg === prev) bg = PALETTE[(PALETTE.indexOf(bg) + 3) % PALETTE.length];
        fg = bg;
        while (fg === bg) fg = PALETTE[Math.floor(rnd() * PALETTE.length)];
      }
      var k = MOTIFS[Math.floor(rnd() * MOTIFS.length)], rot = Math.floor(rnd() * 4) * 90;
      var x = vertical ? 0 : i * s, y = vertical ? i * s : 0;
      out += '<g transform="translate(' + x + " " + y + ")" + (rot ? " rotate(" + rot + " " + s / 2 + " " + s / 2 + ")" : "") + '">' +
        '<rect width="' + s + '" height="' + s + '" fill="' + bg + '"/>' + motif(k, s, fg) + "</g>";
      prev = bg;
    }
    /* фигуры цвета выставки красит CSS — так цвет меняется плавно, без перерисовки ленты */
    if (calm) out = out.replace(/(fill|stroke)="@acc"/g, 'class="rb-$1"');
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = out;
  }
  var RIBBONS = [["ribbonHero", 11, true], ["ribbonNumbers", 5], ["ribbonFoot", 23]];
  RIBBONS.forEach(function (r) {
    var svg = $(r[0]);
    drawRibbon(svg, r[1], r[2]);
    if (window.ResizeObserver) new ResizeObserver(function () { drawRibbon(svg, r[1], r[2]); }).observe(svg);
  });

  /* ---------- Первый экран: ближайшие выставки, сменяются сами ---------- */
  var HERO_IDS = ["edu", "dm", "drive", "horeca", "voda", "game", "bpf"];
  var slides = U.upcoming().filter(function (e) { return HERO_IDS.indexOf(e.id) >= 0 && e.photos.length; });
  var cur = -1, swapId = 0;
  var img = $("heroImg"), content = $("heroContent"), dots = $("dots"), playBtn = $("heroPlay");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var stopped = params.has("still") || reduce;

  slides.forEach(function (e, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "dot";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", "false");
    b.setAttribute("aria-controls", "heroContent");
    b.setAttribute("aria-label", e.name + ", " + U.human(e));
    b.addEventListener("click", function () { setSlide(i); });
    dots.appendChild(b);
  });
  dots.style.setProperty("--dur", "7s");

  function fill(e) {
    var photo = e.photos[0];
    $("ribbonHero").style.setProperty("--acc", e.color);
    $("heroEmb").src = IMG + "emblem/" + e.id + ".png";
    $("heroLabel").textContent = (slides.indexOf(e) === 0 ? "Ближайшая выставка" : "Афиша 2027") + " · " + U.countdown(e);
    $("heroTitle").textContent = e.name;
    $("heroSub").textContent = U.lead(e);
    $("heroDates").textContent = U.human(e);
    var v = e.venue && E.venues[e.venue];
    /* адрес не рвём между строками (и по дефису в «пр-т»): «пр-т Победителей, 14» целиком */
    $("heroVenue").innerHTML = v ? esc("Минск, " + v.name + ", ") + '<span class="nowrap">' + esc(v.address) + "</span>" : "Минск";
    var join = $("heroJoin");
    join.href = e.site; join.target = "_blank"; join.rel = "noopener";
    join.innerHTML = esc(e.cta || "Сайт выставки") + ARR;
    $("heroCap").textContent = "Фото: " + (E.photoCaptions[photo] || e.name) + ", с сайта " + ((E.photoSite && E.photoSite[photo]) || domain(e.site));
    img.alt = E.photoCaptions[photo] || e.name;
    img.style.objectPosition = U.photoPos(photo);
  }
  function setSlide(i, instant) {
    if (!slides.length) return;
    i = (i + slides.length) % slides.length;
    if (i === cur) return;
    cur = i;
    var e = slides[cur], src = IMG + "photo/" + e.photos[0] + ".jpg";
    Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute("aria-selected", k === cur ? "true" : "false"); });
    if (instant) { fill(e); img.src = src; return; }
    var id = ++swapId;
    content.classList.add("is-swap");
    img.classList.add("is-out");
    setTimeout(function () {
      if (id !== swapId) return;
      fill(e);
      content.classList.remove("is-swap");
      img.onload = img.onerror = function () { img.classList.remove("is-out"); };
      img.src = src;
      if (img.complete) img.classList.remove("is-out");
    }, 260);
  }
  function setStopped(v) {
    stopped = v;
    dots.classList.toggle("is-stopped", v);
    playBtn.classList.toggle("is-paused", v);
    playBtn.setAttribute("aria-label", v ? "Запустить смену выставок" : "Остановить смену выставок");
  }
  /* Полоска на активной точке — таймер: дошла до конца — следующая выставка */
  dots.addEventListener("animationend", function (ev) {
    if (ev.animationName === "prog" && !stopped) setSlide(cur + 1);
  });
  playBtn.addEventListener("click", function () { setStopped(!stopped); });
  $("heroPrev").addEventListener("click", function () { setSlide(cur - 1); });
  $("heroNext").addEventListener("click", function () { setSlide(cur + 1); });
  /* Пока человек читает текст или держит фокус на кнопках — не листаем */
  var panel = document.querySelector(".hero__panel"), hero = document.querySelector(".hero");
  function hold(v) { dots.classList.toggle("is-paused", v); }
  panel.addEventListener("mouseenter", function () { hold(true); });
  panel.addEventListener("mouseleave", function () { hold(false); });
  hero.addEventListener("focusin", function () { hold(true); });
  hero.addEventListener("focusout", function (ev) { if (!hero.contains(ev.relatedTarget)) hold(false); });
  hero.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowLeft") setSlide(cur - 1);
    if (ev.key === "ArrowRight") setSlide(cur + 1);
  });
  (function swipe() {
    var x0 = null, ph = document.querySelector(".hero__photo");
    ph.addEventListener("touchstart", function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
    ph.addEventListener("touchend", function (ev) {
      if (x0 === null) return;
      var dx = ev.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) setSlide(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  })();
  setStopped(stopped);
  setSlide(Math.max(0, (parseInt(params.get("slide"), 10) || 1) - 1), true);
  window.addEventListener("load", function () {
    slides.forEach(function (e) { var p = new Image(); p.src = IMG + "photo/" + e.photos[0] + ".jpg"; });
  });

  /* ---------- Афиша: восемь событий; у промышленного форума — знаки его шести выставок ---------- */
  $("afishaNote").textContent = all.length + " " + U.plural(all.length, "выставка", "выставки", "выставок") +
    " с февраля по октябрь. Шесть из них — в составе Промышленного форума.";
  var GO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M9 6h9v9"/></svg>';
  $("cards").innerHTML = events.map(function (e) {
    /* на первом экране — первое фото выставки, в афише — второе, чтобы кадры не повторялись */
    var photo = e.photos[1] || e.photos[0];
    var fam = e.id !== "bpf" ? "" :
      '<span class="card__family">' + forum.map(function (f) {
        return '<img src="' + IMG + "emblem/" + f.id + '.png" alt="" title="' + esc(f.name) + '">';
      }).join("") + "</span>";
    return '<a class="card" href="' + e.site + '" target="_blank" rel="noopener" style="--c:' + e.color + '">' +
      '<span class="card__img">' + (photo ? '<img src="' + IMG + "photo/" + photo + '.jpg" alt="" loading="lazy" style="object-position:' + U.photoPos(photo) + '">' : "") + "</span>" +
      '<span class="card__body">' +
        '<span class="card__date">' + U.humanShort(e) + '<i> ' + U.date(e.start).getFullYear() + "</i></span>" +
        '<span class="card__emb"><img src="' + IMG + "emblem/" + e.id + '.png" alt=""></span>' +
        '<span class="card__name">' + esc(e.name) + "</span>" +
        '<span class="card__ed">' + esc(e.edition) + "</span>" + fam +
        '<span class="card__venue">' + PIN + "<span>" + esc(U.venueShort(e)) + '</span><i class="card__go">' + GO + "</i></span>" +
      "</span></a>";
  }).join("");

  /* ---------- Как это было: фото с сайтов выставок ---------- */
  var MOMENTS = ["edu_umbrellas", "horeca_glasses", "game_tree", "bpf_helmets", "edu_robots", "drive_stand", "voda_master", "dm_wings"];
  var mt = $("moments");
  mt.innerHTML = MOMENTS.map(function (p) {
    var cap = E.photoCaptions[p] || "";
    return '<figure class="moment"><span class="moment__img"><img src="' + IMG + "photo/" + p + '.jpg" alt="' + esc(cap) + '" loading="lazy" style="object-position:' + U.photoPos(p) + '"></span>' +
      "<figcaption>" + esc(cap) + "</figcaption></figure>";
  }).join("");
  function momArrows() {
    var max = mt.scrollWidth - mt.clientWidth - 2;
    $("momPrev").disabled = mt.scrollLeft <= 2;
    $("momNext").disabled = mt.scrollLeft >= max;
  }
  function momStep(dir) {
    var c = mt.querySelector(".moment");
    var gap = parseFloat(getComputedStyle(mt).columnGap) || 22;
    mt.scrollBy({ left: dir * (c.getBoundingClientRect().width + gap) * 2, behavior: "smooth" });
  }
  $("momPrev").addEventListener("click", function () { momStep(-1); });
  $("momNext").addEventListener("click", function () { momStep(1); });
  mt.addEventListener("scroll", momArrows, { passive: true });
  window.addEventListener("resize", momArrows);
  momArrows();

  /* ---------- Цифры ---------- */
  $("numbers").innerHTML = E.numbers.map(function (x) {
    return '<div class="num"><p class="num__v">' + esc(x.value) + '</p><p class="num__l">' + esc(x.label) + "</p></div>";
  }).join("");

  /* ---------- Участникам ---------- */
  var C = E.company;
  $("services").innerHTML = E.services.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  $("partContact").innerHTML = '<a href="' + C.phoneHref + '">' + esc(C.phone) + "</a>" +
    '<a href="mailto:' + C.email + '">' + esc(C.email) + "</a><span>" + esc(C.address) + "</span>";

  /* ---------- Приехать в Минск ---------- */
  $("venues").innerHTML = ["manezh", "falcon", "pob14"].map(function (key) {
    var v = E.venues[key];
    var names = events.filter(function (e) { return e.venue === key; }).map(function (e) { return e.short || e.name; });
    return '<div class="venue"><span class="venue__pin" aria-hidden="true">' + esc(v.address.replace(/^.*,\s*/, "")) + "</span>" +
      '<p class="venue__name">' + esc(v.name) + "</p>" +
      '<p class="venue__ex">' + esc(v.address) + " · " + esc(names.join(", ")) + "</p></div>";
  }).join("");
  $("minskPhotoCap").textContent = E.photoCaptions.manezh_facade;
  $("transit").innerHTML = "Остановка <b>«" + esc(E.transit.stop) + "»</b> — автобусы " + E.transit.buses.join(", ") + ".";
  $("hotels").innerHTML = E.hotels.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("");

  /* ---------- Новости: свежая крупно, остальные списком ---------- */
  var news = E.news.slice().sort(function (a, b) { return b.date < a.date ? -1 : 1; });
  var big = news[0];
  $("newsGrid").innerHTML =
    '<a class="nbig" href="' + big.href + '" target="_blank" rel="noopener"><img src="' + IMG + "news/" + big.img + '.jpg" alt="" loading="lazy">' +
    '<span class="nbig__b"><span class="ndate">' + U.newsDate(big.date) + '</span><span class="nbig__t">' + esc(big.title) + "</span></span></a>" +
    '<div class="nlist">' + news.slice(1).map(function (x) {
      return '<a class="nrow" href="' + x.href + '" target="_blank" rel="noopener"><img src="' + IMG + "news/" + x.img + '.jpg" alt="" loading="lazy">' +
        '<span><span class="ndate">' + U.newsDate(x.date) + '</span><span class="nrow__t">' + esc(x.title) + "</span></span></a>";
    }).join("") + "</div>";

  /* ---------- О компании, подвал, служебная полоса ---------- */
  $("aboutText").textContent = "«Экспофорум» — " + C.about.charAt(0).toLowerCase() + C.about.slice(1) + " Работает с " + C.founded + " года.";
  $("footContacts").innerHTML = esc(C.legal) + "<br>" + esc(C.address) + '<br><a href="' + C.phoneHref + '">' + esc(C.phone) +
    '</a><br><a href="mailto:' + C.email + '">' + esc(C.email) + "</a>";
  var seen = {};
  $("footSites").innerHTML = all.map(function (e) {
    var d = domain(e.site);
    if (seen[d]) return "";
    seen[d] = true;
    return '<a href="https://' + d + '" target="_blank" rel="noopener">' + d + "</a><br>";
  }).join("");
  var up = $("utilPhone");
  up.textContent = C.phone; up.href = C.phoneHref;

  /* ---------- Меню на телефоне ---------- */
  var burger = document.querySelector(".head__burger"), menu = $("menu"), head = document.querySelector(".head");
  function setMenu(open) {
    if (open) menu.style.top = Math.max(0, Math.round(head.getBoundingClientRect().bottom)) + "px";
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (ev) { if (ev.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !menu.hidden) setMenu(false); });
})();
