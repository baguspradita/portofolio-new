export const contentId = {
  profile: {
    role_title: "Backend & Frontend Developer",
    hero_description:
      "Mengembangkan aplikasi web yang fungsional dan responsif, didukung arsitektur backend yang andal serta antarmuka pengguna yang terstruktur dan mudah dipahami.",
    availability_text: "Terbuka untuk peluang kerja & magang",
    hero_focus: "REST API, Basis Data & Antarmuka Web",
    hero_core_stack: "PHP, Laravel, Express.js, React, Next.js, MySQL",
    about_heading: "Membangun sistem di sisi backend dan frontend",
    about_bio_1:
      "Saya adalah mahasiswa S1 Informatika berbasis di Yogyakarta yang berfokus pada pengembangan aplikasi web full-stack. Fokus pengembangan saya mencakup sisi backend maupun frontend, mulai dari perancangan skema basis data dan logika server hingga penyusunan antarmuka web yang responsif dan ramah pengguna.",
    about_bio_2:
      "Melalui program magang pengembangan web di Diskominfo Kabupaten Sleman dan Jogja Media Web, saya berperan dalam migrasi sistem PHP warisan (legacy), penataan skema relasional MySQL, serta pengembangan aplikasi web untuk mendukung kebutuhan operasional instansi.",
    education_program: "Program Studi S1 Informatika",
    education_status: "Mahasiswa S1",
    contact_heading: "Hubungi Saya",
    contact_subheading:
      "Tertarik untuk bekerja sama? Hubungi langsung melalui email atau profil di bawah ini.",
  },
  focusAreas: {
    "11111111-1111-4111-8111-111111111101": {
      title: "Pengembangan Backend",
      description:
        "Merancang REST API, skema basis data, serta logika aplikasi di sisi server.",
    },
    "11111111-1111-4111-8111-111111111102": {
      title: "Pengembangan Frontend",
      description:
        "Membangun antarmuka web yang responsif, aksesibel, dan mudah dipelihara.",
    },
    "11111111-1111-4111-8111-111111111103": {
      title: "Informatika",
      description:
        "Mahasiswa S1 Informatika di Universitas Teknologi Yogyakarta.",
    },
    "11111111-1111-4111-8111-111111111104": {
      title: "Pengembangan Kompetensi",
      description:
        "Terus mempelajari teknologi pengembangan perangkat lunak terkini serta menerapkan standar rekayasa yang terstruktur.",
    },
  },
  skillCategories: {
    "22222222-2222-4222-8222-222222222201": {
      title: "Backend",
    },
    "22222222-2222-4222-8222-222222222202": {
      title: "Frontend",
    },
    "22222222-2222-4222-8222-222222222203": {
      title: "Tools",
    },
  },
  projects: {
    "bagita-pos": {
      title: "bagitaPOS: Sistem Kasir (POS) & Back-Office untuk UMKM Indonesia",
      role: "Pengembang Mandiri",
      problem:
        "Banyak UMKM masih mengandalkan pencatatan kasir manual, pembayaran QRIS statis tanpa nominal otomatis, pengelolaan stok yang rawan selisih, serta sistem terpisah saat berkembang dari satu toko ke banyak cabang.",
      solution:
        "Membangun platform POS dan back-office berbasis Next.js 16 dan MySQL 8 yang mendukung mode privat satu toko maupun multi-outlet/SaaS dalam satu codebase, dilengkapi konversi QRIS Dinamis EMVCo lokal, buku besar stok append-only, penguncian transaksi MySQL FOR UPDATE, rekonsiliasi shift, dan penyimpanan media WebP hibrida lokal/S3.",
      description:
        "Sistem Point of Sale dan back-office full-stack untuk UMKM Indonesia berbasis Next.js 16, React 19, TypeScript, Drizzle ORM, dan MySQL 8 yang mencakup struk thermal, QRIS Dinamis EMVCo, stock ledger, kontrol shift, audit diff, dan penyimpanan media S3 hibrida.",
      highlights: [
        "Kasir POS responsif dengan pencarian nama/SKU/barcode (F2, /, Ctrl+K), kuantitas desimal, pintasan bayar (F4), dan cetak struk thermal 58mm/80mm pada 12 halaman App Router dan 31 endpoint API.",
        "Konverter lokal QRIS Statis ke QRIS Dinamis EMVCo (tag 01=12, 54, dan CRC-16/CCITT-FALSE tag 63) dengan auto-decode gambar dan fallback aman tanpa biaya payment gateway maupun webhook.",
        "Mutasi stok berbasis buku besar append-only (stock_ledger), auto-SKU prefix kategori terkunci atomik, buka/tutup shift dengan selisih kas, void khusus pemilik dengan pengembalian stok otomatis, serta log audit before/after.",
        "RBAC (owner/cashier), cookie sesi HttpOnly (user_sessions), rate-limit login, proteksi CSRF same-origin, idempotensi checkout, optimasi Sharp WebP lokal/S3 (R2/B2/MinIO/AWS), GET /api/health, 19 file uji Vitest, dan GitHub Actions CI.",
      ],
    },
    "muhi-library": {
      title: "Muhi Library: Automated Lending & Fine Management System",
      role: "Solo Developer",
      problem:
        "Sirkulasi perpustakaan sekolah dan pencatatan denda keterlambatan yang masih manual memperlambat proses peminjaman serta menimbulkan ketidakkonsistenan data bagi siswa, guru, dan pustakawan.",
      solution:
        "Membangun dashboard web Laravel dan REST API OAuth2 (Passport, MySQL, DomPDF) yang terintegrasi dengan aplikasi mobile Flutter Riverpod untuk mengotomatiskan peminjaman, pengembalian, perhitungan denda keterlambatan, dan akses katalog berbasis peran.",
      description:
        "Platform manajemen perpustakaan sekolah yang menyatukan dashboard web Laravel, REST API OAuth2, basis data MySQL, dan klien mobile Flutter untuk peminjaman buku, perhitungan denda otomatis, serta pelaporan PDF.",
      highlights: [
        "Dashboard web Laravel menggunakan Blade, Tailwind CSS v4, dan basis data MySQL.",
        "Otomatisasi peminjaman buku, pengembalian, perhitungan denda keterlambatan, dan pembuatan laporan DomPDF.",
        "API OAuth2 Laravel Passport yang digunakan oleh aplikasi mobile Flutter Riverpod.",
        "Kontrol akses berbasis peran yang memisahkan hak akses siswa, guru, dan pustakawan.",
      ],
      repoLabels: {
        Web: "Web",
        Mobile: "Mobile",
      },
    },
    "simagang-sleman": {
      title:
        "SIMAGANG: Sistem Pendaftaran & Penempatan Magang (Kejaksaan Negeri Sleman)",
      role: "Web Developer Intern",
      problem:
        "Pengelolaan pendaftaran magang mahasiswa dan siswa SMK, verifikasi dokumen, kuota dua jalur, serta rotasi pembimbing secara manual lintas bidang kerap menghambat alur administrasi.",
      solution:
        "Membangun portal Laravel 13 dan MySQL yang dilengkapi dashboard pendaftar dengan penyimpanan dokumen privat, pemantauan kuota FCFS real-time, rotasi jaksa pembimbing otomatis per 14 hari, pengarsipan periode, serta ekspor laporan PDF.",
      description:
        "Sistem pendaftaran dan manajemen penempatan magang untuk Kejaksaan Negeri Sleman yang dikembangkan selama magang di Diskominfo Kabupaten Sleman menggunakan Laravel 13, PHP 8.3, MySQL, Blade, Tailwind CSS v4, dan Pest PHP.",
      highlights: [
        "Halaman publik yang memantau jadwal periode aktif dan kuota dua jalur FCFS secara real-time.",
        "Portal pendaftar dengan pengunggahan dokumen privat serta penomoran registrasi harian berformat YYYYMMDD-NNN.",
        "Verifikasi admin, rotasi jaksa pembimbing setiap 14 hari, pengarsipan periode, dan ekspor laporan PDF.",
        "Rangkaian pengujian otomatis dengan Pest PHP yang mencakup alur pendaftaran dan penempatan.",
      ],
    },
    "kede-ecommerce-api": {
      title: "E-Commerce Backend with Laravel Passport",
      role: "Backend Developer",
      problem:
        "Aplikasi e-commerce dan klien mobile membutuhkan penanganan token OAuth2 yang aman serta endpoint yang konsisten untuk produk, keranjang, pesanan, pembayaran, dan notifikasi.",
      solution:
        "Mengembangkan Kede REST API di Laravel 12 dengan Passport OAuth2, validasi request, eager loading, tampilan manajemen admin, Postman collection, dokumentasi API, serta pengujian Pest PHP.",
      description:
        "Kede REST API adalah backend e-commerce berbasis Laravel 12 dengan autentikasi OAuth2 melalui Laravel Passport, dashboard manajemen admin, Postman collection, dan pengujian Pest PHP.",
      highlights: [
        "Autentikasi OAuth2 dan mekanisme penyegaran token (token refresh) menggunakan Laravel Passport.",
        "Modul RESTful untuk produk, kategori, keranjang, pesanan, ulasan, favorit, alamat, dan pembayaran.",
        "Dashboard admin Blade bawaan untuk mengelola produk, pesanan, pengguna, dan ulasan.",
        "Dilengkapi API_DOCUMENTATION.md, Postman collection, serta pengujian otomatis Pest PHP.",
      ],
      demo_label: "Dokumentasi API",
    },
    "e-retribusi-diskominfo-sleman": {
      title:
        "E-Retribusi: Migrasi Sistem Pengelolaan Retribusi Daerah (Diskominfo Sleman)",
      role: "Web Developer Intern",
      problem:
        "Sistem e-Retribusi versi lama masih bergantung pada template Bootstrap 3 SmartAdmin, query SQL yang disisipkan langsung, sisa sintaks dialek Oracle, dan hash sandi MD5. Ketiadaan proteksi CSRF serta halaman dashboard yang belum berfungsi turut menyulitkan pemeliharaan sistem pada lingkungan PHP 8.4.",
      solution:
        "Memigrasikan 15 modul domain lintas sektor Pasar, Rusunawa, dan Sampah beserta kontrol akses RBAC ke framework basefw milik Diskominfo Sleman (PHP PDO + Sneat Bootstrap 5) dengan prepared query, skrip migrasi SQL, rehashing MD5 ke bcrypt secara bertahap, serta antarmuka DataTables.",
      description:
        "Migrasi sistem retribusi daerah e-Retribusi Diskominfo Sleman dari kode PHP dan SmartAdmin versi lama ke arsitektur basefw instansi (PDO + Sneat Bootstrap 5) pada sektor Pasar, Rusunawa, dan Sampah.",
      highlights: [
        "Memigrasikan 15 modul domain meliputi data master, pencarian dan catatan pembayaran, tabel pivot 12 bulan, laporan piutang dan realisasi, ekspor Excel/PDF, serta impor Excel.",
        "Mengonversi ekspresi SQL bergaya Oracle ke MySQL dengan parameter binding PDO, menjaga 6 tabel transaksi tetap sesuai dengan struktur produksi, serta menambahkan rekonsiliasi status pembayaran idempoten.",
        "Memperkuat autentikasi dan endpoint dengan validasi CSRF, otorisasi aksi RBAC, serta rehashing kata sandi MD5 ke bcrypt secara otomatis di balik layar saat pengguna masuk (lazy rehashing).",
        "Membangun ulang tampilan SmartAdmin dan jsGrid ke Sneat Bootstrap 5 dengan handler SPA jQuery yang terisolasi per modul dan helper DataTables yang terverifikasi pada 14 skenario uji fungsional.",
      ],
    },
    "e-stunting-diskominfo-sleman": {
      title:
        "E-Stunting: Portal CMS Dinamis & Dashboard Geospasial (Diskominfo Sleman)",
      role: "Web Developer Intern",
      problem:
        "Portal awal e-Stunting hanya berupa landing page statis tanpa dukungan CMS yang terintegrasi dengan basis data, serta belum memiliki kontrol admin untuk periode aktif dan visibilitas CTA. Sistem juga hanya menyediakan satu rute dashboard minimal tanpa rincian wilayah maupun pembaruan matriks secara real-time (live matrix).",
      solution:
        "Membangun platform modular PHP 8 BaseFW dengan 7 bagian halaman publik yang digerakkan oleh basis data, 7 modul CMS berproteksi RBAC dengan sanitasi XSS, portal analitik geospasial 8 tab menggunakan Leaflet GeoJSON dan Chart.js untuk 17 Kapanewon dan 86 Kalurahan, serta mekanisme caching ETag CRC32 untuk pembaruan data matriks secara langsung (live matrix).",
      description:
        "Portal pemantauan stunting daerah dinamis dan CMS modular untuk Diskominfo Sleman yang dibangun menggunakan PHP 8 BaseFW (PDO), MySQL, Sneat Bootstrap 5, peta GeoJSON Leaflet.js, Chart.js, dan DataTables.",
      highlights: [
        "Membangun 7 bagian CMS admin modular (CmsHero, CmsProfil, CmsInovasi, CmsBerita, CmsDokumen, CmsRegulasi, CmsFooter) dengan otorisasi RBAC, proteksi CSRF, pengunggahan berkas, dan sanitasi XSS melalui CmsHelper.",
        "Mengembangkan dashboard analitik publik dan geospasial 8 tab berbasis poligon GeoJSON Leaflet.js (17 Kapanewon, 86 Kalurahan), Chart.js, dan Highcharts yang membaca data matriks secara langsung (live matrix).",
        "Menambahkan kontrol sistem untuk periode tahun dan semester (SettingTahun), pengaturan visibilitas CTA, pengaktifan portal publik, serta caching ETag agregat CRC32 pada stunting-data.php.",
        "Menyelaraskan kode wilayah BPS pada 103 migrasi SQL, mendukung impor matriks Excel/CSV dan ekspor PDF/XLSX, serta memperbaiki isu kompatibilitas DataTables dan jQuery.",
      ],
    },
    "basefw-plugin-manager-engine": {
      title:
        "BaseFW Plugin Manager & Export-Import Engine (Diskominfo Sleman)",
      role: "Web Developer Intern",
      problem:
        "Pemindahan modul antaraplikasi BaseFW sebelumnya dilakukan secara manual melalui penyalinan folder, impor SQL lewat phpMyAdmin, serta pendaftaran ulang menu, aksi controller, dan hak akses grup. Proses manual tersebut berisiko melewatkan dependensi eksternal, memicu konflik kunci SQL (Error 1062), membuka celah Zip Slip, hingga menyebabkan kebocoran data operasional.",
      solution:
        "Membangun ekosistem distribusi plugin mandiri (ExportPlugin dan Plugin) menggunakan ZipArchive bawaan PHP, pemindaian dependensi require/include rekursif, ekstraksi skema DDL-only MySQL beserta Stored Function, inspeksi isi arsip di memori sebelum instalasi, sinkronisasi migrasi SQL bebas duplikasi Git, serta registrasi otomatis aksi admin (Runtime Self-Healing) pada service.php.",
      description:
        "Engine pengemasan modul, ekspor DDL-only, dan manajemen siklus hidup ZIP untuk framework BaseFW milik Diskominfo Sleman menggunakan PHP 8 PDO, ZipArchive bawaan, Sneat Bootstrap 5, dan DataTables.",
      highlights: [
        "Membangun ExportPlugin dengan mode Single Module dan Menu Group Bundle, pemindaian dependensi eksternal rekursif (extra_files/), deteksi otomatis Stored Function MySQL dengan penghapusan DEFINER, serta ekspor DDL-only yang nondestruktif.",
        "Merancang manajer siklus hidup Plugin dengan inspeksi isi arsip di memori sebelum instalasi, validasi magic-byte ZIP dan pembatasan path realpath() untuk mencegah celah Zip Slip, eksekusi SQL multi-delimiter yang toleran terhadap Error 1062, serta proses uninstall modul yang bersih.",
        "Mengotomatiskan sinkronisasi berkas migrasi ramah Git menggunakan hash MD5 SQL ternormalisasi dengan perlindungan terhadap 25 migrasi inti framework dan tabel referensi (ref_*).",
        "Mengimplementasikan registrasi otomatis aksi admin (Runtime Self-Healing) pada service.php serta memverifikasi portabilitas bundel modul kompleks antara basefw-stunting dan basefw-og melalui pemeriksaan audit fungsional.",
      ],
    },
  },
  workExperiences: {
    "exp-work-1": {
      role: "Web Developer Intern",
      organization: "Dinas Komunikasi dan Informatika Kabupaten Sleman",
      period: "13 Jul 2026 - 31 Des 2026",
      location: "Sleman, Yogyakarta",
      summary: [
        "Membangun SIMAGANG, portal pendaftaran dan penempatan magang berbasis Laravel 13 dan MySQL untuk Kejaksaan Negeri Sleman yang dilengkapi penyimpanan dokumen privat, pemantauan kuota dua jalur FCFS secara real-time, rotasi jaksa pembimbing otomatis per 14 hari, pengarsipan periode, laporan PDF, serta pengujian Pest PHP.",
        "Memigrasikan 15 modul domain e-Retribusi pada sektor Pasar, Rusunawa, dan Sampah, dashboard pemantauan 3 sektor, serta kontrol akses pengguna dan unit berbasis RBAC ke framework PHP basefw milik Diskominfo Sleman, termasuk konversi SQL dialek Oracle ke MySQL PDO dengan rehashing MD5 ke bcrypt secara bertahap.",
        "Mengembangkan portal dinamis dan CMS E-Stunting (7 modul CMS berproteksi RBAC, 7 bagian publik dinamis, kontrol tahun dan semester SettingTahun, serta dashboard geospasial 8 tab berbasis Leaflet GeoJSON dan Chart.js untuk 17 Kapanewon dan 86 Kalurahan).",
        "Merancang sistem siklus hidup ExportPlugin dan Plugin Manager pada BaseFW (ZipArchive, pemindaian dependensi rekursif, ekspor MySQL DDL-only dan Stored Function, proteksi Zip Slip, sinkronisasi migrasi Git, Runtime Self-Healing), menyusun migrasi SQL, serta membangun ulang tampilan Bootstrap 3 SmartAdmin menjadi Sneat Bootstrap 5 dengan DataTables.",
      ],
    },
    "exp-work-2": {
      role: "Web Developer Intern",
      organization: "Jogja Media Web",
      period: "14 Mar 2022 - 30 Mei 2022",
      location: "Sleman, Yogyakarta",
      summary: [
        "Membangun website landing page dinamis untuk layanan Jasa Perbaikan Barang Elektronik menggunakan CodeIgniter 3, PHP, MySQL, HTML, CSS, dan Bootstrap.",
        "Mengerjakan perancangan ulang tampilan website serta memproduksi desain grafis promosi untuk berbagai tema kampanye.",
      ],
    },
  },
  otherExperiences: {
    "exp-org-4": {
      role: "Anggota KPPS 3 & Operator IT (SIPILAMPUH)",
      organization: "PPS Kalurahan Baturetno (Pemilihan Lurah Baturetno 2026)",
      period: "2026",
      location: "Bantul, Yogyakarta",
      summary: [
        "Mengoperasikan sistem pelaporan pemilu SIPILAMPUH selama penghitungan suara dan rekapitulasi TPS, memasukkan serta memverifikasi perolehan suara calon, jumlah surat suara sah dan tidak sah, serta tingkat partisipasi pemilih.",
        "Melakukan verifikasi silang antara entri digital dan Berita Acara fisik serta formulir rekapitulasi sebelum pengiriman ke tingkat kalurahan, sembari menjaga kesiapan perangkat dan jaringan TPS.",
      ],
      tags: ["SIPILAMPUH", "Verifikasi Data", "Operasional IT"],
    },
    "exp-org-3": {
      role: "PANTARLIH (Petugas Pemutakhiran Data Pemilih)",
      organization:
        "PPS Kalurahan Baturetno (Pilkada Bantul 2024 & Pilur Baturetno 2026)",
      period: "2024 & 2026",
      location: "Bantul, Yogyakarta",
      summary: [
        "Melakukan pencocokan dan penelitian (coklit) data pemilih secara langsung ke rumah warga berdasarkan data KTP dan KK pada Pemilihan Lurah Baturetno 2026 serta Pilkada Kabupaten Bantul 2024, mendaftarkan pemilih baru, memperbarui perubahan alamat, dan mencoret data pemilih yang tidak memenuhi syarat.",
        "Menempelkan stiker tanda bukti coklit, menyusun laporan harian lapangan bersama koordinator RT/RW dan PPS, serta membantu finalisasi daftar pemilih mutakhir.",
      ],
      tags: ["Verifikasi Lapangan", "Audit Data", "Administrasi Publik"],
    },
    "exp-org-2": {
      role: "Anggota KPPS 3 (Administrasi Pemungutan Suara)",
      organization:
        "PPS Kalurahan Baturetno (Pilkada Kabupaten Bantul 2024)",
      period: "2024",
      location: "Bantul, Yogyakarta",
      summary: [
        "Mencatat administrasi resmi pemungutan dan penghitungan suara di TPS pada Pemilihan Bupati Bantul 2024, meliputi daftar hadir pemilih, jumlah surat suara, serta formulir penghitungan resmi.",
        "Berkoordinasi dengan anggota KPPS lain untuk memastikan ketelitian dokumentasi administratif hingga penutupan kotak suara dan serah terima berkas.",
      ],
      tags: ["Administrasi", "Ketelitian Data", "Kerja Tim"],
    },
    "exp-org-1": {
      role: "Anggota KPPS & Operator Sirekap",
      organization: "PPS Kalurahan Baturetno (Pemilihan Presiden 2024)",
      period: "2024",
      location: "Bantul, Yogyakarta",
      summary: [
        "Mendigitalisasi formulir rekapitulasi Model C.Hasil-PPWP di TPS menggunakan fitur foto Optical Mark Recognition (OMR) Sirekap dan memverifikasi hasil konversi angka terhadap penghitungan manual.",
        "Mengirimkan catatan perolehan suara TPS secara real-time ke server KPU untuk mendukung rekapitulasi berjenjang serta verifikasi digital publik oleh saksi dan pengawas pemilu.",
      ],
      tags: ["Sirekap", "Digitalisasi OMR", "Integritas Data"],
    },
  },
  educationHistory: {
    "exp-edu-1": {
      degree: "S1 Informatika",
      institution: "Universitas Teknologi Yogyakarta",
      period: "2023 - Sekarang",
      location: "Yogyakarta, Indonesia",
      details:
        "Mahasiswa S1 Informatika yang berfokus pada arsitektur backend, basis data relasional, dan pengembangan frontend responsif.",
    },
    "exp-edu-2": {
      degree: "SMK - Rekayasa Perangkat Lunak (RPL)",
      institution: "SMK Muhammadiyah 1 Yogyakarta",
      period: "Jul 2020 - Mei 2023",
      location: "Yogyakarta, Indonesia",
      details:
        "Berfokus pada dasar-dasar Rekayasa Perangkat Lunak menggunakan PHP, CodeIgniter 3, MySQL, HTML/CSS, dan Bootstrap, termasuk magang Web Developer di Jogja Media Web serta proyek web dinamis Jasa Perbaikan Barang Elektronik.",
    },
  },
  awardsAndCertifications: {
    "exp-award-2": {
      title: "Mastering AI Tools and Prompt Engineering (Asisten Mentor)",
      issuer: "Inixindo Yogyakarta",
      period: "Sep 2025",
      description:
        "Berperan sebagai Asisten Mentor dalam workshop Mastering AI Tools and Prompt Engineering selama 3 hari (19-21 Sep 2025), mendampingi peserta dalam praktik penggunaan tools AI dan perumusan prompt.",
    },
    "exp-award-1": {
      title: "Operator Komputer Madya (Office Application)",
      issuer:
        "BNSP - LSP Teknologi Digital (melalui BLSDM Komdigi Yogyakarta)",
      period: "Jul 2024",
      description:
        "Meraih Sertifikat Kompetensi BNSP pada bidang Aplikasi Perkantoran (Operator Komputer Madya) melalui BLSDM Komdigi Yogyakarta, yang berlaku selama 3 tahun sejak 8 Jul 2024.",
    },
  },
};