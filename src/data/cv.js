// CV sayfası ve ana sayfadaki beceriler bu veriyi kullanır
export const CV_CONTENT = {
  tr: {
    pageTitle: 'Özgeçmiş',
    print: 'YAZDIR / İNDİR',
    role: 'Makine Mühendisliği Öğrencisi ve Yazılım Geliştirici',
    location: 'Kayseri, Türkiye',
    aboutTitle: 'Profesyonel Özet',
    about: 'Makine mühendisliği eğitimiyle yazılım geliştirme deneyimini birleştiriyorum. React, TypeScript, SQL ve gömülü sistemlerle çalışan ürünler geliştiriyor; müşteri sitelerini fikirden canlı yayına kadar yönetiyorum. LoRa tabanlı acil iletişim, yayındaki web ve mobil ürünler ve termodinamik simülasyonlar üzerine çalışıyorum.',
    educationTitle: 'Eğitim',
    education: [
      {
        title: 'Makine Mühendisliği',
        subtitle: 'Abdullah Gül Üniversitesi (AGÜ), Kayseri',
        date: 'Eyl 2024 - Devam ediyor',
        details: ['2. sınıf, İngilizce lisans programı', 'Odak: mühendislik tasarımı, termodinamik, IoT ve yazılım geliştirme']
      },
      {
        title: 'Kerem Aydınlar Fen Lisesi',
        subtitle: 'Fen Bilimleri',
        date: '2023 mezunu',
        details: ['Arapgir, Malatya']
      }
    ],
    experienceTitle: 'Deneyim',
    experience: [
      {
        title: 'Mühendislik Stajyeri',
        subtitle: 'Altuntas Machinery',
        date: 'Ağu 2026',
        details: ['Makine mühendisliği stajı kapsamında üretim ve mühendislik süreçlerinde görev aldım.']
      },
      {
        title: 'Atölye Ekibi Üyesi',
        subtitle: 'ArfDAO, Sui Basecamp Singapur',
        date: 'Eki 2026',
        details: ['"Craft Your Own Agentic Wallet" atölyesini veren 11 kişilik ekipte yer aldım, kurulum ve uygulama sırasında katılımcılara masalarda destek verdim.']
      },
      {
        title: 'Web Geliştirici (Serbest)',
        subtitle: 'Adil Usta, gıda üretim ve perakende işletmesi',
        date: '2025 - Devam ediyor',
        details: ['Kurumsal web sitesini sıfırdan geliştirip yayına aldım ve bakımını sürdürüyorum.', 'React, Vite, JavaScript ve Vercel ile üretim ortamını yönetiyorum.']
      },
      {
        title: 'Web Geliştirici (Proje Bazlı)',
        subtitle: 'FedaGrup İnşaat ve diğer müşteriler',
        date: '2025',
        details: ['Kurumsal web sitelerini ihtiyaç analizinden canlı yayına kadar geliştirdim.', 'Mobil uyum, performans ve güven odaklı arayüzler oluşturdum.']
      },
      {
        title: 'Mekanik Tasarım Ekibi Üyesi',
        subtitle: 'ENCELADUS Roket Takımı, TEKNOFEST',
        date: 'Kas 2024 - Mar 2025',
        details: ['Roketin stabilizasyon kanatçıkları ve motor yatağı üzerinde SolidWorks ile çalıştım.']
      }
    ],
    projectsTitle: 'Projeler',
    projects: [
      {
        title: 'ConcreteWeb | Enkaz Altı Acil İletişim Sistemi',
        date: '2024 - Devam ediyor',
        details: [
          'Baz istasyonları çöktüğünde enkaz altındaki cihazlardan arama kurtarma ekiplerine ulaşmayı amaçlayan LoRa haberleşme ağı.',
          'ESP32, LoRa 868 MHz, C/C++, Python, React ve Leaflet.'
        ],
        links: [
          { label: 'Canlı Demo', href: '/demos/concreteweb' },
          { label: 'Proje Yazısı', href: '/blog/concreteweb-nedir' },
          { label: 'James Dyson Award', href: 'https://www.jamesdysonaward.org/tr-TR/2026/project/concreteweb', external: true }
        ]
      },
      {
        title: 'Lidia | Yerel İşletme Reklam ve İndirim Uygulaması',
        date: '2026 - Devam ediyor',
        details: [
          'Kullanıcıların yerel işletme reklamlarını izleyip o işletmede geçen indirim kazandığı uygulamanın web ve mobil tarafını geliştiriyorum. Kasım 2026\'dan beri App Store\'da.',
          'React Native (Expo), Node.js, PostgreSQL, Supabase ve Vercel.'
        ],
        links: [{ label: 'lidiamedia.com', href: 'https://lidiamedia.com', external: true }]
      },
      {
        title: 'DCE-SOFC Dijital İkiz | Hibrit Gemi Tahrik Sistemi',
        date: 'Mar 2025 - Devam ediyor',
        details: [
          'Amonyak (NH₃) yakıtlı SOFC + Dual-Cycle Engine hibrit sistemi',
          'Arrhenius kinetikleri: k = A·exp(-Ea/RT), dönüşüm hesabı',
          'Recharts ile gerçek zamanlı enerji verimliliği ve emisyon grafikleri',
          'Terminal-stil P&ID mühendislik diyagramı (SVG animasyonlu)'
        ]
      },
      {
        title: 'Takaslat | Takas Marketplace',
        date: '2026 - Devam ediyor',
        details: [
          'Araç, elektronik ve gayrimenkul için yapay zeka destekli takas platformunu fikirden canlı ürüne geliştirdim.',
          'React, TypeScript, PostgreSQL, Supabase, Claude API, Docker ve Vercel.'
        ]
      },
      {
        title: 'Hackathon Projeleri | Kayseri Pixel War, TIK ve Ek İşler',
        date: 'Eyl - Ara 2026',
        details: [
          'Monad Blitz Kayseri: her hamlesi zincirde bir işlem olan şehir haritası oyunu (Pixel War) ve anında iş ödemesi uygulaması (TIK).',
          'Stellar Hackathon Türkiye: ödemeyi akıllı kontratta tutan Ek İşler. Tümü ekip projesi.'
        ],
        links: [{ label: 'TIK', href: 'https://tik-monad.vercel.app', external: true }, { label: 'Pixel War', href: 'https://kayseri-pixel-war.vercel.app', external: true }, { label: 'Ek İşler', href: 'https://ekisler.vercel.app', external: true }]
      },
      {
        title: 'ArfDAO Topluluk Web Sitesi',
        date: '2026 - Devam ediyor',
        details: [
          'Geliştirici topluluğunun iki dilli kurumsal sitesini tasarımdan yayına kadar geliştirdim ve bakımını sürdürüyorum.',
          'Modern, mobil uyumlu ve performans odaklı web deneyimi.'
        ],
        links: [{ label: 'arfdao.dev', href: 'https://arfdao.dev', external: true }]
      },
      {
        title: 'Puls | Konuma Dayalı Sosyal Ağ',
        date: '2025 - Devam ediyor',
        details: [
          'Konum tabanlı sosyal uygulamanın veri katmanını ve mobil ürün akışlarını geliştirdim.',
          'React Native, Flutter, PostgreSQL, Supabase ve SQL.'
        ]
      }
    ],
    skillsTitle: 'Teknik Beceriler',
    skills: [
      { label: 'Yazılım', items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'React Native', 'Flutter', 'Dart', 'REST API'] },
      { label: 'Veritabanı', items: ['SQL', 'PostgreSQL', 'Supabase', 'Firebase'] },
      { label: 'Gömülü ve Mühendislik', items: ['ESP32', 'Arduino', 'LoRa', 'C/C++', 'SolidWorks', 'MATLAB'] },
      { label: 'Araçlar', items: ['Git', 'GitHub', 'Vercel', 'Claude Code', 'Codex', 'Excel', 'Python', 'Docker'] }
    ],
    achievementsTitle: 'Başarılar',
    achievements: [
      { title: 'James Dyson Award 2026', details: ['ConcreteWeb ile ulusal başvuru ve jüri sunumu; MVP ile tekrar başvuru daveti.'] },
      { title: 'TÜBİTAK 4006 Bilim Fuarları', details: ['2018 ve 2022 yıllarında giyilebilir titreşim sistemi, Arduino tabanlı atık kutusu ve dosya şifreleme projeleri.'] }
    ],
    languagesTitle: 'Diller',
    languages: [
      { lang: 'Türkçe', level: 'Anadil' },
      { lang: 'İngilizce', level: 'İyi (B2)' }
    ]
  },
  en: {
    pageTitle: 'Curriculum Vitae',
    print: 'PRINT / DOWNLOAD',
    role: 'Mechanical Engineering Student and Software Developer',
    location: 'Kayseri, Türkiye',
    aboutTitle: 'Professional Summary',
    about: 'I combine mechanical engineering education with practical software development. I build products with React, TypeScript, SQL and embedded systems, and manage client websites from concept to production. My current work focuses on LoRa emergency communication, live web and mobile products, and thermodynamic simulation.',
    educationTitle: 'Education',
    education: [
      {
        title: 'Mechanical Engineering',
        subtitle: 'Abdullah Gül University (AGÜ), Kayseri',
        date: 'Sep 2024 - Present',
        details: ['Second year, English-medium degree programme', 'Focus: engineering design, thermodynamics, IoT and software development']
      },
      {
        title: 'Kerem Aydınlar Science High School',
        subtitle: 'Science',
        date: 'Graduated 2023',
        details: ['Arapgir, Malatya']
      }
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        title: 'Engineering Intern',
        subtitle: 'Altuntas Machinery',
        date: 'Aug 2026',
        details: ['Contributed to production and engineering processes as part of my mechanical engineering internship.']
      },
      {
        title: 'Workshop Team Member',
        subtitle: 'ArfDAO, Sui Basecamp Singapore',
        date: 'Oct 2026',
        details: ['Part of the 11-person team that ran the "Craft Your Own Agentic Wallet" workshop, helping participants hands-on at their tables.']
      },
      {
        title: 'Freelance Web Developer',
        subtitle: 'Adil Usta, food production and retail business',
        date: '2025 - Present',
        details: ['Built and launched the corporate website from scratch and continue to maintain it.', 'Manage the production stack with React, Vite, JavaScript and Vercel.']
      },
      {
        title: 'Project-based Web Developer',
        subtitle: 'FedaGrup İnşaat and other clients',
        date: '2025',
        details: ['Delivered corporate websites from requirements analysis to production launch.', 'Created mobile-friendly, performant and trust-focused interfaces.']
      },
      {
        title: 'Mechanical Design Team Member',
        subtitle: 'ENCELADUS Rocket Team, TEKNOFEST',
        date: 'Nov 2024 - Mar 2025',
        details: ['Worked on the rocket stabilisation fins and motor mount using SolidWorks.']
      }
    ],
    projectsTitle: 'Projects',
    projects: [
      {
        title: 'ConcreteWeb | Under-Rubble Emergency Communication System',
        date: '2024 - Present',
        details: [
          'A LoRa communication network designed to connect under-rubble devices with search and rescue teams when base stations fail.',
          'ESP32, 868 MHz LoRa, C/C++, Python, React and Leaflet.'
        ],
        links: [
          { label: 'Live Demo', href: '/demos/concreteweb' },
          { label: 'Project Article', href: '/blog/concreteweb-nedir' },
          { label: 'James Dyson Award', href: 'https://www.jamesdysonaward.org/tr-TR/2026/project/concreteweb', external: true }
        ]
      },
      {
        title: 'Lidia | Local Business Ads and Discounts App',
        date: '2026 - Present',
        details: [
          'Developing the web and mobile sides of an app where users watch ads from local businesses and earn discounts to spend there. On the App Store since November 2026.',
          'React Native (Expo), Node.js, PostgreSQL, Supabase and Vercel.'
        ],
        links: [{ label: 'lidiamedia.com', href: 'https://lidiamedia.com', external: true }]
      },
      {
        title: 'DCE-SOFC Digital Twin | Hybrid Marine Propulsion System',
        date: 'Mar 2025 - Present',
        details: [
          'Ammonia (NH₃) fuelled SOFC + Dual-Cycle Engine hybrid system',
          'Arrhenius kinetics: k = A·exp(-Ea/RT), with conversion calculation',
          'Real-time energy efficiency and emission charts with Recharts',
          'Terminal-style P&ID engineering diagram (animated SVG)'
        ]
      },
      {
        title: 'Takaslat | Barter Marketplace',
        date: '2026 - Present',
        details: [
          'Built an AI-assisted barter platform for vehicles, electronics and real estate from concept to live product.',
          'React, TypeScript, PostgreSQL, Supabase, Claude API, Docker and Vercel.'
        ]
      },
      {
        title: 'Hackathon Projects | Kayseri Pixel War, TIK and Ek İşler',
        date: 'Sep - Dec 2026',
        details: [
          'Monad Blitz Kayseri: a city map game where every move is an on-chain transaction (Pixel War) and an instant gig payment app (TIK).',
          'Stellar Hackathon Türkiye: Ek İşler, which holds gig payments in a smart contract. All team projects.'
        ],
        links: [{ label: 'TIK', href: 'https://tik-monad.vercel.app', external: true }, { label: 'Pixel War', href: 'https://kayseri-pixel-war.vercel.app', external: true }, { label: 'Ek İşler', href: 'https://ekisler.vercel.app', external: true }]
      },
      {
        title: 'ArfDAO Community Website',
        date: '2026 - Present',
        details: [
          'Designed, developed and continue to maintain the bilingual corporate website for a developer community.',
          'Modern, mobile-friendly and performance-focused web experience.'
        ],
        links: [{ label: 'arfdao.dev', href: 'https://arfdao.dev', external: true }]
      },
      {
        title: 'Puls | Location-Based Social Network',
        date: '2025 - Present',
        details: [
          'Developed the data layer and mobile product flows for a location-based social application.',
          'React Native, Flutter, PostgreSQL, Supabase and SQL.'
        ]
      }
    ],
    skillsTitle: 'Technical Skills',
    skills: [
      { label: 'Software', items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'React Native', 'Flutter', 'Dart', 'REST API'] },
      { label: 'Databases', items: ['SQL', 'PostgreSQL', 'Supabase', 'Firebase'] },
      { label: 'Embedded and Engineering', items: ['ESP32', 'Arduino', 'LoRa', 'C/C++', 'SolidWorks', 'MATLAB'] },
      { label: 'Tools', items: ['Git', 'GitHub', 'Vercel', 'Claude Code', 'Codex', 'Excel', 'Python', 'Docker'] }
    ],
    achievementsTitle: 'Achievements',
    achievements: [
      { title: 'James Dyson Award 2026', details: ['National submission and jury presentation with ConcreteWeb; invited to apply again with an MVP.'] },
      { title: 'TÜBİTAK 4006 Science Fairs', details: ['Projects in 2018 and 2022 covering wearable vibration, an Arduino-based waste bin and file encryption.'] }
    ],
    languagesTitle: 'Languages',
    languages: [
      { lang: 'Turkish', level: 'Native' },
      { lang: 'English', level: 'Good (B2)' }
    ]
  }
}
