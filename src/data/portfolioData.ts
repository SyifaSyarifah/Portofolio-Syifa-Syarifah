export type ProjectCategory = 'all' | 'qa' | 'web' | 'ml';
export type CertGroupKey = 'bnsp' | 'pengalaman' | 'kursus';

export interface ProfileData {
  fullName: string;
  shortName: string;
  role: string;
  statusText: string;
  availability: string;
  workPreference: string;
  summary: string;
  portraitUrl: string;
  portraitAlt: string;
  email: string;
  whatsappDisplay: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  linkedinUrl: string;
  githubUrl: string;
  location: string;
  cvPath: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  gpa?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location?: string;
  period: string;
  description: string;
  highlight?: boolean;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  year: string;
  title: string;
  meta: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  summary: string;
  problem: string;
  role: string;
  stack: string[];
  stackPreview: string;
  /** Opsional: isi hanya jika proyek punya repositori publik */
  githubUrl?: string;
  /** Opsional: link demo / pameran / publikasi selain GitHub */
  demoUrl?: string;
  demoLabel?: string;
  /** Opsional: letakkan gambar di public/projects/, contoh: '/projects/tracer-study.png' */
  image?: string;
  imageAlt?: string;
}

export interface CertificateGrade {
  aspect: string;
  grade: string;
}

export interface CertificationItem {
  id: string;
  group: CertGroupKey;
  year: string;
  title: string;
  issuer: string;
  certificateNo?: string;
  registrationNo?: string;
  validity?: string;
  period?: string;
  result?: string;
  notes?: string;
  grades?: CertificateGrade[];
  /** Letakkan file PDF sertifikat di public/certificates/ dengan nama yang sama */
  pdfPath: string;
}

export interface CertificationGroup {
  key: CertGroupKey;
  label: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  date: string;
}

export interface OrganizationItem {
  name: string;
  detail: string;
}

export const PROFILE: ProfileData = {
  fullName: 'Syifa Syarifah Nurul Yasin Mulyoadi',
  shortName: 'Syifa',
  role: 'Full-Stack Web Developer & Quality Assurance Engineer',
  statusText: 'Terbuka untuk Full-Time • Surabaya, Indonesia',
  availability: 'Terbuka untuk peluang kerja',
  workPreference: 'On-site / Hybrid / Remote',
  summary:
    'Lulusan D4 Teknik Informatika Politeknik Negeri Jember dengan fokus pada pengembangan web (React, PHP, Laravel, FastAPI) beserta basis data (MySQL & PostgreSQL), Quality Assurance (Manual, API [Bruno/Postman], dan Automation Testing [Selenium WebDriver], serta dokumentasi teknis & pelaporan bug), dan pengolahan data berbasis Machine Learning.',
  /**
   * FOTO PROFIL:
   * Letakkan foto Anda (format .webp / .jpg / .png, disarankan < 150 KB)
   * di folder public/, misalnya: public/profile.webp
   * Lalu ganti nilai portraitUrl di bawah menjadi: '/profile.webp'
   */
  portraitUrl: '/profile_photo.jpeg',
  portraitAlt: 'Potret profesional Syifa Syarifah Nurul Yasin Mulyoadi',
  email: 'syifasyarifah250@gmail.com',
  whatsappDisplay: '081249632940',
  whatsappNumber: '6281249632940',
  whatsappPrefill:
    'Halo Syifa, saya tertarik mendiskusikan peluang kerja atau kolaborasi proyek.',
  linkedinUrl: 'https://linkedin.com/in/syifa-syarifah-9667a824a',
  githubUrl: 'https://github.com/SyifaSyarifah',
  location: 'Surabaya, Jawa Timur (WIB)',
  /**
   * CV PDF:
   * Letakkan file CV asli Anda di: public/CV_Syifa_Syarifah.pdf
   */
  cvPath: '/CV_Syifa_Syarifah.pdf',
};

