import {
  LANGUAGE_TOGGLE_LABELS,
  NAVBAR_LABELS,
  SKIP_LINK_LABELS,
  THEME_TOGGLE_LABELS,
} from "@/lib/i18n/chrome-labels";
import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";
import { FALLBACK_LINK_LABELS } from "@/lib/projects";
import { formatTemplate } from "@/lib/utils";

export { formatTemplate };

export const UI_DICTIONARY = {
  id: {
    locale: "id",
    htmlLang: "id",
    layout: SKIP_LINK_LABELS.id,
    metadata: {
      home: {
        title:
          "Muhamad Bagus Pradita Kalifatullah | Full-Stack Web Developer Yogyakarta",
        description:
          "Portofolio Muhamad Bagus Pradita Kalifatullah, Full-Stack Web Developer Yogyakarta yang membangun aplikasi web dengan Laravel, Next.js, Express.js, React, dan MySQL.",
        openGraph: {
          title:
            "Muhamad Bagus Pradita Kalifatullah | Full-Stack Web Developer Yogyakarta",
          description:
            "Full-Stack Web Developer Yogyakarta yang membangun aplikasi web dengan Laravel, Next.js, Express.js, React, dan MySQL.",
          locale: "id_ID",
        },
        twitter: {
          title:
            "Muhamad Bagus Pradita Kalifatullah | Full-Stack Web Developer Yogyakarta",
          description:
            "Full-Stack Web Developer Yogyakarta yang membangun aplikasi web dengan Laravel, Next.js, Express.js, React, dan MySQL.",
        },
      },
      projects: {
        title: "Proyek | Bagus Pradita · Developer Yogyakarta",
        description:
          "Katalog proyek full-stack, REST API, dan sistem web Laravel, Next.js, Express.js, serta MySQL karya Muhamad Bagus Pradita Kalifatullah di Yogyakarta.",
        openGraph: {
          title: "Proyek | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Sistem web full-stack, REST API, dan proyek Laravel, Next.js, Express.js, serta MySQL.",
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
        title: "Pengalaman | Bagus Pradita · Developer Yogyakarta",
        description:
          "Riwayat magang web developer di Yogyakarta, kepanitiaan publik, pendidikan Informatika, dan sertifikasi Muhamad Bagus Pradita Kalifatullah.",
        openGraph: {
          title: "Pengalaman | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Pengalaman magang web developer di Yogyakarta, kepanitiaan publik, pendidikan, dan sertifikasi.",
          locale: "id_ID",
        },
      },
      blog: {
        title: "Blog & Publikasi | Bagus Pradita · Developer Yogyakarta",
        description:
          "Blog dan publikasi jurnal ilmiah Muhamad Bagus Pradita Kalifatullah tentang sistem rekomendasi FP-Growth, Laravel, REST API, serta pengembangan web di Yogyakarta.",
        openGraph: {
          title: "Blog & Publikasi | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Blog teknis dan publikasi jurnal ilmiah mengenai FP-Growth, Laravel, REST API, serta evaluasi sistem web.",
          locale: "id_ID",
        },
      },
      blogDetail: {
        titleSuffix: "Bagus Pradita",
        ogTitleSuffix: "Muhamad Bagus Pradita Kalifatullah",
        notFoundTitle: "Tulisan Tidak Ditemukan | Bagus Pradita",
        locale: "id_ID",
      },
      contact: {
        title: "Kontak | Bagus Pradita · Developer Yogyakarta",
        description:
          "Hubungi Muhamad Bagus Pradita Kalifatullah, Full-Stack Web Developer Yogyakarta, untuk proyek Laravel, Next.js, Express.js, magang, atau kolaborasi.",
        openGraph: {
          title: "Kontak | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Hubungi Full-Stack Web Developer Yogyakarta melalui email, GitHub, atau LinkedIn.",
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
    navbar: NAVBAR_LABELS.id,
    themeToggle: THEME_TOGGLE_LABELS.id,
    languageToggle: LANGUAGE_TOGGLE_LABELS.id,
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
      fallbackLabels: FALLBACK_LINK_LABELS.id,
    },
    projectCard: {
      previewAltTemplate: "Pratinjau {title}",
      previewFallbackTitle: "proyek",
      problemLabel: "Permasalahan",
      solutionLabel: "Solusi",
      repoSrTemplate: " (repositori GitHub untuk {title})",
      forProjectSrTemplate: " untuk {title}",
      detailsLabel: "Detail",
      imageError: "Pratinjau gambar tidak tersedia.",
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
      imageError: "Screenshot proyek tidak dapat dimuat.",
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
      loading: "Memuat sertifikat...",
      loadError: "Pratinjau sertifikat gagal dimuat.",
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
      copying: "Menyalin...",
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
      preparingPrint: "Menyiapkan cetak...",
      screenshotLoading: "Memuat screenshot...",
      screenshotError: "Screenshot gagal dimuat.",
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
    blog: {
      eyebrow: "Blog & Publikasi",
      heading: "Tulisan & Publikasi Ilmiah",
      description:
        "Ringkasan publikasi jurnal ilmiah yang telah melalui peer review serta catatan teknis seputar rekayasa web, Laravel, REST API, dan evaluasi sistem.",
      filterAriaLabel: "Filter tulisan berdasarkan kategori",
      allFilterLabel: "Semua",
      typeLabels: {
        journal: "Publikasi Jurnal",
        article: "Artikel",
      },
      originalLanguageLabel: {
        id: "Bahasa Asli: Indonesia",
        en: "Bahasa Asli: Inggris",
      },
      originalLanguageShort: {
        id: "ID",
        en: "EN",
      },
      readingTimeTemplate: "{minutes} mnt baca",
      readSummaryCta: "Baca Ringkasan",
      readArticleCta: "Baca Artikel",
      readJournalCta: "Baca di Jurnal Resmi",
      backToAllPosts: "Kembali ke semua tulisan",
      emptyMessage: "Belum ada tulisan yang sesuai dengan filter yang dipilih.",
      resetFilterLabel: "Tampilkan semua tulisan",
      keyFindingsHeading: "Ringkasan Temuan Utama",
      originalAbstractHeading: "Abstrak Asli",
      publicationInfoHeading: "Informasi Publikasi",
      articleInfoHeading: "Informasi Artikel",
      tableOfContentsHeading: "Daftar Isi",
      referencesHeading: "Referensi",
      languageLabel: "Bahasa Asli",
      languageNames: {
        id: "Bahasa Indonesia",
        en: "Bahasa Inggris",
      },
      copyCodeLabel: "Salin kode",
      codeCopiedLabel: "Tersalin",
      codeCopyFailedLabel: "Gagal menyalin",
      articleOriginalLanguageNote:
        "Artikel teknis ini ditulis dalam Bahasa Indonesia asli sebagai catatan implementasi langsung dari repository portofolio ini.",
      authorsLabel: "Penulis",
      affiliationLabel: "Afiliasi",
      journalLabel: "Jurnal",
      volumeIssueLabel: "Volume & Nomor",
      pagesLabel: "Halaman",
      publishedDateLabel: "Tanggal Terbit",
      issnLabel: "ISSN",
      doiLabel: "DOI",
      licenseLabel: "Lisensi",
      topicsLabel: "Topik",
      relatedProjectHeading: "Proyek Terkait",
      viewRelatedProject: "Lihat Studi Kasus",
      citationHeading: "Sitasi (APA)",
      copyCitation: "Salin Sitasi",
      copyingCitation: "Menyalin...",
      copiedCitation: "Sitasi Tersalin",
      copyFailedCitation: "Pilih & Salin Manual",
      copyAriaLabel: "Salin sitasi format APA ke clipboard",
      copiedAriaLabel: "Sitasi format APA tersalin",
      copyErrorAriaLabel: "Gagal menyalin sitasi. Pilih teks sitasi untuk menyalin manual",
      copiedAnnouncement: "Sitasi format APA berhasil disalin ke clipboard.",
      copyErrorAnnouncement:
        "Akses clipboard diblokir. Pilih teks sitasi untuk menyalin secara manual.",
      openJournalNote:
        "Artikel lengkap diterbitkan secara resmi di rumah jurnal. Halaman ini menyajikan ringkasan temuan, abstrak asli, dan informasi sitasi.",
      otherPostsNavAriaLabel: "Tulisan lainnya",
      previousPost: "Tulisan sebelumnya",
      nextPost: "Tulisan berikutnya",
      coverAltFallback: "Sampul publikasi",
    },
  },
  en: {
    locale: "en",
    htmlLang: "en",
    layout: SKIP_LINK_LABELS.en,
    metadata: {
      home: {
        title:
          "Muhamad Bagus Pradita Kalifatullah | Full-Stack Web Developer Yogyakarta",
        description:
          "Portfolio of Muhamad Bagus Pradita Kalifatullah, Full-Stack Web Developer Yogyakarta building web applications with Laravel, Next.js, Express.js, React, and MySQL.",
        openGraph: {
          title:
            "Muhamad Bagus Pradita Kalifatullah | Full-Stack Web Developer Yogyakarta",
          description:
            "Full-Stack Web Developer Yogyakarta building web applications with Laravel, Next.js, Express.js, React, and MySQL.",
          locale: "en_US",
        },
        twitter: {
          title:
            "Muhamad Bagus Pradita Kalifatullah | Full-Stack Web Developer Yogyakarta",
          description:
            "Full-Stack Web Developer Yogyakarta building web applications with Laravel, Next.js, Express.js, React, and MySQL.",
        },
      },
      projects: {
        title: "Projects | Bagus Pradita · Developer Yogyakarta",
        description:
          "Selected full-stack web systems, REST APIs, and Laravel, Next.js, Express.js, and MySQL projects by Muhamad Bagus Pradita Kalifatullah in Yogyakarta.",
        openGraph: {
          title: "Projects | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Selected full-stack web systems, REST APIs, and Laravel, Next.js, Express.js, and MySQL projects.",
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
        title: "Experience | Bagus Pradita · Developer Yogyakarta",
        description:
          "Web developer internship experience in Yogyakarta, civic committees, Informatics education, and certifications of Muhamad Bagus Pradita Kalifatullah.",
        openGraph: {
          title: "Experience | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Web developer internship experience in Yogyakarta, civic committees, education, and certifications.",
          locale: "en_US",
        },
      },
      blog: {
        title: "Blog & Publications | Bagus Pradita · Developer Yogyakarta",
        description:
          "Blog and peer-reviewed journal publications by Muhamad Bagus Pradita Kalifatullah on FP-Growth recommendations, Laravel, REST APIs, and web engineering in Yogyakarta.",
        openGraph: {
          title: "Blog & Publications | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Technical blog posts and peer-reviewed journal publications covering FP-Growth, Laravel, REST APIs, and web system evaluation.",
          locale: "en_US",
        },
      },
      blogDetail: {
        titleSuffix: "Bagus Pradita",
        ogTitleSuffix: "Muhamad Bagus Pradita Kalifatullah",
        notFoundTitle: "Post Not Found | Bagus Pradita",
        locale: "en_US",
      },
      contact: {
        title: "Contact | Bagus Pradita · Developer Yogyakarta",
        description:
          "Contact Muhamad Bagus Pradita Kalifatullah, a Full-Stack Web Developer in Yogyakarta, for Laravel, Next.js, Express.js projects, internships, or collaborations.",
        openGraph: {
          title: "Contact | Muhamad Bagus Pradita Kalifatullah",
          description:
            "Reach out to a Full-Stack Web Developer in Yogyakarta via email, GitHub, or LinkedIn.",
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
    navbar: NAVBAR_LABELS.en,
    themeToggle: THEME_TOGGLE_LABELS.en,
    languageToggle: LANGUAGE_TOGGLE_LABELS.en,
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
      fallbackLabels: FALLBACK_LINK_LABELS.en,
    },
    projectCard: {
      previewAltTemplate: "Preview of {title}",
      previewFallbackTitle: "project",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      repoSrTemplate: " repository for {title}",
      forProjectSrTemplate: " for {title}",
      detailsLabel: "Details",
      imageError: "Image preview unavailable.",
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
      imageError: "Project screenshot could not be loaded.",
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
      loading: "Loading certificate...",
      loadError: "Failed to load certificate preview.",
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
      copying: "Copying...",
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
      preparingPrint: "Preparing print...",
      screenshotLoading: "Loading screenshot...",
      screenshotError: "Failed to load screenshot.",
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
    blog: {
      eyebrow: "Blog & Publications",
      heading: "Writing & Journal Publications",
      description:
        "Summaries of peer-reviewed journal publications and technical notes covering web engineering, Laravel, REST APIs, and system evaluation.",
      filterAriaLabel: "Filter posts by category",
      allFilterLabel: "All",
      typeLabels: {
        journal: "Journal Publication",
        article: "Article",
      },
      originalLanguageLabel: {
        id: "Original Language: Indonesian",
        en: "Original Language: English",
      },
      originalLanguageShort: {
        id: "ID",
        en: "EN",
      },
      readingTimeTemplate: "{minutes} min read",
      readSummaryCta: "Read Summary",
      readArticleCta: "Read Article",
      readJournalCta: "Read Official Paper",
      backToAllPosts: "Back to all posts",
      emptyMessage: "No posts match the selected filter.",
      resetFilterLabel: "Show all posts",
      keyFindingsHeading: "Key Findings Summary",
      originalAbstractHeading: "Original Abstract",
      publicationInfoHeading: "Publication Details",
      articleInfoHeading: "Article Details",
      tableOfContentsHeading: "On This Page",
      referencesHeading: "References",
      languageLabel: "Original Language",
      languageNames: {
        id: "Indonesian",
        en: "English",
      },
      copyCodeLabel: "Copy code",
      codeCopiedLabel: "Copied",
      codeCopyFailedLabel: "Copy failed",
      articleOriginalLanguageNote:
        "This technical article is written in its original Indonesian as an implementation note from this portfolio repository.",
      authorsLabel: "Authors",
      affiliationLabel: "Affiliation",
      journalLabel: "Journal",
      volumeIssueLabel: "Volume & Issue",
      pagesLabel: "Pages",
      publishedDateLabel: "Published Date",
      issnLabel: "ISSN",
      doiLabel: "DOI",
      licenseLabel: "License",
      topicsLabel: "Topics",
      relatedProjectHeading: "Related Project",
      viewRelatedProject: "View Case Study",
      citationHeading: "Citation (APA)",
      copyCitation: "Copy Citation",
      copyingCitation: "Copying...",
      copiedCitation: "Citation Copied",
      copyFailedCitation: "Select to Copy",
      copyAriaLabel: "Copy APA citation to clipboard",
      copiedAriaLabel: "APA citation copied",
      copyErrorAriaLabel: "Copy failed. Select the citation text to copy manually",
      copiedAnnouncement: "APA citation copied to clipboard.",
      copyErrorAnnouncement:
        "Clipboard blocked. Select the citation text to copy manually.",
      openJournalNote:
        "The full peer-reviewed paper is published officially by the journal. This page provides a concise findings summary, the original abstract, and citation details.",
      otherPostsNavAriaLabel: "Other posts",
      previousPost: "Previous post",
      nextPost: "Next post",
      coverAltFallback: "Publication cover",
    },
  },
};

export function getUiDictionary(locale = DEFAULT_LOCALE) {
  return UI_DICTIONARY[normalizeLocale(locale)] ?? UI_DICTIONARY[DEFAULT_LOCALE];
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