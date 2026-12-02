export type Language = "en" | "id";

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  category: "engineering" | "organization";
  summary?: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
}

export interface EducationItem {
  institution: string;
  field: string;
  period: string;
  note?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface LanguageProficiency {
  name: string;
  level: string;
  progress: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  url?: string;
  tags: string[];
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  loader: {
    badge: string;
    steps: string[];
    skip: string;
    subtitle: string;
  };
  nav: {
    about: string;
    projects: string;
    experience: string;
    education: string;
    skills: string;
    contact: string;
    replayDragon: string;
  };
  hero: {
    status: string;
    greeting: string;
    headline: string;
    location: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaGithub: string;
    highlights: {
      label: string;
      value: string;
    }[];
  };
  about: {
    index: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    focusTitle: string;
    focusItems: string[];
  };
  projects: {
    index: string;
    title: string;
    subtitle: string;
    visitLive: string;
    previewOnly: string;
    zoomHint: string;
    closePreview: string;
    items: ProjectItem[];
  };
  experience: {
    index: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      engineering: string;
      organization: string;
    };
    currentBadge: string;
    items: ExperienceItem[];
  };
  education: {
    index: string;
    title: string;
    subtitle: string;
    eduHeading: string;
    certHeading: string;
    items: EducationItem[];
    certifications: CertificationItem[];
  };
  skills: {
    index: string;
    title: string;
    subtitle: string;
    groups: {
      title: string;
      description: string;
      items: string[];
    }[];
    languagesTitle: string;
    languages: LanguageProficiency[];
  };
  contact: {
    index: string;
    title: string;
    subtitle: string;
    description: string;
    emailLabel: string;
    copyButton: string;
    copiedFeedback: string;
    linkedinLabel: string;
    linkedinCta: string;
    githubLabel: string;
    githubCta: string;
  };
  footer: {
    note: string;
    builtWith: string;
    replayIntro: string;
  };
}

export const PROFILE_CONSTANTS = {
  name: "Hilmy Abiyyu",
  email: "hilmyabiyyu20@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/hilmy-abiyyu-103388365/",
  githubUrl: "https://github.com/Hilmy20",
  portfolioUrl: "https://portofolio-hilmy-two.vercel.app",
};