export const METRICS: MetricItem[] = [
  { value: '3.96 / 4.00', label: 'IPK D4 Teknik Informatika (Polije)' },
  { value: '6+', label: 'Pengalaman magang & program pelatihan' },
  { value: '3', label: 'Sertifikasi kompetensi BNSP' },
  { value: 'A+', label: 'Nilai evaluasi magang (Run System)' },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Politeknik Negeri Jember',
    program: 'D4 Teknik Informatika',
    period: '2025–2026',
    gpa: 'IPK 3.96/4.00',
  },
  {
    institution: 'Politeknik Negeri Jember',
    program: 'D3 Manajemen Informatika',
    period: '2022–2025',
    gpa: 'IPK 3.84/4.00',
  },
  {
    institution: 'SMK Semen Gresik',
    program: 'Rekayasa Perangkat Lunak',
    period: '2019–2022',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'PT Global Sukses Solusi Tbk. (Run System)',
    role: 'QA/QC',
    location: 'Yogyakarta',
    period: 'Feb 2026 – Jun 2026',
    description:
      'Melakukan pengujian fungsional frontend/backend pada modul Accounting+, Paperless, dan Project Management, validasi API dengan Bruno, serta verifikasi perbaikan bug.',
    highlight: true,
  },
  {
    company: 'PT Cendana Teknika Utama',
    role: 'Magang IT',
    location: 'Malang',
    period: 'Agu 2024 – Des 2024',
    description:
      'Merancang UI mobile dan melakukan pengujian aplikasi SIMRS Semen Padang, mengembangkan modul Odoo ERP, menyusun dokumentasi sistem, serta menangani troubleshooting jaringan LAN.',
  },
  {
    company: 'MSIB Bangkit Academy 2024',
    role: 'Machine Learning Path',
    period: 'Feb 2024 – Jul 2024',
    description:
      'Mempelajari supervised/unsupervised learning, membangun model dengan Python, Scikit-learn, dan TensorFlow, serta menyelesaikan Capstone Project Giziwise.',
  },
  {
    company: 'Teaching Factory JTINOVA',
    role: 'Moodle Developer',
    period: 'Sep 2023 – Des 2023',
    description:
      'Mengkustomisasi, menguji, dan mendokumentasikan platform e-learning Moodle untuk program Smart School.',
  },
  {
    company: 'VSGA KOMINFO',
    role: 'Junior Mobile Programmer',
    period: 'Jun 2023 – Agu 2023',
    description:
      'Merancang database aplikasi mobile dan mengikuti uji kompetensi LSP Mobile Application.',
  },
  {
    company: 'PT Sinergi Informatika Semen Indonesia',
    role: 'Front End',
    location: 'Gresik',
    period: 'Jul 2021 – Des 2021',
    description:
      'Membuat prototipe Android di Figma, menyusun flowchart pengiriman barang, dan mengembangkan website profil perusahaan (Bootstrap, CSS, JS, PHP).',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'QA & Testing',
    skills: [
      'Blackbox',
      'Functional',
      'Regression',
      'UAT',
      'Bruno API Testing',
      'Plane',
      'DMS',
    ],
  },
  {
    title: 'Web & Mobile',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'React Native',
      'PHP',
      'Laravel',
      'FastAPI',
      'MySQL',
    ],
  },
  {
    title: 'Machine Learning & Data',
    skills: [
      'Python',
      'TensorFlow',
      'Scikit-learn',
      'Google Colab',
      'Pandas',
      'NumPy',
      'TF-IDF',
      'K-Means',
    ],
  },
  {
    title: 'Design & IT Tools',
    skills: [
      'Figma',
      'UI/UX Design',
      'Canva',
      'MS Office',
      'LAN/Wi-Fi Troubleshooting',
    ],
  },
];

