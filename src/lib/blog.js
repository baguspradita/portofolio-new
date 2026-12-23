import { DEFAULT_LOCALE, normalizeLocale } from "@/lib/i18n/config";

const ISO_DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const BLOG_POSTS = [
  {
    id: "blog-jurnal-fp-growth-2026",
    slug: "fp-growth-book-recommendation-school-library",
    type: "journal",
    original_language: "en",
    title:
      "Implementation and Evaluation of an FP-Growth Book Recommendation Module for a Web-Based School Library System",
    authors: ["Muhamad Bagus Pradita Kalifatullah", "Ahmad Tri Hidayat"],
    affiliation: "Universitas Teknologi Yogyakarta",
    date_published: "2026-12-20",
    issue_date: "2026-10-31",
    journal: {
      name: "Jurnal Riset Ilmu Teknik",
      publisher: "Lembaga Penelitian dan Ilmu Pengetahuan Jepip",
      volume: "4",
      issue: "3",
      pages: "568-581",
      issn: "2987-7253",
      year: "2026",
      license: "Creative Commons Attribution 4.0 International (CC BY 4.0)",
      license_url: "https://creativecommons.org/licenses/by/4.0/",
    },
    doi: "10.59976/jurit.v4i3.512",
    doi_url: "https://doi.org/10.59976/jurit.v4i3.512",
    external_url: "https://jurnaljepip.com/index.php/jurit/article/view/512",
    citation_apa:
      "Muhamad Bagus Pradita Kalifatullah, & Ahmad Tri Hidayat. (2026). Implementation and Evaluation of an FP-Growth Book Recommendation Module for a Web-Based School Library System. Jurnal Riset Ilmu Teknik, 4(3), 568-581. https://doi.org/10.59976/jurit.v4i3.512",
    cover_image: "/projects/perpustakaan-muhi.webp",
    cover_alt:
      "Muhi Library Laravel web portal evaluated in the FP-Growth recommendation study",
    reading_minutes: 4,
    tags: [
      "FP-Growth",
      "Apriori",
      "Laravel 13",
      "PHP 8.4",
      "Association Rules",
      "REST API",
      "WCAG 2.2",
    ],
    related_project_slug: "muhi-library",
    abstract_original:
      "School library catalogs generally rely on keyword searches and make little use of borrowing patterns. We implemented and evaluated a book recommendation module based on frequent pattern growth (FP-Growth) in a Laravel 13 and PHP 8.4 web application. Removing duplicate records reduced 6,338 loan records to 6,321. We normalized 255 title strings to 225 canonical titles and consolidated multiple copies in 611 group loans. The data yielded 889 daily sessions (173 with multiple titles) and 441 member histories (201 with multiple titles). FP-Growth and Apriori produced identical results across 16 baseline configurations and 20 scalability tests. At a minimum support of 0.01 and minimum confidence of 0.50, member histories yielded 59 rules with lift above 1.0, covering 4.89% of canonical titles. Daily sessions yielded two rules. FP-Growth used 10-489 tree nodes, compared with 235-2,748 candidates for Apriori. It was faster only on larger subsets at a support threshold of 0.005 (1.04-1.21x) and used slightly more peak ZendMM memory in 16 of 20 tests. At full dataset size, memory ranged from 163.8 KB to 2.98 MB for FP-Growth and from 165.2 KB to 2.72 MB for Apriori. In the global temporal holdout (Scheme A), recommendations based on full member histories achieved 28.00% coverage, 28.57% precision among members receiving recommendations, and a 10.00% hit rate at five. Category popularity achieved a 54.00% hit rate at 100% coverage. In local in-memory SQLite tests, offline mining took 9.35 ms, service lookup 1.62 ms, and REST API requests 10.01 ms. The module passed 152 tests and met the WCAG 2.2 contrast criteria SC 1.4.3 and SC 1.4.11. Student usability has yet to be evaluated.",
    summary: {
      id: "Evaluasi implementasi modul rekomendasi buku berbasis FP-Growth dan perbandingan terhadap Apriori pada sistem perpustakaan sekolah berbasis Laravel 13 dan PHP 8.4 menggunakan 6.321 data peminjaman bersih.",
      en: "Implementation and evaluation of an FP-Growth book recommendation module benchmarked against Apriori in a Laravel 13 and PHP 8.4 school library system across 6,321 cleaned loan records.",
    },
    key_findings: {
      id: [
        "Pembersihan data mereduksi 6.338 catatan peminjaman menjadi 6.321 data bersih, menormalisasi 255 string judul menjadi 225 judul kanonik pada 611 peminjaman berkelompok (889 sesi harian dan 441 riwayat anggota).",
        "Algoritma FP-Growth dan Apriori menghasilkan output yang identik pada seluruh 16 konfigurasi dasar dan 20 pengujian skalabilitas; pada minimum support 0,01 dan confidence 0,50, riwayat anggota menghasilkan 59 aturan dengan lift di atas 1,0 (cakupan 4,89% judul kanonik).",
        "FP-Growth menggunakan 10-489 node pohon dibanding 235-2.748 kandidat pada Apriori serta berjalan 1,04-1,21x lebih cepat pada subset besar di ambang support 0,005, dengan puncak memori ZendMM 163,8 KB-2,98 MB dibanding 165,2 KB-2,72 MB pada Apriori.",
        "Pada evaluasi temporal holdout global (Skema A), rekomendasi berbasis riwayat penuh anggota mencapai cakupan 28,00%, presisi 28,57% pada anggota penerima rekomendasi, dan Hit@5 sebesar 10,00%, sedangkan popularitas kategori mencapai Hit@5 54,00% pada cakupan 100%.",
        "Pengujian lokal SQLite in-memory mencatat waktu offline mining 9,35 ms, service lookup 1,62 ms, dan REST API 10,01 ms; modul lulus 152 pengujian otomatis serta memenuhi kriteria kontras WCAG 2.2 SC 1.4.3 dan SC 1.4.11.",
      ],
      en: [
        "Data cleaning reduced 6,338 raw loan records to 6,321 records and normalized 255 title strings to 225 canonical titles across 611 group loans (889 daily sessions and 441 member histories).",
        "FP-Growth and Apriori produced identical results across 16 baseline configurations and 20 scalability tests; at min support 0.01 and confidence 0.50, member histories yielded 59 rules with lift above 1.0 (4.89% canonical title coverage).",
        "FP-Growth used 10-489 tree nodes versus 235-2,748 candidates for Apriori and ran 1.04-1.21x faster on larger subsets at support 0.005, with peak ZendMM memory of 163.8 KB-2.98 MB versus 165.2 KB-2.72 MB for Apriori.",
        "In the global temporal holdout (Scheme A), full member histories reached 28.00% coverage, 28.57% precision among served members, and 10.00% Hit@5, while category popularity achieved 54.00% Hit@5 at 100% coverage.",
        "Local in-memory SQLite tests measured 9.35 ms offline mining, 1.62 ms service lookup, and 10.01 ms REST API latency; the module passed 152 automated tests and met WCAG 2.2 contrast criteria SC 1.4.3 and SC 1.4.11.",
      ],
    },
    is_published: true,
    sort_order: 1,
  },
  {
    id: "blog-nextjs-static-export-windows-2026",
    slug: "membangun-portofolio-statis-nextjs-16-windows-bilingual-seo",
    type: "article",
    original_language: "id",
    title:
      "Catatan Teknis Membangun Portofolio Statis Next.js 16: Bug Export Windows, i18n Bilingual, dan Performa",
    authors: ["Muhamad Bagus Pradita Kalifatullah"],
    affiliation: "Universitas Teknologi Yogyakarta",
    date_published: "2026-12-23",
    cover_image: "/blog/nextjs-16-static-export.webp",
    cover_alt:
      "Diagram arsitektur static export Next.js 16 pada Windows, normalisasi segmen RSC, routing bilingual ID/EN, dan pengiriman statis",
    reading_minutes: 6,
    tags: [
      "Next.js 16",
      "Static Export",
      "Windows",
      "Bilingual i18n",
      "Technical SEO",
      "Web Performance",
    ],
    related_project_slug: null,
    summary: {
      id: "Bedah teknis static export Next.js 16.2.9 di Windows: perbaikan path segmen RSC, arsitektur i18n tanpa server (/ & /en/), serta optimasi transisi dan gambar.",
      en: "Technical notes on Next.js 16.2.9 static export on Windows: fixing nested RSC segment paths, server-free bilingual routing (/ & /en/), and UX loading guards.",
    },
    key_findings: {
      id: [
        "Mode `output: \"export\"` dengan `trailingSlash: true` dan `images: { unoptimized: true }` menjaga artefak portofolio tetap portabel antara hosting statis Vercel dan Apache (`public/.htaccess`).",
        "Next.js 16.2.9 pada Windows memicu direktori segmen RSC bersarang `__next.<seg>/`, sehingga script pasca-build `scripts/normalize-export-segments.mjs` meratakan path menjadi file `.txt` yang cocok bagi client router sekaligus tetap aman dijalankan di Linux CI.",
        "Routing bilingual tanpa server memisahkan `/` (default `id`) dan `/en/`, disertai sinkronisasi `document.documentElement.lang` di klien, tag `hreflang` + `x-default` ber-trailing-slash, serta JSON-LD `BlogPosting` dan `ScholarlyArticle` yang terpisah sesuai tipe tulisan.",
        "Transisi navigasi dan gambar dijaga dari kedipan dengan `useLinkStatus()` ber-delay (`delay-100`/`delay-150`), pengecekan `img.complete` pada `ProjectImage.jsx`, guard `aspect-*` terhadap `h-full`, aset WebP, dan header cache di `vercel.json` serta `public/.htaccess`.",
      ],
      en: [
        "Setting `output: \"export\"` with `trailingSlash: true` and `images: { unoptimized: true }` keeps build artifacts portable between Vercel static hosting and Apache (`public/.htaccess`).",
        "Next.js 16.2.9 on Windows emits nested `__next.<seg>/` RSC segment folders; `scripts/normalize-export-segments.mjs` flattens them into dot-separated `.txt` files expected by the client router while remaining a safe no-op on Linux CI.",
        "Server-free bilingual routing splits `/` (default `id`) and `/en/`, pairing client-side `document.documentElement.lang` updates with trailing-slash `hreflang` + `x-default` alternates and separate `BlogPosting` / `ScholarlyArticle` JSON-LD schemas.",
        "Navigation and media avoid flicker via delayed `useLinkStatus()` indicators (`delay-100`/`delay-150`), `img.complete` checks in `ProjectImage.jsx`, an `aspect-*` guard against hardcoded `h-full`, WebP assets, and cache headers in `vercel.json` and `public/.htaccess`.",
      ],
    },
    introduction: [
      "Membangun website portofolio terlihat sederhana di awal, namun kebutuhan produksi segera memunculkan tantangan nyata ketika seluruh halaman harus diekspor sebagai situs statis penuh dengan Next.js `16.2.9`, mendukung dua bahasa (`/` dan `/en/`) tanpa server runtime, serta tetap cepat dan ramah SEO. Saat proses build dijalankan di lingkungan Windows, navigasi `<Link>` justru gagal mengambil payload segmen RSC akibat perbedaan pemisah path.",
      "Tulisan ini merangkum catatan teknis dari perbaikan dan keputusan arsitektur langsung di repository portofolio ini, mulai dari alasan memilih static export, script normalisasi pasca-build untuk Windows, pola routing bilingual dengan `hreflang` dan JSON-LD, hingga pencegahan kedipan pada transisi navigasi dan gambar. Catatan ini relevan bagi pengembang Next.js App Router yang menyiapkan situs statis di Windows atau membangun portofolio bilingual tanpa backend.",
    ],
    sections: [
      {
        id: "latar-belakang",
        heading: "Mengapa Memilih Static Export untuk Portofolio?",
        blocks: [
          {
            type: "paragraph",
            text: "Portofolio pengembang umumnya menyajikan konten yang jarang berubah: profil, daftar proyek, riwayat pengalaman, dan tulisan teknis. Mempertahankan server Node.js hanya untuk merender ulang halaman yang isinya identik bagi setiap pengunjung menambah beban operasional tanpa nilai tambah yang sepadan. Oleh karena itu, repository ini menggunakan Next.js `16.2.9` dan React `19.2.4` dalam mode static export penuh.",
          },
          {
            type: "code",
            filename: "next.config.mjs",
            language: "javascript",
            code: `/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  devIndicators: false,
};

export default nextConfig;`,
          },
          {
            type: "paragraph",
            text: "Tiga opsi utama di atas saling berkaitan. `output: \"export\"` menghasilkan direktori statis `out/` berisi file HTML, JavaScript, CSS, dan payload RSC tanpa ketergantungan runtime server. `trailingSlash: true` memastikan setiap rute ditulis sebagai `<route>/index.html`, sehingga pola URL seragam di CDN maupun web server tradisional. Sementara itu, `images: { unoptimized: true }` wajib diaktifkan karena optimizer gambar bawaan Next.js memerlukan server aktif untuk mengubah ukuran gambar saat request masuk.",
          },
          {
            type: "paragraph",
            text: "Keuntungan paling terasa dari konfigurasi ini adalah portabilitas. Artefak `out/` yang sama dapat disajikan langsung di edge statis Vercel menggunakan aturan header pada `vercel.json`, sekaligus tetap siap diunggah ke hosting Apache seperti DomaiNesia bersama file `public/.htaccess` yang sudah mengatur `Options -Indexes`, redirect HTTPS 301, header keamanan dasar (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), serta `ErrorDocument 404 /404.html`.",
          },
        ],
      },
      {
        id: "bug-export-windows",
        heading: "Masalah Nyata: Segmen RSC Bersarang di Next.js 16.2.9 pada Windows",
        blocks: [
          {
            type: "paragraph",
            text: "Saat membangun static export di lingkungan pengembangan Windows, halaman awal biasanya terbuka normal melalui reload penuh. Masalah justru muncul ketika pengunjung berpindah rute memakai komponen `<Link>` milik Next.js. Client router gagal mengambil payload segmen React Server Component (RSC) dari direktori `out/` karena struktur nama file yang dihasilkan tidak sesuai ekspektasi.",
          },
          {
            type: "paragraph",
            text: "Akar penyebabnya ada pada pemisah path Windows (`\\`). Pada Next.js `16.2.9` di Windows, path relatif berpemisah backslash dikirim ke fungsi internal `convertSegmentPathToStaticExportFilename()`. Akibatnya, proses build membuat folder bersarang berpola `__next.<seg>/...` di dalam `out/`, bukan file datar berpola `__next.<seg>....txt` yang diminta client router saat navigasi klien berlangsung.",
          },
          {
            type: "code",
            filename: "package.json",
            language: "json",
            code: `  "scripts": {
    "dev": "next dev",
    "build": "next build && node scripts/normalize-export-segments.mjs",
    "start": "next start",
    "lint": "eslint"
  },`,
          },
          {
            type: "paragraph",
            text: "Alih-alih memodifikasi `node_modules` yang rapuh setiap kali dependensi diinstal ulang, perbaikan ditempatkan sebagai langkah pasca-build eksplisit di `package.json`. Script `scripts/normalize-export-segments.mjs` memindai seluruh direktori `out/` untuk mencari folder berawalan `__next.`, mengumpulkan seluruh file di dalamnya, mengganti `path.sep` dengan tanda titik `.`, memindahkan file ke direktori induknya dengan nama datar, lalu menghapus folder bersarang bekasnya.",
          },
          {
            type: "code",
            filename: "scripts/normalize-export-segments.mjs",
            language: "javascript",
            code: `// Next.js 16.2.9 on Windows passes backslash-separated relative paths into
// convertSegmentPathToStaticExportFilename(), creating __next.<seg>/... folders
// instead of flat __next.<seg>....txt files expected by the client router.
function normalizeStaticExportSegments(outDir) {
  if (!fs.existsSync(outDir)) {
    throw new Error(\`Static export directory not found: \${outDir}\`);
  }

  const segmentDirectories = findSegmentDirectories(outDir);
  if (segmentDirectories.length === 0) {
    return { directoriesNormalized: 0, filesMoved: 0 };
  }

  let filesMoved = 0;
  for (const { dirPath, dirName, parentDir } of segmentDirectories) {
    const nestedFiles = collectNestedFiles(dirPath);
    for (const { sourcePath, relativePath } of nestedFiles) {
      const dotJoinedRelative = relativePath.split(path.sep).join(".");
      const targetFilename = \`\${dirName}.\${dotJoinedRelative}\`;
      const targetPath = path.join(parentDir, targetFilename);
      fs.renameSync(sourcePath, targetPath);
      filesMoved += 1;
    }
    fs.rmSync(dirPath, { recursive: true, force: true });
  }

  return {
    directoriesNormalized: segmentDirectories.length,
    filesMoved,
  };
}`,
          },
          {
            type: "callout",
            title: "Paritas Linux CI dan Lingkungan Produksi",
            text: "Pada runner build Linux, Next.js sudah menulis file segmen RSC dalam bentuk datar menggunakan separator `/`. Ketika tidak ada folder berawalan `__next.` yang ditemukan, `normalizeStaticExportSegments()` langsung keluar dengan `{ directoriesNormalized: 0, filesMoved: 0 }` tanpa mengubah satu file pun. Pendekatan ini menjaga pipeline `npm run build` tetap identik dan aman dijalankan baik di Windows lokal maupun di CI Linux.",
          },
        ],
      },
      {
        id: "arsitektur-bilingual",
        heading: "Arsitektur Bilingual Tanpa Server (/ dan /en/) dengan SEO Bersih",
        blocks: [
          {
            type: "paragraph",
            text: "Tanpa middleware server untuk mendeteksi header `Accept-Language`, situs bilingual statis membutuhkan struktur URL yang eksplisit. Repository ini memisahkan Bahasa Indonesia sebagai locale default di root `/` (`DEFAULT_LOCALE = \"id\"`) dan Bahasa Inggris di bawah prefix `/en/`. Kedua pohon rute merender komponen halaman yang sama dengan kamus UI dan konten terlokalisasi.",
          },
          {
            type: "code",
            filename: "src/lib/i18n/config.js",
            language: "javascript",
            code: `export function localizePath(path = "/", locale = DEFAULT_LOCALE) {
  const targetLocale = normalizeLocale(locale);
  const unprefixed = stripLocalePrefix(path);
  const { pathname, suffix } = splitPathParts(unprefixed);
  const cleanPath = pathname.length > 1 ? pathname.replace(/\\/+$/, "") : "/";

  if (targetLocale === "en") {
    const prefixed = cleanPath === "/" ? "/en" : \`/en\${cleanPath}\`;
    return \`\${prefixed}\${suffix}\`;
  }

  return \`\${cleanPath}\${suffix}\`;
}

export function switchLocalePath(pathname = "/", targetLocale = DEFAULT_LOCALE) {
  return localizePath(stripLocalePrefix(pathname), targetLocale);
}

function toTrailingSlashUrl(localizedPath) {
  const { pathname } = splitPathParts(localizedPath);
  const cleanWithSlash =
    pathname === "/" ? "/" : \`\${pathname.replace(/\\/+$/, "")}/\`;
  return \`\${SITE_URL}\${cleanWithSlash}\`;
}

export function getLocaleAlternates(path = "/", currentLocale = DEFAULT_LOCALE) {
  const basePath = stripLocalePrefix(path);
  const idUrl = toTrailingSlashUrl(localizePath(basePath, "id"));
  const enUrl = toTrailingSlashUrl(localizePath(basePath, "en"));
  const activeLocale = normalizeLocale(currentLocale);

  return {
    canonical: activeLocale === "en" ? enUrl : idUrl,
    languages: {
      id: idUrl,
      en: enUrl,
      "x-default": idUrl,
    },
  };
}`,
          },
          {
            type: "paragraph",
            text: "Satu detail penting pada App Router dengan satu root layout (`src/app/layout.js`) adalah atribut `<html lang=\"id\">` tercetak statis saat export karena `/en/` berbagi layout akar yang sama. Untuk menjaga konsistensi aksesibilitas di browser, komponen klien `src/components/LocaleHtmlLang.jsx` membaca `usePathname()` dan memperbarui `document.documentElement.lang` melalui `useEffect()` setiap kali pengunjung berpindah antara rute Indonesia dan Inggris.",
          },
          {
            type: "list",
            ordered: false,
            items: [
              "Seluruh tag `canonical` dan `hreflang` (`id`, `en`, serta `x-default`) memakai URL absolut ber-trailing-slash dari `getLocaleAlternates()` agar selaras dengan `trailingSlash: true` dan `src/app/sitemap.js` (`export const dynamic = \"force-static\"`).",
              "Generator structured data `src/lib/i18n/schema.js` memisahkan tipe konten blog: ringkasan jurnal FP-Growth memakai `ScholarlyArticle`, sedangkan artikel teknis ini memakai `BlogPosting` yang sama-sama dipasangkan dengan `BreadcrumbList`.",
              "Metadata halaman detail blog dibentuk oleh `buildBlogPostMetadata()` dengan `openGraph.type: \"article\"`, gambar sampul absolut, dan `alternates` bilingual agar tautan tetap akurat saat dibagikan.",
            ],
          },
        ],
      },
      {
        id: "optimasi-ux-dan-gambar",
        heading: "Transisi Halus dan Optimasi Gambar Tanpa Flicker",
        blocks: [
          {
            type: "paragraph",
            text: "Di aplikasi statis yang mengandalkan navigasi klien, jeda singkat saat berpindah rute atau memuat gambar dapat terasa mengganggu jika indikator muncul terlalu cepat. Komponen `src/components/LinkPendingIndicator.jsx` memanfaatkan hook resmi `useLinkStatus()` dari `next/link` dengan penundaan transisi CSS (`delay-150` pada `LinkPendingIndicator` dan `delay-100` pada `PendingLinkContent`). Transisi instan tidak memunculkan spinner sama sekali, sementara perpindahan yang sedikit tertahan menampilkan indikator halus lengkap dengan region `aria-live=\"polite\"` bagi pembaca layar.",
          },
          {
            type: "code",
            filename: "src/components/LinkPendingIndicator.jsx",
            language: "jsx",
            code: `export function LinkPendingIndicator({
  className = "",
  srLabel = "",
  delayClass = "delay-150",
  mode = "inline",
  forcePending = false,
  barInsetClass = "inset-x-1 bottom-0.5",
  barClassName = "bg-primary",
  trackClassName = "bg-primary/15",
}) {
  const { pending } = useLinkStatus();
  const isPending = forcePending || pending;
  const modeClass =
    INDICATOR_MODE_CLASSES[mode] ?? INDICATOR_MODE_CLASSES.inline;

  return (
    <>
      {mode === "bar" ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute flex items-center",
            barInsetClass,
            "transition-opacity ease-out",
            isPending
              ? cn("opacity-100 duration-200", delayClass)
              : "opacity-0 duration-100 delay-0",
            className
          )}
        >
          <EditorialProgressBar
            active={isPending}
            barClassName={barClassName}
            trackClassName={trackClassName}
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            modeClass,
            "transition-[opacity,transform,scale] ease-out motion-reduce:transition-opacity motion-reduce:scale-100",
            isPending
              ? cn("opacity-100 scale-100 duration-200", delayClass)
              : "opacity-0 scale-90 duration-100 delay-0",
            className
          )}
        >
          <HairlineSpinner className="h-3.5 w-3.5" active={isPending} />
        </span>
      )}
      {srLabel ? (
        <span className="sr-only" role="status" aria-live="polite">
          {isPending ? srLabel : ""}
        </span>
      ) : null}
    </>
  );
}`,
          },
          {
            type: "paragraph",
            text: "Pada sisi media, karena optimizer bawaan dinonaktifkan, seluruh screenshot proyek, foto profil, sertifikat, dan sampul artikel ini disimpan dalam format WebP. Komponen `src/components/ProjectImage.jsx` memeriksa properti `img.complete` dan `img.naturalWidth > 0` agar gambar yang sudah ada di cache browser langsung tampil tanpa transisi pudar, serta menunda bar progres selama `LOADING_BAR_DELAY_MS` (120 ms). Selain itu, regex `ASPECT_UTILITY_PATTERN` mencegah wrapper menyisipkan `h-full` default saat pemanggil memakai utility rasio aspek seperti `aspect-video`, karena `tailwind-merge` tetap mempertahankan kedua kelas tersebut secara bersamaan.",
          },
          {
            type: "paragraph",
            text: "Untuk pengiriman berulang, `vercel.json` menerapkan `Cache-Control: public, max-age=31536000, immutable` pada `/_next/static/(.*)` serta caching 7 hari (`max-age=604800, stale-while-revalidate=86400`) pada `/assets/(.*)`, `/projects/(.*)` berformat gambar atau video, `/certificates/(.*)`, dan `/og-cover.png`. Pada hosting Apache, `public/.htaccess` menetapkan cache immutable untuk aset statis dan `max-age=0, must-revalidate` bagi dokumen `.html` agar pembaruan konten segera diterima pengunjung.",
          },
        ],
      },
      {
        id: "catatan-penutup",
        heading: "Pelajaran Praktis dan Langkah Berikutnya",
        blocks: [
          {
            type: "paragraph",
            text: "Membangun portofolio statis yang rapi bukan sekadar menyalakan `output: \"export\"` lalu menjalankan `next build`. Pengalaman merawat codebase ini di Windows menghasilkan empat kebiasaan kerja yang terus dipertahankan:",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Selalu uji artefak hasil build di folder `out/` melalui HTTP server statis lokal sambil memantau error jaringan, bukan hanya mengandalkan `next dev`.",
              "Tempatkan workaround lintas sistem operasi seperti `scripts/normalize-export-segments.mjs` sebagai script pasca-build yang idempoten dan aman pada Linux CI.",
              "Jaga konsistensi URL trailing-slash di semua lapisan sekaligus: konfigurasi Next.js, helper `getLocaleAlternates()`, `sitemap.js`, dan JSON-LD.",
              "Selaraskan komponen UI seperti `BlogCodeBlock` dan `ProjectImage` dengan aksesibilitas dasar: `min-w-0`, `overflow-x-auto`, fokus keyboard yang terlihat, dan guard klik ganda saat menyalin konten.",
            ],
          },
          {
            type: "paragraph",
            text: "Ke depan, daftar tulisan teknis pada bagian blog ini akan terus bertambah seiring proyek baru dan catatan evaluasi yang terverifikasi langsung dari kode. Jika ada perubahan perilaku Next.js di versi berikutnya yang sudah memperbaiki pemisah path Windows pada static export, script normalisasi cukup dipertahankan sementara hingga pengujian build ulang membuktikan file segmen RSC datar dihasilkan langsung oleh framework.",
          },
        ],
      },
    ],
    references: [
      {
        title: "Next.js Documentation: Static Exports",
        publisher: "Vercel / Next.js Docs",
        url: "https://nextjs.org/docs/app/guides/static-exports",
      },
      {
        title: "Next.js API Reference: useLinkStatus",
        publisher: "Vercel / Next.js Docs",
        url: "https://nextjs.org/docs/app/api-reference/functions/use-link-status",
      },
      {
        title: "Tell Google about localized versions of your page",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
      },
      {
        title: "Schema.org Type: BlogPosting",
        publisher: "Schema.org",
        url: "https://schema.org/BlogPosting",
      },
    ],
    is_published: true,
    sort_order: 2,
  },
];

