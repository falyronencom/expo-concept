/* Настоящее содержимое для набросков Экспофорума. Собрано 02.12.2026 с публичных страниц:
   expoforum.by (выставки, календарь 2027, новости, гостиницы, о компании) и сайтов самих выставок.
   Источник каждого числа — в README.md этой папки. Общий файл для всех набросков. */
window.EXPO = {
  asOf: "2026-12-02",

  company: {
    name: "Экспофорум",
    legal: "Выставочное унитарное предприятие «Экспофорум»",
    founded: 1994,
    about: "Одна из старейших и крупнейших компаний выставочного рынка Беларуси, учредитель Международного союза выставок и ярмарок СНГ.",
    address: "220140, Минск, ул. Притыцкого, 91, оф. 432",
    phone: "+375 17 367-34-30",
    phoneHref: "tel:+375173673430",
    email: "expo@expoforum.by",
    quality: "СТБ ISO 9001-2015"
  },

  venues: {
    manezh: { name: "Футбольный манеж", address: "пр-т Победителей, 20/2" },
    falcon: { name: "Falcon Club Арена", address: "пр-т Победителей, 20" },
    pob14: { name: "Выставочный павильон", address: "пр-т Победителей, 14" }
  },

  /* 14 выставок 2027 года — как в списке expoforum.by/exhibitions/. cta — надпись кнопки, как на сайте выставки.
     Даты «Тёмных материй» и «ДРАЙВ ЭКСПО» — 20–21 марта: так в списке и на сайтах самих выставок
     (плитка календаря 2027 на expoforum.by показывает 20–21 февраля). */
  exhibitions: [
    { id: "edu", name: "Образование и карьера", start: "2027-02-11", end: "2027-02-14",
      kind: "Выставка", edition: "24-я специализированная выставка",
      about: "для школьников, абитуриентов, студентов, выпускников вузов и родителей",
      venue: "pob14", site: "https://eduexpo.by", color: "#0f9e9a",
      photos: ["edu_easel", "edu_readers"] },
    { id: "dm", name: "Тёмные материи & ИндиХаб", short: "Тёмные материи", start: "2027-03-20", end: "2027-03-21",
      kind: "Выставка-конвент", edition: "6-я выставка-конвент",
      about: "любителей фантастики, фэнтези, косплея, комиксов, настольных и компьютерных игр",
      venue: null, site: "https://gameexpo.by/dark-matters", color: "#b42ad8", cta: "Купить билеты",
      photos: ["dm_wings", "dm_saber"] },
    { id: "drive", name: "ДРАЙВ ЭКСПО", start: "2027-03-20", end: "2027-03-21",
      kind: "Выставка", edition: "2-я выставка",
      about: "технических и экстремальных видов спорта",
      venue: "manezh", site: "https://driveexpo.by", color: "#e3172b",
      photos: ["drive_bike", "drive_stand", "drive_entrance"] },
    { id: "horeca", name: "Expo HORECA Minsk", short: "Expo HORECA", start: "2027-04-06", end: "2027-04-09",
      kind: "Выставка", edition: "35-я международная выставка индустрии гостеприимства",
      about: "Все для отелей, ресторанов и супермаркетов",
      venue: "falcon", site: "https://horecaexpo.by", color: "#b3124e", cta: "Получить билет",
      photos: ["horeca_gloves", "horeca_cups"] },
    { id: "voda", name: "Вода и тепло", start: "2027-04-13", end: "2027-04-16",
      kind: "Выставка", edition: "28-я международная специализированная выставка",
      about: "технологий и оборудования для водо- и теплоснабжения",
      extra: "6-й чемпионат монтажников «ТЕХНАРЬ Pro»",
      venue: "manezh", site: "https://vodaexpo.by", color: "#1580b8",
      photos: ["voda_master", "voda_stand2"] },
    { id: "coolvent", name: "CoolVentExpo", start: "2027-04-13", end: "2027-04-16",
      kind: "Выставка", edition: "3-я международная специализированная выставка",
      about: "оборудования для кондиционирования, вентиляции и холодоснабжения",
      venue: "manezh", site: "https://coolventexpo.by", color: "#1d5aa6",
      photos: ["coolvent_stand"] },
    { id: "game", name: "Unicon & Game Expo Minsk", short: "Unicon & Game Expo", start: "2027-09-10", end: "2027-09-12",
      kind: "Конвент и выставка", edition: "XV конвент и X выставка",
      about: "фантастики и косплея, игровой индустрии и киберспорта",
      venue: "manezh", site: "https://gameexpo.by", color: "#f2a900", cta: "Купить билеты",
      photos: ["game_hall", "game_tree"] },
    { id: "bpf", name: "Белорусский промышленный форум", short: "Промышленный форум", start: "2027-10-13", end: "2027-10-15",
      kind: "Форум", edition: "Международный выставочный проект",
      about: "Шесть выставок, симпозиумы, конференции, биржи",
      venue: "manezh", site: "https://belpromforum.by", color: "#d9312b", cta: "Получить билет",
      photos: ["bpf_helmets", "bpf_cups"] },
    { id: "industry", name: "INDUSTRY EXPO", start: "2027-10-13", end: "2027-10-15", group: "bpf",
      kind: "Выставка", edition: "30-я международная специализированная выставка",
      about: "оборудования и услуг для промышленного инжиниринга",
      venue: "manezh", site: "https://belpromforum.by/industryexpo", color: "#263f8a", photos: [] },
    { id: "chem", name: "Химия. Нефть и газ", start: "2027-10-13", end: "2027-10-15", group: "bpf",
      kind: "Выставка", edition: "26-я международная специализированная выставка",
      about: "химической и нефтегазовой промышленности и науки",
      venue: "manezh", site: "https://belpromforum.by/chemistryexpo", color: "#2b45a0", photos: [] },
    { id: "polymer", name: "Полимеры и композиты", start: "2027-10-13", end: "2027-10-15", group: "bpf",
      kind: "Выставка", edition: "10-я международная специализированная выставка",
      about: "оборудования и технологий для производства полимеров и композитов",
      venue: "manezh", site: "https://belpromforum.by/polymerexpo", color: "#0c84cc", photos: [] },
    { id: "svarka", name: "ПРОФСВАРКА", start: "2027-10-13", end: "2027-10-15", group: "bpf",
      kind: "Выставка", edition: "11-я международная специализированная выставка",
      about: "оборудования и технологий для сварки и резки",
      extra: "23-й Конкурс сварщиков Беларуси с международным участием",
      venue: "manezh", site: "https://belpromforum.by/profsvarka", color: "#0c5484",
      photos: ["bpf_helmets", "svarka_winners"] },
    { id: "smart", name: "SMART INDUSTRY EXPO", start: "2027-10-13", end: "2027-10-15", group: "bpf",
      kind: "Выставка-конференция", edition: "8-я выставка-конференция",
      about: "по цифровой трансформации реального сектора экономики",
      venue: "manezh", site: "https://belpromforum.by/smartexpo", color: "#24849c", photos: [] },
    { id: "lab", name: "LABTech", start: "2027-10-13", end: "2027-10-15", group: "bpf",
      kind: "Выставка", edition: "4-я международная специализированная выставка",
      about: "лабораторных исследований, оборудования, контроля, измерений и аналитики",
      venue: "manezh", site: "https://belpromforum.by/labtech", color: "#3c5484", photos: [] }
  ],

  /* Подписи к фото: только что на снимке, без лет, которых мы не знаем. */
  photoCaptions: {
    edu_easel: "«Образование и карьера», 2026", edu_readers: "«Образование и карьера», 2026",
    edu_umbrellas: "«Образование и карьера», 2026", edu_robots: "«Образование и карьера», 2026",
    dm_wings: "«Тёмные материи»", dm_saber: "«Тёмные материи»",
    drive_bike: "ДРАЙВ ЭКСПО", drive_stand: "ДРАЙВ ЭКСПО", drive_entrance: "ДРАЙВ ЭКСПО",
    horeca_gloves: "Expo HORECA Minsk, 2026", horeca_cups: "Expo HORECA Minsk, 2026", horeca_glasses: "Expo HORECA Minsk, 2026",
    voda_master: "«Вода и тепло», 2026", voda_stand2: "«Вода и тепло», 2026",
    coolvent_stand: "«Вода и тепло», 2026", game_hall: "Unicon & Game Expo",
    game_tree: "Unicon & Game Expo", svarka_winners: "Конкурс сварщиков на промышленном форуме, 2026",
    bpf_helmets: "Промышленный форум, 2026", bpf_cups: "Промышленный форум, 2026",
    manezh_facade: "Футбольный манеж, октябрь 2026",
    expo_hall_pano: "Выставочный зал"
  },

  /* С какого сайта фото (если не с сайта самой выставки) и какую точку кадра держать при обрезке. */
  photoSite: { coolvent_stand: "vodaexpo.by", manezh_facade: "belpromforum.by" },
  photoPos: {
    edu_easel: "66% 42%", edu_readers: "66% 40%", edu_umbrellas: "58% 40%", edu_robots: "40% 70%",
    dm_wings: "50% 30%", dm_saber: "50% 40%", horeca_gloves: "62% 55%", horeca_cups: "40% 45%",
    voda_master: "42% 45%", voda_stand2: "62% 60%", coolvent_stand: "70% 55%",
    bpf_helmets: "35% 60%", bpf_cups: "68% 60%", manezh_facade: "45% 60%", drive_bike: "50% 40%"
  },

  /* Числа — только опубликованные компанией. */
  numbers: [
    { value: "1994", label: "год основания", source: "expoforum.by, «О компании»" },
    { value: "14", label: "выставок в 2027 году", source: "expoforum.by, «Выставки»" },
    { value: "4 531", label: "посетитель — «Вода и тепло» 2026", source: "vodaexpo.by" },
    { value: "82", label: "экспонента — «Вода и тепло» 2026", source: "vodaexpo.by" },
    { value: "237", label: "сварщиков из 70 организаций — конкурс 2026", source: "expoforum.by, новость 16.10.2026" }
  ],

  news: [
    { date: "2026-10-16", title: "Результаты 22-го конкурса сварщиков Беларуси, 15–16 октября 2026 г.",
      href: "https://expoforum.by/news/5416/", img: "news_svarka_2026" },
    { date: "2026-09-30", title: "«Экспофорум» стал информационным партнёром II конференции «Логистика 360: тренды, опыт лидеров, решения»",
      href: "https://expoforum.by/news/5415/", img: "news_logistika" },
    { date: "2026-09-21", title: "«Экспофорум» — информационный партнёр III практической конференции «Повышение энергоэффективности экономики Республики Беларусь»",
      href: "https://expoforum.by/news/5414/", img: "news_energo" },
    { date: "2026-04-28", title: "Итоги выставок «Вода и тепло» и «CoolVentExpo» 2026",
      href: "https://expoforum.by/news/5411/", img: "news_voda_2026" }
  ],

  /* Услуги участникам — из бокового меню expoforum.by. */
  services: [
    "Проектирование, дизайн и строительство стендов",
    "Транспортные и экспедиторские услуги",
    "Туристическое обслуживание и размещение",
    "Сувенирная продукция",
    "Оперативное изготовление полиграфии",
    "Эффективное участие в выставке"
  ],

  hotels: ["Беларусь", "Виктория", "Minsk Marriott", "Минск", "Hampton by Hilton Minsk City Center",
    "Президент-Отель", "Европа", "The Basilian Minsk", "Willing Hotel", "BonHotel", "Green City Hotel"],

  /* Остановка и автобусы — со страницы «Тёмных материй» (gameexpo.by), для Футбольного манежа. */
  transit: { stop: "Футбольный манеж", buses: ["1", "11", "44", "44д", "91", "133"] }
};