export const PROJECT_FILTERS: Array<{ id: ProjectCategory; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'qa', label: 'QA' },
  { id: 'web', label: 'Web' },
  { id: 'ml', label: 'ML' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gatra',
    year: '2026',
    title: 'GATRA (Gresik AI Travel & Recommendation Assistant)',
    meta: 'TOP 10 Gresik Inovasi Kompetisi • 2026',
    categories: ['web', 'ml'],
    summary:
      'Platform perencana perjalanan wisata berbasis AI untuk Kabupaten Gresik dengan fitur AI Conversational Concierge, peta rute interaktif Leaflet.js, instant replanning, dan pelacak anggaran.',
    problem:
      'Wisatawan membutuhkan rencana perjalanan yang terstruktur, hemat, dan efisien untuk menjelajahi destinasi sejarah, religi, pesisir, serta kuliner UMKM khas Kabupaten Gresik.',
    role:
      'System Architect, Fullstack Developer & Machine Learning — merancang aplikasi Next.js 15 (App Router) dengan TypeScript dan Tailwind CSS, mengintegrasikan AI Conversational Concierge, Quick Form Planner 3 langkah, peta rute interaktif Leaflet.js, Smart Instant Replanning, serta Budget Fuel Gauge.',
    stack: [
      'Next.js 15',
      'TypeScript',
      'Tailwind CSS',
      'Leaflet.js',
      'React-Leaflet',
      'React Context API',
    ],
    stackPreview: 'Next.js 15, TypeScript, Leaflet.js',
    githubUrl: 'https://github.com/SyifaSyarifah/papedaspendamas',
    image: '/projects/gatra.png',
    imageAlt: 'Tampilan utama aplikasi GATRA — AI Travel Planner Kabupaten Gresik',
  },
  {
    id: 'tracer-study',
    year: '2026',
    title: 'Sistem Tracer Study & Pengelompokan Pekerjaan Alumni',
    meta: 'Tugas Akhir D4 • 2026',
    categories: ['web', 'ml'],
    summary:
      'Aplikasi web untuk mengelola data alumni dan mengelompokkan pekerjaan lulusan menggunakan K-Means Clustering, React 19, FastAPI, dan JWT.',
    problem:
      'Pendataan alumni masih dilakukan secara manual dan belum memiliki pemetaan klaster pekerjaan lulusan untuk mendukung evaluasi kurikulum.',
    role:
      'Merancang antarmuka React 19, REST API FastAPI dengan autentikasi JWT, dan implementasi K-Means Clustering menggunakan Scikit-learn.',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'FastAPI', 'Python', 'Scikit-learn', 'MySQL', 'JWT'],
    stackPreview: 'React 19, FastAPI, K-Means',
    githubUrl: 'https://github.com/SyifaSyarifah/TA-D4_TIF',
    image: '/projects/tracer-study.png',
    imageAlt: 'Tampilan utama Sistem Tracer Study & Pengelompokan Pekerjaan Alumni',
  },
  {
    id: 'qa-runsystem',
    year: '2026',
    title: 'QA Engineer: Apps Paperless & Project System (PT Run System)',
    meta: 'Magang Industri • Feb – Jun 2026',
    categories: ['qa'],
    summary:
      'Pengujian aplikasi ERP Accounting+, Paperless, dan Project Management menggunakan metode Functional, Regression, UAT, serta API testing dengan Bruno.',
    problem:
      'Memastikan modul ERP Accounting+ serta add-on Paperless dan Project Management berjalan stabil sesuai kebutuhan bisnis sebelum rilis.',
    role:
      'Menyusun test case, menjalankan Functional, Regression, UAT, pengujian API di Bruno, serta verifikasi perbaikan bug melalui Plane dan DMS.',
    stack: ['Functional Testing', 'Regression', 'UAT', 'Bruno API Testing', 'DMS', 'Plane', 'Excel'],
    stackPreview: 'Bruno API, UAT, Plane',
    image: '/projects/qa-runsystem.png',
    imageAlt: 'Contoh dokumentasi pengujian dan API testing pada proyek QA Run System',
  },
  {
    id: 'face-tracking',
    year: '2025',
    title: 'Sistem Presensi & Evaluasi Fokus Belajar (Face & Eye Tracking)',
    meta: 'Proyek Akhir Semester • 2025',
    categories: ['web', 'ml'],
    summary:
      'Perancangan UI/UX di Figma dan pengembangan antarmuka web (React) serta mobile (React Native) yang terintegrasi dengan FastAPI.',
    problem:
      'Membantu pencatatan kehadiran dan pemantauan fokus belajar mahasiswa pada perkuliahan hybrid secara lebih terstruktur.',
    role:
      'Membuat prototipe UI/UX di Figma, membangun antarmuka web React dan mobile React Native, serta mengintegrasikan endpoint FastAPI.',
    stack: ['Figma', 'React', 'Vite', 'Tailwind CSS', 'React Native', 'FastAPI'],
    stackPreview: 'Figma, React Native, FastAPI',
    githubUrl: 'https://github.com/ericko-cyber/Elearn',
    image: '/projects/face-tracking.jpg',
    imageAlt: 'Tampilan UI Sistem Presensi & Evaluasi Fokus Belajar berbasis Face & Eye Tracking',
  },
  {
    id: 'dashboard-mif',
    year: '2025',
    title: 'Dashboard Kompetensi Alumni (Prodi MIF)',
    meta: 'Full Stack Web • 2025',
    categories: ['web', 'ml'],
    summary:
      'Dashboard berbasis Laravel dan Chart.js untuk visualisasi hasil klasterisasi K-Means alumni dengan fitur ekspor PDF/Excel.',
    problem:
      'Mempermudah program studi dalam menyajikan visualisasi kompetensi alumni dan menyusun laporan akreditasi dalam format PDF maupun Excel.',
    role:
      'Mengembangkan dashboard Laravel, grafik interaktif dengan Chart.js, integrasi hasil K-Means, serta fitur ekspor PDF/Excel.',
    stack: ['Laravel', 'Chart.js', 'K-Means Clustering', 'Export PDF/Excel', 'MySQL'],
    stackPreview: 'Laravel, Chart.js, MySQL',
    githubUrl: 'https://github.com/SyifaSyarifah/TA-Jclassify',
    image: '/projects/dashboard-mif.png',
    imageAlt: 'Tampilan Dashboard Kompetensi Alumni Prodi MIF berbasis Laravel dan Chart.js',
  },
  {
    id: 'giziwise',
    year: '2024',
    title: 'Aplikasi Giziwise',
    meta: 'Bangkit Academy Capstone • 2024',
    categories: ['ml'],
    summary:
      'Pengembangan model Regresi Linear & Random Forest untuk prediksi nilai gizi serta dokumentasi Flask REST API.',
    problem:
      'Menyediakan perhitungan dan prediksi kebutuhan gizi harian melalui REST API yang dapat diakses oleh aplikasi pengguna.',
    role:
      'Melatih model Regresi Linear dan Random Forest menggunakan Python, lalu menyiapkan dokumentasi dan endpoint Flask REST API.',
    stack: ['Python', 'Regresi Linear', 'Random Forest', 'Flask REST API', 'Google Cloud Storage'],
    stackPreview: 'Python, Random Forest, Flask',
    githubUrl: 'https://github.com/SyifaSyarifah/Model_ML',
    image: '/projects/giziwise.png',
    imageAlt: 'Preview Aplikasi Giziwise dan dokumentasi Flask REST API',
  },
  {
    id: 'moodle-lms',
    year: '2023',
    title: 'Moodle LMS Smart School',
    meta: 'Teaching Factory JTINOVA • 2023',
    categories: ['web', 'qa'],
    summary:
      'Kustomisasi platform Moodle untuk kebutuhan e-learning sekolah, pengujian fitur, dan penyusunan dokumentasi pengguna.',
    problem:
      'Menyesuaikan platform e-learning open-source agar sesuai dengan alur belajar mengajar sekolah mitra serta mudah digunakan.',
    role:
      'Melakukan kustomisasi Moodle, pengujian fungsional alur siswa dan guru, serta menulis panduan penggunaan.',
    stack: ['Moodle Open-Source', 'Functional Testing', 'Dokumentasi Teknis'],
    stackPreview: 'Moodle, Testing, Docs',
    demoUrl: 'https://pameran-jti.polije.ac.id/x23241/product/85/smart-school',
    demoLabel: 'Lihat Pameran',
    image: '/projects/moodle-lms.png',
    imageAlt: 'Tampilan Moodle LMS Smart School hasil kustomisasi JTINOVA',
  },
];

