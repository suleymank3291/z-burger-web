/* ═══════════════════════════════════════════════════════════════
   TEMPLATE CONFIG
   Yeni projede: bu dosyayı doldurmak yeterli.
   Her section component CONFIG'i buradan okur.
═══════════════════════════════════════════════════════════════ */
const CONFIG = {

  /* ─── Global ─── */
  marka:    "Z Burger",
  slogan:   "Ankara'nın en iddialı burgercisi.",
  sehir:    "Ankara",
  telefon:  "0534 254 0653",
  whatsapp: "905342540653",
  adres:    "Emek Mah. Veli Necdet Arığ Cd. No:26/B · Çankaya, Ankara",
  saat:     "Her gün 12:00 – 24:00",
  instagram: "https://instagram.com/_zburger",
  googleMapsUrl:   "https://www.google.com/maps/place/Z+BURGER/@39.9224996,32.8163436,17z/data=!4m8!3m7!1s0x14d34fa85bcbc63d:0xcf4ce9e9b2ce4481!8m2!3d39.9224955!4d32.8189185!9m1!1b1",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.8443379830755!2d32.816343576183094!3d39.922499585571416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34fa85bcbc63d%3A0xcf4ce9e9b2ce4481!2sZ%20BURGER!5e0!3m2!1str!2str!4v1782472255979!5m2!1str!2str",
  email:    "info@zburger.com",
  ctaLink:  "https://www.yemeksepeti.com/restaurant/h55r/z-burger-h55r",
  ctaMetin: "Sipariş Ver",

  navLinks: [
    { label: "Anasayfa",  href: "/" },
    { label: "Menümüz",   href: "/menu" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "İletişim",  href: "/iletisim" },
  ],

  /* ─── Hero ───────────────────────────────────────────────────
     Görsel eklenene kadar slaytlar renk bloğu olarak gösterilir.
     gorseller: [] bırakılırsa renk slaytları devreye girer.
  ─────────────────────────────────────────────────────────── */
  hero: {
    baslik:  "Daha önce\nyediğini unut.",
    vurgu:   "yediğini unut.",   /* italic + turuncu vurgu satırı */
    altMetin: "Ankara'nın İddialı Burgercisi",
    buton:   "Menüyü Gör",
    gorseller: [
      "/hero/hero-1.jpg",
      "/hero/hero-3.jpg",
    ] as string[],
    placeholderRenkler: ["#1A1206", "#2E1608", "#3A1A0A"],
  },

  /* ─── Karşılama ─────────────────────────────────────────── */
  karsilama: {
    etiket:  "Bölüm etiketi — Hikayemiz, Hakkımızda vb.",
    baslik:  "Başlık son satırında\nbir _italic vurgu kelimesiyle_ biter.",
    vurgu:   "biter.",
    metin:   "30-50 kelimelik marka hikayesi veya felsefesi buraya gelir. Samimi, doğal bir ton — misafiri karşılayan ilk gerçek paragraf.",
    donguRenkler: [
      "#2A2520", "#302820", "#28211A", "#342C22",
      "#2C2318", "#382E24", "#241E16", "#30271E",
    ],
  },

  /* ─── Müşteri Yorumları ─────────────────────────────────── */
  musteriYorumlari: {
    googleOrtalaması: 4.5,
    yorumSayisi: 178,
    googleYorumUrl: "https://www.google.com/maps/place/Z+BURGER/@39.9224996,32.8163436,17z/data=!4m8!3m7!1s0x14d34fa85bcbc63d:0xcf4ce9e9b2ce4481!8m2!3d39.9224955!4d32.8189185!9m1!1b1",
    yorumlar: [
      { isim: "Laus Palvi",        sure: "4 hafta önce", puan: 5, yorum: "Güler yüzlü çalışanlar, lezzetli burgerler. Mix ve Z Burger'i denedik, çok beğendik. Başarılı burgerleri için teşekkürler!" },
      { isim: "Asaf Gezgin",       sure: "4 hafta önce", puan: 5, yorum: "Güzel işletme; Z Burger ve Mix burger ikisi de denenmeli. Temiz, başarılı ve güler yüzlü çalışanlar." },
      { isim: "Merve Kaplı",       sure: "8 ay önce",    puan: 5, yorum: "Z Burger ile XL Burger aldık; hamburgerinden patatesine kadar çok lezzetli. Bol malzemeli ve doyurucu." },
      { isim: "Gamze Işık",        sure: "7 ay önce",    puan: 5, yorum: "BBQ ve XL burger yedik; burgerleri lezzetli, patatesler güzel baharatlı. Servis çok hızlı, çalışanlar çok kibar." },
      { isim: "Olgu Yurttaş",      sure: "7 ay önce",    puan: 5, yorum: "Gerçekten çok kaliteli ve lezzetli bir hamburger yedik. Çok beğendik, tavsiye ediyoruz." },
      { isim: "AlpSuha Karayasar", sure: "4 hafta önce", puan: 5, yorum: "Yemeğin kalitesi ve lezzeti gerçekten çok güzel. Hizmet veren herkes güler yüzlü, emekleri için teşekkürler." },
      { isim: "Betül Karcıoğlu",   sure: "7 ay önce",    puan: 5, yorum: "Servis çok hızlı, mekan küçük ama nezih. Hamburgerleri lezzetli, köfteleri büyük, patates porsiyonu bol." },
      { isim: "Hasan Özyanık",     sure: "2 ay önce",    puan: 5, yorum: "Uzun zamandır müdavimiyim. Lezzetli ve doyurucu; özellikle karamelize soğanları harika. İlgili ve güler yüzlü ekip." },
      { isim: "Mehmet Kulaber",    sure: "4 hafta önce", puan: 5, yorum: "Ailecek gittik; lezzet ve servis konusunda çok iyiler. Çok memnun kaldım." },
      { isim: "Hüseyin Buğra",     sure: "1 ay önce",    puan: 5, yorum: "Çok kaliteli ve lezzetli bir hamburger yedik. Çok beğendik, tavsiye ediyoruz; fiyatlar da makul." },
      { isim: "Taha Yazgan",       sure: "1 ay önce",    puan: 5, yorum: "Lezzet, kalite ve hız mükemmel; 5 yıldız az bile. Her şey çok lezzetliydi, çalışanlar çok ilgiliydi." },
      { isim: "MCN",               sure: "5 ay önce",    puan: 5, yorum: "Ankara'ya her geldiğimde uğruyorum. Çok temiz ve gerçekten hamburger yiyebileceğiniz, eti lezzetli bir mekan." },
      { isim: "Sercan Kumbasar",   sure: "6 ay önce",    puan: 5, yorum: "Böyle bir lezzet yok! Amerika'da yaşamış biri olarak orada bile böyle burger yemedim. Herkes denemeli." },
      { isim: "Dursun İslamoğlu",  sure: "7 ay önce",    puan: 5, yorum: "Hayatımda yediğim en güzel burgerdi desem abartı olmaz, tadı enfes. Samimi ortam ve ilgi için teşekkürler." },
      { isim: "Hasan Halil",       sure: "2 ay önce",    puan: 5, yorum: "Birkaç kez sipariş ettim; burgerleri çok doyurucu ve lezzetli, üstelik çok hızlı geliyor." },
    ],
  },

  /* ─── Sosyal Medya ─────────────────────────────────────── */
  sosyalMedya: {
    instagramHandle: "@_zburger",
    instagramUrl: "https://instagram.com/_zburger",
    /* Sıra _secilenler.txt ile aynı: en çok izlenen 10 reel (yalnız @_zburger) */
    yazılar: [
      "Efsane lezzetler",
      "Mekanımıza bekleriz",
      "Z Burger · Ankara",
      "Üçlü sahnede: XXL · Mix · Tavuk",
      "XXL'i denemelisin",
      "Birbirinden lezzetli",
      "Sofraya buyur",
      "Dört burger, tek sorun",
      "Her şeyi isteyenlere: Mix",
      "Hepsi lezzetli, hepsi özel",
    ],  /* Her video için kısa açıklama — carousel alt yazısı olarak görünür */
    videolar: [
      "/sosyal-medya/reel-01.mp4",
      "/sosyal-medya/reel-02.mp4",
      "/sosyal-medya/reel-03.mp4",
      "/sosyal-medya/reel-04.mp4",
      "/sosyal-medya/reel-05.mp4",
      "/sosyal-medya/reel-06.mp4",
      "/sosyal-medya/reel-07.mp4",
      "/sosyal-medya/reel-08.mp4",
      "/sosyal-medya/reel-09.mp4",
      "/sosyal-medya/reel-10.mp4",
    ] as string[],
    placeholderRenkler: [
      "#1E1C19", "#2A2318", "#251F16", "#302820",
      "#28221A", "#342C20", "#221C14", "#2C2620",
    ],
  },

} as const;

export default CONFIG;
