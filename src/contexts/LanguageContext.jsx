import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const translations = {
  en: {
    loading: 'Loading...',
    nav: {
      home: 'home', blog: 'blog', projects: 'projects',
      analytics: 'analytics', contact: 'contact', cv: 'cv'
    },
    home: {
      subtitle: 'I turn ideas into working products, from LoRa hardware to live mobile apps.',
      bio: 'I am a second-year Mechanical Engineering student at AGÜ. I build web, mobile, simulation and hackathon projects, and I ship them.',
      btnProjects: 'VIEW PROJECTS',
      btnContact: 'CONTACT',
      featuredTitle: 'Featured Work',
      allProjects: 'All projects',
      skillsTitle: 'Technical Skills',
      ctaTitle: "Let's Talk Projects",
      ctaDesc: 'Write to me about an internship, a job or a website you need built.',
      ctaBtn: 'GET IN TOUCH',
      cvBtn: 'VIEW CV',
      timelineTitle: 'Journey'
    },
    contact: {
      title: 'Get In Touch',
      subtitle: "Let's collaborate on projects, discuss opportunities, or just chat about engineering",
      send: 'Write a Message',
      name: 'NAME', subject: 'SUBJECT', message: 'MESSAGE',
      namePlaceholder: 'Your name', subjectPlaceholder: "What's this about?", messagePlaceholder: 'Your message here...',
      contactType: 'CONTACT TYPE',
      types: ['Collaboration Inquiry', 'Investor Contact', 'Job Opportunity', 'General Question'],
      submit: 'OPEN IN EMAIL APP',
      hint: 'Your email app opens with this message ready. It is sent when you press send there.',
      opened: "Not sent yet: press send in your email app. If no app opened, copy the message and email it to",
      copy: 'Copy message', copied: 'Copied!', copyFailed: 'Could not copy. Select the text and copy it by hand.',
      direct: 'Direct Contact', social: 'Social & Professional',
      responseLabel: 'Response time:', response: 'Usually within 24 hours'
    },
    projects: {
      title: 'Projects',
      subtitle: 'Everything I have built, from engineering simulations to games',
      openModel: 'Open the 3D ConcreteWeb beacon'
    },
    blog: {
      title: 'Blog & Dev Log',
      subtitle: 'Engineering insights, project updates, and technical deep-dives',
      back: 'Back to blog',
      read: 'read',
      share: 'Share',
      copied: 'Copied!',
      notFound: 'Post not found'
    }
  },
  tr: {
    loading: 'Yükleniyor...',
    nav: {
      home: 'anasayfa', blog: 'blog', projects: 'projeler',
      analytics: 'analitik', contact: 'iletişim', cv: 'özgeçmiş'
    },
    home: {
      subtitle: 'LoRa cihazından yayındaki mobil uygulamaya, fikirleri çalışan ürüne dönüştürüyorum.',
      bio: 'AGÜ Makine Mühendisliği 2. sınıf öğrencisiyim. Web, mobil, simülasyon ve hackathon projeleri geliştiriyor, bitirip yayına alıyorum.',
      btnProjects: 'PROJELERİ GÖR',
      btnContact: 'İLETİŞİM',
      featuredTitle: 'Öne Çıkan İşler',
      allProjects: 'Tüm projeler',
      skillsTitle: 'Teknik Beceriler',
      ctaTitle: 'Projeler Hakkında Konuşalım',
      ctaDesc: 'Staj, iş ya da yaptırmak istediğin bir site için bana yazabilirsin.',
      ctaBtn: 'İLETİŞİME GEÇ',
      cvBtn: 'CV\'Yİ GÖR',
      timelineTitle: 'Yolculuk'
    },
    contact: {
      title: 'İletişime Geç',
      subtitle: 'Birlikte proje yapalım, fırsatları konuşalım ya da mühendislik üzerine sohbet edelim',
      send: 'Mesaj Yaz',
      name: 'İSİM', subject: 'KONU', message: 'MESAJ',
      namePlaceholder: 'Adın', subjectPlaceholder: 'Ne hakkında?', messagePlaceholder: 'Mesajın...',
      contactType: 'İLETİŞİM TÜRÜ',
      types: ['İş Birliği', 'Yatırımcı', 'İş Teklifi', 'Genel Soru'],
      submit: 'E-POSTA UYGULAMASINDA AÇ',
      hint: 'E-posta uygulaman bu mesajla hazır açılır. Oradan gönder dediğinde bana ulaşır.',
      opened: 'Henüz gönderilmedi: e-posta uygulamanda gönder tuşuna bas. Uygulama açılmadıysa mesajı kopyalayıp şu adrese at:',
      copy: 'Mesajı kopyala', copied: 'Kopyalandı!', copyFailed: 'Kopyalanamadı. Metni seçip elle kopyalayabilirsin.',
      direct: 'Doğrudan İletişim', social: 'Sosyal ve Profesyonel',
      responseLabel: 'Yanıt süresi:', response: 'Genelde 24 saat içinde'
    },
    projects: {
      title: 'Projeler',
      subtitle: 'Mühendislik simülasyonlarından oyunlara, yaptığım her şey',
      openModel: '3D ConcreteWeb cihazını aç'
    },
    blog: {
      title: 'Blog & Geliştirme Günlüğü',
      subtitle: 'Mühendislik notları, proje güncellemeleri ve teknik yazılar',
      back: 'Bloga dön',
      read: 'okuma',
      share: 'Paylaş',
      copied: 'Kopyalandı!',
      notFound: 'Yazı bulunamadı'
    }
  }
}

export function LanguageProvider({ children }) {
  // Dil seçimi sayfa yenilendiğinde kaybolmasın
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'tr'
    return window.localStorage.getItem('lang') === 'en' ? 'en' : 'tr'
  })

  const toggle = () => setLang(l => {
    const next = l === 'tr' ? 'en' : 'tr'
    if (typeof window !== 'undefined') window.localStorage.setItem('lang', next)
    return next
  })

  const t = translations[lang]
  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