export function getPublishedBlogPosts(posts = BLOG_POSTS) {
  const list = Array.isArray(posts) ? posts : [];
  return list
    .filter((post) => post?.is_published !== false)
    .slice()
    .sort((first, second) => {
      const orderA = Number.isFinite(first?.sort_order)
        ? first.sort_order
        : Number.MAX_SAFE_INTEGER;
      const orderB = Number.isFinite(second?.sort_order)
        ? second.sort_order
        : Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) {
        return orderA - orderB;
      }
      const dateA =
        typeof first?.date_published === "string" ? first.date_published : "";
      const dateB =
        typeof second?.date_published === "string" ? second.date_published : "";
      return dateB.localeCompare(dateA);
    });
}

export function getBlogPostBySlug(slug, posts = BLOG_POSTS) {
  if (typeof slug !== "string" || !slug.trim()) {
    return null;
  }
  const normalized = slug.trim().toLowerCase();
  return (
    getPublishedBlogPosts(posts).find(
      (post) =>
        typeof post?.slug === "string" &&
        post.slug.toLowerCase() === normalized
    ) ?? null
  );
}

export function formatBlogDate(isoDate, locale = DEFAULT_LOCALE) {
  if (typeof isoDate !== "string") {
    return "";
  }
  const trimmed = isoDate.trim();
  if (!trimmed) {
    return "";
  }

  let date;
  const dateOnlyMatch = trimmed.match(ISO_DATE_ONLY_PATTERN);
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3]);
    // Construct in UTC so date-only strings never shift backward/forward by local timezone.
    date = new Date(Date.UTC(year, month - 1, day));
    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      return "";
    }
  } else {
    date = new Date(trimmed);
  }

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const activeLocale = normalizeLocale(locale);
  const intlLocale = activeLocale === "en" ? "en-US" : "id-ID";
  return new Intl.DateTimeFormat(intlLocale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
