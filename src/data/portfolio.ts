export type Locale = 'id' | 'en';

export type TechId =
  | 'react'
  | 'javascript'
  | 'python'
  | 'nodejs'
  | 'html'
  | 'css'
  | 'git'
  | 'github'
  | 'postgresql';

export type SkillCategory = 'languages' | 'frameworks' | 'tools' | 'databases';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface OrbitTechItem {
  id: TechId;
  name: string;
  category: SkillCategory;
  categoryLabel: LocalizedText;
  description: LocalizedText;
  ring: 'inner' | 'outer';
  /** Starting angle in degrees around the profile center */
  angleDeg: number;
  /** Independent float duration in seconds (prime-like values prevent sync) */
  floatDuration: number;
  floatVariant: 'a' | 'b';
  /** Independent local rotation behavior decoupled from orbital rotation */
  selfMotion: 'none' | 'spin' | 'sway';
  selfDuration?: number;
}

export interface SkillEntry {
  id: string;
  techId?: TechId;
  name: string;
  category: SkillCategory;
  focus: LocalizedText;
  usage: LocalizedText;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  /** Compact 1-word label for mobile project selector tabs */
  shortTitle: string;
  subtitle: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  architecture: LocalizedText;
  highlights: { id: string[]; en: string[] };
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  year: string;
  /** Architectural preview motif for the interactive glass stage */
  previewTheme: 'telemetry' | 'studio' | 'ledger' | 'spatial';
}

