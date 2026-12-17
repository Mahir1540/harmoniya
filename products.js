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

// Videolar: fayllar video/ qovluğundadır (ad.mp4 + ad.jpg üz şəkli)
window.VIDEOS = [
  { f: "ulduz-qutu", d: "0:27", t: "Ulduz qutunun doldurulması",
    text: "Püstə, badam, kişmiş, qoz: hər bölmə əl ilə, təzə çərəzlə doldurulur. Bayram süfrəsi və hədiyyə üçün ən sevilən qutumuz." },
  { f: "buta-qutu", d: "0:20", t: "Buta formalı çərəz qutusu",
    text: "Milli buta naxışlı taxta qutu, 8 bölmədə müxtəlif çərəz və quru meyvə. Elçilik və Novruz üçün xüsusi seçim." },
  { f: "sini-duzumu", d: "0:53", t: "Siniyə şirniyyat düzümü",
    text: "Şəkərbura, qurabiyə və peçenyelər hörmə siniyə bir-bir düzülür. Xonça və mərasimlər üçün sifarişlə hazırlanır." },
  { f: "qirmizi-tort", d: "0:19", t: "Qırmızı çiçəkli tortun bəzədilməsi",
    text: "Şəkər xəmirindən iri çiçəklər və qızılı detallar. Tortlarımız istədiyiniz dizaynda hazırlanır." },
  { f: "cizkeyk", d: "0:13", t: "San Sebastian çizkeyki",
    text: "Kərə yağı kağızında, yüksək temperaturda bişirilən kremli çizkeyk. Hazırlanmasından vitrinə qədər." },
  { f: "tortlar", d: "0:23", t: "Gündəlik tort çeşidimiz",
    text: "Oreo, şokolad, meyvəli və karamelli tortlar, dilim pirojnalar. Hər gün təzə." },
  { f: "hediyye-qutu", d: "0:29", t: "Enerji içkili çərəz qutusu",
    text: "Kişilər üçün hədiyyə: taxta qutuda çərəz, quru meyvə və enerji içkiləri. Ad günü və təbrik üçün." },
  { f: "cay-sufresi", d: "0:17", t: "Çay süfrəsi üçün dəstlər",
    text: "Şirniyyat qutuları, konfet dəstləri və çərəz qabları. Qonaq süfrəsinə və hədiyyəyə hazır." },
  { f: "yeni-il", d: "0:22", t: "Yeni il süfrəsi",
    text: "Kivi, manqo, püstə və kəşyu ilə naxışlı qutu. Bayram masanız üçün zövqlü əlavə." },
  { f: "qutu-formalari", d: "0:30", t: "Əl işi taxta qutularımız",
    text: "Ulduz, çiçək, buta və çoxbucaqlı oyma qutular. İstədiyiniz formanı seçin, biz dolduraq." },
  { f: "magaza-vitrin", d: "0:28", t: "Mağazamızın vitrini",
    text: "Xurma çeşidləri, qablaşdırılmış şirniyyatlar və hədiyyəlik qutular. Gəlin, özünüz seçin." },
  { f: "kulic", d: "0:18", t: "Bayram kuliçləri",
    text: "Rəngarəng qablarda, şəkər şirəsi və rəngli səpintilərlə bəzədilmiş bayram kuliçləri." },
  { f: "acilis", d: "0:42", t: "Yeni mağazamızın açılışı",
    text: "Şirniyyat və çərəz aləmi yeni ünvanda: geniş çeşid, oyuncaqlar, ədviyyatlar və daha çoxu." }
];