/* Общие помощники для всех набросков */
window.EXPO_UTIL = (function () {
  var MONTHS_GEN = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  var MONTHS_SHORT = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
  function d(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }
  function today() { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  return {
    MONTHS_SHORT: MONTHS_SHORT,
    date: d,
    /* «11–14 февраля 2027» или «30 марта – 2 апреля 2027» */
    human: function (e) {
      var a = d(e.start), b = d(e.end);
      if (a.getMonth() === b.getMonth()) return a.getDate() + "–" + b.getDate() + " " + MONTHS_GEN[a.getMonth()] + " " + a.getFullYear();
      return a.getDate() + " " + MONTHS_GEN[a.getMonth()] + " – " + b.getDate() + " " + MONTHS_GEN[b.getMonth()] + " " + b.getFullYear();
    },
    /* «11–14» и «февраля» по отдельности — для крупной даты в календаре */
    days: function (e) {
      var a = d(e.start), b = d(e.end);
      if (a.getMonth() === b.getMonth()) return a.getDate() === b.getDate() ? String(a.getDate()) : a.getDate() + "–" + b.getDate();
      return a.getDate() + "." + pad(a.getMonth() + 1) + "–" + b.getDate() + "." + pad(b.getMonth() + 1);
    },
    monthGen: function (e) { var a = d(e.start), b = d(e.end); return a.getMonth() === b.getMonth() ? MONTHS_GEN[a.getMonth()] : String(b.getFullYear()); },
    /* «11–14 февраля» без года — для узких карточек */
    humanShort: function (e) {
      var a = d(e.start), b = d(e.end);
      if (a.getMonth() === b.getMonth()) return a.getDate() + "–" + b.getDate() + " " + MONTHS_GEN[a.getMonth()];
      return a.getDate() + " " + MONTHS_SHORT[a.getMonth()] + " – " + b.getDate() + " " + MONTHS_SHORT[b.getMonth()];
    },
    photoPos: function (p) { return (window.EXPO.photoPos && window.EXPO.photoPos[p]) || "50% 50%"; },
    /* «11.02 – 14.02.2027» */
    numeric: function (e) {
      var a = d(e.start), b = d(e.end);
      return pad(a.getDate()) + "." + pad(a.getMonth() + 1) + " – " + pad(b.getDate()) + "." + pad(b.getMonth() + 1) + "." + b.getFullYear();
    },
    newsDate: function (s) { var a = d(s); return pad(a.getDate()) + "." + pad(a.getMonth() + 1) + "." + a.getFullYear(); },
    /* «через 71 день», «идёт сейчас», «прошла» */
    countdown: function (e) {
      var t = today(), a = d(e.start), b = d(e.end);
      if (t > b) return "прошла";
      if (t >= a) return "идёт сейчас";
      var n = Math.round((a - t) / 86400000);
      if (n === 1) return "завтра";
      return "через " + n + " " + plural(n, "день", "дня", "дней");
    },
    daysLeft: function (e) { return Math.round((d(e.start) - today()) / 86400000); },
    /* «24-я специализированная выставка для школьников…»; описание с заглавной — отдельным предложением */
    lead: function (e) {
      var a = e.about || "", f = a.charAt(0);
      if (!a) return e.edition;
      return e.edition + (f !== f.toLowerCase() ? ". " : " ") + a;
    },
    plural: plural,
    venue: function (e) {
      var v = e.venue && window.EXPO.venues[e.venue];
      return v ? v.name + ", " + v.address : "Минск";
    },
    venueShort: function (e) {
      var v = e.venue && window.EXPO.venues[e.venue];
      return v ? (e.venue === "pob14" ? v.address : v.name) : "Минск";
    },
    upcoming: function () {
      var t = today();
      return window.EXPO.exhibitions.filter(function (e) { return d(e.end) >= t; })
        .sort(function (x, y) { return d(x.start) - d(y.start); });
    },
    byId: function (id) { return window.EXPO.exhibitions.filter(function (e) { return e.id === id; })[0]; }
  };
})();
