import { lazy, Suspense, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Terminal, Rocket, ArrowRight, FileText } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS } from '../data/projects'
import { CV_CONTENT } from '../data/cv'
import { useLanguage } from '../contexts/LanguageContext'

// Firebase ile geliyor, ilk ekranı bekletmesin
const VisitorCounter = lazy(() => import('./VisitorCounter'))

const FEATURED = PROJECTS.filter((project) => project.featured)

export default function Home() {
  const { lang, t } = useLanguage()
  // İngilizce alan yoksa Türkçesine düş
  const pick = (item, key) => (lang === 'en' ? item[`${key}En`] ?? item[key] : item[key])
  const [terminalText, setTerminalText] = useState('')
  const fullText = 'mirac@portfolio:~$ real_projects'

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setTerminalText(fullText.substring(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 100)

    return () => clearInterval(interval)
  }, [])

  const stats = lang === 'en'
    ? [
        { value: PROJECTS.length, label: 'Projects' },
        { value: 2, label: 'Hackathons' },
        { value: 1, label: 'App on the App Store' },
        { value: 1, label: 'International workshop' }
      ]
    : [
        { value: PROJECTS.length, label: 'Proje' },
        { value: 2, label: 'Hackathon' },
        { value: 1, label: "App Store'da uygulama" },
        { value: 1, label: 'Uluslararası atölye' }
      ]

  // En yeniden eskiye
  const timeline = [
    {
      date: 'Sıradaki',
      dateEn: 'Next',
      title: 'ConcreteWeb donanım prototipi',
      titleEn: 'ConcreteWeb hardware prototype',
      desc: 'ESP32 ve LoRa modülüyle fiziksel MVP, ardından kampüste menzil testi.',
      descEn: 'A physical MVP with an ESP32 and LoRa module, followed by a range test on campus.',
      tag: 'LoRa / IoT',
      active: false
    },
    {
      date: 'Ara 2026',
      dateEn: 'Dec 2026',
      title: 'Monad Blitz Kayseri',
      desc: "Kayseri Pixel War ve TIK. İkisi de ekip projesi, ikisi de Monad testnet için yazıldı.",
      descEn: 'Kayseri Pixel War and TIK. Both team projects, both written for the Monad testnet.',
      tag: 'Hackathon',
      active: true
    },
    {
      date: 'Kas 2026',
      dateEn: 'Nov 2026',
      title: "Lidia App Store'da",
      titleEn: 'Lidia on the App Store',
      desc: 'Web ve mobil tarafını geliştirdiğim yerel reklam ve indirim uygulaması iPhone için yayına girdi.',
      descEn: 'The local ads and discounts app I develop for web and mobile went live for iPhone.',
      tag: 'Mobil ürün',
      tagEn: 'Mobile product',
      active: true
    },
    {
      date: 'Eki 2026',
      dateEn: 'Oct 2026',
      title: 'Sui Basecamp, Singapur',
      titleEn: 'Sui Basecamp, Singapore',
      desc: 'ArfDAO olarak 11 kişilik ekiple "Craft Your Own Agentic Wallet" atölyesini verdik. Masalarda katılımcılara yardım ettim.',
      descEn: 'Our 11-person ArfDAO team ran the "Craft Your Own Agentic Wallet" workshop. I helped participants at their tables.',
      tag: 'Atölye',
      tagEn: 'Workshop',
      active: true
    },
    {
      date: 'Eyl 2026',
      dateEn: 'Sep 2026',
      title: 'Stellar Hackathon Türkiye',
      desc: "Üç kişilik ekiple iki günde Ek İşler'i yazdık: ödemeyi aracı yerine akıllı kontratta tutan bir uygulama.",
      descEn: 'Three of us built Ek İşler in two days: gig payments held in a smart contract instead of by a middleman.',
      tag: 'Hackathon',
      active: true
    },
    {
      date: 'Ağu 2026',
      dateEn: 'Aug 2026',
      title: 'Altuntas Machinery stajı',
      titleEn: 'Internship at Altuntas Machinery',
      desc: 'Makine mühendisliği stajımda üretim ve mühendislik süreçlerinde görev aldım.',
      descEn: 'I worked on production and engineering processes during my mechanical engineering internship.',
      tag: 'Staj',
      tagEn: 'Internship',
      active: true
    },
    {
      date: '2026',
      title: 'James Dyson Award',
      desc: 'ConcreteWeb ile ulusal başvuru ve jüri sunumu. MVP ile tekrar başvuru daveti geldi.',
      descEn: 'National entry and jury presentation with ConcreteWeb, with an invitation to apply again with an MVP.',
      tag: 'Yarışma',
      tagEn: 'Competition',
      active: true
    },
    {
      date: 'May 2026',
      dateEn: 'May 2026',
      title: 'Takaslat Marketplace',
      desc: 'React + TypeScript ile AI destekli takas marketplace. Müzakere sistemi ve harita entegrasyonu.',
      descEn: 'An AI-assisted barter marketplace in React + TypeScript, with a negotiation system and map integration.',
      tag: 'Full-Stack',
      active: true
    },
    {
      date: 'Nis 2025',
      dateEn: 'Apr 2025',
      title: 'FedaGrup İnşaat Web Sitesi',
      titleEn: 'FedaGrup İnşaat Website',
      desc: "İlk müşteri projem. Mobil uyumlu, hızlı kurumsal web sitesi - production'da yayında.",
      descEn: 'My first client project. A fast, mobile-friendly corporate website - live in production.',
      tag: 'Client Project',
      active: true
    },
    {
      date: 'Mar 2025',
      dateEn: 'Mar 2025',
      title: 'DCE-SOFC Dijital İkiz',
      titleEn: 'DCE-SOFC Digital Twin',
      desc: 'Amonyak yakıtlı hibrit gemi tahrik sistemi için Arrhenius kinetikleriyle çalışan dijital ikiz simülasyonu.',
      descEn: 'A digital twin simulation of an ammonia-fuelled hybrid marine propulsion system, driven by Arrhenius kinetics.',
      tag: 'Termodinamik',
      tagEn: 'Thermodynamics',
      active: true
    },
    {
      date: 'Şub 2025',
      dateEn: 'Feb 2025',
      title: 'ConcreteWeb - İlk Prototip',
      titleEn: 'ConcreteWeb - First Prototype',
      desc: '6 Şubat depreminden ilham aldım. LoRa 868 MHz ile enkaz altı beacon simülasyonu geliştirdim.',
      descEn: 'Inspired by the February 6th earthquake, I built an under-rubble beacon simulation on 868 MHz LoRa.',
      tag: 'LoRa / IoT',
      active: true
    },
    {
      date: 'Eyl 2024',
      dateEn: 'Sep 2024',
      title: 'AGÜ Makine Mühendisliği',
      titleEn: 'Mechanical Engineering at AGÜ',
      desc: "Abdullah Gül Üniversitesi'nde Makine Mühendisliği'ne başladım. Mühendislik düşüncesiyle tanıştım.",
      descEn: 'I started Mechanical Engineering at Abdullah Gül University and met engineering thinking for the first time.',
      tag: 'Eğitim',
      tagEn: 'Education',
      active: true
    }
  ]

  const skills = (CV_CONTENT[lang] || CV_CONTENT.tr).skills

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-24 pb-8">
        <div className="max-w-6xl w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            {/* Terminal Header */}
            <div className="inline-block bg-terminal-darker border-2 border-terminal-text p-4 mb-8">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <p className="font-mono text-terminal-text text-left">
                {terminalText}<span className="terminal-cursor">_</span>
              </p>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-terminal-text neon-glow mb-6">
              MIRAC ALTUNBAY
            </h1>
            <p className="text-xl md:text-2xl text-terminal-secondary max-w-3xl mx-auto mb-4">
              {t.home.subtitle}
            </p>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              {t.home.bio}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/projects" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-6 md:px-8 py-3 bg-terminal-text border-2 border-terminal-text text-terminal-bg font-bold font-mono flex items-center justify-center space-x-2 hover:bg-transparent hover:text-terminal-text transition-all"
                >
                  <Rocket size={20} />
                  <span className="text-sm md:text-base">{t.home.btnProjects}</span>
                </motion.button>
              </Link>

              <Link to="/contact" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-6 md:px-8 py-3 border-2 border-terminal-secondary text-terminal-secondary font-bold font-mono hover:bg-terminal-secondary hover:text-terminal-bg transition-all text-sm md:text-base"
                >
                  {t.home.btnContact}
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
          >
            {stats.map((stat, i) => (
              <div key={i} className="bg-terminal-darker border border-terminal-border p-4 text-center">
                <div className="text-3xl font-bold text-terminal-text">{stat.value}</div>
                <div className="text-xs text-gray-400 font-mono mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-terminal-text neon-glow mb-12 text-center">
            {t.home.featuredTitle}
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURED.map((project, index) => (
              <div key={project.id} className={index === 0 ? 'md:col-span-2' : ''}>
                <ProjectCard project={project} wide={index === 0} />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/projects" className="inline-flex items-center gap-2 text-terminal-secondary font-mono hover:underline">
              {t.home.allProjects} ({PROJECTS.length})
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-terminal-text neon-glow mb-12 text-center">
            {t.home.timelineTitle}
          </h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-terminal-border" />
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16 pb-10"
              >
                <div className={`absolute left-4 w-5 h-5 border-2 rotate-45 ${item.active ? 'bg-terminal-text border-terminal-text' : 'bg-terminal-bg border-terminal-border'}`} />
                <div className="bg-terminal-darker border border-terminal-border p-4">
                  <div className="flex items-start justify-between gap-3 mb-2 flex-wrap">
                    <h3 className="text-terminal-text font-bold font-mono">{pick(item, 'title')}</h3>
                    <span className={`text-xs font-mono px-2 py-1 border ${item.active ? 'text-terminal-accent border-terminal-accent' : 'text-gray-500 border-terminal-border'}`}>
                      {pick(item, 'date')}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">{pick(item, 'desc')}</p>
                  {item.tag && (
                    <span className="inline-block mt-2 text-xs font-mono text-terminal-secondary border border-terminal-secondary px-2 py-0.5">
                      {pick(item, 'tag')}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-20 px-4 bg-terminal-darker">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-terminal-text neon-glow mb-12 text-center">
            {t.home.skillsTitle}
          </h2>

          <div className="grid sm:grid-cols-2 gap-8">
            {skills.map((group) => (
              <div key={group.label}>
                <h3 className="text-terminal-secondary font-mono mb-3">{group.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="px-2 py-1 bg-terminal-bg border border-terminal-text/30 text-gray-300 text-sm font-mono">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-terminal-darker border-2 border-terminal-text p-12"
          >
            <Terminal size={48} className="text-terminal-text mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-terminal-text neon-glow mb-4">
              {t.home.ctaTitle}
            </h2>
            <p className="text-gray-400 mb-8">
              {t.home.ctaDesc}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 bg-terminal-text border-2 border-terminal-text text-terminal-bg font-bold font-mono hover:bg-transparent hover:text-terminal-text transition-all"
                >
                  {t.home.ctaBtn}
                </motion.button>
              </Link>
              <Link to="/cv">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 border-2 border-terminal-accent text-terminal-accent font-bold font-mono hover:bg-terminal-accent hover:text-white transition-all flex items-center space-x-2"
                >
                  <FileText size={20} />
                  <span>{t.home.cvBtn}</span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Suspense fallback={null}>
        <VisitorCounter embedded />
      </Suspense>
    </div>
  )
}