export const PORTFOLIO_CONTENT: Record<Language, PortfolioContent> = {
  en: {
    meta: {
      title: "Hilmy Abiyyu — Full-Stack Web Developer & UI/UX Enthusiast",
      description:
        "Minimalist portfolio of Hilmy Abiyyu, Informatics Student at Universitas Paramadina, Full-Stack Web Developer, and UI/UX Design enthusiast.",
    },
    loader: {
      badge: "Celestial Minimalist Intro",
      steps: [
        "Awakening the dragon...",
        "Tracing clean interfaces...",
        "Preparing Hilmy's portfolio...",
      ],
      skip: "Skip intro",
      subtitle: "Hilmy Abiyyu · Portfolio",
    },
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      contact: "Contact",
      replayDragon: "Dragon Intro",
    },
    hero: {
      status: "Open to Web Development & UI/UX Collaboration",
      greeting: "Hello, I'm",
      headline:
        "Informatics Student at Universitas Paramadina · Full-Stack Web Development · UI/UX Design · Technology Enthusiast",
      location: "Makasar, Jakarta, Indonesia",
      ctaPrimary: "Get in Touch",
      ctaSecondary: "View LinkedIn",
      ctaGithub: "GitHub",
      highlights: [
        { label: "Current Role", value: "Web Developer at Yayasan GNOTA" },
        { label: "Campus Org", value: "Research & Tech at HIMTI" },
        { label: "Core Craft", value: "Full-Stack Web & UI/UX" },
      ],
    },
    about: {
      index: "01",
      title: "About Me",
      subtitle: "Crafting calm, purposeful, and reliable digital experiences.",
      paragraphs: [
        "I am a Web Developer and undergraduate student at Universitas Paramadina majoring in Informatics Engineering. With a strong interest in both front-end and back-end development, I focus on creating responsive, user-friendly, and visually appealing websites.",
        "Working across modern web fundamentals and frameworks—such as HTML, CSS, JavaScript, PHP, CodeIgniter 3, Bootstrap, and WordPress—I enjoy turning complex requirements into clean, maintainable systems that create real-world impact.",
      ],
      focusTitle: "Top Focus Areas",
      focusItems: [
        "Full-Stack Web Development",
        "UI/UX & Responsive Interfaces",
        "Quality Assurance & Software Testing",
        "Public Relations & Brand Communication",
      ],
    },
    projects: {
      index: "02",
      title: "Selected Projects",
      subtitle:
        "Web platforms and digital showcases crafted for campus organizations and client needs.",
      visitLive: "Visit Live Site",
      previewOnly: "Showcase Preview",
      zoomHint: "Click preview to enlarge",
      closePreview: "Close",
      items: [
        {
          id: "himti-events",
          title: "HIMTI Events",
          category: "Event Platform · HIMTI Paramadina",
          summary:
            "Integrated event platform for HIMTI Paramadina featuring upcoming event spotlights like KOBIT Academy, live event metrics, and streamlined participant discovery.",
          image: "/projects/himti-events.jpg",
          url: "https://himti-events.vercel.app/",
          tags: ["Next.js", "Event System", "UI/UX", "Vercel"],
        },
        {
          id: "himti-nexa",
          title: "HIMTI NEXA — Official Web",
          category: "Organization Website · HIMTI Paramadina",
          summary:
            "Modern organizational web portal for Informatics Engineering Student Association (HIMTI NEXA), showcasing divisions, work programs, and student aspiration channels.",
          image: "/projects/himti-nexa.jpg",
          url: "https://web-himti-new.vercel.app/",
          tags: ["Web Portal", "Responsive UI", "Campus Org", "Vercel"],
        },
        {
          id: "bali-tour",
          title: "Gus Coupes Bali Tour",
          category: "Tourism Website · Client Project",
          summary:
            "Travel and tour showcase website for Exploring The Island Of Bali, complete with tour listings, gallery navigation, terms & conditions, and direct WhatsApp booking.",
          image: "/projects/bali-tour.jpg",
          tags: ["Web Design", "Tourism", "WhatsApp CTA"],
        },
      ],
    },
    experience: {
      index: "03",
      title: "Experience",
      subtitle:
        "Hands-on journey across web engineering, quality assurance, and campus leadership.",
      filters: {
        all: "All Roles",
        engineering: "Engineering & QA",
        organization: "Organization & Brand",
      },
      currentBadge: "Present",
      items: [
        {
          id: "gnota",
          company: "Yayasan GNOTA",
          role: "Web Developer",
          period: "November 2026 – Present",
          location: "Jakarta, Indonesia",
          category: "engineering",
          current: true,
          summary:
            "Developing and maintaining web solutions to support Yayasan GNOTA's digital presence and mission.",
          highlights: [
            "Building responsive and accessible web pages tailored to organizational needs.",
            "Ensuring clean structure, smooth performance, and reliable user experience.",
          ],
          tags: ["Web Development", "Front-End", "Back-End"],
        },
        {
          id: "shrks",
          company: "SHRKS Paramadina Basketball",
          role: "Member of Brand Communications",
          period: "November 2026 – Present",
          location: "Jakarta, Indonesia",
          category: "organization",
          current: true,
          summary:
            "Active member of Brand Communication supporting creative storytelling and inter-university partnerships.",
          highlights: [
            "Developing creative content ideas for student community engagement.",
            "Managing official correspondence with external partners and stakeholders.",
            "Building professional relationships with basketball student organizations across universities to support networking and collaboration.",
          ],
          tags: ["Brand Communications", "Public Relations", "Networking"],
        },
        {
          id: "himti",
          company: "HIMTI Paramadina",
          role: "Member of Research & Technology Department",
          period: "February 2026 – Present",
          location: "Jakarta, Indonesia",
          category: "organization",
          current: true,
          summary:
            "Member of the Informatics Engineering Student Association (HIMTI) in the Research & Technology division, contributing to four core work programs:",
          highlights: [
            "Creating HIMTI event registration forms for streamlined participant onboarding.",
            "Creating and developing the official HIMTI website.",
            "Creating registration and feedback forms for IT Workshops.",
            "Creating a microblog to share tech insights and updates.",
          ],
          tags: ["HIMTI Website", "Web Forms", "Microblog", "Research & Tech"],
        },
        {
          id: "agung-tech",
          company: "PT. Agung Technology Solutions",
          role: "Web Developer (Intern)",
          period: "April 2025 – May 2026 (1 yr 2 mos)",
          location: "Bekasi, West Java, Indonesia",
          category: "engineering",
          summary:
            "Revamped the Computer-Based Test (CBT) system across both front-end and back-end using CodeIgniter 3 and Bootstrap to elevate usability, functionality, and performance.",
          highlights: [
            "Redesigned the user interface with Bootstrap to make it more responsive and user-friendly.",
            "Implemented Role-Based Access Control (RBAC) for admins, teachers, and students.",
            "Enhanced test features including timer management, question navigation, and real-time result processing.",
            "Fixed legacy bugs and improved code structure for better maintainability and future development.",
          ],
          tags: ["CodeIgniter 3", "PHP", "Bootstrap", "RBAC", "Full-Stack"],
        },
        {
          id: "lahtube",
          company: "PT Guitekno Tresna Telekomunikasi — LahTube",
          role: "Software Tester (Intern)",
          period: "August 2023 – February 2024 (7 mos)",
          location: "Tebet, Jakarta, Indonesia",
          category: "engineering",
          summary:
            "Worked as a Software Tester across mobile and web platforms to ensure product features were stable and bug-free prior to release.",
          highlights: [
            "Created and executed test cases for both new and existing features.",
            "Performed functional, regression, and exploratory testing on mobile and web applications.",
            "Logged and tracked bugs in a structured, detailed manner using Trello.",
            "Collaborated closely with developers and the UI/UX team for high-quality releases.",
            "Participated in daily stand-ups, sprint planning, and sprint reviews as part of the Agile team.",
          ],
          tags: ["Software Testing", "QA", "Trello", "Mobile & Web", "Agile"],
        },
      ],
    },
    education: {
      index: "04",
      title: "Education & Credentials",
      subtitle: "Academic foundation and formal vocational certifications.",
      eduHeading: "Academic Background",
      certHeading: "Certifications",
      items: [
        {
          institution: "Universitas Paramadina",
          field: "Bachelor's Degree in Informatics",
          period: "September 2025 – June 2028",
          note: "Active in HIMTI Research & Technology and SHRKS Brand Communications.",
        },
        {
          institution: "SMKS Angkasa 1 Jakarta",
          field: "Computer Programming (Software Engineering)",
          period: "2022 – 2025",
          note: "Built strong programming fundamentals and completed industry QA & web internships.",
        },
      ],
      certifications: [
        {
          title:
            "Competency Enhancement Training for Software Engineering Vocational High School Students — Batch IV",
          issuer: "P4 East Jakarta",
        },
        {
          title: "Professional Competency Certification",
          issuer: "LSP (Lembaga Sertifikasi Profesi)",
        },
      ],
    },
    skills: {
      index: "05",
      title: "Skills & Languages",
      subtitle:
        "Balanced technical stack paired with product testing and communication.",
      groups: [
        {
          title: "Web & Back-End Stack",
          description: "Technologies used to build responsive full-stack web apps.",
          items: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "PHP",
            "CodeIgniter 3",
            "Bootstrap",
            "WordPress",
            "Next.js",
          ],
        },
        {
          title: "Architecture & Quality",
          description: "Ensuring secure access, clean flows, and bug-free releases.",
          items: [
            "UI/UX Design",
            "Role-Based Access Control (RBAC)",
            "Functional & Regression Testing",
            "Exploratory Testing",
            "Internet Software",
            "Trello Bug Tracking",
          ],
        },
        {
          title: "Communication & Teamwork",
          description: "Bridging engineering, design, and community engagement.",
          items: [
            "Public Relations",
            "Brand Communications",
            "Agile Sprint Ceremonies",
            "Cross-Team Collaboration",
            "Technical Problem-Solving",
          ],
        },
      ],
      languagesTitle: "Languages",
      languages: [
        { name: "Indonesian", level: "Native / Fluent", progress: 100 },
        { name: "English", level: "Elementary", progress: 42 },
        { name: "Japanese", level: "Elementary", progress: 35 },
      ],
    },
    contact: {
      index: "06",
      title: "Let's Connect",
      subtitle: "Open for web projects, internships, and creative collaborations.",
      description:
        "Whether you want to discuss a web development project, UI/UX collaboration, or campus technology initiative, feel free to reach out directly.",
      emailLabel: "Direct Email",
      copyButton: "Copy Email",
      copiedFeedback: "Copied!",
      linkedinLabel: "Professional Network",
      linkedinCta: "Connect on LinkedIn",
      githubLabel: "Code & Repositories",
      githubCta: "View GitHub",
    },
    footer: {
      note: "Designed with precision and simplicity.",
      builtWith: "Built with Next.js · Ready for Vercel",
      replayIntro: "Replay Dragon Intro",
    },
  },
  id: {
    meta: {
      title: "Hilmy Abiyyu — Full-Stack Web Developer & UI/UX Enthusiast",
      description:
        "Portofolio minimalis Hilmy Abiyyu, Mahasiswa Teknik Informatika Universitas Paramadina, Full-Stack Web Developer, dan antusias UI/UX Design.",
    },
    loader: {
      badge: "Intro Naga Minimalis",
      steps: [
        "Membangunkan sang naga...",
        "Merangkai antarmuka yang tenang...",
        "Menyiapkan portofolio Hilmy...",
      ],
      skip: "Lewati intro",
      subtitle: "Hilmy Abiyyu · Portofolio",
    },
    nav: {
      about: "Tentang",
      projects: "Proyek",
      experience: "Pengalaman",
      education: "Pendidikan",
      skills: "Keahlian",
      contact: "Kontak",
      replayDragon: "Intro Naga",
    },
    hero: {
      status: "Terbuka untuk Kolaborasi Web & UI/UX",
      greeting: "Halo, saya",
      headline:
        "Mahasiswa Teknik Informatika di Universitas Paramadina · Full-Stack Web Development · UI/UX Design · Penggemar Teknologi",
      location: "Makasar, Jakarta, Indonesia",
      ctaPrimary: "Hubungi Saya",
      ctaSecondary: "Lihat LinkedIn",
      ctaGithub: "GitHub",
      highlights: [
        { label: "Peran Saat Ini", value: "Web Developer di Yayasan GNOTA" },
        { label: "Organisasi", value: "Research & Tech di HIMTI" },
        { label: "Fokus Utama", value: "Full-Stack Web & UI/UX" },
      ],
    },
    about: {
      index: "01",
      title: "Tentang Saya",
      subtitle: "Merancang pengalaman digital yang tenang, terarah, dan andal.",
      paragraphs: [
        "Saya adalah seorang Web Developer sekaligus mahasiswa S1 Teknik Informatika di Universitas Paramadina. Dengan minat yang kuat pada pengembangan front-end maupun back-end, saya berfokus membangun situs web yang responsif, ramah pengguna, dan menarik secara visual.",
        "Menggunakan fondasi web modern dan framework seperti HTML, CSS, JavaScript, PHP, CodeIgniter 3, Bootstrap, dan WordPress, saya senang mengubah kebutuhan kompleks menjadi sistem yang rapi, mudah dirawat, dan memberikan dampak nyata.",
      ],
      focusTitle: "Area Fokus Utama",
      focusItems: [
        "Pengembangan Web Full-Stack",
        "Desain UI/UX & Antarmuka Responsif",
        "Quality Assurance & Pengujian Perangkat Lunak",
        "Public Relations & Komunikasi Merek",
      ],
    },
    projects: {
      index: "02",
      title: "Proyek Pilihan",
      subtitle:
        "Platform web dan karya digital yang dibangun untuk organisasi kampus serta kebutuhan klien.",
      visitLive: "Kunjungi Web",
      previewOnly: "Pratinjau Karya",
      zoomHint: "Klik pratinjau untuk memperbesar",
      closePreview: "Tutup",
      items: [
        {
          id: "himti-events",
          title: "HIMTI Events",
          category: "Platform Event · HIMTI Paramadina",
          summary:
            "Sistem event terintegrasi untuk HIMTI Paramadina yang menampilkan sorotan acara seperti KOBIT Academy, statistik event aktif, serta alur jelajah acara bagi peserta.",
          image: "/projects/himti-events.jpg",
          url: "https://himti-events.vercel.app/",
          tags: ["Next.js", "Sistem Event", "UI/UX", "Vercel"],
        },
        {
          id: "himti-nexa",
          title: "HIMTI NEXA — Web Resmi",
          category: "Website Organisasi · HIMTI Paramadina",
          summary:
            "Portal web resmi Himpunan Mahasiswa Teknik Informatika (HIMTI NEXA) Universitas Paramadina yang memuat profil, divisi, program kerja, dan kanal kirim aspirasi.",
          image: "/projects/himti-nexa.jpg",
          url: "https://web-himti-new.vercel.app/",
          tags: ["Portal Web", "Antarmuka Responsif", "Organisasi", "Vercel"],
        },
        {
          id: "bali-tour",
          title: "Gus Coupes Bali Tour",
          category: "Website Pariwisata · Proyek Klien",
          summary:
            "Website layanan wisata Exploring The Island Of Bali dengan menu paket tur, galeri perjalanan, syarat & ketentuan, serta tombol pemesanan langsung via WhatsApp.",
          image: "/projects/bali-tour.jpg",
          tags: ["Desain Web", "Pariwisata", "WhatsApp CTA"],
        },
      ],
    },
    experience: {
      index: "03",
      title: "Pengalaman",
      subtitle:
        "Perjalanan langsung di bidang rekayasa web, quality assurance, dan organisasi kampus.",
      filters: {
        all: "Semua Peran",
        engineering: "Engineering & QA",
        organization: "Organisasi & Brand",
      },
      currentBadge: "Sekarang",
      items: [
        {
          id: "gnota",
          company: "Yayasan GNOTA",
          role: "Web Developer",
          period: "November 2026 – Sekarang",
          location: "Jakarta, Indonesia",
          category: "engineering",
          current: true,
          summary:
            "Mengembangkan dan memelihara solusi web untuk mendukung kehadiran digital serta misi Yayasan GNOTA.",
          highlights: [
            "Membangun halaman web yang responsif dan mudah diakses sesuai kebutuhan organisasi.",
            "Menjaga struktur kode yang rapi, performa optimal, dan pengalaman pengguna yang nyaman.",
          ],
          tags: ["Web Development", "Front-End", "Back-End"],
        },
        {
          id: "shrks",
          company: "SHRKS Paramadina Basketball",
          role: "Anggota Brand Communications",
          period: "November 2026 – Sekarang",
          location: "Jakarta, Indonesia",
          category: "organization",
          current: true,
          summary:
            "Anggota aktif Brand Communication yang mendukung penyampaian konten kreatif serta kemitraan antaruniversitas.",
          highlights: [
            "Mengembangkan ide konten kreatif untuk meningkatkan keterlibatan komunitas mahasiswa.",
            "Mengelola korespondensi resmi dengan mitra dan pihak eksternal.",
            "Membangun hubungan profesional dengan organisasi basket mahasiswa lintas universitas untuk mendukung jejaring dan kolaborasi.",
          ],
          tags: ["Brand Communications", "Public Relations", "Networking"],
        },
        {
          id: "himti",
          company: "HIMTI Paramadina",
          role: "Anggota Departemen Research & Technology",
          period: "Februari 2026 – Sekarang",
          location: "Jakarta, Indonesia",
          category: "organization",
          current: true,
          summary:
            "Anggota Himpunan Mahasiswa Teknik Informatika (HIMTI) di divisi Research & Technology dengan empat program kerja utama:",
          highlights: [
            "Membuat formulir pendaftaran acara HIMTI agar proses registrasi peserta lebih tertata.",
            "Merancang dan membangun situs web resmi HIMTI.",
            "Membuat formulir untuk kegiatan IT Workshop.",
            "Membangun microblog sebagai media berbagi informasi teknologi.",
          ],
          tags: ["Website HIMTI", "Web Forms", "Microblog", "Research & Tech"],
        },
        {
          id: "agung-tech",
          company: "PT. Agung Technology Solutions",
          role: "Web Developer (Magang)",
          period: "April 2025 – Mei 2026 (1 thn 2 bln)",
          location: "Bekasi, Jawa Barat, Indonesia",
          category: "engineering",
          summary:
            "Merombak sistem Computer-Based Test (CBT) pada sisi front-end dan back-end menggunakan CodeIgniter 3 dan Bootstrap untuk meningkatkan tampilan, fungsionalitas, dan performa.",
          highlights: [
            "Mendesain ulang antarmuka pengguna dengan Bootstrap agar lebih responsif dan ramah pengguna.",
            "Mengimplementasikan Role-Based Access Control (RBAC) untuk admin, guru, dan siswa.",
            "Meningkatkan fitur ujian meliputi manajemen timer, navigasi soal, serta pemrosesan hasil secara real-time.",
            "Memperbaiki berbagai bug pada sistem lama dan merapikan struktur kode agar lebih mudah dikembangkan.",
          ],
          tags: ["CodeIgniter 3", "PHP", "Bootstrap", "RBAC", "Full-Stack"],
        },
        {
          id: "lahtube",
          company: "PT Guitekno Tresna Telekomunikasi — LahTube",
          role: "Software Tester (Magang)",
          period: "Agustus 2023 – Februari 2024 (7 bln)",
          location: "Tebet, Jakarta, Indonesia",
          category: "engineering",
          summary:
            "Bertugas sebagai Software Tester untuk platform mobile dan web guna memastikan seluruh fitur berjalan baik dan bebas bug sebelum rilis.",
          highlights: [
            "Menyusun dan mengeksekusi test case untuk fitur baru maupun fitur yang sudah ada.",
            "Melakukan pengujian fungsional, regresi, dan eksploratif pada aplikasi mobile dan web.",
            "Mencatat serta melacak bug secara terstruktur dan detail menggunakan Trello.",
            "Berkolaborasi erat dengan developer dan tim UI/UX untuk menjaga kualitas rilis.",
            "Berpartisipasi aktif dalam daily stand-up, sprint planning, dan sprint review.",
          ],
          tags: ["Software Testing", "QA", "Trello", "Mobile & Web", "Agile"],
        },
      ],
    },
    education: {
      index: "04",
      title: "Pendidikan & Sertifikasi",
      subtitle: "Latar belakang akademik dan sertifikasi kompetensi kejuruan.",
      eduHeading: "Riwayat Pendidikan",
      certHeading: "Sertifikasi",
      items: [
        {
          institution: "Universitas Paramadina",
          field: "S1 Teknik Informatika",
          period: "September 2025 – Juni 2028",
          note: "Aktif di HIMTI Research & Technology serta SHRKS Brand Communications.",
        },
        {
          institution: "SMKS Angkasa 1 Jakarta",
          field: "Pemrograman Komputer (Rekayasa Perangkat Lunak)",
          period: "2022 – 2025",
          note: "Membangun fondasi pemrograman dan menyelesaikan magang QA & web di industri.",
        },
      ],
      certifications: [
        {
          title:
            "Pelatihan Peningkatan Kompetensi Siswa SMK Bidang Rekayasa Perangkat Lunak — Angkatan IV",
          issuer: "P4 Jakarta Timur",
        },
        {
          title: "Sertifikasi Kompetensi Profesi",
          issuer: "LSP (Lembaga Sertifikasi Profesi)",
        },
      ],
    },
    skills: {
      index: "05",
      title: "Keahlian & Bahasa",
      subtitle:
        "Perpaduan kemampuan teknis web, pengujian kualitas, dan komunikasi.",
      groups: [
        {
          title: "Web & Back-End Stack",
          description:
            "Teknologi untuk membangun aplikasi web full-stack yang responsif.",
          items: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "PHP",
            "CodeIgniter 3",
            "Bootstrap",
            "WordPress",
            "Next.js",
          ],
        },
        {
          title: "Arsitektur & Kualitas",
          description:
            "Menjaga akses aman, alur nyaman, dan rilis bebas gangguan.",
          items: [
            "Desain UI/UX",
            "Role-Based Access Control (RBAC)",
            "Pengujian Fungsional & Regresi",
            "Exploratory Testing",
            "Internet Software",
            "Pelacakan Bug (Trello)",
          ],
        },
        {
          title: "Komunikasi & Tim",
          description:
            "Menghubungkan tim rekayasa, desain, dan komunitas.",
          items: [
            "Public Relations",
            "Brand Communications",
            "Ritme Kerja Agile Sprint",
            "Kolaborasi Lintas Tim",
            "Pemecahan Masalah Teknis",
          ],
        },
      ],
      languagesTitle: "Bahasa",
      languages: [
        { name: "Bahasa Indonesia", level: "Fasih / Bahasa Ibu", progress: 100 },
        { name: "Bahasa Inggris", level: "Dasar (Elementary)", progress: 42 },
        { name: "Bahasa Jepang", level: "Dasar (Elementary)", progress: 35 },
      ],
    },
    contact: {
      index: "06",
      title: "Mari Terhubung",
      subtitle:
        "Terbuka untuk proyek pengembangan web, magang, maupun kolaborasi kreatif.",
      description:
        "Jika Anda ingin berdiskusi seputar pengembangan situs web, desain UI/UX, atau inisiatif teknologi kampus, jangan ragu untuk menghubungi saya.",
      emailLabel: "Email Langsung",
      copyButton: "Salin Email",
      copiedFeedback: "Tersalin!",
      linkedinLabel: "Jejaring Profesional",
      linkedinCta: "Terhubung di LinkedIn",
      githubLabel: "Kode & Repositori",
      githubCta: "Lihat GitHub",
    },
    footer: {
      note: "Dirancang dengan presisi dan kesederhanaan.",
      builtWith: "Dibangun dengan Next.js · Siap deploy ke Vercel",
      replayIntro: "Putar Intro Naga",
    },
  },
};
