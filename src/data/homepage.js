export const contact = {
  phonePrimary: "0216 385 14 61",
  phoneSecondary: "0216 356 06 53",
  email: "bilgi@udsigorta.com.tr",
  addressLine: "Erenköy, Ethem Efendi Cd. No: 98/1",
  district: "Kadıköy / İstanbul",
  whatsappUrl: "https://wa.me/902163851461",
  instagramUrl: "https://www.instagram.com/ulasdoruksigorta/",
  linkedinUrl: "https://www.linkedin.com/company/ula%C5%9F-doruk-sigorta/",
  facebookUrl: "https://www.facebook.com/UDSigorta",
  mapsUrl:
    "https://www.google.com/maps/place/Ula%C5%9F+Doruk+Sigorta+Acenteli%C4%9Fi+Limited+%C5%9Eirketi/",
};

export const brandAssets = {
  logo: "/ud-logo.png",
};

export const navLinks = [
  { label: "Ana Sayfa", href: "#anasayfa" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Ürünler", href: "#urunler" },
  { label: "Neden Biz", href: "#neden-biz" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "İletişim", href: "#iletisim" },
];

export const quickLinks = [
  { title: "Kasko", href: "#urunler" },
  { title: "Trafik", href: "#urunler" },
  { title: "Tamamlayıcı Sağlık", href: "#urunler" },
  { title: "İşyeri", href: "#urunler" },
];

export const serviceGroups = [
  {
    title: "Bireysel Çözümler",
    description:
      "Araç, konut, sağlık ve seyahat ihtiyaçlarınız için size uygun sigorta seçeneklerini kolayca inceleyin.",
    items: ["Kasko", "Trafik", "Konut", "DASK", "Tamamlayıcı Sağlık", "Özel Sağlık", "Seyahat Sağlık", "Bireysel Emeklilik (BES)"],
  },
  {
    title: "Kurumsal Çözümler",
    description:
      "İşletmenizin faaliyet alanına uygun sigorta çözümlerini düzenli ve anlaşılır şekilde değerlendirin.",
    items: ["İşyeri", "Nakliyat", "Mühendislik", "Grup Sağlık", "Sorumluluk", "Ferdi Kaza"],
  },
];

export const agencies = [
  { name: "Allianz Sigorta", logo: "/agencies/allianz.jpg" },
  { name: "Ray Sigorta", logo: "/agencies/ray-s.jpg" },
  { name: "HDI Sigorta", logo: "/agencies/hdi-sigorta.jpg" },
  { name: "Hepiyi Sigorta", logo: "/agencies/hepiyi.jpg" },
  { name: "MAPFRE Sigorta", logo: "/agencies/maphreee.jpg" },
  { name: "AXA Sigorta", logo: "/agencies/axa-sigorta.jpg", size: "large" },
  { name: "Magdeburger Sigorta", logo: "/agencies/magdeburger.jpg", size: "large" },
];

export const accessActions = [
  {
    title: "Teklif Al",
    text: "Birkaç adımda ihtiyacınıza uygun sigorta teklifini değerlendirin.",
    href: "#iletisim",
  },
  {
    title: "Bize Ulaşın",
    text: "Uzman ekibimizle telefon üzerinden hızlıca görüşün.",
    href: `tel:${contact.phonePrimary.replaceAll(" ", "")}`,
  },
  {
    title: "WhatsApp",
    text: "Mesaj gönderin, poliçe ve evrak süreçlerini kolayca takip edin.",
    href: contact.whatsappUrl,
  },
  {
    title: "Hasar Desteği",
    text: "Hasar anında yönlendirme ve süreç desteği için hemen iletişime geçin.",
    href: `tel:${contact.phonePrimary.replaceAll(" ", "")}`,
  },
  {
    title: "İletişim Formu",
    text: "İhtiyacınızı yazın, size en kısa sürede dönüş yapalım.",
    href: "#iletisim",
  },
  {
    title: "Konum / Adres",
    text: "Erenköy, Ethem Efendi Cd. No: 98/1, Kadıköy / İstanbul adresine yol tarifi alın.",
    href: contact.mapsUrl,
  },
];

export const products = [
  {
    title: "Kasko",
    description: "Aracınızı çarpma, hırsızlık ve hasarlara karşı güvence altına alın.",
  },
  {
    title: "Trafik",
    description: "Zorunlu trafik sigortanızı hızlı ve uygun fiyatla yaptırın.",
  },
  {
    title: "Konut",
    description: "Evinizi yangın, su baskını ve deprem risklerine karşı koruyun.",
  },
  {
    title: "DASK",
    description: "Zorunlu deprem sigortanızı kolayca yaptırın, güvenceyi ihmal etmeyin.",
  },
  {
    title: "Tamamlayıcı Sağlık",
    description: "Özel hastanelerde fark ücreti ödemeden tedavi olun.",
  },
  {
    title: "Özel Sağlık",
    description: "Size özel kapsamlı sağlık güvencesi ile rahat edin.",
  },
  {
    title: "Seyahat Sağlık",
    description: "Yurt içi ve yurt dışı seyahatlerinizde sağlık güvencesi sağlayın.",
  },
  {
    title: "İşyeri",
    description: "İş yerinizi yangın, hırsızlık ve risklere karşı koruma altına alın.",
  },
  {
    title: "Nakliyat",
    description: "Taşınan yüklerinizi olası hasarlara karşı güvenceye alın.",
  },
  {
    title: "Mühendislik",
    description: "Projelerinizi ve ekipmanlarınızı beklenmedik risklere karşı koruyun.",
  },
  {
    title: "Grup Sağlık",
    description: "Çalışanlarınız için avantajlı ve güvenli sağlık çözümleri sunun.",
  },
  {
    title: "Bireysel Emeklilik (BES)",
    description: "Geleceğiniz için düzenli birikim yapın, devlet katkısı avantajından yararlanın.",
  },
];

export const reasons = [
  {
    title: "Hızlı teklif, net bilgi",
    description: "Bekletmeden, karmaşık detaylara boğmadan süreci yönetiriz.",
  },
  {
    title: "Doğru teminat, gereksiz maliyet yok",
    description: "İhtiyacınız olmayan teminatları eklemeyiz, doğru kapsamı sunarız.",
  },
  {
    title: "Ulaşılabilir ve çözüm odaklı ekip",
    description: "Her aşamada kolay ulaşılır, hızlı destek alırsınız.",
  },
  {
    title: "Hasar anında gerçek destek",
    description: "Sadece poliçe değil, hasar sürecinde de yanınızdayız.",
  },
  {
    title: "Farklı şirketlerden en doğru teklif",
    description: "Birden fazla sigorta şirketini karşılaştırarak en uygun seçeneği sunarız.",
  },
  {
    title: "25 yıla yakın sektör deneyimi",
    description: "1999’dan beri sigorta alanında güvenle hizmet veriyoruz.",
  },
];

export const stats = [
  { value: "1999", label: "Yılından beri hizmet" },
  { value: "%100", label: "Müşteri odaklı hizmet" },
];

export const instagramPosts = [
  {
    category: "Kasko",
    title: "Yola çıkarken doğru poliçeyle riskinizi hafifletin.",
    image: "/instagram-1.jpeg",
    ratio: "portrait",
    href: "https://www.instagram.com/p/DT-t3dcgndp/",
  },
  {
    category: "Sağlık",
    title: "Tamamlayıcı sağlıkla özel hastanelerde fark ücretini azaltın.",
    image: "/instagram-2.jpeg",
    ratio: "portrait",
    href: "https://www.instagram.com/p/DUAfH9QAt9A/",
  },
  {
    category: "Tamamlayıcı Sağlık",
    title: "Anlaşmalı kurum avantajlarını takip ederek güvencenizi genişletin.",
    image: "/instagram-3.jpeg",
    ratio: "portrait",
    href: "https://www.instagram.com/p/DVvNoiJAvgm/",
  },
  {
    category: "Seyahat Sağlık",
    title: "Tatile çıkmadan önce seyahat sağlık poliçenizi ihmal etmeyin.",
    image: "/instagram-4.jpeg",
    ratio: "portrait",
    href: "https://www.instagram.com/p/DWEOs-ygtUh/",
  },
];