export interface ExperienceItem {
  id: string;
  period: string;
  type: 'education' | 'experience' | 'achievement';
  typeLabel: LocalizedText;
  role: LocalizedText;
  organization: string;
  location: string;
  description: LocalizedText;
  highlights: { id: string[]; en: string[] };
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Ahmad Soleh Majid',
    shortName: 'Aji',
    initials: 'SM',
    handle: '@SolehMajid',
    /** Official GitHub profile avatar — replace with local file in public/ anytime */
    avatarUrl: 'https://avatars.githubusercontent.com/u/181056453?v=4',
    role: {
      id: 'Data Analyst & Backend Developer',
      en: 'Data Analyst & Backend Developer',
    },
    location: 'Indonesia',
    availability: {
      id: 'Terbuka untuk kolaborasi Data & Backend',
      en: 'Open to Data & Backend collaborations',
    },
    intro: {
      id: 'Halo, saya Ahmad Soleh Majid (Aji) — mahasiswa Ilmu Komputer yang berfokus pada analisis data, machine learning (audio & citra), serta pengembangan sistem backend web dan UMKM.',
      en: 'Hi, I am Ahmad Soleh Majid (Aji) — a Computer Science student focused on data analysis, audio/image machine learning, and reliable web & MSME backend systems.',
    },
    email: 'solehmajid@github.com',
    socials: {
      github: 'https://github.com/SolehMajid',
      instagram: 'https://www.instagram.com/soleh_majid/',
      youtube: 'https://www.youtube.com/@Legicion',
    },
  },

  introScreen: {
    coordinate: 'ENV // GITHUB.COM/SOLEHMAJID',
    eyebrow: {
      id: 'PORTOFOLIO DATA ANALISIS & BACKEND',
      en: 'DATA ANALYSIS & BACKEND PORTFOLIO',
    },
    headline: {
      id: 'Ruang Kerja Digital Ahmad Soleh Majid',
      en: 'Digital Atelier — Ahmad Soleh Majid',
    },
    subtext: {
      id: 'Jelajahi profil, orbit teknologi, keahlian analisis data & backend, serta 4 proyek pilihan mulai dari klasifikasi audio/citra hingga e-commerce & toko UMKM.',
      en: 'Explore my profile, technology orbit, data & backend stack, and 4 featured projects spanning audio/image classification to e-commerce and MSME platforms.',
    },
    startCta: {
      id: 'PLAY TOUR',
      en: 'PLAY TOUR',
    },
    skipCta: {
      id: 'Lewati Intro',
      en: 'Skip Intro',
    },
    hint: {
      id: 'Tekan Enter untuk memulai tur otomatis atau Esc untuk melewati',
      en: 'Press Enter to start the guided tour or Esc to skip',
    },
  },

  nav: [
    { id: 'profile', code: '01', label: { id: 'Profil', en: 'Profile' } },
    { id: 'about', code: '02', label: { id: 'Tentang', en: 'About' } },
    { id: 'skills', code: '03', label: { id: 'Keahlian', en: 'Skills' } },
    { id: 'projects', code: '04', label: { id: 'Proyek', en: 'Projects' } },
    { id: 'experience', code: '05', label: { id: 'Riwayat', en: 'Journey' } },
    { id: 'contact', code: '06', label: { id: 'Kontak', en: 'Contact' } },
  ] as const,

  orbitTechnologies: [
    // Inner Ring — Clockwise (4 core data & backend nodes)
    {
      id: 'python',
      name: 'Python',
      category: 'languages',
      categoryLabel: { id: 'Bahasa Data & Backend', en: 'Data & Backend Language' },
      description: {
        id: 'Bahasa utama untuk analisis data, klasifikasi audio & citra, serta pengembangan backend berbasis Flask dan Streamlit.',
        en: 'Core language for data analysis, audio & image classification, and backend web services with Flask and Streamlit.',
      },
      ring: 'inner',
      angleDeg: -32,
      floatDuration: 4.3,
      floatVariant: 'a',
      selfMotion: 'sway',
      selfDuration: 9.2,
    },
    {
      id: 'postgresql',
      name: 'MySQL / SQL',
      category: 'databases',
      categoryLabel: { id: 'Basis Data Relasional', en: 'Relational Database' },
      description: {
        id: 'Pemodelan skema relasional MySQL, pengelolaan produk dan transaksi e-commerce/UMKM, serta kueri data terstruktur.',
        en: 'MySQL relational schema modeling, e-commerce & MSME transaction management, and structured SQL queries.',
      },
      ring: 'inner',
      angleDeg: 58,
      floatDuration: 5.1,
      floatVariant: 'b',
      selfMotion: 'none',
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      category: 'frameworks',
      categoryLabel: { id: 'Runtime Backend', en: 'Backend Runtime' },
      description: {
        id: 'Runtime JavaScript sisi server untuk membangun layanan backend dan alur kerja pengembangan aplikasi web.',
        en: 'Server-side JavaScript runtime for building backend services and modern web workflows.',
      },
      ring: 'inner',
      angleDeg: 148,
      floatDuration: 4.7,
      floatVariant: 'a',
      selfMotion: 'none',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'languages',
      categoryLabel: { id: 'Bahasa Pemrograman', en: 'Programming Language' },
      description: {
        id: 'Bahasa pemrograman web untuk menghubungkan antarmuka klien dengan layanan backend dan validasi interaktif.',
        en: 'Web programming language connecting client interfaces with backend endpoints and interactive validations.',
      },
      ring: 'inner',
      angleDeg: 238,
      floatDuration: 5.7,
      floatVariant: 'b',
      selfMotion: 'none',
    },
    // Outer Ring — Counter-Clockwise (5 supporting engineering nodes)
    {
      id: 'git',
      name: 'Git',
      category: 'tools',
      categoryLabel: { id: 'Kontrol Versi', en: 'Version Control' },
      description: {
        id: 'Pelacakan revisi kode backend, eksperimen notebook Jupyter, dan pengelolaan cabang pengembangan proyek.',
        en: 'Tracking backend revisions, Jupyter notebook experiments, and structured development branches.',
      },
      ring: 'outer',
      angleDeg: 16,
      floatDuration: 6.1,
      floatVariant: 'a',
      selfMotion: 'sway',
      selfDuration: 10.4,
    },
    {
      id: 'github',
      name: 'GitHub',
      category: 'tools',
      categoryLabel: { id: 'Repositori & Dokumentasi', en: 'Repos & Docs' },
      description: {
        id: 'Pengelolaan 25+ repositori data science & backend web serta publikasi dokumentasi proyek secara terstruktur.',
        en: 'Hosting 25+ data science and backend web repositories with structured documentation and releases.',
      },
      ring: 'outer',
      angleDeg: 88,
      floatDuration: 5.3,
      floatVariant: 'b',
      selfMotion: 'none',
    },
    {
      id: 'react',
      name: 'Streamlit / UI',
      category: 'frameworks',
      categoryLabel: { id: 'Antarmuka Aplikasi ML', en: 'ML & Web UI' },
      description: {
        id: 'Menyajikan hasil klasifikasi citra & audio ke antarmuka interaktif (Streamlit, template Flask, dan komponen modern).',
        en: 'Presenting image & audio classification outputs through interactive UIs (Streamlit, Flask templates, and modern components).',
      },
      ring: 'outer',
      angleDeg: 160,
      floatDuration: 6.7,
      floatVariant: 'a',
      selfMotion: 'spin',
      selfDuration: 22,
    },
    {
      id: 'html',
      name: 'HTML5',
      category: 'languages',
      categoryLabel: { id: 'Markup Semantik', en: 'Semantic Markup' },
      description: {
        id: 'Struktur halaman untuk sistem e-commerce, toko UMKM, template Flask, dan formulir unggah klasifikasi.',
        en: 'Semantic page markup for e-commerce systems, MSME storefronts, Flask templates, and classifier upload forms.',
      },
      ring: 'outer',
      angleDeg: 232,
      floatDuration: 4.9,
      floatVariant: 'b',
      selfMotion: 'none',
    },
    {
      id: 'css',
      name: 'CSS3',
      category: 'languages',
      categoryLabel: { id: 'Styling & Responsif', en: 'Styling & Layout' },
      description: {
        id: 'Penataan antarmuka responsif untuk aplikasi toko online, panel admin, serta styling kustom aplikasi Streamlit.',
        en: 'Responsive styling for online store interfaces, admin dashboards, and custom-themed Streamlit apps.',
      },
      ring: 'outer',
      angleDeg: 304,
      floatDuration: 6.3,
      floatVariant: 'a',
      selfMotion: 'sway',
      selfDuration: 8.5,
    },
  ] as OrbitTechItem[],

  about: {
    heading: {
      id: 'Mengubah Data Mentah & Arsitektur Backend Menjadi Solusi Nyata',
      en: 'Turning Raw Data & Backend Architecture Into Reliable Systems',
    },
    paragraphs: {
      id: [
        'Saya Ahmad Soleh Majid (Aji), mahasiswa Ilmu Komputer di Indonesia dengan fokus pada Data Analisis dan pengembangan Backend (BE).',
        'Dalam proyek di GitHub, saya membangun sistem analisis & klasifikasi audio maupun citra menggunakan Python, Flask, dan Streamlit, sekaligus merancang backend aplikasi E-Commerce dan Toko UMKM menggunakan PHP dan MySQL.',
      ],
      en: [
        'I am Ahmad Soleh Majid (Aji), a Computer Science undergraduate in Indonesia focused on Data Analysis and Backend Engineering.',
        'Across my GitHub builds, I develop audio and image classification systems using Python, Flask, and Streamlit alongside PHP and MySQL backend platforms for E-Commerce and local MSME storefronts.',
      ],
    },
    education: {
      title: { id: 'Latar Pendidikan', en: 'Academic Foundation' },
      degree: { id: 'S1 Ilmu Komputer / Teknik Informatika', en: 'B.Sc. in Computer Science / IT' },
      institution: 'Mahasiswa Aktif — Indonesia',
      period: '2024 — Sekarang',
      focus: {
        id: 'Proyek Sains Data (Audio & Citra), Machine Learning, Rekayasa Perangkat Lunak, & Sistem Basis Data.',
        en: 'Data Science (Audio & Image), Machine Learning, Software Engineering, & Database Systems.',
      },
    },
    interests: {
      title: { id: 'Minat Rekayasa', en: 'Engineering Interests' },
      items: {
        id: [
          'Data Analysis & Pengolahan Dataset',
          'Backend Development & Arsitektur API',
          'Perancangan Basis Data Relasional (MySQL/SQL)',
          'Deployment Aplikasi Data (Flask, Streamlit, Docker)',
        ],
        en: [
          'Data Analysis & Dataset Processing',
          'Backend Development & API Architecture',
          'Relational Database Modeling (MySQL/SQL)',
          'Data App Serving (Flask, Streamlit, Docker)',
        ],
      },
    },
    learning: {
      title: { id: 'Fokus Eksplorasi Saat Ini', en: 'Current Focus Areas' },
      summary: {
        id: 'Terus memperdalam analisis data terstruktur, arsitektur backend API yang aman & terukur, serta deployment layanan web berbasis Docker.',
        en: 'Continuously deepening structured data analysis, resilient backend API architecture, and Docker-based web service deployment.',
      },
      topics: ['Data Analysis', 'Backend API', 'MySQL / SQL', 'Docker'],
    },
  },

  skills: [
    {
      id: 'sk-py',
      techId: 'python',
      name: 'Python',
      category: 'languages',
      focus: { id: 'Bahasa Data & Backend', en: 'Data & Backend Language' },
      usage: {
        id: 'Bahasa utama untuk pengolahan data, eksperimen klasifikasi audio & citra, serta layanan backend.',
        en: 'Primary language for data processing, audio & image classification workflows, and backend services.',
      },
    },
    {
      id: 'sk-php',
      techId: 'nodejs',
      name: 'PHP',
      category: 'languages',
      focus: { id: 'Bahasa Backend Web', en: 'Web Backend Language' },
      usage: {
        id: 'Pengembangan sistem server E-Commerce & Toko UMKM, autentikasi pengguna, dan pengelolaan transaksi.',
        en: 'Server-side development for E-Commerce & MSME storefronts, user authentication, and order workflows.',
      },
    },
    {
      id: 'sk-js',
      techId: 'javascript',
      name: 'JavaScript',
      category: 'languages',
      focus: { id: 'Bahasa Pemrograman Web', en: 'Web Language' },
      usage: {
        id: 'Logika interaktif sisi klien, penghubung endpoint API backend, dan validasi alur aplikasi web.',
        en: 'Client-side interactive logic, backend API integration, and dynamic web application flows.',
      },
    },
    {
      id: 'sk-html-css',
      techId: 'html',
      name: 'HTML5 & CSS3',
      category: 'languages',
      focus: { id: 'Struktur & Tata Letak Web', en: 'Web Structure & Styling' },
      usage: {
        id: 'Penyusunan halaman antarmuka yang bersih dan responsif untuk template backend maupun katalog toko.',
        en: 'Clean, responsive markup and styling for backend templates, admin panels, and storefront UIs.',
      },
    },
    {
      id: 'sk-flask',
      techId: 'python',
      name: 'Flask',
      category: 'frameworks',
      focus: { id: 'Framework Backend Python', en: 'Python Backend Framework' },
      usage: {
        id: 'Membangun endpoint JSON API dan layanan web ringan untuk klasifikasi audio secara langsung.',
        en: 'Building lightweight JSON APIs and Python web services for live audio classification.',
      },
    },
    {
      id: 'sk-streamlit',
      techId: 'react',
      name: 'Streamlit',
      category: 'frameworks',
      focus: { id: 'Framework Aplikasi Data', en: 'Data App Framework' },
      usage: {
        id: 'Menyajikan aplikasi web interaktif untuk pengujian klasifikasi citra dan eksplorasi hasil analisis.',
        en: 'Delivering interactive Python web apps for image classification testing and analytical demos.',
      },
    },
    {
      id: 'sk-node',
      techId: 'nodejs',
      name: 'Node.js',
      category: 'frameworks',
      focus: { id: 'Runtime Server JavaScript', en: 'JavaScript Server Runtime' },
      usage: {
        id: 'Menjalankan layanan backend JavaScript dan mengelola lingkungan pengembangan web modern.',
        en: 'Running JavaScript backend services and managing modern web development toolchains.',
      },
    },
    {
      id: 'sk-mysql',
      techId: 'postgresql',
      name: 'MySQL & SQL',
      category: 'databases',
      focus: { id: 'Basis Data Relasional', en: 'Relational Database' },
      usage: {
        id: 'Perancangan skema tabel InnoDB, manajemen produk, akun pengguna, dan pencatatan transaksi backend.',
        en: 'InnoDB table schema design, product & user account management, and transactional SQL queries.',
      },
    },
    {
      id: 'sk-jupyter',
      techId: 'python',
      name: 'Jupyter Notebook',
      category: 'tools',
      focus: { id: 'Eksperimen Analisis Data', en: 'Data Analysis Workspace' },
      usage: {
        id: 'Eksplorasi dataset, pembersihan data, dokumentasi tahapan analisis, dan pengujian model klasifikasi.',
        en: 'Dataset exploration, data cleaning, step-by-step analytical documentation, and model evaluation.',
      },
    },
    {
      id: 'sk-git',
      techId: 'git',
      name: 'Git & GitHub',
      category: 'tools',
      focus: { id: 'Kontrol Versi & Kolaborasi', en: 'Version Control & Hosting' },
      usage: {
        id: 'Pengelolaan riwayat perubahan kode, manajemen cabang, dan publikasi 25+ repositori proyek.',
        en: 'Version history tracking, branching workflows, and hosting 25+ engineering repositories.',
      },
    },
    {
      id: 'sk-docker',
      techId: 'github',
      name: 'Docker',
      category: 'tools',
      focus: { id: 'Kontainerisasi Layanan', en: 'Service Containerization' },
      usage: {
        id: 'Membungkus layanan backend Python agar mudah dijalankan secara konsisten di berbagai mesin.',
        en: 'Containerizing Python backend services for consistent execution across environments.',
      },
    },
    {
      id: 'sk-dev-tools',
      techId: 'css',
      name: 'VS Code, phpMyAdmin & Figma',
      category: 'tools',
      focus: { id: 'Editor, DB Admin & Desain', en: 'IDE, DB Admin & Design' },
      usage: {
        id: 'Lingkungan penulisan kode utama, administrasi database MySQL, serta perancangan wireframe antarmuka.',
        en: 'Primary code editor, visual MySQL database administration, and interface wireframing.',
      },
    },
  ] as SkillEntry[],

  projects: [
    {
      id: 'proj-psd-audio',
      code: 'PRJ // 01',
      title: 'Klasifikasi Suara Sawmill',
      shortTitle: 'Sawmill',
      subtitle: {
        id: 'Pipeline Analisis Sinyal Audio Sawmill vs Non-Sawmill & Flask API',
        en: 'Sawmill vs Non-Sawmill Audio Classification Pipeline & Flask API',
      },
      summary: {
        id: 'Sistem klasifikasi suara mesin sawmill secara end-to-end: mulai dari crawling audio, pemotongan window 2.5 detik (22.05 kHz), ekstraksi fitur Librosa (MFCC, Chroma, Spectral, ZCR, RMS), optimasi model ML, hingga backend web Flask.',
        en: 'End-to-end sawmill sound classifier covering audio crawling, 2.5s windowing (22.05 kHz), Librosa feature extraction (MFCC, Chroma, Spectral, ZCR, RMS), ML optimization, and a Flask backend API.',
      },
      challenge: {
        id: 'Membedakan sinyal suara mesin sawmill dari kebisingan latar secara konsisten lewat pemilihan fitur akustik tabular (mean & std) dan ambang hening RMS, lalu menjalankannya secara real-time di web backend.',
        en: 'Reliably distinguishing sawmill machinery audio from ambient noise via tabular acoustic features (mean & std) and RMS silence thresholds, then serving predictions behind a real-time Flask backend.',
      },
      architecture: {
        id: 'Pipeline notebook Python berjenjang (crawling → potong audio → ekstraksi CSV → komparasi model dengan strategi optimasi → ekspor joblib) yang dihubungkan langsung ke server Flask (`app.py`) berformat JSON API.',
        en: 'Staged Python notebook pipeline (crawling → slicing → CSV feature extraction → optimization benchmarks → joblib export) wired directly into a Flask JSON API server (`app.py`).',
      },
      highlights: {
        id: [
          'Ekstraksi fitur Librosa lengkap: MFCC, Chroma, Spectral Centroid/Bandwidth/Rolloff, ZCR, & RMS',
          'Konfigurasi windowing 22.05 kHz (window 2.5s, hop 0.5s) dengan filter silence threshold RMS',
          'Layanan backend Flask (`app.py`) memuat `model_terbaik_klasifikasi_audio.joblib` + dokumentasi paper ELTIKOM',
        ],
        en: [
          'Comprehensive Librosa features: MFCC, Chroma, Spectral Centroid/Bandwidth/Rolloff, ZCR, & RMS',
          '22.05 kHz sliding windowing (2.5s window, 0.5s hop) with RMS silence filtering',
          'Flask backend (`app.py`) serving `model_terbaik_klasifikasi_audio.joblib` plus ELTIKOM research writeup',
        ],
      },
      technologies: ['Python', 'Flask', 'Librosa', 'SoundFile', 'Pandas', 'Scikit-Learn', 'Joblib'],
      githubUrl: 'https://github.com/SolehMajid/PSD-AUDIO',
      year: '2026',
      previewTheme: 'telemetry',
    },
    {
      id: 'proj-psd-citra',
      code: 'PRJ // 02',
      title: 'Klasifikasi Kerapian Sepatu',
      shortTitle: 'Sepatu',
      subtitle: {
        id: 'Ekstraksi Fitur Citra Klasik (GLCM & RGB) & Aplikasi Streamlit',
        en: 'Classical Image Feature Extraction (GLCM & RGB) & Streamlit App',
      },
      summary: {
        id: 'Aplikasi klasifikasi citra untuk mendeteksi kondisi rak sepatu (Rapi vs Tidak Rapi) menggunakan ekstraksi fitur tekstur GLCM dan statistik RGB, evaluasi multi-algoritma Scikit-Learn, serta antarmuka uji unggah gambar berbasis Streamlit.',
        en: 'Image classification system detecting shoe rack neatness (Neat vs Messy) via GLCM texture and RGB statistical features, multi-model Scikit-Learn benchmarks, and an interactive Streamlit upload app.',
      },
      challenge: {
        id: 'Mengekstrak representasi numerik citra yang informatif tanpa model deep learning berat agar klasifikasi cepat, ringan, dan mudah diuji langsung lewat unggahan foto pengguna.',
        en: 'Extracting informative classical image descriptors without heavy deep-learning overhead so classification stays fast, lightweight, and instantly testable via user image uploads.',
      },
      architecture: {
        id: 'Pra-pemrosesan gambar dengan Pillow (PIL) & NumPy ke dataset `fitur_citra_lengkap.csv`, komparasi RandomForest, SVC, GradientBoosting, KNN, & DecisionTree, lalu deployment `model_terbaik_klasifikasi_sepatu.joblib` di Streamlit (`app.py`).',
        en: 'Pillow (PIL) & NumPy feature pipeline generating `fitur_citra_lengkap.csv`, benchmarking RandomForest, SVC, GradientBoosting, KNN, & DecisionTree, then serving `model_terbaik_klasifikasi_sepatu.joblib` in Streamlit (`app.py`).',
      },
      highlights: {
        id: [
          'Ekstraksi fitur citra klasik ke CSV (`fitur_citra_lengkap.csv` & `fitur_rgb_std.csv`) termasuk GLCM',
          'Evaluasi komparatif berbagai algoritma Scikit-Learn (RandomForest, SVC, GradientBoosting, KNN, DecisionTree)',
          'Antarmuka web Streamlit (`app.py`) dengan validasi batas ukuran unggah 5MB & hasil prediksi instan',
        ],
        en: [
          'Classical image feature extraction to CSV (`fitur_citra_lengkap.csv` & `fitur_rgb_std.csv`) including GLCM',
          'Comparative Scikit-Learn evaluation across RandomForest, SVC, GradientBoosting, KNN, and DecisionTree',
          'Interactive Streamlit app (`app.py`) with 5MB upload validation and instant prediction feedback',
        ],
      },
      technologies: ['Python', 'Streamlit', 'Pillow (PIL)', 'Scikit-Learn', 'GLCM', 'Pandas', 'Seaborn'],
      githubUrl: 'https://github.com/SolehMajid/PSD---CITRA',
      year: '2026',
      previewTheme: 'studio',
    },
    {
      id: 'proj-ecommerce',
      code: 'PRJ // 03',
      title: 'Squashy E-Commerce',
      shortTitle: 'Squashy',
      subtitle: {
        id: 'Platform E-Commerce PHP 8 + MySQL 8 dengan Midtrans & RajaOngkir',
        en: 'PHP 8 + MySQL 8 E-Commerce Backend with Midtrans & RajaOngkir',
      },
      summary: {
        id: 'Sistem E-Commerce full-featured dengan panel admin & pelanggan terpisah, database relasional MySQL 8 (`squashy_db.sql`), keamanan autentikasi SHA-256, webhook notifikasi pembayaran Midtrans, serta perhitungan ongkos kirim RajaOngkir.',
        en: 'Full-featured E-Commerce backend featuring separated Admin & Customer portals, MySQL 8 relational schema (`squashy_db.sql`), SHA-256 auth, Midtrans payment webhooks, and RajaOngkir shipping calculations.',
      },
      challenge: {
        id: 'Menjaga konsistensi alur checkout hingga pembaruan status pesanan otomatis ketika notifikasi callback pembayaran diterima dari payment gateway Midtrans.',
        en: 'Ensuring reliable checkout-to-fulfillment state synchronization when asynchronous payment callbacks arrive from the Midtrans gateway.',
      },
      architecture: {
        id: 'Struktur PHP 8 modular per domain (`admin`, `customers`, `config`, `includes`) dengan skema InnoDB MySQL 8 (`squashy_db.sql`), endpoint webhook `payment_notification.php`, serta skrip uji API Midtrans & RajaOngkir.',
        en: 'Domain-modular PHP 8 architecture (`admin`, `customers`, `config`, `includes`) over MySQL 8 InnoDB (`squashy_db.sql`), with dedicated `payment_notification.php` webhook and API test harnesses.',
      },
      highlights: {
        id: [
          'Integrasi payment gateway Midtrans lengkap dengan handler webhook `payment_notification.php`',
          'Integrasi API RajaOngkir untuk kalkulasi tarif pengiriman secara dinamis',
          'Skema relasional MySQL 8 (`squashy_db.sql`) & pemisahan penuh hak akses Admin dan Pelanggan',
        ],
        en: [
          'Midtrans payment gateway integration with automated `payment_notification.php` webhook handler',
          'Dynamic RajaOngkir API integration for live shipping rate calculation',
          'Normalized MySQL 8 InnoDB schema (`squashy_db.sql`) separating Admin and Customer workflows',
        ],
      },
      technologies: ['PHP 8', 'MySQL 8', 'Midtrans API', 'RajaOngkir API', 'HTML5', 'CSS3'],
      githubUrl: 'https://github.com/SolehMajid/UAS_Rekayasa_Perangkat_Lunak',
      year: '2026',
      previewTheme: 'ledger',
    },
    {
      id: 'proj-toko-umkm',
      code: 'PRJ // 04',
      title: 'Toko Rejeki Moro (UMKM)',
      shortTitle: 'Rejeki',
      subtitle: {
        id: 'Sistem Website & Manajemen Operasional Toko UMKM',
        en: 'Web Storefront & Operational Management System for Local MSME',
      },
      summary: {
        id: 'Aplikasi web toko UMKM untuk membantu digitalisasi katalog produk, pencatatan pesanan pelanggan, serta pengelolaan stok dan operasional Toko Rejeki Moro secara terstruktur.',
        en: 'Dedicated MSME web platform built to digitize product catalogs, streamline customer orders, and organize daily inventory and operations for Toko Rejeki Moro.',
      },
      challenge: {
        id: 'Menyederhanakan alur pengelolaan produk dan pesanan toko UMKM agar mudah dioperasikan pemilik usaha sehari-hari dengan struktur data yang tetap rapi di sisi backend.',
        en: 'Simplifying catalog and order management for daily MSME store operations while keeping backend inventory and order data cleanly structured.',
      },
      architecture: {
        id: 'Arsitektur aplikasi web berfokus pada katalog responsif untuk pembeli serta pengelolaan produk, harga, dan pencatatan transaksi di sisi backend dan basis data.',
        en: 'Web architecture pairing an approachable customer-facing catalog with structured backend product, pricing, and transaction management.',
      },
      highlights: {
        id: [
          'Digitalisasi katalog produk dan informasi toko UMKM agar mudah diakses pelanggan',
          'Pengelolaan data produk, harga, dan alur pencatatan transaksi secara terpusat',
          'Antarmuka sederhana dan responsif yang nyaman dipakai di perangkat HP maupun desktop',
        ],
        en: [
          'Digitized product catalog and storefront presence tailored for local MSME customers',
          'Centralized backend product, pricing, and transaction record management',
          'Clean, responsive layout accessible smoothly across mobile and desktop screens',
        ],
      },
      technologies: ['Web Backend', 'SQL Database', 'HTML5', 'CSS3', 'JavaScript', 'Git'],
      githubUrl: 'https://github.com/SolehMajid/Toko-Rejeki-Moro',
      year: '2026',
      previewTheme: 'spatial',
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'exp-1',
      period: '2026',
      type: 'achievement',
      typeLabel: { id: 'Riset Data & ML', en: 'Data & ML Research' },
      role: {
        id: 'Pipeline Klasifikasi Audio Sawmill & Citra Sepatu (PSD)',
        en: 'Sawmill Audio & Shoe Image Classification Pipelines',
      },
      organization: 'GitHub — PSD-AUDIO & PSD---CITRA',
      location: 'Indonesia',
      description: {
        id: 'Merancang alur analisis data end-to-end menggunakan Python, Librosa, Pillow, Pandas, dan Scikit-Learn—mulai dari akuisisi & ekstraksi fitur hingga serving model pada Flask dan Streamlit.',
        en: 'Engineered end-to-end analytical workflows using Python, Librosa, Pillow, Pandas, and Scikit-Learn—spanning feature extraction through live Flask and Streamlit serving.',
      },
      highlights: {
        id: [
          'Membangun backend Flask untuk prediksi audio sawmill real-time & menyusun paper ilmiah ELTIKOM',
          'Mengembangkan aplikasi Streamlit berbasis fitur citra GLCM & RGB untuk klasifikasi kerapian sepatu',
        ],
        en: [
          'Built a Flask backend for real-time sawmill audio inference alongside an ELTIKOM research paper',
          'Delivered a Streamlit web app powered by GLCM & RGB classical image features for shoe classification',
        ],
      },
    },
    {
      id: 'exp-2',
      period: '2025 — 2026',
      type: 'experience',
      typeLabel: { id: 'Pengembangan Backend', en: 'Backend Engineering' },
      role: {
        id: 'Pengembangan Sistem E-Commerce & Digitalisasi Toko UMKM',
        en: 'E-Commerce Backend & MSME Storefront Development',
      },
      organization: 'Squashy E-Commerce & Toko Rejeki Moro',
      location: 'Indonesia',
      description: {
        id: 'Membangun aplikasi web transaksional dengan PHP 8 dan MySQL 8, mengintegrasikan webhook payment gateway Midtrans, tarif pengiriman RajaOngkir, serta sistem toko UMKM.',
        en: 'Built transactional web backends with PHP 8 and MySQL 8, integrating Midtrans payment webhooks, RajaOngkir shipping quotes, and MSME store management.',
      },
      highlights: {
        id: [
          'Merancang skema database MySQL 8 (squashy_db.sql), autentikasi SHA-256, & callback Midtrans',
          'Membangun sistem web Toko Rejeki Moro untuk membantu operasional dan katalog digital UMKM',
        ],
        en: [
          'Designed the MySQL 8 schema (squashy_db.sql), SHA-256 auth, and Midtrans webhook handlers',
          'Developed the Toko Rejeki Moro web platform supporting local MSME catalog and order operations',
        ],
      },
    },
    {
      id: 'exp-3',
      period: '2024 — Sekarang',
      type: 'education',
      typeLabel: { id: 'Pendidikan', en: 'Education' },
      role: {
        id: 'S1 Ilmu Komputer / Teknik Informatika',
        en: 'B.Sc. in Computer Science / Information Technology',
      },
      organization: 'Mahasiswa Ilmu Komputer',
      location: 'Indonesia',
      description: {
        id: 'Mendalami analisis data, machine learning, strategi algoritma, basis data relasional, pemrograman aplikasi web, dan rekayasa perangkat lunak.',
        en: 'Studying data analysis, machine learning, algorithm strategies, relational databases, web application engineering, and software engineering.',
      },
      highlights: {
        id: [
          'Aktif membangun 25+ repositori proyek data science, algoritma, dan backend di GitHub',
          'Berfokus menajamkan karier di bidang Data Analysis dan Backend Development',
        ],
        en: [
          'Actively building 25+ data science, algorithm, and backend repositories on GitHub',
          'Focused on advancing craft toward Data Analysis and Backend Development roles',
        ],
      },
    },
  ] as ExperienceItem[],
};
