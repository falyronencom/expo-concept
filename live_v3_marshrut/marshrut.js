/* Набросок «Маршрут»: сезон как линия со станциями. Всё содержимое — из ../live_common/data.js. */
(function () {
  "use strict";
  var E = window.EXPO, U = window.EXPO_UTIL, C = E.company;
  var IMG = "../live_common/img/";
  var ARR = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
  var PIN = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.5s-4.6-4.1-4.6-7.7a4.6 4.6 0 0 1 9.2 0c0 3.6-4.6 7.7-4.6 7.7z"/><circle cx="8" cy="6.8" r="1.6"/></svg>';
  var params = new URLSearchParams(location.search);
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var still = params.has("still") || reduce;
  var root = document.documentElement;
  if (still) root.classList.add("still");

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function domain(url) { return url.replace(/^https?:\/\//, "").replace(/\/$/, ""); }
  function host(url) { return domain(url).split("/")[0]; }
  function byStart(a, b) { return U.date(a.start) - U.date(b.start); }
  function dot(s) { return /[.!?…]$/.test(s) ? s : s + "."; }
  /* «пр-т Победителей, 14» не рвётся между строками */
  /* Адрес «пр-т Победителей, 14» не рвётся между строками: он целиком в неразрывной обёртке. */
  function venueHTML(e) {
    var v = e.venue && E.venues[e.venue];
    return v ? esc(v.name) + ', <span class="nw">' + esc(v.address) + "</span>" : "Минск";
  }

  var all = E.exhibitions.slice().sort(byStart);
  var events = all.filter(function (e) { return !e.group; });          /* 8 станций */
  var forum = all.filter(function (e) { return e.group === "bpf"; });  /* 6 выставок промышленного форума */
  var N = events.length;

  /* Пересадка — две выставки в одни и те же дни. Летний перегон — больше трёх месяцев без выставок. */
  function linked(i) { var a = events[i], b = events[i + 1]; return !!b && a.start === b.start && a.end === b.end; }
  function summer(i) { var a = events[i], b = events[i + 1]; return !!b && (U.date(b.start) - U.date(a.end)) / 86400000 > 90; }
  function photoCap(p, e) {
    var site = (E.photoSite && E.photoSite[p]) || (e ? host(e.site) : host("https://expoforum.by"));
    return (E.photoCaptions[p] || "") + " · " + site;
  }
  function shortMonth(e) { return U.MONTHS_SHORT[U.date(e.start).getMonth()]; }

  /* ---------- Линия сезона под шапкой ---------- */
  var POS = (function () {
    var t = 0.36, out = [t], i;
    for (i = 0; i < N - 1; i++) { t += linked(i) ? 0.48 : summer(i) ? 1.3 : 1; out.push(t); }
    t += 0.3;
    return out.map(function (p) { return Math.round(p / t * 1000) / 10; });
  })();

  var track = $("mTrack");
  (function buildMap() {
    var h = "", k = 0, i, e, cls;
    function seg(a, b, c, mod, inner) {
      return '<span class="seg' + (mod ? " seg--" + mod : "") + '" style="left:' + a + "%;width:" + Math.round((b - a) * 10) / 10 +
        "%;--c:" + c + ";--k:" + (k++) + '">' + (inner || "") + "</span>";
    }
    h += seg(0, POS[0], events[0].color);
    for (i = 0; i < N - 1; i++) {
      if (linked(i)) h += seg(POS[i], POS[i + 1], events[i + 1].color, "link");
      else if (summer(i)) h += seg(POS[i], POS[i + 1], events[i + 1].color, "dash", '<span class="seg__lab">лето</span>');
      else h += seg(POS[i], POS[i + 1], events[i + 1].color);
    }
    h += seg(POS[N - 1], 100, events[N - 1].color);
    h += '<span class="map__end" style="--c:' + events[N - 1].color + ";--k:" + k + '"></span>';
    h += '<span class="map__here" id="mHere"></span>';
    for (i = 0; i < N; i++) {
      e = events[i];
      cls = "st st--" + (i % 2 ? "up" : "down") + (e.id === "bpf" ? " st--hub" : "") + (i === N - 1 ? " st--last" : "");
      h += '<button class="' + cls + '" type="button" data-i="' + i + '" aria-pressed="false" style="left:' + POS[i] + "%;--c:" + e.color + ";--k:" + i +
        '" aria-label="' + esc(e.name + ", " + U.human(e)) + '">' +
        '<span class="st__ring"></span>' +
        '<span class="st__lab"><span class="st__date' + (e.id === "bpf" ? " st__date--six" : "") + '">' +
        (e.id === "bpf" ? '<span class="st__six">' + forum.map(function (f) { return '<i style="background:' + f.color + '"></i>'; }).join("") + "</span>" : "") +
        U.days(e) + " " + shortMonth(e) + "</span>" +
        '<span class="st__name">' + esc(e.short || e.name) + "</span></span></button>";
    }
    track.innerHTML = h;
    if (!still) track.classList.add("anim");
  })();
  var stations = Array.prototype.slice.call(track.querySelectorAll(".st"));
  var here = $("mHere");

  /* ---------- Первый экран: выбранная станция ---------- */
  var upcoming = U.upcoming().filter(function (e) { return !e.group; })[0];
  var nextIdx = upcoming ? events.indexOf(upcoming) : -1;
  var cur = -1, seq = 0;
  var photoBox = $("hPhoto");

  function setPhoto(p, e) {
    var my = ++seq, old = Array.prototype.slice.call(photoBox.querySelectorAll("img")), img = new Image();
    img.alt = E.photoCaptions[p] || "";
    img.decoding = "async";
    img.style.objectPosition = U.photoPos(p);
    img.onload = function () {
      if (my !== seq) return;                       /* пока грузился, выбрали другую станцию */
      photoBox.insertBefore(img, $("hCap"));        /* новый кадр проявляется поверх прежнего */
      void img.offsetWidth;
      img.classList.add("is-on");
      old.forEach(function (o) {
        setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, still ? 0 : 700);
      });
    };
    img.src = IMG + "photo/" + p + ".jpg";
    $("hCap").textContent = photoCap(p, e);
  }

  function select(i) {
    i = (i % N + N) % N;
    if (i === cur) return;
    cur = i;
    var e = events[i], nx = events[(i + 1) % N], cd = U.countdown(e);
    var isNext = i === nextIdx && cd !== "идёт сейчас";
    root.style.setProperty("--acc", e.color);
    $("hKick").textContent = isNext ? "Следующая станция" : "Станция " + (i + 1) + " из " + N;
    $("hCount").textContent = cd;
    $("hTitle").textContent = e.name;
    $("hLead").textContent = dot(U.lead(e));
    $("hDate").textContent = U.human(e);
    $("hVenue").innerHTML = venueHTML(e);
    var btn = $("hBtn");
    btn.href = e.site;
    btn.innerHTML = esc(e.cta || "Сайт выставки") + ARR;
    $("hNextK").textContent = i === N - 1 ? "К началу" : "Далее";
    $("hNextT").textContent = nx.short || nx.name;
    $("hNextT").style.borderBottomColor = nx.color;
    setPhoto(e.photos[0], e);
    stations.forEach(function (s, j) { s.setAttribute("aria-pressed", j === i ? "true" : "false"); });
    here.style.left = POS[i] + "%";
    $("mCount").textContent = (i + 1) + " / " + N;
  }

  track.addEventListener("click", function (ev) {
    var b = ev.target.closest(".st");
    if (b) select(+b.getAttribute("data-i"));
  });
  $("mPrev").addEventListener("click", function () { select(cur - 1); });
  $("mNext").addEventListener("click", function () { select(cur + 1); });
  $("hNext").addEventListener("click", function () { select(cur + 1); });
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    if ($("top").getBoundingClientRect().bottom < 160) return;   /* первый экран уже прокручен */
    select(cur + (ev.key === "ArrowRight" ? 1 : -1));
  });
  (function swipe() {
    var x0 = null, y0 = 0;
    photoBox.addEventListener("touchstart", function (ev) { x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; }, { passive: true });
    photoBox.addEventListener("touchend", function (ev) {
      if (x0 === null) return;
      var dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) select(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
  })();

  var start = parseInt(params.get("slide"), 10);
  select(start >= 1 && start <= N ? start - 1 : Math.max(nextIdx, 0));
  window.addEventListener("load", function () {
    events.forEach(function (e) { var im = new Image(); im.src = IMG + "photo/" + e.photos[0] + ".jpg"; });
  });

  /* ---------- Расписание: линия сверху вниз ---------- */
  function goLink(e) {
    return '<a class="go" href="' + e.site + '" target="_blank" rel="noopener"><b>' + esc(e.cta || "Сайт выставки") + "</b><span>" + esc(domain(e.site)) + "</span>" + ARR + "</a>";
  }
  function stopHTML(e, i) {
    var cls = "stop", nx = events[i + 1], p = e.photos[1] || e.photos[0];
    var same = i > 0 && linked(i - 1);
    if (linked(i)) cls += " stop--link";
    if (same) cls += " stop--same";
    if (summer(i)) cls += " stop--dash";
    if (i > 0 && summer(i - 1)) cls += " stop--afterdash";
    if (e.id === "bpf") cls += " stop--hub";
    return '<li class="' + cls + '" style="--c:' + e.color + ";--n:" + (nx ? nx.color : e.color) + '">' +
      '<div class="stop__date"><b>' + U.days(e) + "</b><span>" + U.monthGen(e) + "</span><i>" + (same ? "в те же дни" : U.countdown(e)) + "</i></div>" +
      '<span class="stop__ring"><img src="' + IMG + "emblem/" + e.id + '.png" alt="" loading="lazy"></span>' +
      '<div class="stop__body">' +
        '<p class="stop__kind">' + esc(e.kind) + "</p>" +
        '<h3 class="stop__name">' + esc(e.name) + "</h3>" +
        '<p class="stop__about">' + esc(dot(U.lead(e))) + "</p>" +
        (e.extra ? '<p class="stop__extra">' + esc(e.extra) + "</p>" : "") +
        '<p class="stop__where">' + PIN + "<span>" + venueHTML(e) + "</span></p>" +
        goLink(e) +
      "</div>" +
      '<figure class="stop__photo"><img src="' + IMG + "photo/" + p + '.jpg" alt="' + esc(E.photoCaptions[p] || "") + '" loading="lazy" style="object-position:' + U.photoPos(p) + '"></figure>' +
      (e.id === "bpf" ? forum.map(function (f, j) { return '<i class="hl" style="--j:' + j + ";--c:" + forum[forum.length - 1 - j].color + '"></i>'; }).join("") : "") +
      "</li>";
  }
  (function buildRoute() {
    var main = "", i, e;
    for (i = 0; i < N; i++) {
      e = events[i];
      if (e.id === "bpf") break;
      main += stopHTML(e, i);
      if (summer(i)) {
        main += '<li class="gap" style="--n:' + events[i + 1].color + '"><span class="gap__k">лето</span><span class="gap__txt">Перерыв до ' + U.monthGen(events[i + 1]) + "</span></li>";
      }
    }
    $("stops").innerHTML = main;
    $("stops").parentNode.style.setProperty("--c0", events[0].color);

    /* Узел: промышленный форум и шесть его выставок. Каждая — своя тонкая линия со своей конечной. */
    var hub = "", M = forum.length;
    if (i < N) hub += stopHTML(events[i], i);
    forum.forEach(function (f, k) {
      var j = M - 1 - k, lines = "", q;                         /* k-я выставка занимает самую правую из оставшихся линий */
      for (q = 0; q <= j; q++) lines += '<i class="hl' + (q === j ? " hl--end" : "") + '" style="--j:' + q + ";--c:" + forum[M - 1 - q].color + '"></i>';
      hub += '<li class="sub" style="--j:' + j + ";--c:" + f.color + '">' + lines +
        '<i class="sub__dot"></i><i class="sub__lead"></i>' +
        '<span class="sub__k">' + (k === 0 ? M + " " + U.plural(M, "выставка", "выставки", "выставок") + " форума" : "") + "</span>" +
        '<a class="sub__a" href="' + f.site + '" target="_blank" rel="noopener">' +
          '<img src="' + IMG + "emblem/" + f.id + '.png" alt="" loading="lazy">' +
          '<span class="sub__t"><b>' + esc(f.name) + "</b><span>" + esc(dot(U.lead(f))) + "</span></span>" +
          '<span class="sub__go">' + ARR + "</span></a></li>";
    });
    $("hub").innerHTML = hub;
  })();

  /* ---------- Как это было ---------- */
  (function buildMosaic() {
    var frames = [["edu_umbrellas", "edu"], ["horeca_glasses", "horeca"], ["drive_entrance", "drive"], ["edu_robots", "edu"]];
    function fig(f, mod, brief) {
      var e = U.byId(f[1]);
      return '<figure class="m' + (mod ? " m--" + mod : "") + '" style="--c:' + e.color + '">' +
        '<img src="' + IMG + "photo/" + f[0] + '.jpg" alt="' + esc(E.photoCaptions[f[0]] || "") + '" loading="lazy" style="object-position:' + U.photoPos(f[0]) + '">' +
        '<figcaption class="cap"><i></i>' + esc(brief ? E.photoCaptions[f[0]] : photoCap(f[0], e)) + "</figcaption></figure>";
    }
    $("mosaic").innerHTML = fig(frames[0], "big") + '<div class="mosaic__r">' + fig(frames[1], "top") +
      '<div class="mosaic__two">' + fig(frames[2], "", true) + fig(frames[3], "", true) + "</div></div>";
  })();

  /* ---------- Площадки на проспекте ---------- */
  (function buildAvenue() {
    $("aveStops").innerHTML = ["pob14", "falcon", "manezh"].map(function (key) {
      var v = E.venues[key], num = v.address.replace(/^.*,\s*/, "");
      var list = events.filter(function (e) { return e.venue === key; });
      return '<li class="av"><span class="av__ring">' + esc(num) + "</span>" +
        '<h3 class="av__name">' + esc(v.name) + "</h3>" +
        '<p class="av__addr nw">' + esc(v.address) + "</p>" +
        '<ul class="av__list">' + list.map(function (e) {
          return '<li><a href="' + e.site + '" target="_blank" rel="noopener" style="--c:' + e.color + '"><i></i><span class="av__row"><b>' + esc(e.short || e.name) +
            '</b><span class="av__d">' + U.humanShort(e) + "</span></span></a></li>";
        }).join("") + "</ul></li>";
    }).join("");
    $("aveCap").textContent = photoCap("manezh_facade");
    $("busStop").textContent = "Остановка «" + E.transit.stop + "», автобусы:";
    $("buses").innerHTML = E.transit.buses.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
    $("hotels").innerHTML = E.hotels.map(function (hn) { return "<li>" + esc(hn) + "</li>"; }).join("");
  })();

  /* ---------- Участникам ---------- */
  $("sites").innerHTML = events.map(function (e) {
    return '<li><a href="' + e.site + '" target="_blank" rel="noopener" style="--c:' + e.color + '" aria-label="' + esc(e.name) + ': сайт выставки"><i></i>' +
      '<span class="sites__n">' + esc(e.short || e.name) + '</span><span class="sites__d">' + esc(host(e.site)) + "</span>" + ARR + "</a></li>";
  }).join("");
  $("services").innerHTML = E.services.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  $("partContact").innerHTML = '<a class="pill pill--ink" href="' + C.phoneHref + '">' + esc(C.phone) + "</a>" +
    '<a class="pill" href="mailto:' + C.email + '">' + esc(C.email) + "</a>";

  /* ---------- О компании, цифры, новости, подвал ---------- */
  $("aboutText").textContent = C.about;
  $("aboutCap").textContent = photoCap("expo_hall_pano");
  $("nums").innerHTML = E.numbers.map(function (n) { return "<li><b>" + esc(n.value) + "</b><span>" + esc(n.label) + "</span></li>"; }).join("");
  $("newsList").innerHTML = E.news.map(function (n) {
    return '<li><a href="' + n.href + '" target="_blank" rel="noopener"><time datetime="' + n.date + '">' + U.newsDate(n.date) + "</time>" +
      '<span class="board__t">' + esc(n.title) + "</span>" +
      '<img src="' + IMG + "news/" + n.img + '.jpg" alt="" loading="lazy"><span class="board__go">' + ARR + "</span></a></li>";
  }).join("");

  $("headTel").href = $("menuTel").href = C.phoneHref;
  $("headTel").textContent = $("menuTel").textContent = C.phone;
  $("footLegal").textContent = C.legal;
  $("footContacts").innerHTML = esc(C.address) + '<br><a href="' + C.phoneHref + '">' + esc(C.phone) + '</a><br><a href="mailto:' + C.email + '">' +
    esc(C.email) + "</a><br>" + esc(C.quality);
  $("footSites").innerHTML = events.map(function (e) {
    return '<a href="' + e.site + '" target="_blank" rel="noopener">' + esc(e.short || e.name) + "</a>";
  }).join("<br>");
  /* Полоса над подвалом — все восемь цветов линии подряд. */
  var step = 100 / N;
  document.querySelector(".foot__line span").style.background = "linear-gradient(90deg," + events.map(function (e, i) {
    return e.color + " " + (i * step).toFixed(2) + "% " + ((i + 1) * step).toFixed(2) + "%";
  }).join(",") + ")";

  /* ---------- Меню на телефоне ---------- */
  var burger = document.querySelector(".burger"), menu = $("menu");
  function setMenu(open) {
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.classList.toggle("is-open", open);
  }
  burger.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (ev) { if (ev.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); } });
})();
