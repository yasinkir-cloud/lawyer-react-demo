import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MessageCircle, Scale, ChevronRight, Star, Award, Users, CheckCircle, Quote, Shield, Clock, Heart, Zap } from 'lucide-react';

const navLinks = [
  { to: '/hizmetler', label: 'Hizmetler' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/neden-biz', label: 'Neden Biz' },
  { to: '/iletisim', label: 'İletişim' }
];

const services = [
  {
    title: 'Ceza Hukuku',
    desc: 'Ağır ceza dosyalarında stratejik savunma ve kriz yönetimi.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Aile Hukuku',
    desc: 'Boşanma, velayet ve mal paylaşımı süreçlerinde şeffaf rehberlik.',
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Şirketler Hukuku',
    desc: 'Kurumsal danışmanlık, sözleşme denetimi ve uyum süreçleri.',
    image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=800&q=80'
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-midnight text-ivory flex items-center justify-center shadow-soft">
            <Scale className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-sm tracking-[0.18em] uppercase text-slate-500">Avukatlık Bürosu</p>
            <p className="text-lg font-semibold text-midnight">Aydın & Ortakları</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className="hover:text-accent transition-colors">
              {link.label}
            </Link>
          ))}
          <Link
            to="/iletisim"
            className="inline-flex items-center gap-2 rounded-full bg-midnight text-ivory px-4 py-2 text-sm hover:bg-graphite transition-colors"
          >
            Danışmanlık Al <ChevronRight className="w-4 h-4" />
          </Link>
        </nav>

        <button
          className="md:hidden p-2 rounded-full border border-slate-200"
          aria-label="Menüyü Aç/Kapat"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {open && (
          <div className="absolute top-full inset-x-0 bg-white shadow-lg border-b border-slate-100 md:hidden">
            <div className="px-6 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-slate-800 font-medium"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/iletisim"
                className="inline-flex items-center gap-2 rounded-full bg-midnight text-ivory px-4 py-2 text-sm hover:bg-graphite transition-colors"
                onClick={() => setOpen(false)}
              >
                Danışmanlık Al
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" className="pt-28 pb-20 bg-ivory">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}>
          <p className="text-sm tracking-[0.24em] uppercase text-slate-500 mb-4">Sessiz Lüks, Güçlü Savunma</p>
          <h1 className="text-4xl lg:text-5xl font-serif text-midnight leading-tight mb-6">
            Stratejik ve zarif hukuk çözümleri ile haklarınızı koruyoruz.
          </h1>
          <p className="text-lg text-slate-700 leading-relaxed mb-10">
            Uluslararası standartlarda danışmanlık, şeffaf iletişim ve sonuç odaklı yaklaşım. Güven veren, sakin ve
            zarif bir deneyim için yanınızdayız.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/iletisim"
              className="inline-flex items-center gap-2 rounded-full bg-midnight text-ivory px-5 py-3 font-medium hover:bg-graphite transition-colors"
            >
              Danışmanlık Al <ChevronRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+905551112233"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-medium text-midnight hover:border-midnight transition"
            >
              <Phone className="w-4 h-4" /> Hızlı Arama
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-accent/25 to-transparent blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl shadow-soft border border-slate-100 glass">
            <img
              src="https://images.unsplash.com/photo-1453945619913-79ec89a82c51?auto=format&fit=crop&w=1200&q=80"
              alt="Hukuk bürosu"
              className="w-full h-[420px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/40 to-transparent" />
            <div className="absolute bottom-6 left-6 text-ivory">
              <p className="text-sm uppercase tracking-[0.2em] text-accent">Güvenilirlik</p>
              <p className="text-2xl font-serif">35+ Yıllık Deneyim</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Uzmanlık Alanları</p>
            <h2 className="text-3xl font-serif text-midnight">Modern ve stratejik hizmetler</h2>
          </div>
          <Link to="/iletisim" className="hidden md:inline-flex items-center text-midnight hover:text-accent gap-2 font-medium">
            İhtiyacınızı konuşalım <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-slate-100 shadow-soft bg-white"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/50 to-transparent" />
                <div className="absolute bottom-4 left-4 text-ivory font-serif text-xl">{service.title}</div>
              </div>
              <div className="p-5 flex flex-col gap-4">
                <p className="text-slate-700 leading-relaxed">{service.desc}</p>
                <button className="self-start inline-flex items-center gap-2 text-midnight font-medium hover:text-accent transition-colors">
                  Daha fazla <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-ivory">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="space-y-5"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Hakkımızda</p>
          <h2 className="text-3xl font-serif text-midnight leading-tight">
            Uluslararası standartlarda, butik ilgiyle çalışan prestijli bir ekip.
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Kurucu Avukat Dr. Selin Aydın, Londra ve İstanbul barolarında edindiği deneyimi Türkiye’deki müvekkillerine
            aktarıyor. Finans, teknoloji ve aile hukuku alanlarında uzman ekibimiz, her dosyada stratejik yol haritası
            çıkarır ve süreci şeffaf biçimde yönetir.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Başarılı Dava', value: '950+' },
              { label: 'Yıllık Tecrübe', value: '35' },
              { label: 'Kurumsal Müşteri', value: '120+' }
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
                <p className="text-2xl font-serif text-midnight">{item.value}</p>
                <p className="text-xs tracking-wide uppercase text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-accent/20 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border border-slate-100 shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
              alt="Ofis"
              className="w-full h-[380px] object-cover"
            />
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur rounded-full px-4 py-2 flex items-center gap-2 shadow-soft">
              <Scale className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium text-midnight">Disiplinli & Güvenilir</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: '950+', label: 'Başarılı Dava', icon: Award },
    { value: '35', label: 'Yıllık Tecrübe', icon: Scale },
    { value: '120+', label: 'Kurumsal Müşteri', icon: Users },
    { value: '%98', label: 'Müşteri Memnuniyeti', icon: Star }
  ];

  return (
    <section className="py-20 bg-midnight text-ivory">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-3">Rakamlarla Başarımız</p>
          <h2 className="text-3xl font-serif">Güvenilir sonuçlar, ölçülebilir başarı</h2>
        </motion.div>
        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur border border-white/10"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-accent" />
              <p className="text-4xl font-serif mb-2">{stat.value}</p>
              <p className="text-sm uppercase tracking-wide text-slate-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: 'Mehmet Kaya',
      role: 'CEO, Teknoloji Şirketi',
      content: 'Kurumsal hukuk danışmanlığında gösterdikleri profesyonellik ve stratejik yaklaşım sayesinde kritik bir birleşme sürecini sorunsuz tamamladık.',
      rating: 5
    },
    {
      name: 'Ayşe Demir',
      role: 'Bireysel Müvekkil',
      content: 'Aile hukuku konusunda çok destek oldular. Süreç boyunca şeffaf iletişim ve empati gösterdiler. Sonuçtan çok memnunum.',
      rating: 5
    },
    {
      name: 'Can Özkan',
      role: 'Yönetim Kurulu Üyesi',
      content: 'Ceza hukuku dosyamızda gösterdikleri savunma stratejisi ve detaylı çalışma sayesinde olumlu sonuç aldık. Teşekkürler.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Müşteri Yorumları</p>
          <h2 className="text-3xl font-serif text-midnight">Müvekkillerimiz ne diyor?</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-soft p-6 space-y-4"
            >
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <Quote className="w-8 h-8 text-accent/30" />
              <p className="text-slate-700 leading-relaxed italic">"{testimonial.content}"</p>
              <div className="pt-4 border-t border-slate-100">
                <p className="font-semibold text-midnight">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Güvenilirlik',
      description: '35 yıllık tecrübemiz ve %98 müşteri memnuniyeti oranımızla, haklarınızı en iyi şekilde koruyoruz.',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Clock,
      title: 'Hızlı Çözüm',
      description: 'Acil durumlar için 7/24 destek hattımız ve hızlı müdahale ekibimizle yanınızdayız.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Heart,
      title: 'Şeffaf İletişim',
      description: 'Her adımda sizi bilgilendiriyor, süreçleri şeffaf bir şekilde yönetiyoruz. Gizli maliyet yok.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Zap,
      title: 'Stratejik Yaklaşım',
      description: 'Her dosyaya özel strateji geliştiriyor, sonuç odaklı çalışıyoruz. Sadece avukat değil, stratejik ortağınızız.',
      image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Neden Bizi Seçmelisiniz?</p>
            <h2 className="text-3xl font-serif text-midnight">Size özel çözümler, güvenilir hizmet</h2>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center text-midnight hover:text-accent gap-2 font-medium">
            Hemen iletişime geçin <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-slate-100 shadow-soft bg-white"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={reason.image}
                  alt={reason.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
                <div className="absolute top-4 left-4 p-3 rounded-xl bg-white/90 backdrop-blur shadow-soft">
                  <reason.icon className="w-6 h-6 text-accent" />
                </div>
                <div className="absolute bottom-4 left-4 text-ivory">
                  <h3 className="text-xl font-serif mb-1">{reason.title}</h3>
                </div>
              </div>
              <div className="p-5 flex flex-col gap-4">
                <p className="text-slate-700 leading-relaxed">{reason.description}</p>
                <button className="self-start inline-flex items-center gap-2 text-midnight font-medium hover:text-accent transition-colors">
                  Daha fazla <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      question: 'İlk danışmanlık ücretsiz mi?',
      answer: 'Evet, ilk 30 dakikalık danışmanlık görüşmesi ücretsizdir. Bu görüşmede durumunuzu değerlendirip size uygun stratejiyi belirliyoruz.'
    },
    {
      question: 'Dosya takibi nasıl yapılıyor?',
      answer: 'Her müvekkilimize özel bir portal üzerinden dosya durumunu takip edebilir, belgeleri görüntüleyebilir ve avukatınızla iletişim kurabilirsiniz.'
    },
    {
      question: 'Acil durumlarda ulaşabilir miyim?',
      answer: 'Acil durumlar için 7/24 destek hattımız mevcuttur. Özellikle ceza hukuku dosyalarında acil müdahale ekibimiz hazırdır.'
    },
    {
      question: 'Ücretlendirme nasıl yapılıyor?',
      answer: 'Ücretlendirme dosyanın karmaşıklığına ve süresine göre belirlenir. İlk görüşmede şeffaf bir şekilde ücret planını paylaşıyoruz.'
    }
  ];

  return (
    <section className="py-20 bg-ivory">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Sık Sorulan Sorular</p>
          <h2 className="text-3xl font-serif text-midnight">Merak ettikleriniz</h2>
        </motion.div>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-midnight pr-4">{faq.question}</span>
                <ChevronRight
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-90' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-slate-700 leading-relaxed">{faq.answer}</div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">İletişim</p>
          <h2 className="text-3xl font-serif text-midnight">Birlikte çözüm üretelim</h2>
          <p className="text-slate-700 leading-relaxed">
            Sorunuzu dinleyelim, uygun stratejiyi birlikte kurgulayalım. Telefon, e-posta veya form üzerinden 24 saat
            içinde dönüş yapıyoruz.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+905551112233"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-midnight hover:border-midnight transition"
            >
              <Phone className="w-4 h-4" /> +90 555 111 22 33
            </a>
            <a
              href="https://wa.me/905551112233"
              className="inline-flex items-center gap-2 rounded-full bg-accent text-midnight px-4 py-2 hover:bg-[#b8946f] transition"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href="mailto:info@aydinhukuk.com"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-midnight hover:border-midnight transition"
            >
              <Mail className="w-4 h-4" /> info@aydinhukuk.com
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-soft">
            <iframe
              title="Ofis Konumu"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.1530177808555!2d28.971430975596734!3d41.031934017886245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab772f5d06dd3%3A0x4c29375c2c7781d9!2sIstanbul!5e0!3m2!1sen!2str!4v1712237200000!5m2!1sen!2str"
              width="100%"
              height="240"
              loading="lazy"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-ivory rounded-3xl border border-slate-100 shadow-soft p-8 space-y-6"
        >
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-midnight">
              Ad Soyad
            </label>
            <input
              id="name"
              type="text"
              placeholder="Örn. Selin Yılmaz"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-midnight transition"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-midnight">
              E-posta
            </label>
            <input
              id="email"
              type="email"
              placeholder="ornek@mail.com"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-midnight transition"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-midnight">
              Mesajınız
            </label>
            <textarea
              id="message"
              rows="4"
              placeholder="Kısaca konuyu paylaşın..."
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-midnight transition resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex justify-center items-center gap-2 rounded-full bg-midnight text-ivory px-5 py-3 font-medium hover:bg-graphite transition-colors"
          >
            Mesajı Gönder <ChevronRight className="w-4 h-4" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Banner({ title, subtitle, eyebrow }) {
  return (
    <section className="relative mt-20 md:mt-24">
      {/* Banner content with background - starts right after header */}
      <div className="bg-midnight text-ivory pt-12 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-3"
          >
            {eyebrow && <p className="text-xs uppercase tracking-[0.24em] text-accent">{eyebrow}</p>}
            <h1 className="text-3xl md:text-4xl font-serif">{title}</h1>
            {subtitle && <p className="text-slate-200 max-w-3xl leading-relaxed">{subtitle}</p>}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <Banner
        eyebrow="Uzmanlık Alanlarımız"
        title="Hukuki çözümler, stratejik yaklaşımlar"
        subtitle="Ceza, aile ve şirketler hukukunda derin deneyim; her dosyaya özel yol haritası."
      />
      <Services />
      <Stats />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <Banner
        eyebrow="Hakkımızda"
        title="Butik ilgi, uluslararası standart"
        subtitle="Disiplinli ekip, şeffaf iletişim ve 35 yıllık deneyimle müvekkillerimizin yanındayız."
      />
      <About />
      <WhyChooseUs />
    </>
  );
}

function WhyUsPage() {
  return (
    <>
      <Banner
        eyebrow="Neden Biz"
        title="Güven veren, sakin ve stratejik"
        subtitle="Sessiz lüks tasarım dilimiz gibi; süreçlerimiz de sade, özenli ve sonuç odaklı."
      />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}

function ContactPage() {
  return (
    <>
      <Banner
        eyebrow="İletişim"
        title="Birlikte çözüm üretelim"
        subtitle="Sorunuzu dinleyelim; telefon, e-posta veya form üzerinden 24 saat içinde dönüş yapalım."
      />
      <Contact />
      <FAQ />
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-midnight text-ivory py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-lg font-serif">Aydın & Ortakları</p>
          <p className="text-sm text-slate-200">Sessiz lüks, güçlü savunma.</p>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <a href="mailto:info@aydinhukuk.com" className="inline-flex items-center gap-1 hover:text-accent transition">
            <Mail className="w-4 h-4" /> info@aydinhukuk.com
          </a>
          <span className="text-slate-400">•</span>
          <a href="tel:+905551112233" className="inline-flex items-center gap-1 hover:text-accent transition">
            <Phone className="w-4 h-4" /> +90 555 111 22 33
          </a>
        </div>
      </div>
    </footer>
  );
}

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-ivory text-midnight">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />
        <Route
          path="/hizmetler"
          element={
            <Layout>
              <ServicesPage />
            </Layout>
          }
        />
        <Route
          path="/hakkimizda"
          element={
            <Layout>
              <AboutPage />
            </Layout>
          }
        />
        <Route
          path="/neden-biz"
          element={
            <Layout>
              <WhyUsPage />
            </Layout>
          }
        />
        <Route
          path="/iletisim"
          element={
            <Layout>
              <ContactPage />
            </Layout>
          }
        />
        <Route
          path="*"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />
      </Routes>
    </>
  );
}

