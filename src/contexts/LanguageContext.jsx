import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const translations = {
  en: {
    loading: 'Loading...',
    nav: {
      home: 'home', blog: 'blog', projects: 'projects',
      games: 'games', analytics: 'analytics', contact: 'contact', cv: 'cv'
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
      send: 'Send Message',
      name: 'NAME', email: 'EMAIL', subject: 'SUBJECT', message: 'MESSAGE',
      contactType: 'CONTACT TYPE',
      types: ['Collaboration Inquiry', 'Investor Contact', 'Job Opportunity', 'General Question'],
      submit: 'SEND MESSAGE', submitted: 'MESSAGE SENT!',
      direct: 'Direct Contact', social: 'Social & Professional',
      response: 'Response time: Usually within 24 hours'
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
      games: 'oyunlar', analytics: 'analitik', contact: 'iletişim', cv: 'özgeçmiş'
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
      subtitle: 'Projeler üzerinde iş birliği, fırsatlar veya mühendislik hakkında sohbet için yaz',
      send: 'Mesaj Gönder',
      name: 'İSİM', email: 'E-POSTA', subject: 'KONU', message: 'MESAJ',
      contactType: 'İLETİŞİM TÜRÜ',
      types: ['İş Birliği', 'Yatırımcı', 'İş Teklifi', 'Genel Soru'],
      submit: 'MESAJ GÖNDER', submitted: 'MESAJ GÖNDERİLDİ!',
      direct: 'Direkt İletişim', social: 'Sosyal & Profesyonel',
      response: 'Yanıt süresi: Genellikle 24 saat içinde'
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
