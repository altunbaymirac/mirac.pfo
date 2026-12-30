import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Terminal, Zap } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

const RESPONSES_TR = {
  greetings: [
    "Merhaba! Ben Mirac'ın portfolio asistanıyım. Size nasıl yardımcı olabilirim?",
    "Hey! Mirac hakkında merak ettiğin bir şey var mı?",
    "Selam! Projeler, eğitim veya iletişim hakkında soru sorabilirsin."
  ],
  
  projects: {
    concreteweb: "ConcreteWeb: Building-level LoRa HUB mesh and rescue triage simulation. Beacons are registered to rooms during installation and do not report GPS. /demos/concreteweb has the live demo.",
    dce: "DCE-SOFC: Amonyak yakıtlı hibrid deniz taşıtı. Sıfır CO₂ emisyonu! Arrhenius kimyası ve yakıt hücresi teknolojisi. /demos/dce-sofc'de simülasyon var!",
    geosocial: "Puls: Lokasyon tabanlı sosyal network. React Native + Firebase. GPS tracking ve check-in sistemi. /demos/geosocial'da mockup var!",
    lidia: "Lidia: Yerel işletmelerin reklamını izleyip o işletmede geçen indirim kazandığın uygulama. Kasım 2026'dan beri App Store'da. lidiamedia.com",
    sui: "Ekim 2026'da ArfDAO'nun 11 kişilik ekibiyle Singapur'daki Sui Basecamp'te 'Craft Your Own Agentic Wallet' atölyesini verdik. Mirac masalarda katılımcılara yardım etti. Yazısı: /blog/sui-basecamp-singapur",
    hackathon: "Hackathon projeleri (hepsi ekip işi):\n\n• Kayseri Pixel War - Monad Blitz, zincir üstü harita oyunu\n• TIK - Monad Blitz, anında iş ödemesi\n• Ek İşler - Stellar Hackathon Türkiye",
    all: "Öne çıkan işler:\n\n1. ConcreteWeb - Acil durum LoRa ağı\n2. Lidia - App Store'da yayında\n3. Sui Basecamp atölyesi\n4. Kayseri Pixel War\n5. Takaslat - Takas platformu\n\nTamamı /projects sayfasında. Hangisini anlatayım?"
  },
  
  education: "Mirac, Abdullah Gül Üniversitesi (AGÜ) Makine Mühendisliği 2. sınıf öğrencisi. 2026 yazında Altuntas Machinery'de staj yaptı.",
  
  skills: "Beceriler:\n• React, React Native, Firebase\n• Java, JavaScript, Full-stack\n• LoRa, GPS, Mesh Networks\n• Termodinamik, Arrhenius kimyası\n• Mobile app geliştirme",
  
  contact: "İletişim:\n• Email: mirac.altunbay@agu.edu.tr\n• GitHub: github.com/altunbaymirac\n• LinkedIn: Miraç Altunbay\n• Instagram: @altunbay.mirac\n\n/contact sayfasından form da doldurabilirsin!",
  
  games: "Mirac iki mobil oyun geliştiriyor:\n\n• Götür - 3D kurye şirketi oyunu\n• Boneless Bob - fizik bulmacası prototipi\n\nİkisi de /projects sayfasında.",
  
  cv: "Güncel özgeçmişi /cv sayfasında görüntüleyebilir ve yazdırma seçeneğiyle PDF olarak kaydedebilirsin.",
  
  default: [
    "Hmm, tam anlayamadım. Şunları sorabilirsin:\n• Projeler hakkında\n• Eğitim/okul\n• İletişim bilgileri\n• CV indirme",
    "Bu konuda bilgim yok. 'projeler', 'iletişim', 'eğitim' veya 'cv' hakkında soru sorabilirsin!",
    "Anlamadım. 'help' yaz, sana yardımcı olayım!"
  ],
  
  help: "Şunları sorabilirsin:\n\n• 'projeler' - Öne çıkan işler\n• 'lidia', 'sui', 'hackathon' - Yeni işler\n• 'concreteweb' - ConcreteWeb projesi detay\n• 'eğitim' veya 'okul' - Üniversite bilgisi\n• 'iletişim' - Email, sosyal medya\n• 'beceriler' veya 'skills' - Teknik yetenekler\n• 'cv' - CV sayfası"
}

