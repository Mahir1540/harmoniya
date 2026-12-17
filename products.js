// Harmoniya məhsul siyahısı.
// Qiymət əlavə etmək üçün məhsula price: 25 kimi sahə yazın.
window.CATEGORIES = [
  { id: "cerez",    name: "Çərəzlər",          img: "img/almond.jpg" },
  { id: "quru",     name: "Quru meyvələr",     img: "img/mulberry.jpg" },
  { id: "shirniyyat", name: "Şirniyyatlar",    img: "img/sweets-platter.jpg" },
  { id: "qutu",     name: "Hədiyyə qutuları",  img: "img/box-octagon-lokum.jpg" },
  { id: "tort",     name: "Sifarişli tortlar", img: "img/cake-wedding.jpg" }
];

window.PRODUCTS = [
  // Çərəzlər
  { id: "badam", cat: "cerez", name: "Badam (qabıqlı)", unit: "kq", step: 0.5, img: "img/almond.jpg", tag: "Populyar",
    desc: "Nazik qabıqlı, təzə badam. Süfrə və hədiyyə üçün." },
  { id: "makadamiya", cat: "cerez", name: "Makadamiya", unit: "kq", step: 0.5, img: "img/macadamia.jpg", tag: "Premium",
    desc: "Kremli dadı ilə ən dəbdəbəli qoz növü." },
  { id: "cerez-mix", cat: "cerez", name: "Çərəz qarışığı", unit: "kq", step: 0.5, img: "img/box-star-nuts.jpg",
    desc: "Fındıq, qoz, püstə, badam, araxis, noxud və kişmiş." },
  { id: "pusta", cat: "cerez", name: "Püstə", unit: "kq", step: 0.5, img: "img/box-dark-mix.jpg",
    desc: "Duzlu qovrulmuş püstə." },

  // Quru meyvələr
  { id: "tut", cat: "quru", name: "Ağ tut qurusu", unit: "kq", step: 0.5, img: "img/mulberry.jpg", tag: "Təbii",
    desc: "Şəkərsiz, günəşdə qurudulmuş ağ tut." },
  { id: "quru-mix", cat: "quru", name: "Quru meyvə çeşidi", unit: "kq", step: 0.5, img: "img/box-dried-tree.jpg",
    desc: "Şaftalı, ərik qurusu, xurma və şəkərli tut." },
  { id: "encir-kokos", cat: "quru", name: "Əncir çipsi və kokos", unit: "kq", step: 0.5, img: "img/box-square-fig.jpg", tag: "Yeni",
    desc: "Nazik doğranmış əncir qurusu və təbii kokos." },
  { id: "xurma", cat: "quru", name: "Xurma", unit: "kq", step: 0.5, img: "img/box-glass-dried.jpg",
    desc: "Yumşaq və şirəli xurma çeşidləri." },

  // Şirniyyatlar
  { id: "lokum", cat: "shirniyyat", name: "Lokum çeşidləri", unit: "kq", step: 0.5, img: "img/box-carved-lokum.jpg", tag: "Populyar",
    desc: "Rulet, kokoslu, narlı və qozlu lokumlar." },
  { id: "ziyafet", cat: "shirniyyat", name: "Ziyafət şirniyyatları", unit: "ədəd", step: 10, img: "img/sweets-platter.jpg",
    desc: "Kokoslu toplar, paxlava və mini şirniyyatlar. Tədbirlər üçün." },
  { id: "badam-lokum", cat: "shirniyyat", name: "Badamlı və qozlu lokum", unit: "kq", step: 0.5, img: "img/box-octagon-lokum.jpg",
    desc: "Badam, fındıq və qoz ilə bəzədilmiş lokum." },

  // Hədiyyə qutuları
  { id: "qutu-oktaqon", cat: "qutu", name: "Oktaqon şirniyyat qutusu", unit: "qutu", step: 1, img: "img/box-octagon-lokum.jpg", tag: "Hit",
    desc: "8 bölməli oyma taxta qutu, lokum və draje çeşidi ilə." },
  { id: "qutu-ulduz", cat: "qutu", name: "Ulduz çərəz qutusu", unit: "qutu", step: 1, img: "img/box-star-nuts.jpg", tag: "Novruz",
    desc: "8 guşəli ulduz qutu, 8 növ çərəz ilə." },
  { id: "qutu-oyma", cat: "qutu", name: "Oyma qapaqlı lokum qutusu", unit: "qutu", step: 1, img: "img/box-carved-lokum.jpg",
    desc: "Harmoniya naxışlı taxta qapaq, 4 növ lokum." },
  { id: "qutu-shushe", cat: "qutu", name: "Şüşə qapaqlı quru meyvə qutusu", unit: "qutu", step: 1, img: "img/box-glass-dried.jpg", tag: "Premium",
    desc: "Qəhvəyi taxta, şüşə qapaq, 6 bölmə." },
  { id: "qutu-kvadrat", cat: "qutu", name: "Kvadrat hədiyyə qutusu", unit: "qutu", step: 1, img: "img/box-square-fig.jpg",
    desc: "Əncir, badam, makadamiya və kokos." },
  { id: "qutu-tund", cat: "qutu", name: "Tünd naxışlı qutu", unit: "qutu", step: 1, img: "img/box-dark-mix.jpg",
    desc: "Kivi, manqo, xurma, püstə və kəşyu ilə 6 bölmə." },

  // Tortlar
  { id: "tort-toy", cat: "tort", name: "Toy və nişan tortu", unit: "kq", step: 1, img: "img/cake-wedding.jpg", tag: "Sifarişlə",
    desc: "Fərdi dizayn: tarix, adlar, fiqurlar." },
  { id: "tort-korpe", cat: "tort", name: "Körpə tortu", unit: "kq", step: 1, img: "img/cake-baby-pink.jpg", tag: "Sifarişlə",
    desc: "\"Xoş gəldin\" və ilk yaş tortları." },
  { id: "tort-usaq", cat: "tort", name: "Uşaq ad günü tortu", unit: "kq", step: 1, img: "img/cake-bears.jpg", tag: "Sifarişlə",
    desc: "Sevimli fiqurlar və adla bəzədilmiş." },
  { id: "tort-bayram", cat: "tort", name: "Bayram tortu", unit: "kq", step: 1, img: "img/cake-xmas.jpg", tag: "Sifarişlə",
    desc: "Yeni il və mövsümi bayramlar üçün." }
];

window.GALLERY = [
  { img: "img/cake-wedding.jpg", title: "Toy tortu" },
  { img: "img/cake-bears.jpg", title: "Uşaq tortu: ayıcıqlar" },
  { img: "img/box-octagon-lokum.jpg", title: "Oktaqon qutu" },
  { img: "img/cake-baby-pink.jpg", title: "Körpə tortu" },
  { img: "img/box-star-nuts.jpg", title: "Ulduz çərəz qutusu" },
  { img: "img/cake-xmas.jpg", title: "Bayram tortu" },
  { img: "img/sweets-platter.jpg", title: "Ziyafət şirniyyatları" },
  { img: "img/box-carved-lokum.jpg", title: "Oyma qutu" }
];
