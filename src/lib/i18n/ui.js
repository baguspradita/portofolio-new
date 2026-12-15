import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";

export const UI_DICTIONARY = {
  id: {
    locale: "id",
    htmlLang: "id",
    layout: {
      skipToMain: "Lewati ke konten utama",
    },
    metadata: {
      home: {
        title: "Bagus Pradita | Backend & Frontend Developer",
        description:
          "Portofolio Muhamad Bagus Pradita Kalifatullah, Backend & Frontend Developer yang membangun aplikasi web fungsional dan responsif dengan Laravel, Express.js, React, dan SQL.",
        openGraph: {
          title: "Muhamad Bagus Pradita Kalifatullah | Portofolio",
          description:
            "Backend & Frontend Developer yang membangun aplikasi web fungsional dan responsif dengan arsitektur backend yang andal serta antarmuka pengguna yang terstruktur dan mudah dipahami.",
          locale: "id_ID",
        },
        twitter: {
          title: "Muhamad Bagus Pradita Kalifatullah | Portofolio",
          description:
            "Backend & Frontend Developer yang membangun aplikasi web fungsional dan responsif dengan arsitektur backend yang andal serta antarmuka pengguna yang terstruktur dan mudah dipahami.",
        },
      },
      projects: {
        title: "Proyek | Bagus Pradita",
        description:
          "Pilihan sistem web full-stack, REST API untuk aplikasi mobile, dan proyek backend RESTful yang dikembangkan oleh Muhamad Bagus Pradita Kalifatullah.",
        openGraph: {
          title: "Proyek | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Pilihan sistem web full-stack, REST API untuk aplikasi mobile, dan proyek backend RESTful.",
          locale: "id_ID",
        },
      },
      projectDetail: {
        titleSuffix: "Bagus Pradita",
        ogTitleSuffix: "Muhamad Bagus Pradita Kalifatullah",
        notFoundTitle: "Proyek Tidak Ditemukan | Bagus Pradita",
        locale: "id_ID",
      },
      experience: {
        title: "Pengalaman | Bagus Pradita",
        description:
          "Pengalaman kerja, kepanitiaan publik, riwayat pendidikan, dan sertifikasi teknis Muhamad Bagus Pradita Kalifatullah.",
        openGraph: {
          title: "Pengalaman | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Pengalaman kerja, kepanitiaan publik, pendidikan, dan sertifikasi.",
          locale: "id_ID",
        },
      },
      contact: {
        title: "Kontak | Bagus Pradita",
        description:
          "Hubungi Muhamad Bagus Pradita Kalifatullah untuk proyek pengembangan full-stack, peluang magang, atau kolaborasi teknis.",
        openGraph: {
          title: "Kontak | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Hubungi langsung melalui email atau terhubung di GitHub dan LinkedIn.",
          locale: "id_ID",
        },
      },
      portfolioPdf: {
        title: "Ekspor PDF Portofolio | Muhamad Bagus Pradita Kalifatullah",
      },
      notFound: {
        title: "Halaman Tidak Ditemukan | Bagus Pradita",
        description: "Halaman yang Anda minta tidak dapat ditemukan.",
      },
    },
    navbar: {
      ariaLabel: "Navigasi utama",
      links: {
        home: "Beranda",
        projects: "Proyek",
        experience: "Pengalaman",
        contact: "Kontak",
      },
      openMenuLabel: "Buka menu navigasi",
      closeMenuLabel: "Tutup menu navigasi",
    },
    themeToggle: {
      ariaLabel: "Ubah tema tampilan",
      switchToLight: "Beralih ke mode terang",
      switchToDark: "Beralih ke mode gelap",
    },
    languageToggle: {
      groupAriaLabel: "Pemilih bahasa",
      idLabel: "ID",
      enLabel: "EN",
      idAriaLabel: "Bahasa Indonesia",
      enAriaLabel: "English",
    },
    hero: {
      viewProjectsCta: "Lihat Proyek",
      getInTouchCta: "Hubungi Saya",
      downloadCvCta: "Unduh CV (PDF)",
      portraitAltTemplate: "Foto profil {name}",
      statusLabel: "Status",
      focusLabel: "Fokus",
      coreStackLabel: "Teknologi Utama",
    },
    about: {
      heading: "Tentang Saya",
      viewExperienceLink: "Lihat riwayat magang & sertifikasi",
    },
    skills: {
      heading: "Teknologi & Perangkat",
      emptyMessage: "Belum ada kategori keahlian yang ditampilkan.",
    },
    projects: {
      featuredHeading: "Proyek Pilihan",
      selectedHeading: "Proyek Terpilih",
      viewAllTemplate: "Lihat semua ({count})",
      emptyMessage: "Belum ada proyek yang dipublikasikan.",
      fallbackLabels: {
        code: "Kode",
        backend: "Backend",
        frontend: "Frontend",
        demo: "Demo",
      },
    },
    projectCard: {
      previewAltTemplate: "Pratinjau {title}",
      previewFallbackTitle: "proyek",
      problemLabel: "Permasalahan",
      solutionLabel: "Solusi",
      repoSrTemplate: " (repositori GitHub untuk {title})",
      forProjectSrTemplate: " untuk {title}",
      detailsLabel: "Detail",
    },
    projectsCatalog: {
      eyebrow: "Proyek",
      heading: "Proyek Pilihan & Studi Kasus",
      description:
        "Sistem web, REST API, dan aplikasi full-stack yang mencakup ruang lingkup masalah, arsitektur, serta detail implementasi.",
      filterAriaLabel: "Filter proyek berdasarkan tipe atau teknologi",
      allFilterLabel: "Semua",
      emptyMessage: "Tidak ada proyek yang sesuai dengan filter yang dipilih.",
      resetFilterLabel: "Tampilkan semua proyek",
    },
    projectDetail: {
      backToAllProjects: "Kembali ke semua proyek",
      defaultRepoButton: "Repositori GitHub",
      repoButtonTemplate: "Repositori {label}",
      screenshotAltTemplate: "Screenshot {title}",
      problemHeading: "Latar Belakang Masalah",
      solutionHeading: "Solusi",
      highlightsHeading: "Poin Implementasi Utama",
      roleLabel: "Peran",
      roleFallback: "Developer",
      categoryLabel: "Kategori",
      techStackLabel: "Teknologi yang Digunakan",
      otherProjectsNavAriaLabel: "Proyek lainnya",
      previousProject: "Proyek sebelumnya",
      nextProject: "Proyek berikutnya",
    },
    experience: {
      eyebrow: "Pengalaman",
      heading: "Pengalaman & Pendidikan",
      description:
        "Linimasa pengalaman kerja, kepanitiaan publik, latar belakang pendidikan, dan sertifikasi.",
      filterAriaLabel: "Filter bagian pengalaman",
      tabs: {
        all: "Semua",
        work: "Kerja & Magang",
        committees: "Kepanitiaan",
        education: "Pendidikan",
        certifications: "Sertifikasi",
      },
      sections: {
        work: {
          title: "Kerja & Magang",
          subtitleTemplate:
            "Riwayat {count} pengalaman magang pengembangan web di Sleman, Yogyakarta.",
          emptyMessage: "Belum ada riwayat kerja atau magang.",
        },
        committees: {
          title: "Kepanitiaan & Pengalaman Publik",
          subtitleTemplate:
            "Riwayat {count} penugasan kepanitiaan pemilihan umum di Kabupaten Bantul.",
          emptyMessage: "Belum ada riwayat kepanitiaan atau peran publik.",
        },
        education: {
          title: "Pendidikan",
          subtitleTemplate:
            "Riwayat {count} jenjang pendidikan di bidang Informatika dan Rekayasa Perangkat Lunak.",
          emptyMessage: "Belum ada riwayat pendidikan.",
        },
        certifications: {
          title: "Penghargaan & Sertifikasi",
          subtitleTemplate:
            "Riwayat {count} sertifikasi pelatihan dan kompetensi terverifikasi.",
          emptyMessage: "Belum ada penghargaan atau sertifikasi.",
        },
      },
      placeholderBadge: "Contoh Template",
      caseStudiesBuiltLabel: "Studi Kasus Terkait",
      verifyCredentialLabel: "Verifikasi Sertifikat",
      cta: {
        heading: "Tertarik untuk bekerja sama?",
        description:
          "Jelajahi sistem yang telah dibangun atau hubungi langsung untuk peluang magang dan kolaborasi proyek.",
        contactButton: "Hubungi Saya",
        projectsButton: "Lihat Proyek",
      },
    },
    certificatePreview: {
      viewCertificate: "Lihat Sertifikat",
      closeAriaLabel: "Tutup pratinjau sertifikat",
      iframeTitleTemplate: "Pratinjau sertifikat {title}",
      imageAltTemplate: "Sertifikat {title}",
      openOriginal: "Buka File Asli",
      close: "Tutup",
    },
    contact: {
      statusLabel: "Status",
      locationLabel: "Lokasi",
      noChannels: "Belum ada kanal kontak langsung yang tersedia saat ini.",
      directEmailEyebrow: "Kontak Email",
      cardHeading: "Kirim Pesan Langsung",
      cardDescription:
        "Kirim email langsung melalui aplikasi email Anda atau salin alamat di bawah ini.",
      copyEmail: "Salin Email",
      copied: "Tersalin",
      copyFailed: "Pilih & Salin Manual",
      copyAriaTemplate: "Salin alamat email {email}",
      copiedAria: "Alamat email tersalin",
      copyErrorAriaTemplate: "Gagal menyalin. Pilih {email} untuk menyalin",
      copiedAnnouncementTemplate: "Berhasil menyalin {email} ke clipboard",
      copyErrorAnnouncementTemplate:
        "Akses clipboard diblokir. Pilih {email} untuk menyalin secara manual.",
      sendEmailCta: "Kirim Email",
      profilesEyebrow: "Profil Profesional",
      externalProfileFallback: "Profil eksternal",
    },
    homeContactCta: {
      openContactCta: "Buka Halaman Kontak",
      viewExperienceCta: "Lihat Pengalaman",
    },
    footer: {
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
    },
    portfolioPdf: {
      breadcrumbAriaLabel: "Navigasi kembali",
      backToPortfolio: "Kembali ke Portofolio",
      toolbarTitle: "Ekspor PDF Portofolio",
      presetGroupAriaLabel: "Pilihan preset proyek",
      presetCurated: "4 Proyek Pilihan",
      presetAllTemplate: "Semua {count} Proyek",
      includeScreenshots: "Sertakan Screenshot",
      printButton: "Cetak / Simpan PDF",
      printSettings: {
        destinationLabel: "Pengaturan cetak: Destination",
        destinationValue: "Save as PDF",
        paperLabel: "Kertas",
        paperValue: "A4",
        marginsLabel: "Margin",
        marginsDefault: "Default",
        orLabel: "atau",
        marginsNone: "None",
        backgroundGraphics: "Background graphics",
        enabledSuffix: "dicentang.",
      },
      defaultAvailability: "Terbuka untuk peluang kerja & magang",
      profileFallback: "Profil",
      portfolioLabel: "Portofolio",
      emailLabel: "Email",
      sections: {
        technicalStack: "Kompetensi Teknis",
        workExperience: "Pengalaman Kerja & Magang",
        selectedProjects: "Studi Kasus Proyek Pilihan",
        educationAndCertifications: "Pendidikan & Sertifikasi",
        educationSubheading: "Pendidikan",
        certificationsSubheading: "Sertifikasi",
      },
      curatedCountTemplate: "({visible} dari {total})",
      allCountTemplate: "({total})",
      fullCatalogLabel: "Katalog lengkap:",
      emptyCuratedTitle:
        "Tidak ada proyek yang sesuai dengan daftar proyek pilihan.",
      emptyPublishedTitle: "Belum ada proyek yang dipublikasikan.",
      emptyCuratedBodyTemplate:
        "Tidak ada dari {count} proyek yang sesuai dengan daftar proyek pilihan. Beralihlah ke seluruh katalog untuk menyertakan semua proyek.",
      emptyPublishedBody:
        "Saat ini belum ada proyek yang dipublikasikan untuk ditampilkan di dokumen ini. Kembali ke beranda portofolio untuk melihat bagian lainnya.",
      returnToHome: "Kembali ke Beranda Portofolio",
      openCaseStudy: "Buka Studi Kasus",
      screenshotAltTemplate: "Screenshot {title}",
      screenshotFallbackTitle: "proyek",
      problemLabel: "Permasalahan:",
      solutionLabel: "Solusi:",
      githubPrefix: "GitHub",
      verifyCertificate: "Verifikasi Sertifikat",
      fullPortfolioFooter: "Portofolio lengkap:",
    },
    notFound: {
      eyebrow: "404 · Halaman Tidak Ditemukan",
      heading: "Halaman tidak ditemukan",
      description:
        "Halaman yang Anda cari tidak tersedia atau telah dipindahkan. Gunakan tautan di bawah ini untuk kembali ke portofolio.",
      backHome: "Kembali ke Beranda",
      viewProjects: "Lihat Proyek",
    },
  },
  en: {
    locale: "en",
    htmlLang: "en",
    layout: {
      skipToMain: "Skip to main content",
    },
    metadata: {
      home: {
        title: "Bagus Pradita | Backend & Frontend Developer",
        description:
          "Portfolio of Muhamad Bagus Pradita Kalifatullah, a Backend & Frontend Developer building functional, responsive web applications with Laravel, Express.js, React, and SQL.",
        openGraph: {
          title: "Muhamad Bagus Pradita Kalifatullah | Portfolio",
          description:
            "Backend & Frontend Developer building functional, responsive web applications with reliable backend architecture and clear user interfaces.",
          locale: "en_US",
        },
        twitter: {
          title: "Muhamad Bagus Pradita Kalifatullah | Portfolio",
          description:
            "Backend & Frontend Developer building functional, responsive web applications with reliable backend architecture and clear user interfaces.",
        },
      },
      projects: {
        title: "Projects | Bagus Pradita",
        description:
          "Selected full-stack web systems, mobile-connected APIs, and RESTful backend projects built by Muhamad Bagus Pradita Kalifatullah.",
        openGraph: {
          title: "Projects | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Selected full-stack web systems, mobile-connected APIs, and RESTful backend projects.",
          locale: "en_US",
        },
      },
      projectDetail: {
        titleSuffix: "Bagus Pradita",
        ogTitleSuffix: "Muhamad Bagus Pradita Kalifatullah",
        notFoundTitle: "Project Not Found | Bagus Pradita",
        locale: "en_US",
      },
      experience: {
        title: "Experience | Bagus Pradita",
        description:
          "Work experience, civic committees, education, and technical certifications of Muhamad Bagus Pradita Kalifatullah.",
        openGraph: {
          title: "Experience | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Work experience, civic committees, education, and certifications.",
          locale: "en_US",
        },
      },
      contact: {
        title: "Contact | Bagus Pradita",
        description:
          "Get in touch with Muhamad Bagus Pradita Kalifatullah for full-stack development projects, internships, or technical collaborations.",
        openGraph: {
          title: "Contact | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Reach out directly by email or connect on GitHub and LinkedIn.",
          locale: "en_US",
        },
      },
      portfolioPdf: {
        title: "Portfolio PDF Export | Muhamad Bagus Pradita Kalifatullah",
      },
      notFound: {
        title: "Page Not Found | Bagus Pradita",
        description: "The requested page could not be found.",
      },
    },
    navbar: {
      ariaLabel: "Primary",
      links: {
        home: "Home",
        projects: "Projects",
        experience: "Experience",
        contact: "Contact",
      },
      openMenuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
    },
    themeToggle: {
      ariaLabel: "Toggle theme",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    languageToggle: {
      groupAriaLabel: "Language switcher",
      idLabel: "ID",
      enLabel: "EN",
      idAriaLabel: "Bahasa Indonesia",
      enAriaLabel: "English",
    },
    hero: {
      viewProjectsCta: "View Projects",
      getInTouchCta: "Get in Touch",
      downloadCvCta: "Download CV (PDF)",
      portraitAltTemplate: "Portrait of {name}",
      statusLabel: "Status",
      focusLabel: "Focus",
      coreStackLabel: "Core Stack",
    },
    about: {
      heading: "About",
      viewExperienceLink: "View internships & certifications",
    },
    skills: {
      heading: "Technologies & Tools",
      emptyMessage: "No skill categories listed yet.",
    },
    projects: {
      featuredHeading: "Featured Projects",
      selectedHeading: "Selected Projects",
      viewAllTemplate: "View all ({count})",
      emptyMessage: "No published projects yet.",
      fallbackLabels: {
        code: "Code",
        backend: "Backend",
        frontend: "Frontend",
        demo: "Demo",
      },
    },
    projectCard: {
      previewAltTemplate: "Preview of {title}",
      previewFallbackTitle: "project",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      repoSrTemplate: " repository for {title}",
      forProjectSrTemplate: " for {title}",
      detailsLabel: "Details",
    },
    projectsCatalog: {
      eyebrow: "Projects",
      heading: "Selected Work & Case Studies",
      description:
        "Web systems, REST APIs, and full-stack applications covering problem scope, architecture, and implementation details.",
      filterAriaLabel: "Filter projects by type or technology",
      allFilterLabel: "All",
      emptyMessage: "No projects match the selected filter.",
      resetFilterLabel: "Show all projects",
    },
    projectDetail: {
      backToAllProjects: "Back to all projects",
      defaultRepoButton: "GitHub Repository",
      repoButtonTemplate: "{label} Repository",
      screenshotAltTemplate: "Screenshot of {title}",
      problemHeading: "Problem",
      solutionHeading: "Solution",
      highlightsHeading: "Key Implementation Highlights",
      roleLabel: "Role",
      roleFallback: "Developer",
      categoryLabel: "Category",
      techStackLabel: "Tech Stack",
      otherProjectsNavAriaLabel: "Other projects",
      previousProject: "Previous project",
      nextProject: "Next project",
    },
    experience: {
      eyebrow: "Experience",
      heading: "Experience & Education",
      description:
        "Timeline of engineering work, civic committees, academic background, and certifications.",
      filterAriaLabel: "Filter experience sections",
      tabs: {
        all: "All",
        work: "Work & Internship",
        committees: "Committees & Civic",
        education: "Education",
        certifications: "Certifications",
      },
      sections: {
        work: {
          title: "Work & Internship",
          singularTemplate: "{count} engineering internship in Sleman, Yogyakarta.",
          pluralTemplate: "{count} engineering internships in Sleman, Yogyakarta.",
          emptyMessage: "No work or internship entries added yet.",
        },
        committees: {
          title: "Committees & Civic Experience",
          singularTemplate: "{count} public & electoral committee role in Bantul.",
          pluralTemplate: "{count} public & electoral committee roles in Bantul.",
          emptyMessage: "No committee or civic roles added yet.",
        },
        education: {
          title: "Education",
          singularTemplate:
            "{count} academic program in Informatics & Software Engineering.",
          pluralTemplate:
            "{count} academic programs in Informatics & Software Engineering.",
          emptyMessage: "No education entries added yet.",
        },
        certifications: {
          title: "Awards & Certifications",
          singularTemplate: "{count} verified training and competency credential.",
          pluralTemplate: "{count} verified training and competency credentials.",
          emptyMessage: "No awards or certifications added yet.",
        },
      },
      placeholderBadge: "Template Placeholder",
      caseStudiesBuiltLabel: "Case Studies Built",
      verifyCredentialLabel: "Verify Credential",
      cta: {
        heading: "Interested in working together?",
        description:
          "Explore the implemented systems or reach out directly for internships and project collaborations.",
        contactButton: "Get in Touch",
        projectsButton: "View Projects",
      },
    },
    certificatePreview: {
      viewCertificate: "View Certificate",
      closeAriaLabel: "Close certificate preview",
      iframeTitleTemplate: "Certificate preview for {title}",
      imageAltTemplate: "Certificate for {title}",
      openOriginal: "Open Original",
      close: "Close",
    },
    contact: {
      statusLabel: "Status",
      locationLabel: "Location",
      noChannels: "No direct contact channels are currently listed.",
      directEmailEyebrow: "Direct Email",
      cardHeading: "Start a conversation",
      cardDescription:
        "Send an email directly using your mail app or copy the address below.",
      copyEmail: "Copy Email",
      copied: "Copied",
      copyFailed: "Select to Copy",
      copyAriaTemplate: "Copy email address {email}",
      copiedAria: "Email address copied",
      copyErrorAriaTemplate: "Copy failed. Select {email} to copy",
      copiedAnnouncementTemplate: "Copied {email} to clipboard",
      copyErrorAnnouncementTemplate:
        "Clipboard blocked. Select {email} to copy manually.",
      sendEmailCta: "Send an Email",
      profilesEyebrow: "Profiles",
      externalProfileFallback: "External profile",
    },
    homeContactCta: {
      openContactCta: "Open Contact Page",
      viewExperienceCta: "View Experience",
    },
    footer: {
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
    },
    portfolioPdf: {
      breadcrumbAriaLabel: "Breadcrumb navigation",
      backToPortfolio: "Back to Portfolio",
      toolbarTitle: "Portfolio PDF Builder",
      presetGroupAriaLabel: "Project selection preset",
      presetCurated: "Curated 4 Projects",
      presetAllTemplate: "All {count} Projects",
      includeScreenshots: "Include Screenshots",
      printButton: "Print / Save as PDF",
      printSettings: {
        destinationLabel: "Print settings: Destination",
        destinationValue: "Save as PDF",
        paperLabel: "Paper",
        paperValue: "A4",
        marginsLabel: "Margins",
        marginsDefault: "Default",
        orLabel: "or",
        marginsNone: "None",
        backgroundGraphics: "Background graphics",
        enabledSuffix: "enabled.",
      },
      defaultAvailability: "Open to work & internships",
      profileFallback: "Profile",
      portfolioLabel: "Portfolio",
      emailLabel: "Email",
      sections: {
        technicalStack: "Technical Stack",
        workExperience: "Work & Internship Experience",
        selectedProjects: "Selected Project Case Studies",
        educationAndCertifications: "Education & Certifications",
        educationSubheading: "Education",
        certificationsSubheading: "Certifications",
      },
      curatedCountTemplate: "({visible} of {total})",
      allCountTemplate: "({total})",
      fullCatalogLabel: "Full catalog:",
      emptyCuratedTitle: "No projects match the curated preset.",
      emptyPublishedTitle: "No published projects available.",
      emptyCuratedBodyTemplate:
        "None of the {count} published projects matched the curated selection. Switch to the full catalog preset to include all published projects.",
      emptyPublishedBody:
        "There are currently no published projects to include in this document. Return to the portfolio home page to explore available sections.",
      returnToHome: "Return to Portfolio Home",
      openCaseStudy: "Open Case Study",
      screenshotAltTemplate: "Screenshot of {title}",
      screenshotFallbackTitle: "project",
      problemLabel: "Problem:",
      solutionLabel: "Solution:",
      githubPrefix: "GitHub",
      verifyCertificate: "Verify Certificate",
      fullPortfolioFooter: "Full portfolio:",
    },
    notFound: {
      eyebrow: "404 · Not Found",
      heading: "Page not found",
      description:
        "The page you requested does not exist or may have been moved. Use the links below to return to the portfolio.",
      backHome: "Back to Home",
      viewProjects: "View Projects",
    },
  },
};

export function getUiDictionary(locale = DEFAULT_LOCALE) {
  return UI_DICTIONARY[normalizeLocale(locale)] ?? UI_DICTIONARY[DEFAULT_LOCALE];
}

export function formatTemplate(template, params = {}) {
  if (typeof template !== "string") {
    return "";
  }
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    Object.prototype.hasOwnProperty.call(params, key) ? String(params[key]) : match
  );
}

export function formatCountSubtitle(sectionKey, count, locale = DEFAULT_LOCALE) {
  const safeCount = Number.isFinite(count) && count >= 0 ? count : 0;
  const dictionary = getUiDictionary(locale);
  const section = dictionary.experience?.sections?.[sectionKey];

  if (!section) {
    return "";
  }

  if (typeof section.subtitleTemplate === "string") {
    return formatTemplate(section.subtitleTemplate, { count: safeCount });
  }

  const template =
    safeCount === 1 ? section.singularTemplate : section.pluralTemplate;
  return formatTemplate(template, { count: safeCount });
}