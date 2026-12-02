/* Набросок «Сезон»: всё содержимое берётся из ../live_common/data.js. */
(function () {
  "use strict";
  var E = window.EXPO, U = window.EXPO_UTIL;
  var IMG = "../live_common/img/";
  var ARR = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5"/></svg>';
  var MONTH_NOM = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
  var KIND_SHORT = { "Выставка": "Выставка", "Выставка-конвент": "Конвент", "Конвент и выставка": "Конвент", "Форум": "Форум", "Выставка-конференция": "Конференция" };
  var params = new URLSearchParams(location.search);
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function domain(url) { return url.replace(/^https?:\/\//, "").replace(/\/$/, ""); }
  function byStart(a, b) { return U.date(a.start) - U.date(b.start); }

  /* Тёмный вариант цвета для подписи на белом, если цвет знака слишком светлый */
  function readable(hex) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    var l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    if (l < 0.55) return hex;
    var k = 0.62;
    return "rgb(" + Math.round(r * k) + "," + Math.round(g * k) + "," + Math.round(b * k) + ")";
  }

  var all = E.exhibitions.slice().sort(byStart);
  var up = U.upcoming();

  /* ---------- Первый экран: ближайшие выставки по одной ---------- */
  var HERO_IDS = ["edu", "dm", "drive", "horeca", "voda", "game", "bpf"];
  var slides = up.filter(function (e) { return HERO_IDS.indexOf(e.id) >= 0 && e.photos.length; });
  var cur = 0;
  var img = $("heroImg");

  function weekOf(s) {
    var d = U.date(s), y0 = new Date(d.getFullYear(), 0, 1);
    return Math.floor((d - y0) / 86400000 / 7);
  }
  /* Какой кадр первого экрана открывать по неделе: выставки форума ведут на форум, CoolVentExpo — на «Воду и тепло» */
  function slideIndexFor(e) {
    var id = e.group || (e.id === "coolvent" ? "voda" : e.id);
    for (var k = 0; k < slides.length; k++) if (slides[k].id === id) return k;
    return -1;
  }
  function drawBarcode(active) {
    var svg = $("barcode"), H = 320, N = 53, step = H / N, out = "";
    var eventWeeks = {}, activeWeeks = {};
    all.forEach(function (e) {
      for (var w = weekOf(e.start); w <= weekOf(e.end); w++) {
        if (!eventWeeks[w]) eventWeeks[w] = { slide: slideIndexFor(e), names: [] };
        eventWeeks[w].names.push(e.short || e.name);
        if (active && e.id === active.id) activeWeeks[w] = true;
      }
    });
    for (var i = 0; i < N; i++) {
      var y = (i * step).toFixed(2), ew = eventWeeks[i];
      if (ew) {
        var tip = ew.names.length > 3 ? ew.names.slice(0, 2).join(", ") + " и ещё " + (ew.names.length - 2) : ew.names.join(", ");
        out += '<g class="wk" data-slide="' + ew.slide + '"><title>' + esc(tip) + '</title>' +
          '<rect class="hit" x="0" y="' + (i * step - step * 0.5).toFixed(2) + '" width="30" height="' + (step * 1.7).toFixed(2) + '"/>' +
          '<rect class="' + (activeWeeks[i] ? "on" : "e") + '" x="0" y="' + y + '" width="30" height="' + (step * (activeWeeks[i] ? 0.72 : 0.6)).toFixed(2) + '"/></g>';
      } else out += '<rect class="w" x="0" y="' + y + '" width="30" height="1.1"/>';
    }
    svg.innerHTML = out;
  }
  $("barcode").addEventListener("click", function (ev) {
    var g = ev.target.closest(".wk");
    if (g && +g.dataset.slide >= 0) setSlide(+g.dataset.slide);
  });

  function setSlide(i, instant) {
    if (!slides.length) return;
    cur = (i + slides.length) % slides.length;
    var e = slides[cur], photo = e.photos[0];
    var start = U.date(e.start);
    document.documentElement.style.setProperty("--accent", readable(e.color));
    $("heroLabel").textContent = cur === 0 ? "Ближайшая выставка" : "В сезоне 2027 · " + MONTH_NOM[start.getMonth()];
    $("heroTitle").textContent = e.name;
    $("heroEdition").textContent = U.lead(e);
    $("heroDates").textContent = U.human(e);
    $("heroCount").innerHTML = "<b>" + esc(U.countdown(e)) + '</b> · <span class="nowrap">' + esc(U.venueShort(e)) + "</span>";
    $("heroLink").href = e.site;
    $("heroLink").setAttribute("aria-label", "Сайт выставки «" + e.name + "»");
    $("heroKind").textContent = KIND_SHORT[e.kind] || e.kind;
    $("heroNum").textContent = (cur + 1) + " / " + slides.length;
    $("heroCap").textContent = "Фото: " + (E.photoCaptions[photo] || e.name) + ", с сайта " + ((E.photoSite && E.photoSite[photo]) || domain(e.site).split("/")[0]);
    img.alt = E.photoCaptions[photo] || e.name;
    var src = IMG + "photo/" + photo + ".jpg";
    if (instant) { img.src = src; img.style.objectPosition = U.photoPos(photo); }
    else if (img.getAttribute("src") !== src) {
      img.classList.add("is-out");
      setTimeout(function () {
        img.onload = function () { img.classList.remove("is-out"); };
        img.style.objectPosition = U.photoPos(photo);
        img.src = src;
      }, 220);
    }
    drawBarcode(e);
  }
  $("heroPrev").addEventListener("click", function () { setSlide(cur - 1); });
  $("heroNext").addEventListener("click", function () { setSlide(cur + 1); });
  document.querySelector(".hero").addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowLeft") setSlide(cur - 1);
    if (ev.key === "ArrowRight") setSlide(cur + 1);
  });
  (function swipe() {
    var x0 = null, frame = document.querySelector(".hero__frame");
    frame.addEventListener("touchstart", function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
    frame.addEventListener("touchend", function (ev) {
      if (x0 === null) return;
      var dx = ev.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) setSlide(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  })();
  setSlide(Math.max(0, (parseInt(params.get("slide"), 10) || 1) - 1), true);
  window.addEventListener("load", function () {
    slides.forEach(function (e) { var p = new Image(); p.src = IMG + "photo/" + e.photos[0] + ".jpg"; });
  });

  /* ---------- Календарь сеткой ---------- */
  var grid = $("seasonGrid");
  all.forEach(function (e) {
    var a = document.createElement("a");
    a.className = "cell";
    a.href = e.site; a.target = "_blank"; a.rel = "noopener";
    a.style.setProperty("--c", e.color);
    a.dataset.month = U.date(e.start).getMonth();
    a.innerHTML =
      '<span class="cell__kind"><i></i>' + esc(e.kind) + "</span>" +
      '<span class="cell__name">' + esc(e.name) + "</span>" +
      '<span class="cell__when">' + esc(e.group ? "Промышленный форум" : U.venueShort(e)) + "</span>" +
      '<span class="cell__foot"><span class="cell__date"><b>' + U.days(e) + "</b><small>" + U.monthGen(e) + "</small></span>" +
      '<img class="cell__emb" src="' + IMG + "emblem/" + e.id + '.png" alt="" loading="lazy"></span>';
    grid.appendChild(a);
  });
  $("seasonCount").textContent = all.length;

  /* Линейка года: точка — выставка, цвет точки — цвет её знака */
  var byMonth = [[], [], [], [], [], [], [], [], [], [], [], []];
  all.forEach(function (e) { byMonth[U.date(e.start).getMonth()].push(e); });
  var months = $("months");
  var allBtn = document.createElement("button");
  allBtn.type = "button"; allBtn.className = "months__all"; allBtn.dataset.m = "all";
  allBtn.textContent = "Весь год"; allBtn.setAttribute("aria-pressed", "true");
  var ruler = document.createElement("div");
  ruler.className = "months__ruler";
  byMonth.forEach(function (list, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "m"; b.dataset.m = String(i);
    b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<span class="m__d">' + list.map(function (e) { return '<i style="--c:' + e.color + '"></i>'; }).join("") +
      '</span><span class="m__l">' + U.MONTHS_SHORT[i] + "</span>";
    b.setAttribute("aria-label", U.MONTHS_SHORT[i] + ": " + (list.length ? list.length + " " + U.plural(list.length, "выставка", "выставки", "выставок") : "выставок нет"));
    if (!list.length) b.disabled = true;
    ruler.appendChild(b);
  });
  months.appendChild(allBtn);
  months.appendChild(ruler);
  function filterMonth(m) {
    months.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.m === m ? "true" : "false"); });
    var shown = 0;
    grid.querySelectorAll(".cell").forEach(function (c) {
      var on = m === "all" || c.dataset.month === m;
      c.hidden = !on;
      if (on) { shown++; c.style.animation = "none"; void c.offsetWidth; c.style.animation = ""; }
    });
    $("seasonCount").textContent = shown;
  }
  months.addEventListener("click", function (ev) {
    var b = ev.target.closest("button");
    if (!b || b.disabled) return;
    /* повторное нажатие на выбранный месяц возвращает весь год */
    filterMonth(b.dataset.m !== "all" && b.getAttribute("aria-pressed") === "true" ? "all" : b.dataset.m);
  });

  /* Файл календаря .ics со всеми выставками — для телефона и почты */
  $("icsLink").addEventListener("click", function (ev) {
    ev.preventDefault();
    function ie(s) { return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,"); }
    function ymd(d) { return d.getFullYear() + ("0" + (d.getMonth() + 1)).slice(-2) + ("0" + d.getDate()).slice(-2); }
    var L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//expoforum-sketch//RU", "CALSCALE:GREGORIAN", "X-WR-CALNAME:" + ie("Экспофорум 2027")];
    all.forEach(function (e) {
      var end = U.date(e.end); end.setDate(end.getDate() + 1);
      L.push("BEGIN:VEVENT", "UID:" + e.id + "-2027@expoforum-sketch", "DTSTAMP:20261202T000000Z",
        "DTSTART;VALUE=DATE:" + e.start.replace(/-/g, ""), "DTEND;VALUE=DATE:" + ymd(end),
        "SUMMARY:" + ie(e.name), "LOCATION:" + ie("Минск, " + U.venue(e)), "URL:" + e.site, "END:VEVENT");
    });
    L.push("END:VCALENDAR");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/calendar;charset=utf-8" }));
    a.download = "expoforum-2027.ics";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------- Сезон в кадрах: фото с сайтов выставок ---------- */
  var WALL = ["edu_umbrellas", "horeca_cups", "bpf_cups", "game_tree", "dm_saber"];
  $("wallGrid").innerHTML = WALL.map(function (p) {
    var cap = E.photoCaptions[p] || "";
    return '<figure class="shot"><img src="' + IMG + "photo/" + p + '.jpg" alt="' + esc(cap) + '" loading="lazy" style="object-position:' + U.photoPos(p) + '">' +
      "<figcaption>" + esc(cap) + "</figcaption></figure>";
  }).join("");

  /* ---------- Участникам: знаки выставок ведут на их сайты (даты и места уже есть в календаре выше),
     ниже — услуги самой компании и её телефон ---------- */
  $("planLogos").innerHTML = all.filter(function (e) { return !e.group; }).map(function (e) {
    var d = domain(e.site), cut = d.indexOf("/");
    var host = cut < 0 ? d : d.slice(0, cut), path = cut < 0 ? "" : d.slice(cut);   /* путь на телефоне прячем: не влезает в строку */
    return '<a class="plogo" href="' + e.site + '" target="_blank" rel="noopener" aria-label="' + esc(e.name) + ": сайт выставки" + '">' +
      '<span class="plogo__img"><img src="' + IMG + "logo/" + e.id + '.png" alt="" loading="lazy"></span>' +
      '<span class="plogo__site"><span>' + esc(host) + (path ? '<i class="plogo__path">' + esc(path) + "</i>" : "") + "</span>" + ARR + "</span></a>";
  }).join("");
  $("planContact").innerHTML = '<a href="' + E.company.phoneHref + '">' + esc(E.company.phone) + "</a>" +
    '<a href="mailto:' + E.company.email + '">' + esc(E.company.email) + "</a>";

  /* ---------- Где проходят выставки ---------- */
  var VENUE_ORDER = ["manezh", "falcon", "pob14"];
  var venuesBox = $("venues");
  VENUE_ORDER.forEach(function (key) {
    var v = E.venues[key];
    var list = all.filter(function (e) { return e.venue === key && !e.group; });
    var chips = list.map(function (e) {
      return '<a href="' + e.site + '" target="_blank" rel="noopener"><img src="' + IMG + "emblem/" + e.id + '.png" alt="">' + esc(e.short || e.name) + "</a>";
    }).join("");
    var div = document.createElement("div");
    div.className = "venue";
    div.innerHTML = '<p class="venue__addr">' + esc(v.address) + "</p>" +
      '<h3 class="venue__name">' + esc(v.name) + "</h3>" +
      '<div class="venue__list">' + chips + "</div>";
    venuesBox.appendChild(div);
  });
  $("transit").innerHTML = "Футбольный манеж, Falcon Club Арена и выставочный павильон стоят на одном проспекте. " +
    "Остановка <b>«" + esc(E.transit.stop) + "»</b>: автобусы " + E.transit.buses.join(", ") + ".";
  $("hotels").innerHTML = E.hotels.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("");

  /* ---------- Услуги ---------- */
  $("servicesList").innerHTML = E.services.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");

  /* ---------- О компании и цифры ---------- */
  $("aboutTitle").textContent = "Экспофорум с " + E.company.founded + " года";
  $("aboutLead").textContent = E.company.about;
  $("facts").innerHTML = E.numbers.map(function (n) {
    return '<div class="fact"><p class="fact__v">' + esc(n.value) + '</p><p class="fact__l">' + esc(n.label) + "</p></div>";
  }).join("");

  /* ---------- Новости ---------- */
  $("newsRow").innerHTML = E.news.map(function (n) {
    return '<a class="nitem" href="' + n.href + '" target="_blank" rel="noopener"><span class="nitem__date">' + U.newsDate(n.date) +
      '</span><span class="nitem__title">' + esc(n.title) + '</span><span class="nitem__go">Читать' + ARR + "</span></a>";
  }).join("");

  /* ---------- Подвал и меню ---------- */
  var C = E.company;
  var contacts = esc(C.address) + '<br><a href="' + C.phoneHref + '">' + esc(C.phone) + '</a><br><a href="mailto:' + C.email + '">' + esc(C.email) + "</a>";
  $("footContacts").innerHTML = contacts;
  $("menuContacts").innerHTML = contacts;
  var seen = {};
  $("footSites").innerHTML = all.map(function (e) {
    var d = domain(e.site).split("/")[0];
    if (seen[d]) return "";
    seen[d] = true;
    return '<a href="https://' + d + '" target="_blank" rel="noopener">' + d + "</a><br>";
  }).join("");

  var burger = document.querySelector(".top__burger"), menu = $("menu");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (ev) { if (ev.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !menu.hidden) setMenu(false); });
})();
