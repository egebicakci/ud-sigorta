import { useEffect, useState } from "react";
import SectionHeading from "./components/SectionHeading";
import { ArrowRightIcon, CheckIcon, CloseIcon, MenuIcon } from "./components/Icons";
import {
  accessActions,
  agencies,
  brandAssets,
  contact,
  instagramPosts,
  navLinks,
  products,
  quickLinks,
  reasons,
  serviceGroups,
  stats,
} from "./data/homepage";

function slugify(text) {
  return text
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");
}

function getProductDisplayName(title) {
  return title.includes("Sigort")
    ? title
    : `${title} Sigortası`;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validatePhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return /^0?5\d{9}$/.test(digits);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [topBarOpen, setTopBarOpen] = useState(true);
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen || activeProduct ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, activeProduct]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[linear-gradient(180deg,#eff7fc_0%,#ffffff_28%,#f4f8fc_100%)] pb-24 text-slate-800 md:pb-0">
      {topBarOpen ? <TopBar onClose={() => setTopBarOpen(false)} /> : null}
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Services />
        <AgencySection />
        <QuickAccess />
        <Products onSelectProduct={setActiveProduct} />
        <WhyUs />
        <About />
        <Instagram />
      </main>
      <Footer />
      <MobileStickyActions />
      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
}

function TopBar({ onClose }) {
  const tickerItems = [
    "15 dk içinde teklif alın",
    "1999’dan beri güvenilir hizmet",
    "WhatsApp üzerinden hızlı iletişim",
    "Bireysel ve kurumsal sigorta çözümleri",
    "Hasar süreçlerinde aktif destek",
    "Kadıköy Erenköy’de hizmet",
  ];
  const loopedTickerItems = [...tickerItems, ...tickerItems];

  return (
    <div className="border-b border-brand-primary/10 bg-brand-primary text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="ticker-fade relative min-w-0 flex-1 overflow-hidden">
          <div className="top-ticker flex w-max items-center gap-6 whitespace-nowrap text-sm text-white/90">
            {loopedTickerItems.map((item, index) => (
              <div key={`${item}-${index}`} className="flex items-center gap-6">
                <span>{item}</span>
                <span className="text-white/35">•</span>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Bildirim bandını kapat"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/80 transition hover:bg-white/14 hover:text-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
        <a href="#anasayfa" className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md sm:h-16 sm:w-16">
            <img src={brandAssets.logo} alt="Ulaş Doruk Sigorta logosu" className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
          </div>
          <div>
            <div className="text-lg font-semibold text-slate-950">Ulaş Doruk Sigorta</div>
            <div className="text-sm text-slate-500">1999'dan beri güven veren çözümler</div>
          </div>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href} className="text-[15px] font-medium text-slate-600 transition hover:text-brand-primary">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#iletisim"
            className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20 transition hover:bg-brand-secondary"
          >
            <span className="!text-white">Teklif Al</span>
            <ArrowRightIcon className="h-4 w-4 text-white" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Menüyü aç"
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-[0_20px_45px_rgba(15,23,42,0.10)] backdrop-blur lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-base font-medium text-slate-700 transition hover:border-brand-secondary hover:text-brand-primary" onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="#iletisim" className="rounded-full bg-brand-primary px-5 py-3 text-center text-sm font-semibold text-white" onClick={() => setMenuOpen(false)}>
              Teklif Al
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="anasayfa" className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(circle_at_top_left,_rgba(57,151,205,0.18),_transparent_40%),radial-gradient(circle_at_top_right,_rgba(18,42,112,0.14),_transparent_32%)]" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <span className="inline-flex max-w-full rounded-full border border-brand-secondary/20 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-secondary shadow-sm sm:text-xs sm:tracking-[0.28em]">
            Bireysel ve Kurumsal Sigorta Çözümleri
          </span>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            İhtiyacınıza Uygun Sigortayı Birlikte Seçelim.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Araçtan sağlığa, konuttan işyerine kadar tüm ihtiyaçlarınızı analiz ediyor, size en uygun çözümleri hızlı ve net şekilde sunuyoruz.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#iletisim"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-primary/20 transition hover:bg-brand-secondary"
            >
              <span className="text-white">Teklif Al</span>
              <ArrowRightIcon className="h-4 w-4 text-white" />
            </a>
            <a
              href="#neden-biz"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-brand-secondary hover:text-brand-primary"
            >
              Neden Biz
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            {quickLinks.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-center text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-secondary hover:text-brand-primary"
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>

        <div className="relative order-first lg:order-none">
          <div className="rounded-[2rem] border border-white/70 bg-white p-4 shadow-[0_30px_80px_rgba(18,42,112,0.14)] sm:p-6">
            <div className="rounded-[1.75rem] bg-[linear-gradient(160deg,#122a70_0%,#163687_48%,#3997cd_100%)] p-5 text-white sm:p-6">
              <p className="text-sm font-medium text-white/72">Güven, erişilebilirlik ve netlik</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/15 bg-white/8 p-4 backdrop-blur min-h-[112px]">
                    <div className="text-3xl font-semibold">{item.value}</div>
                    <div className="mt-2 text-sm leading-6 text-white/75">{item.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-white/10 p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-white/15 p-2">
                    <CheckIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold">Hasar anında da yanınızdayız</div>
                    <p className="mt-2 text-sm leading-6 text-white/72">
                      Sadece poliçe düzenlemekle kalmıyor, ihtiyaç duyduğunuz anda süreç takibini de birlikte yürütüyoruz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="hizmetler" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Hizmetler"
        title="İhtiyacınıza uygun sigorta çözümlerini kolayca bulun."
        description="Bireysel ve kurumsal sigorta seçeneklerini sizin için sade, net ve anlaşılır şekilde sunuyoruz."
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {serviceGroups.map((group) => (
          <article
            key={group.title}
            className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_25px_60px_rgba(15,23,42,0.06)] sm:p-8"
          >
            <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-brand-soft/30 blur-3xl" />
            <h3 className="text-2xl font-semibold text-slate-950">{group.title}</h3>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">{group.description}</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <a
                  key={item}
                  href="#urunler"
                  className="inline-flex min-h-12 items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-brand-secondary hover:text-brand-primary"
                >
                  {item}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function QuickAccess() {
  return (
    <section className="bg-brand-primary py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hızlı Erişim"
          title="En çok ihtiyaç duyulan işlemler tek ekranda."
          description="Teklif, iletişim, hasar desteği ve konum gibi başlıklara tek bakışta ulaşılabilen bir giriş alanı tasarladık."
          theme="dark"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {accessActions.map((action) => (
            <a
              key={action.title}
              href={action.href}
              className="group rounded-[1.75rem] border border-white/12 bg-white/8 p-5 transition hover:-translate-y-1 hover:bg-white/12 sm:p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold">{action.title}</h3>
                <ArrowRightIcon className="h-5 w-5 text-white/70 transition group-hover:translate-x-1" />
              </div>
              <p className="mt-4 text-sm leading-6 text-white/72">{action.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function AgencySection() {
  const marqueeLogos = [...agencies, ...agencies];

  return (
    <section id="acenteliklerimiz" className="bg-[linear-gradient(180deg,#f7fbff_0%,#eef5fb_100%)] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Acenteliklerimiz"
          title="Acenteliklerimiz."
          description="Bağlı olduğumuz sektörün önde gelen sigorta şirketleri sayesinde müşterilerimize daha geniş alternatiflerle güvenilir çözümler sunuyoruz."
          align="center"
        />
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_25px_60px_rgba(15,23,42,0.06)] sm:p-5">
          <div className="agency-marquee flex w-max gap-4">
            {marqueeLogos.map((agency, index) => (
              <div
                key={`${agency.name}-${index}`}
                className="flex min-h-28 min-w-[220px] items-center justify-center rounded-[1.5rem] border border-slate-200 bg-white px-6 py-5 transition hover:border-brand-secondary hover:shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
              >
                <img
                  src={agency.logo}
                  alt={agency.name}
                  className={`w-full object-contain ${
                    agency.size === "large" ? "max-h-20" : "max-h-14"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Products({ onSelectProduct }) {
  return (
    <section id="urunler" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Öne Çıkan Ürünler"
        title="İhtiyacınıza uygun sigorta çözümlerini keşfedin."
        description="Farklı ihtiyaçlara yönelik sigorta çözümlerini sade ve anlaşılır şekilde inceleyin."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <button
            type="button"
            key={product.title}
            id={`urun-${slugify(product.title)}`}
            onClick={() => onSelectProduct(product)}
            className="group w-full rounded-[1.75rem] border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-brand-secondary hover:shadow-[0_20px_40px_rgba(57,151,205,0.12)] sm:p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-sm font-semibold text-brand-primary">
              {String(index + 1).padStart(2, "0")}
            </div>
            <h3 className="mt-5 text-xl font-semibold text-slate-950">{product.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{product.description}</p>
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductModal({ product, onClose }) {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [shouldShake, setShouldShake] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (!product) return;

    setStatus("idle");
    setErrorMessage("");
    setFieldErrors({});
    setShouldShake(false);
    setFormData({
      name: "",
      phone: "",
      email: "",
      message: "",
    });
  }, [product]);

  if (!product) return null;

  function handleChange(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));

    if (fieldErrors[field]) {
      setFieldErrors((current) => {
        const nextErrors = { ...current };
        delete nextErrors[field];
        return nextErrors;
      });
    }
  }

  function triggerShake() {
    setShouldShake(true);
    window.setTimeout(() => setShouldShake(false), 450);
  }

  function validateForm() {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Ad soyad alanı zorunludur.";
    }

    if (!validatePhone(formData.phone)) {
      nextErrors.phone = "Telefon numarasını 05xx xxx xx xx formatında girin.";
    }

    if (!validateEmail(formData.email)) {
      nextErrors.email = "Geçerli bir e-posta adresi girin.";
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatus("error");
      setErrorMessage("Lütfen vurgulanan alanları kontrol edin.");
      triggerShake();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        product: getProductDisplayName(product.title),
        message: formData.message.trim(),
        _subject: `${getProductDisplayName(product.title)} talep formu`,
      };

      const response = await fetch("https://formsubmit.co/ajax/bilgi@udsigorta.com.tr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || result.success === "false") {
        throw new Error("Form gönderimi sırasında bir sorun oluştu.");
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      triggerShake();
      setErrorMessage(error.message || "Form gönderilemedi. Lütfen tekrar deneyin.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl rounded-[1.75rem] bg-white p-5 shadow-[0_30px_80px_rgba(15,23,42,0.25)] max-h-[92vh] overflow-y-auto sm:rounded-[2rem] sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Popup kapat"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:text-slate-900"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="max-w-xl">
          <span className="inline-flex rounded-full border border-brand-secondary/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-brand-primary">
            Hızlı İletişim Formu
          </span>
          <h3 className="mt-5 text-3xl font-semibold text-slate-950">{getProductDisplayName(product.title)} için teklif isteyin.</h3>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Bilgilerinizi bırakın, ekibimiz sizinle kısa sürede iletişime geçsin ve ihtiyacınıza uygun teklifi hazırlasın.
          </p>
        </div>

        <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit} noValidate>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Ad Soyad
            <input
              type="text"
              name="name"
              placeholder="Adınızı yazın"
              value={formData.name}
              onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))}
              required
              className="min-h-12 rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-brand-secondary"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Telefon
            <input
              type="tel" inputMode="tel" autoComplete="tel"
              name="phone"
              placeholder="05xx xxx xx xx"
              value={formData.phone}
              onChange={(event) => setFormData((current) => ({ ...current, phone: event.target.value }))}
              required
              className="min-h-12 rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-brand-secondary"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
            E-posta
            <input
              type="email" inputMode="email" autoComplete="email"
              name="email"
              placeholder="ornek@mail.com"
              value={formData.email}
              onChange={(event) => setFormData((current) => ({ ...current, email: event.target.value }))}
              required
              className="min-h-12 rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-brand-secondary"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
            İlgilendiğiniz Ürün
            <input
              type="text"
              value={getProductDisplayName(product.title)}
              readOnly
              className="min-h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-600 outline-none"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700 sm:col-span-2">
            Mesajınız
            <textarea
              rows="5"
              name="message"
              placeholder="İhtiyacınızı kısaca yazabilirsiniz"
              value={formData.message}
              onChange={(event) => setFormData((current) => ({ ...current, message: event.target.value }))}
              className="min-h-12 rounded-2xl border border-slate-200 px-4 py-3 text-base outline-none transition focus:border-brand-secondary"
            />
          </label>
          {status === "success" ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 sm:col-span-2">
              Form başarıyla iletildi. İlk kullanımda e-posta adresi için FormSubmit onayı gerekebilir.
            </div>
          ) : null}
          {status === "error" ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 sm:col-span-2">
              {errorMessage}
            </div>
          ) : null}
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-secondary disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === "submitting" ? "Gönderiliyor..." : "Formu Gönder"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function WhyUs() {
  return (
    <section id="neden-biz" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] bg-[linear-gradient(155deg,#122a70_0%,#1d448f_45%,#3997cd_100%)] p-8 text-white shadow-[0_35px_80px_rgba(18,42,112,0.22)]">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/72">Neden Biz</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
            Sigortada doğruyu seçmeniz için yanınızdayız.
          </h2>
          <p className="mt-5 text-base leading-7 text-white/75">
            Ulaş Doruk Sigorta olarak ihtiyacınızı analiz eder, gereksiz teminatları eleyerek size en uygun çözümü hızlı ve açık şekilde sunarız.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((item) => (
            <div key={item.title} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft">
                <CheckIcon className="h-5 w-5 text-brand-primary" />
              </div>
              <p className="mt-5 text-lg font-semibold leading-7 text-slate-900">{item.title}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="hakkimizda" className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <div>
          <SectionHeading
            eyebrow="Hakkımızda"
            title="Sigortada doğru seçimi kolaylaştırıyoruz."
            description="Ulaş Doruk Sigorta, bireysel ve kurumsal müşterilerine doğru bilgilendirme, anlaşılır ürün seçimi ve sürdürülebilir hizmet anlayışıyla destek olur."
          />
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600">
            Araç, sağlık, konut, seyahat ve ticari branşlarda müşterilerimizin ihtiyaçlarını dikkatle değerlendiriyor; yalnızca poliçe sunmak yerine karar sürecini kolaylaştıran bir çözüm ortaklığı kuruyoruz.
          </p>
        </div>
        <div className="grid gap-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
          <InfoRow label="Konum" value={`${contact.addressLine}, ${contact.district}`} />
          <InfoRow label="Hizmet yaklaşımı" value="Bireysel ve kurumsal çözümler" />
          <InfoRow label="Deneyim" value="1999'dan beri sigorta danışmanlığı" />
          <InfoRow label="İletişim" value={`${contact.phonePrimary} / ${contact.email}`} />
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="rounded-[1.5rem] border border-white bg-white p-5 shadow-sm">
      <div className="text-sm font-semibold text-brand-secondary">{label}</div>
      <div className="mt-2 text-base leading-7 text-slate-700">{value}</div>
    </div>
  );
}

function Instagram() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Instagram"
            title="Sigortayı takip etmek burada daha kolay."
            description="Karmaşık detayları sade anlatıyoruz. Güncel içerikler için Instagram’da bizi takip edin."
          />
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 block rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)]"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <img src="/ud-logo.png" alt="Ulaş Doruk Sigorta" className="h-10 w-10 object-contain" />
              </div>
              <div>
                <div className="text-base font-semibold text-slate-950">@ulasdoruksigorta</div>
                <div className="text-sm text-slate-500">Sigorta içerikleri, ürün anlatımları ve hızlı bilgilendirmeler</div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-slate-50 px-3 py-4">
                <div className="text-lg font-semibold text-slate-950">181</div>
                <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Post</div>
              </div>
              <div className="rounded-2xl bg-slate-50 px-3 py-4">
                <div className="text-lg font-semibold text-slate-950">304</div>
                <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Takipçi</div>
              </div>
              <div className="rounded-2xl bg-slate-50 px-3 py-4">
                <div className="text-lg font-semibold text-slate-950">27</div>
                <div className="text-xs uppercase tracking-[0.18em] text-slate-500">Takip</div>
              </div>
            </div>
          </a>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {instagramPosts.map((post, index) => (
            <a
              key={post.title}
              href={post.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,23,42,0.10)]"
            >
              <div
                className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5] bg-slate-100"
              >
                <img
                  src={post.image}
                  alt={`${post.category} Instagram paylaşımı`}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,42,112,0.02),rgba(7,15,35,0.72))]" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 text-xs font-medium text-white/80">
                  <span>@ulasdoruksigorta</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="absolute inset-x-3 bottom-3 rounded-[1.25rem] border border-white/10 bg-black/30 p-4 backdrop-blur-md">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">{post.category}</div>
                  <p className="mt-2 text-sm font-semibold leading-6 text-white">{post.title}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8 text-center">
        <a
          href={contact.instagramUrl}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-secondary hover:text-brand-primary"
        >
          Instagram Profiline Git
          <ArrowRightIcon className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

function MobileStickyActions() {
  return (
    <div className="mobile-safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-4 py-3 shadow-[0_-14px_30px_rgba(15,23,42,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3">
        <a
          href={contact.whatsappUrl}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-primary/15 bg-brand-soft px-4 text-sm font-semibold text-brand-primary"
        >
          WhatsApp
        </a>
        <a
          href="#iletisim"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-primary px-4 text-sm font-semibold text-white shadow-lg shadow-brand-primary/20"
        >
          Teklif Al
        </a>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer id="iletisim" className="bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-soft">İletişim</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Sigorta ihtiyaçlarınız için bizimle iletişime geçin.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Teklif almak, ürünleri karşılaştırmak veya hasar sürecinde destek istemek için bize telefon, e-posta ya da WhatsApp üzerinden ulaşabilirsiniz.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <FooterCard title="Telefon" value={`${contact.phonePrimary} / ${contact.phoneSecondary}`} href={`tel:${contact.phonePrimary.replaceAll(" ", "")}`} />
            <FooterCard title="E-posta" value={contact.email} href={`mailto:${contact.email}`} />
            <FooterCard title="Adres" value={`${contact.addressLine}, ${contact.district}`} href={contact.mapsUrl} />
            <FooterCard title="WhatsApp" value="Hızlı mesaj ve belge paylaşımı" href={contact.whatsappUrl} />
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-white">Sosyal Medya</h3>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <a className="rounded-full border border-white/10 px-4 py-2 transition hover:border-brand-soft hover:text-white" href={contact.instagramUrl}>
                Instagram
              </a>
              <a className="rounded-full border border-white/10 px-4 py-2 transition hover:border-brand-soft hover:text-white" href={contact.linkedinUrl}>
                LinkedIn
              </a>
              <a className="rounded-full border border-white/10 px-4 py-2 transition hover:border-brand-soft hover:text-white" href={contact.facebookUrl}>
                Facebook
              </a>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-white">Konum</h3>
            <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-white/10">
              <iframe
                title="Ulaş Doruk Sigorta Google Maps"
                src="https://www.google.com/maps?q=Ula%C5%9F%20Doruk%20Sigorta%20Acenteli%C4%9Fi%20Limited%20%C5%9Eirketi&z=15&output=embed"
                className="h-[320px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={contact.mapsUrl}
              className="mt-4 inline-flex text-sm font-medium text-brand-soft transition hover:text-white"
            >
              Google Maps'te aç
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-base text-slate-300 sm:px-6 lg:flex-row lg:items-center lg:justify-center lg:px-8">
          <p>© 2026 Ulaş Doruk Sigorta. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCard({ title, value, href }) {
  return (
    <a href={href} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 transition hover:border-brand-soft hover:bg-white/8">
      <div className="text-sm font-semibold text-brand-soft">{title}</div>
      <div className="mt-2 text-base leading-7 text-slate-200">{value}</div>
    </a>
  );
}

export default App;

