// Sitedeki bütün projelerin tek kaynağı. Ana sayfa `featured` olanları,
// Projeler sayfası hepsini `group` alanına göre gösterir.

export const PROJECT_GROUPS = [
  { id: 'engineering', title: { tr: 'Mühendislik', en: 'Engineering' } },
  { id: 'product', title: { tr: 'Ürün ve Web', en: 'Products and Web' } },
  { id: 'web3', title: { tr: 'Web3 ve Hackathon', en: 'Web3 and Hackathons' } },
  { id: 'game', title: { tr: 'Oyun', en: 'Games' } }
]

export const PROJECTS = [
  {
    id: 'concreteweb',
    name: 'ConcreteWeb',
    group: 'engineering',
    featured: true,
    image: '/img/concreteweb.webp',
    imageAlt: { tr: 'ConcreteWeb triyaj simülasyonu ekranı', en: 'ConcreteWeb triage simulation screen' },
    tag: { tr: 'Afet haberleşmesi', en: 'Disaster communication' },
    description: {
      tr: "6 Şubat'tan sonra doğan bir fikir: baz istasyonları çöktüğünde enkaz altından kurtarma ekiplerine LoRa ile sinyal ulaştıran ağ.",
      en: 'An idea born after the February 6th earthquake: a LoRa network that carries signals from under rubble to rescue teams when base stations fail.'
    },
    role: { tr: 'Fikir, tasarım ve simülasyon', en: 'Concept, design and simulation' },
    result: { tr: "James Dyson Award 2026 başvurusu ve jüri sunumu", en: 'James Dyson Award 2026 entry and jury presentation' },
    tech: ['LoRa 868 MHz', 'ESP32', 'React', 'Leaflet'],
    links: [
      { label: { tr: 'Canlı demo', en: 'Live demo' }, href: '/demos/concreteweb' },
      { label: { tr: 'Yazıyı oku', en: 'Read the post' }, href: '/blog/concreteweb-nedir' }
    ]
  },
  {
    id: 'lidia',
    name: 'Lidia',
    group: 'product',
    featured: true,
    image: '/img/lidia.webp',
    imageAlt: { tr: 'Lidia tanıtım görseli: Reklamı izle, şehrinde harca', en: 'Lidia promotional image' },
    tag: { tr: 'Mobil uygulama', en: 'Mobile app' },
    description: {
      tr: 'Yerel işletmelerin kısa reklamlarını izleyip o işletmede geçen indirim kazandığın uygulama. İndirim kasada QR ile kullanılıyor.',
      en: 'An app where you watch short ads from local businesses and earn discounts to spend at those businesses, redeemed by QR at the till.'
    },
    role: { tr: 'Web ve mobil geliştirme', en: 'Web and mobile development' },
    result: { tr: "Kasım 2026'dan beri App Store'da", en: 'On the App Store since November 2026' },
    tech: ['Expo', 'React Native', 'Node.js', 'PostgreSQL'],
    links: [
      { label: { tr: 'Siteyi aç', en: 'Visit site' }, href: 'https://lidiamedia.com' },
      { label: { tr: 'App Store', en: 'App Store' }, href: 'https://apps.apple.com/tr/app/id6832367141' }
    ]
  },
  {
    id: 'sui-basecamp',
    name: 'Craft Your Own Agentic Wallet',
    group: 'web3',
    featured: true,
    image: '/img/sui-basecamp.webp',
    imageAlt: { tr: "ArfDAO ekibi Sui Basecamp'te program ekranının önünde", en: 'The ArfDAO team in front of the agenda screen at Sui Basecamp' },
    tag: { tr: 'Atölye, Sui Basecamp Singapur', en: 'Workshop, Sui Basecamp Singapore' },
    description: {
      tr: "ArfDAO olarak 11 kişi Singapur'daydık ve kendi cüzdanı olan yapay zeka ajanı kurma atölyesi verdik.",
      en: 'Eleven of us from ArfDAO went to Singapore and ran a workshop on building an AI agent with its own wallet.'
    },
    role: { tr: 'Atölye ekibi, masalarda katılımcı desteği', en: 'Workshop team, hands-on help for participants' },
    result: { tr: "Ekim 2026, Marina Bay Sands", en: 'October 2026, Marina Bay Sands' },
    tech: ['Sui', 'SuiNS', 'Walrus Memory', 'TypeScript'],
    links: [
      { label: { tr: 'Yazıyı oku', en: 'Read the post' }, href: '/blog/sui-basecamp-singapur' },
      { label: { tr: 'Atölye sitesi', en: 'Workshop site' }, href: 'https://suibasecampworkshop.pages.dev' }
    ]
  },
  {
    id: 'pixel-war',
    name: 'Kayseri Pixel War',
    group: 'web3',
    featured: true,
    image: '/img/pixel-war.webp',
    imageAlt: { tr: 'Kayseri Pixel War tanıtım ekranı ve piksel Kayseri haritası', en: 'Kayseri Pixel War title screen with a pixel map of Kayseri' },
    tag: { tr: 'Zincir üstü oyun, Monad Blitz', en: 'On-chain game, Monad Blitz' },
    description: {
      tr: "Kayseri'nin 16 ilçesi 128×128 piksellik haritada. Dört takım telefondan toprak için savaşıyor, her hamle Monad'da gerçek bir işlem.",
      en: "Kayseri's 16 districts on a 128×128 pixel map. Four teams fight for land from their phones, and every move is a real transaction on Monad."
    },
    role: { tr: 'Ekip projesi', en: 'Team project' },
    result: { tr: 'Etkinlik günü sıfırdan yazıldı, testnette canlı', en: 'Written from scratch on event day, live on testnet' },
    tech: ['Solidity', 'React', 'TypeScript', 'Monad'],
    links: [
      { label: { tr: 'Oyna', en: 'Play' }, href: 'https://kayseri-pixel-war.vercel.app' },
      { label: { tr: 'Yazıyı oku', en: 'Read the post' }, href: '/blog/kayseri-pixel-war' }
    ]
  },
  {
    id: 'takaslat',
    name: 'Takaslat',
    group: 'product',
    featured: true,
    image: '/img/takaslat.webp',
    imageAlt: { tr: 'Takaslat logosu', en: 'Takaslat logo' },
    tag: { tr: 'Takas platformu', en: 'Barter marketplace' },
    description: {
      tr: 'Araç, elektronik ve gayrimenkulü para kullanmadan takas etmek için yapay zeka destekli platform.',
      en: 'An AI-assisted platform for swapping vehicles, electronics and real estate without money.'
    },
    role: { tr: 'Fikirden canlı ürüne geliştirme', en: 'Built from idea to live product' },
    result: { tr: 'Yayında', en: 'Live' },
    tech: ['React', 'TypeScript', 'Supabase', 'Claude API'],
    links: [
      { label: { tr: 'Siteyi aç', en: 'Visit site' }, href: 'https://takaslat.vercel.app' },
      { label: { tr: 'Yazıyı oku', en: 'Read the post' }, href: '/blog/takaslat-nedir' }
    ]
  },
  {
    id: 'dce-sofc',
    name: 'DCE-SOFC',
    group: 'engineering',
    image: '/img/dce-sofc.webp',
    imageAlt: { tr: 'DCE-SOFC dijital ikiz kontrol ekranı', en: 'DCE-SOFC digital twin control screen' },
    tag: { tr: 'Gemi tahrik sistemi', en: 'Marine propulsion' },
    description: {
      tr: 'Amonyak yakıtlı hibrit gemi motorunun, gerçek termodinamik hesaplarla çalışan dijital ikizi.',
      en: 'A digital twin of an ammonia-fuelled hybrid ship engine, running on real thermodynamic calculations.'
    },
    tech: ['Arrhenius', 'Recharts', 'React'],
    links: [
      { label: { tr: 'Canlı demo', en: 'Live demo' }, href: '/demos/dce-sofc' },
      { label: { tr: 'Yazıyı oku', en: 'Read the post' }, href: '/blog/dce-sofc-nedir' }
    ]
  },
  {
    id: 'puls',
    name: 'Puls',
    group: 'product',
    tag: { tr: 'Mobil uygulama', en: 'Mobile app' },
    description: {
      tr: 'Konuma dayalı sosyal ağ. Android sürümü indirilebilir, tarayıcıda interaktif demosu var.',
      en: 'A location-based social network, with an Android build to download and an interactive browser demo.'
    },
    tech: ['React Native', 'Supabase', 'GPS'],
    links: [{ label: { tr: 'Demo ve indirme', en: 'Demo and download' }, href: '/demos/geosocial' }]
  },
  {
    id: 'fedagrup',
    name: 'FedaGrup',
    group: 'product',
    tag: { tr: 'Müşteri sitesi', en: 'Client website' },
    description: {
      tr: 'FedaGrup İnşaat için ihtiyaç analizinden yayına kadar hazırladığım kurumsal site.',
      en: 'The corporate website I delivered for FedaGrup İnşaat, from requirements to launch.'
    },
    tech: ['Web Design', 'Responsive'],
    links: [{ label: { tr: 'Siteyi aç', en: 'Visit site' }, href: 'https://www.fedagrupinsaat.com' }]
  },
  {
    id: 'arfdao',
    name: 'ArfDAO',
    group: 'product',
    tag: { tr: 'Topluluk sitesi', en: 'Community website' },
    description: {
      tr: 'Disiplinler arası geliştirici topluluğunun iki dilli sitesi. Tasarladım, geliştirdim, bakımını sürdürüyorum.',
      en: 'The bilingual website of an interdisciplinary developer community. I designed, built and maintain it.'
    },
    tech: ['Astro', 'React', 'i18n'],
    links: [{ label: { tr: 'Siteyi aç', en: 'Visit site' }, href: 'https://arfdao.dev' }]
  },
  {
    id: 'ek-isler',
    name: 'Ek İşler',
    group: 'web3',
    image: '/img/ek-isler.webp',
    imageAlt: { tr: 'Ek İşler iş kartı ekranı', en: 'Ek İşler job card screen' },
    tag: { tr: 'Stellar Hackathon Türkiye 2026', en: 'Stellar Hackathon Türkiye 2026' },
    description: {
      tr: 'Kısa süreli işlerde ödemeyi aracı yerine akıllı kontratta tutan uygulama. Üç kişilik ekiple iki günde yazdık.',
      en: 'Short-term gig payments held in a smart contract instead of by a middleman. Built in two days by a team of three.'
    },
    tech: ['Soroban', 'Stellar', 'React'],
    links: [{ label: { tr: 'Siteyi aç', en: 'Visit site' }, href: 'https://ekisler.vercel.app' }]
  },
  {
    id: 'tik',
    name: 'TIK',
    group: 'web3',
    image: '/img/tik.webp',
    imageAlt: { tr: 'TIK ana sayfası', en: 'TIK home page' },
    tag: { tr: 'Monad Blitz Kayseri 2026', en: 'Monad Blitz Kayseri 2026' },
    description: {
      tr: "Ek İşler fikrinin Monad'a yeniden yazılmış hali: iş bitince ödeme tek işlemde çalışanlara dağılıyor. Ekip projesi.",
      en: 'The Ek İşler idea rewritten for Monad: when the job is done, one transaction pays every worker. Team project.'
    },
    tech: ['Solidity', 'Hardhat', 'React'],
    links: [
      { label: { tr: 'Siteyi aç', en: 'Visit site' }, href: 'https://tik-monad.vercel.app' },
      { label: { tr: 'Kodu gör', en: 'View code' }, href: 'https://github.com/yunusbuber/Tik-Monad' }
    ]
  },
  {
    id: 'gotur',
    name: 'Götür',
    group: 'game',
    image: '/img/gotur.webp',
    imageAlt: { tr: 'Götür oyunundan teslimat ekranı', en: 'Delivery screen from the game Götür' },
    tag: { tr: 'Geliştiriliyor, Android', en: 'In development, Android' },
    description: {
      tr: 'Tek elle oynanan 3D kurye şirketi oyunu. Şubede paket topla, Kadıköy sokaklarında dağıt, kazandığınla büyü.',
      en: 'A one-handed 3D courier company game. Collect parcels, deliver them around Kadıköy and grow with what you earn.'
    },
    tech: ['Unity', 'C#', 'Blender'],
    links: []
  },
  {
    id: 'boneless-bob',
    name: 'Boneless Bob',
    group: 'game',
    image: '/img/boneless-bob.webp',
    imageAlt: { tr: 'Boneless Bob kapak çizimi', en: 'Boneless Bob cover art' },
    tag: { tr: 'Prototip, mobil', en: 'Prototype, mobile' },
    description: {
      tr: 'Kemiklerinin yerini değiştirebilen jel bir canlıyla laboratuvardan kaçtığın fizik bulmacası.',
      en: 'A physics puzzle about escaping a lab as a jelly creature that can move its bones around.'
    },
    tech: ['Unity', 'C#', 'URP'],
    links: []
  }
]
