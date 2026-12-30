// Titles and link previews for the fixed pages. Blog posts use their own data.
// vite.config.js writes these into the HTML; App.jsx keeps the tab title in step.
export const SITE_URL = 'https://www.miracaltunbay.com.tr'
export const SITE_NAME = 'Miraç Altunbay'

export const PAGE_META = {
  '/': {
    title: { tr: 'Miraç Altunbay | Mühendislik Portfolyosu', en: 'Miraç Altunbay | Engineering Portfolio' },
    description: "AGÜ Makine Mühendisliği öğrencisi Miraç Altunbay'ın portfolyosu: ConcreteWeb, Lidia, Kayseri Pixel War, Takaslat ve canlı mühendislik demoları.",
    image: '/img/og/home.jpg'
  },
  '/projects': {
    title: { tr: 'Projeler', en: 'Projects' },
    description: 'Mühendislik simülasyonlarından mobil uygulamalara ve hackathon projelerine, yaptığım her şey.',
    image: '/img/og/home.jpg'
  },
  '/blog': {
    title: { tr: 'Blog', en: 'Blog' },
    description: 'Projelerin arkasındaki hikâyeler, teknik yazılar ve notlar.',
    image: '/img/og/home.jpg'
  },
  '/contact': {
    title: { tr: 'İletişim', en: 'Contact' },
    description: 'Staj, iş ya da birlikte yapılacak bir proje için bana yaz.',
    image: '/img/og/home.jpg'
  },
  '/cv': {
    title: { tr: 'Özgeçmiş', en: 'CV' },
    description: 'Eğitim, deneyim, projeler ve yetenekler.',
    image: '/img/og/home.jpg'
  },
  '/demos/concreteweb': {
    title: { tr: 'ConcreteWeb canlı demo', en: 'ConcreteWeb live demo' },
    description: 'Baz istasyonları çöktüğünde enkaz altından kurtarma ekiplerine LoRa ile sinyal ulaştıran ağın simülasyonu.',
    image: '/img/og/concreteweb.jpg'
  },
  '/demos/dce-sofc': {
    title: { tr: 'DCE-SOFC canlı demo', en: 'DCE-SOFC live demo' },
    description: 'Amonyak yakıtlı hibrit gemi tahrik sisteminin tarayıcıda çalışan simülasyonu.',
    image: '/img/og/dce-sofc.jpg'
  },
  '/demos/geosocial': {
    title: { tr: 'GeoSocial demo', en: 'GeoSocial demo' },
    description: 'Şu anda yakınında olanları gösteren, konuma bağlı sosyal ağın tarayıcıda çalışan demosu.',
    image: '/img/og/geosocial.jpg'
  },
  '/demos/takasla': {
    title: { tr: 'Takaslat demo', en: 'Takaslat demo' },
    description: 'Elindeki eşyayı satmadan, doğrudan başka bir eşyayla değiştirmeni sağlayan platform.',
    image: '/img/og/takaslat.jpg'
  }
}

export const pageTitle = title => (title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`)