const RESPONSES_EN = {
  greetings: [
    "Hi! I'm Mirac's portfolio assistant. How can I help you?",
    "Hey! Anything you're curious about regarding Mirac?",
    "Hello! You can ask about the projects, education or contact details."
  ],

  projects: {
    concreteweb: "ConcreteWeb: Building-level LoRa HUB mesh and rescue triage simulation. Beacons are registered to rooms during installation and do not report GPS. /demos/concreteweb has the live demo.",
    dce: "DCE-SOFC: An ammonia-fuelled hybrid marine vessel. Zero CO₂ emissions! Arrhenius chemistry and fuel cell technology. There's a simulation at /demos/dce-sofc!",
    geosocial: "Puls: A location-based social network. React Native + Firebase, with GPS tracking and a check-in system. There's a mockup at /demos/geosocial!",
    lidia: "Lidia: an app where you watch ads from local businesses and earn discounts to spend there. On the App Store since November 2026. lidiamedia.com",
    sui: "In October 2026 an 11-person ArfDAO team ran the 'Craft Your Own Agentic Wallet' workshop at Sui Basecamp in Singapore. Mirac helped participants at their tables. Read more: /blog/sui-basecamp-singapur",
    hackathon: "Hackathon projects (all team work):\n\n• Kayseri Pixel War - Monad Blitz, on-chain map game\n• TIK - Monad Blitz, instant gig payments\n• Ek İşler - Stellar Hackathon Türkiye",
    all: "Featured work:\n\n1. ConcreteWeb - emergency LoRa network\n2. Lidia - live on the App Store\n3. Sui Basecamp workshop\n4. Kayseri Pixel War\n5. Takaslat - barter platform\n\nEverything is on /projects. Which one should I tell you about?"
  },

  education: "Mirac is a second-year Mechanical Engineering student at Abdullah Gül University (AGÜ) and interned at Altuntas Machinery in summer 2026.",

  skills: "Skills:\n• React, React Native, Firebase\n• Java, JavaScript, full-stack\n• LoRa, GPS, mesh networks\n• Thermodynamics, Arrhenius chemistry\n• Mobile app development",

  contact: "Contact:\n• Email: mirac.altunbay@agu.edu.tr\n• GitHub: github.com/altunbaymirac\n• LinkedIn: Miraç Altunbay\n• Instagram: @altunbay.mirac\n\nYou can also use the form on the /contact page!",

  games: "Mirac is developing two mobile games:\n\n• Götür - a 3D courier company game\n• Boneless Bob - a physics puzzle prototype\n\nBoth are on the /projects page.",

  cv: "You can view the current resume at /cv and save it as a PDF using the print option.",

  default: [
    "Hmm, I didn't quite get that. You could ask about:\n• The projects\n• Education/school\n• Contact details\n• Downloading the CV",
    "I don't know about that one. Try asking about 'projects', 'contact', 'education' or 'cv'!",
    "I didn't understand. Type 'help' and I'll show you what I can do!"
  ],

  help: "You can ask me about:\n\n• 'projects' - featured work\n• 'lidia', 'sui', 'hackathon' - recent work\n• 'concreteweb' - ConcreteWeb project details\n• 'education' or 'school' - university info\n• 'contact' - email, social media\n• 'skills' - technical abilities\n• 'cv' - CV page"
}

const UI = {
  tr: {
    welcome: "Merhaba! Ben Mirac'ın portfolio asistanıyım.\n\nHızlı komutlar:\n• 'projeler' - Tüm projeler\n• 'iletişim' - Email/sosyal medya\n• 'cv' - CV sayfası\n• 'help' - Tüm komutlar",
    suggestions: ['projeler', 'ConcreteWeb nedir?', 'iletişim', 'cv'],
    open: 'Sohbeti aç',
    close: 'Sohbeti kapat',
    typing: 'Yazıyor...',
    placeholder: 'Bir şey sor...',
    hint: "'help' yazarak komutları görebilirsin"
  },
  en: {
    welcome: "Hi! I'm Mirac's portfolio assistant.\n\nQuick commands:\n• 'projects' - all projects\n• 'contact' - email/social media\n• 'cv' - CV page\n• 'help' - all commands",
    suggestions: ['projects', 'What is ConcreteWeb?', 'contact', 'cv'],
    open: 'Open chat',
    close: 'Close chat',
    typing: 'Typing...',
    placeholder: 'Ask me something...',
    hint: "Type 'help' to see the commands"
  }
}