export const CERT_GROUPS: CertificationGroup[] = [
  { key: 'bnsp', label: 'Lisensi BNSP' },
  { key: 'pengalaman', label: 'Pengalaman & Program' },
  { key: 'kursus', label: 'Kursus & Spesialisasi' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  // Lisensi BNSP (3)
  {
    id: 'bnsp-2025',
    group: 'bnsp',
    year: '2025',
    title: 'Junior Mobile Programmer (Pemrogram Mobil Pratama)',
    issuer: 'LSP Politeknik Negeri Jember',
    certificateNo: '62012 2512 513035 2025',
    registrationNo: 'TIK 496 00262 2025',
    validity: 'Terbit 19 Agu 2025 • Berlaku 3 tahun',
    pdfPath: '/certificates/bnsp-junior-mobile-2025.pdf',
  },
  {
    id: 'bnsp-2023',
    group: 'bnsp',
    year: '2023',
    title: 'Pengembangan Perangkat Lunak / Junior Mobile Programmer',
    issuer: 'LSP Teknologi Digital',
    certificateNo: '62019 2514 3 0065635 2023',
    registrationNo: 'TIK 1565 22500 2023',
    validity: 'Terbit 6 Sep 2023 • Berlaku 3 tahun',
    pdfPath: '/certificates/bnsp-mobile-2023.pdf',
  },
  {
    id: 'bnsp-2021',
    group: 'bnsp',
    year: '2021',
    title: 'Pemrograman / KKNI Level II RPL',
    issuer: 'LSP SMK Semen Gresik',
    certificateNo: '62019 2512 2 0000619 2021',
    registrationNo: 'TIK 559. 00114 2021',
    validity: 'Terbit 3 Nov 2021 • Berlaku 3 tahun',
    pdfPath: '/certificates/bnsp-rpl-2021.pdf',
  },

  // Pengalaman & Program (8)
  {
    id: 'kemnaker-bpvp-2026',
    group: 'pengalaman',
    year: '2026',
    title: 'Pelatihan Tailor Made: Persiapan Merintis Usaha Baru (40 JP)',
    issuer: 'Kemnaker RI — BPVP Sidoarjo',
    certificateNo: '2.25/1091218/LP.00.05/XII/2026',
    period: '14 – 18 Des 2026',
    result: 'LULUS',
    notes:
      'Lulus 8 unit kompetensi: seleksi produk, studi proses produksi, pembukuan keuangan, analisis BEP, pemasaran, promosi, perizinan usaha industri, dan rencana bisnis.',
    pdfPath: '/certificates/kemnaker-bpvp-sidoarjo-2026.pdf',
  },
  {
    id: 'gresik-inovasi-2026',
    group: 'pengalaman',
    year: '2026',
    title: 'TOP 10 — Gresik Inovasi Kompetisi 2026',
    issuer: 'Bupati Gresik',
    certificateNo: '000.9.3/170/437.71/2026',
    period: '13 Nov 2026',
    result: 'TOP 10',
    notes:
      'Penghargaan atas inovasi GATRA (Gresik AI Travel & Recommendation Assistant).',
    pdfPath: '/certificates/gatra-gresik-inovasi-2026.pdf',
  },
  {
    id: 'run-system',
    group: 'pengalaman',
    year: '2026',
    title: 'Platform & Digital Intern (Nilai A+)',
    issuer: 'PT Global Sukses Solusi Tbk. (Run System)',
    certificateNo: '029/HC-SERTIFIKAT/GSS/VI/2026',
    period: '1 Jan – 5 Jun 2026',
    grades: [
      { aspect: 'Disiplin', grade: 'A+' },
      { aspect: 'Kerja Sama', grade: 'A+' },
      { aspect: 'Penguasaan Tugas', grade: 'A+' },
      { aspect: 'Komunikatif', grade: 'A' },
      { aspect: 'Inisiatif', grade: 'A' },
      { aspect: 'Problem Solving', grade: 'A' },
      { aspect: 'Sikap & Kreatifitas', grade: 'A' },
    ],
    pdfPath: '/certificates/magang-run-system-2026.pdf',
  },
  {
    id: 'p2mw-2025',
    group: 'pengalaman',
    year: '2025',
    title: 'P2MW 2025 (DIGIMOVE)',
    issuer: 'Kemdiktisaintek RI',
    certificateNo: '5148/B2/DT.01.02/2025',
    period: '6 Des 2025',
    notes: 'Platform Akselerasi Digitalisasi Desa Sekolah & UMKM oleh Habibie Digital Solutions.',
    pdfPath: '/certificates/p2mw-digimove-2025.pdf',
  },
  {
    id: 'cendana',
    group: 'pengalaman',
    year: '2024',
    title: 'Praktek Kerja Lapangan IT (Hasil: BAIK)',
    issuer: 'PT Cendana Teknika Utama',
    certificateNo: '31/PKL/CTU/XII/2024',
    period: '12 Agu – 13 Des 2024',
    result: 'BAIK',
    notes: 'Pengembangan & pengujian SIMRS, Odoo ERP, dokumentasi sistem, dan troubleshooting jaringan.',
    pdfPath: '/certificates/pkl-cendana-2024.pdf',
  },
  {
    id: 'bangkit-2024',
    group: 'pengalaman',
    year: '2024',
    title: 'Bangkit Academy (Machine Learning Path)',
    issuer: 'Google, GoTo, Traveloka',
    certificateNo: 'BA24/GRAD/XXIV-07/M129D4KX1804',
    period: '16 Feb – 30 Jun 2024',
    pdfPath: '/certificates/bangkit-ml-2024.pdf',
  },
  {
    id: 'msib-angkatan-6-2024',
    group: 'pengalaman',
    year: '2024',
    title: 'MSIB Angkatan 6 — Studi Independen Bersertifikat',
    issuer: 'Pelaksana Pusat Kampus Merdeka (PT Dicoding Akademi Indonesia)',
    certificateNo: 'ID Kegiatan: 8526300',
    notes:
      'Menyelesaikan seluruh kewajiban sebagai peserta program Studi Independen Bersertifikat (MSIB) Angkatan 6 jalur Machine Learning (Bangkit Academy).',
    pdfPath: '/certificates/msib-angkatan-6-2024.pdf',
  },
  {
    id: 'tefa-jtinova',
    group: 'pengalaman',
    year: '2024',
    title: 'MSIB TEFA JTI Innovation (Smart School)',
    issuer: 'Politeknik Negeri Jember',
    certificateNo: '001/PL17.3.5.13/JTINOVA/2024',
    period: 'Terbit 8 Jan 2024',
    notes: 'Pengembangan aplikasi Smart School berbasis Moodle.',
    pdfPath: '/certificates/tefa-jtinova-2024.pdf',
  },
  {
    id: 'sisi-pkl',
    group: 'pengalaman',
    year: '2021',
    title: 'Praktek Kerja Lapangan (Front End)',
    issuer: 'PT Sinergi Informatika Semen Indonesia',
    certificateNo: '072/KRE/G3150000/G300/01.2022',
    period: '1 Jul – 31 Des 2021',
    notes: 'Front End Developer & UI Prototyping.',
    pdfPath: '/certificates/pkl-sisi-2021.pdf',
  },

  // Kursus & Spesialisasi (9)
  {
    id: 'dicoding-genai-2025',
    group: 'kursus',
    year: '2025',
    title: 'Belajar Penggunaan Generative AI',
    issuer: 'Dicoding Indonesia (AVPN & Google.org)',
    certificateNo: '1RXYQ45LQZVM',
    validity: 'Terbit 3 Agu 2025 • Berlaku hingga 3 Agu 2028',
    notes: 'AI Opportunity Fund: Asia Pacific (Total 30 jam).',
    pdfPath: '/certificates/dicoding-generative-ai-2025.pdf',
  },
  {
    id: 'dicoding-ai-produktivitas-2025',
    group: 'kursus',
    year: '2025',
    title: 'AI Praktis untuk Produktivitas',
    issuer: 'Dicoding Indonesia (AVPN & Google.org)',
    certificateNo: 'OLZ05DVVNX65',
    validity: 'Terbit 3 Agu 2025 • Berlaku hingga 3 Agu 2028',
    notes: 'AI Opportunity Fund: Asia Pacific (Total 20 jam).',
    pdfPath: '/certificates/dicoding-ai-produktivitas-2025.pdf',
  },
  {
    id: 'coursera-structuring-ml',
    group: 'kursus',
    year: '2024',
    title: 'Structuring Machine Learning Projects',
    issuer: 'DeepLearning.AI (Coursera)',
    certificateNo: 'S5DDJXM552JK',
    period: '13 Mei 2024',
    notes: 'Verifikasi: https://coursera.org/verify/S5DDJXM552JK',
    pdfPath: '/certificates/coursera-structuring-ml-2024.pdf',
  },
  {
    id: 'coursera-tf',
    group: 'kursus',
    year: '2024',
    title: 'DeepLearning.AI TensorFlow Developer',
    issuer: 'Coursera (4 Courses)',
    period: '3 Mei 2024',
    notes: 'DeepLearning.AI Specialization.',
    pdfPath: '/certificates/coursera-tensorflow-2024.pdf',
  },
  {
    id: 'coursera-nlp-tf',
    group: 'kursus',
    year: '2024',
    title: 'Natural Language Processing in TensorFlow',
    issuer: 'DeepLearning.AI (Coursera)',
    certificateNo: 'SU7HN4JRKPFS',
    period: '3 Mei 2024',
    notes: 'Verifikasi: https://coursera.org/verify/SU7HN4JRKPFS',
    pdfPath: '/certificates/coursera-nlp-tf-2024.pdf',
  },
  {
    id: 'coursera-ml',
    group: 'kursus',
    year: '2024',
    title: 'Machine Learning Specialization',
    issuer: 'Stanford Online & DeepLearning.AI (3 Courses)',
    period: '17 Apr 2024',
    pdfPath: '/certificates/coursera-ml-2024.pdf',
  },
  {
    id: 'coursera-unsupervised-rl',
    group: 'kursus',
    year: '2024',
    title: 'Unsupervised Learning, Recommenders, Reinforcement Learning',
    issuer: 'Stanford Online & DeepLearning.AI (Coursera)',
    certificateNo: 'NXEXTPKF2RZB',
    period: '17 Apr 2024',
    notes: 'Verifikasi: https://coursera.org/verify/NXEXTPKF2RZB',
    pdfPath: '/certificates/coursera-unsupervised-rl-2024.pdf',
  },
  {
    id: 'coursera-math',
    group: 'kursus',
    year: '2024',
    title: 'Mathematics for Machine Learning & Data Science',
    issuer: 'DeepLearning.AI (3 Courses)',
    period: '27 Mar 2024',
    pdfPath: '/certificates/coursera-math-ml-2024.pdf',
  },
  {
    id: 'coursera-python',
    group: 'kursus',
    year: '2024',
    title: 'Crash Course on Python',
    issuer: 'Google (Coursera)',
    certificateNo: '7CJU2CMAHZSR',
    period: '26 Feb 2024',
    notes: 'Verifikasi: https://coursera.org/verify/7CJU2CMAHZSR',
    pdfPath: '/certificates/coursera-python-2024.pdf',
  },
];

export const TESTIMONIAL: TestimonialItem = {
  quote:
    '“Syifa menunjukkan ketelitian tinggi dalam pengujian Backend dan Frontend, penyusunan test case yang terstruktur, pengujian API menggunakan Bruno, validasi business logic, serta kolaborasi tim yang solid selama menjalankan peran Quality Assurance.”',
  author: 'Friska Ayu Listya Irawan',
  role: 'Quality Assurance, PT Global Sukses Solusi Tbk.',
  date: '2 Juni 2026',
};

export const ORGANIZATIONS: OrganizationItem[] = [
  { name: 'P2MW 2025 (DIGIMOVE)', detail: 'Habibie Digital Solutions' },
  { name: 'Robotika IR-64', detail: 'Koordinator Humas' },
  { name: 'HIMANIKA', detail: 'Himpunan Mahasiswa Manajemen Informatika' },
  { name: 'KIPAN Gresik', detail: 'Kader Inti Pemuda Anti Narkoba' },
];

export const CONTACT_TOPICS = [
  'Posisi QA',
  'Web Developer',
  'Kolaborasi Proyek',
  'Lainnya',
] as const;