const getResponse = (message, lang = 'tr') => {
  const msg = message.toLowerCase().trim()
  const RESPONSES = lang === 'en' ? RESPONSES_EN : RESPONSES_TR
  
  // Greetings
  if (/(merhaba|selam|hey|hi|hello|sa)/i.test(msg)) {
    return RESPONSES.greetings[Math.floor(Math.random() * RESPONSES.greetings.length)]
  }
  
  // Help
  if (/(help|yardım|nasıl)/i.test(msg)) {
    return RESPONSES.help
  }
  
  // Projects
  if (/(concreteweb|flare|lora|deprem|earthquake|sos|beacon)/i.test(msg)) {
    return RESPONSES.projects.concreteweb
  }
  if (/(dce|sofc|amonyak|ammonia|yakıt|fuel|hibrid)/i.test(msg)) {
    return RESPONSES.projects.dce
  }
  if (/(puls|geosocial|geo|gps|lokasyon|location|harita)/i.test(msg)) {
    return RESPONSES.projects.geosocial
  }
  if (/lidia/i.test(msg)) {
    return RESPONSES.projects.lidia
  }
  if (/(\bsui\b|basecamp|singap|atölye|workshop)/i.test(msg)) {
    return RESPONSES.projects.sui
  }
  if (/(hackathon|pixel ?war|monad|stellar|ek işler|\btik\b)/i.test(msg)) {
    return RESPONSES.projects.hackathon
  }
  if (/(proje|project|çalışma|work)/i.test(msg)) {
    return RESPONSES.projects.all
  }
  
  // Education
  if (/(eğitim|okul|üniversite|university|ağü|agu|öğrenci)/i.test(msg)) {
    return RESPONSES.education
  }
  
  // Skills
  if (/(beceri|skill|teknoloji|tech|yetenek|bilgi)/i.test(msg)) {
    return RESPONSES.skills
  }
  
  // Contact
  if (/(iletişim|contact|email|mail|telefon|phone|sosyal)/i.test(msg)) {
    return RESPONSES.contact
  }
  
  // Games
  if (/(oyun|game|götür|bob)/i.test(msg)) {
    return RESPONSES.games
  }
  
  // CV
  if (/(cv|özgeçmiş|resume)/i.test(msg)) {
    return RESPONSES.cv
  }
  
  // Default
  return RESPONSES.default[Math.floor(Math.random() * RESPONSES.default.length)]
}

export default function TerminalChatbot() {
  const { lang } = useLanguage()
  const ui = UI[lang] || UI.tr
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([{ type: 'bot', text: ui.welcome }])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const suggestions = ui.suggestions
  const messagesEndRef = useRef(null)

  // Dil değişince açılış mesajı da çevrilsin
  useEffect(() => {
    setMessages(prev => (prev.length === 1 && prev[0].type === 'bot' ? [{ type: 'bot', text: ui.welcome }] : prev))
  }, [ui.welcome])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = (text = input) => {
    if (!text.trim()) return

    const userMessage = { type: 'user', text }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = { type: 'bot', text: getResponse(text, lang) }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 500 + Math.random() * 500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            aria-label={ui.open}
            // On phones it sits in the top bar so it never covers page content
            className="fixed top-3 right-[4.5rem] w-10 h-10 md:top-auto md:right-6 md:bottom-6 md:w-14 md:h-14 z-50 bg-terminal-accent rounded-full flex items-center justify-center md:shadow-2xl"
          >
            <MessageCircle size={22} className="text-terminal-bg" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed inset-x-3 top-20 bottom-3 md:left-auto md:top-auto md:right-6 md:bottom-6 z-50 md:w-96 md:h-[600px] md:max-h-[calc(100vh-7rem)] bg-terminal-darker border-4 border-terminal-accent shadow-2xl flex flex-col"
            style={{ boxShadow: '0 0 40px rgba(0, 0, 0, 0.4)' }}
          >
            {/* Header */}
            <div className="bg-terminal-accent p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Terminal size={24} className="text-terminal-bg" />
                <div>
                  <div className="font-bold text-terminal-bg">MIRAC.AI</div>
                  <div className="text-xs text-terminal-bg/80">Portfolio Assistant</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label={ui.close}
                className="text-terminal-bg hover:bg-black/10 p-2 rounded"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-terminal-bg">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 ${
                    msg.type === 'user'
                      ? 'bg-terminal-secondary text-terminal-bg'
                      : 'bg-terminal-darker border-2 border-terminal-accent text-terminal-text'
                  } font-mono text-sm whitespace-pre-wrap`}>
                    {msg.type === 'bot' && <Zap size={14} className="inline mr-2 text-terminal-accent" />}
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-terminal-darker border-2 border-terminal-accent text-terminal-text p-3 font-mono text-sm">
                    <span className="animate-pulse">{ui.typing}</span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-terminal-darker border-t-2 border-terminal-accent">
              {/* Quick Suggestions */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {suggestions.map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(suggestion)}
                      className="px-3 py-1 bg-terminal-bg border border-terminal-accent text-terminal-accent text-xs font-mono hover:bg-terminal-accent hover:text-terminal-bg transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={ui.placeholder}
                  className="flex-1 min-w-0 bg-terminal-bg border-2 border-terminal-border text-terminal-text px-4 py-2 font-mono text-sm focus:outline-none focus:border-terminal-accent"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className={`px-4 py-2 ${
                    input.trim()
                      ? 'bg-terminal-accent text-terminal-bg hover:opacity-80'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  } font-bold transition-all`}
                >
                  <Send size={20} />
                </button>
              </div>
              <div className="mt-2 text-xs text-gray-500 font-mono">
                {ui.hint}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
