# Rancangan Arsitektur & ERD — Portfolio Management Dashboard

> **Target Stack:** Next.js 16 (App Router, JavaScript) + Tailwind CSS v4 + shadcn/ui + Supabase (PostgreSQL, Auth, RLS) + Vercel  
> **Design System:** Mengikuti [DESIGN.md](file:///E:/LIST%20PROJECT/portofolio/DESIGN.md) (`ENERGY 1 / RHYTHM 2 / MOTION 1`) dan aturan **Anti-Slop**.

---

## 1. Arsitektur Sistem

### Diagram Alur Sistem

```mermaid
flowchart TD
    Visitor["Pengunjung (Browser)"] -->|"GET /"| NextPublic["Next.js App Router (Server Component)"]
    Admin["Admin (Browser)"] -->|"/admin/*"| Proxy["src/proxy.js (Auth Guard)"]
    Proxy -->|"Belum login"| Login["/admin/login"]
    Proxy -->|"Sesi valid"| AdminUI["Dashboard /admin/*"]
    AdminUI -->|"Server Actions + Zod"| Mutations["Server Mutations"]
    Mutations -->|"Auth + Email Check"| SupaServer["@supabase/ssr (Server Client)"]
    NextPublic -->|"Fetch Content + Fallback"| SupaServer
    SupaServer -->|"TLS + RLS Policies"| Postgres[("Supabase PostgreSQL")]
    Login -->|"signInWithPassword"| SupaAuth["Supabase Auth"]
    Mutations -->|"revalidatePath('/')"| NextCache["Next.js Route Cache"]
```

### Keputusan Teknis Utama

1. **Mode Next.js (`next.config.mjs`)**:
   * Melepas `output: "export"` agar App Router mendukung Server Components, Server Actions, `src/proxy.js` (konvensi pengganti `middleware.js` di Next.js 16), dan `revalidatePath("/")`.
2. **Rendering & Cache Strategy**:
   * Landing page (`/`) dirender di server menggunakan data PostgreSQL dengan *on-demand revalidation* (`revalidatePath("/")`) setiap kali admin menyimpan perubahan di `/admin`.
   * Tersedia `src/lib/default-content.js` sebagai **fallback aman** jika environment variable Supabase belum diisi saat build atau terjadi gangguan jaringan.
3. **Tech Stack Tambahan yang Dibutuhkan**:
   * `@supabase/supabase-js` & `@supabase/ssr`: Klien Supabase dan manajemen cookie sesi aman di Next.js 16 (`cookies()` async).
   * `zod`: Validasi payload form & Server Actions di sisi server (memastikan protokol URL hanya `http:` / `https:`, batas panjang karakter, dan tipe data valid).

---

## 2. Entity Relationship Diagram (ERD)

### Diagram ERD

```mermaid
erDiagram
    site_profile {
        smallint id PK "CHECK (id = 1)"
        text brand_handle
        text full_name
        text display_name
        text role_title
        text hero_description
        boolean is_available
        text availability_text
        text hero_focus
        text hero_core_stack
        text about_heading
        text about_bio_1
        text about_bio_2
        text contact_heading
        text contact_subheading
        text formspree_endpoint
        timestamptz updated_at
    }

    focus_areas {
        uuid id PK
        text title
        text description
        text icon_key
        integer sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    skill_categories {
        uuid id PK
        text title
        text icon_key
        integer sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    skills {
        uuid id PK
        uuid category_id FK
        text name
        integer sort_order
        timestamptz created_at
    }

    projects {
        uuid id PK
        text title
        text project_type
        text description
        text[] tech_stack
        text github_url
        text github_backend_url
        text github_frontend_url
        text demo_url
        boolean is_published
        integer sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    social_links {
        uuid id PK
        text label
        text url
        text icon_key
        integer sort_order
        timestamptz created_at
        timestamptz updated_at
    }

    skill_categories ||--o{ skills : "contains"
```

### Detail Tabel & Constraint

| Tabel | Sifat | Aturan Integritas & Catatan |
|---|---|---|
| `site_profile` | Singleton (1 baris) | `id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1)` mencegah duplikasi profil. |
| `focus_areas` | Ordered List | `icon_key` dibatasi allowlist (`server`, `monitor`, `graduation-cap`, `lightbulb`, `code`, `database`) agar aman dirender ke komponen ikon. |
| `skill_categories` | Parent (1:N) | Menghapus kategori akan menghapus item `skills` di dalamnya (`ON DELETE CASCADE`). |
| `skills` | Child | `UNIQUE (category_id, name)` mencegah duplikasi nama skill dalam satu kategori. |
| `projects` | Ordered List | `is_published` (default `true`) memungkinkan draft proyek disimpan tanpa langsung tampil di landing page. |
| `social_links` | Ordered List | `url` divalidasi hanya `https://` / `http://` di Zod & CHECK constraint opsional. |

---

## 3. Arsitektur Keamanan & Row Level Security (RLS)

1. **Single-Admin Authentication**:
   * Menggunakan **Supabase Auth** (Email + Password).
   * Pendaftaran publik (*Enable Signups*) **dimatikan** di dashboard Supabase.
   * Environment variables:
     * `NEXT_PUBLIC_SUPABASE_URL` (publik)
     * `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publik, aman karena dikunci RLS)
     * `ADMIN_EMAIL` (server-only, **tanpa** prefix `NEXT_PUBLIC_`)
2. **Defense-in-Depth (3 Lapis)**:
   * **Lapis 1 (`src/proxy.js`)**: Mengarahkan request `/admin` (selain `/admin/login`) yang tidak memiliki sesi valid ke `/admin/login`.
   * **Lapis 2 (Server Actions)**: Memanggil `supabase.auth.getUser()` (bukan `getSession()` saja) dan memverifikasi `user.email === process.env.ADMIN_EMAIL`, lalu memvalidasi input via `zod`.
   * **Lapis 3 (PostgreSQL RLS)**:
     * `SELECT`: Diizinkan untuk `anon` dan `authenticated` (khusus `projects`, `anon` hanya membaca `is_published = true`).
     * `INSERT`, `UPDATE`, `DELETE`: Hanya diizinkan jika `auth.role() = 'authenticated'` **dan** `auth.jwt() ->> 'email' = '<admin-email>'` (atau tabel `admin_users` / claim).

---

## 4. Struktur Direktori & Routing

```text
src/
├── proxy.js                         # Guard rute /admin/* (Next.js 16)
├── lib/
│   ├── default-content.js           # Data fallback statis untuk semua section
│   ├── validators.js                # Skema Zod untuk profile, focus, skills, projects, socials
│   └── supabase/
│       ├── client.js                # createBrowserClient
│       ├── server.js                # createServerClient (async cookies())
│       └── queries.js               # Fetcher landing page & admin (dengan fallback aman)
├── app/
│   ├── page.js                      # Landing page (Server Component)
│   ├── admin/
│   │   ├── layout.js                # Shell dashboard (Sidebar + Mobile Sheet + ThemeToggle)
│   │   ├── page.js                  # Overview status konten (tanpa fake analytics)
│   │   ├── login/page.js            # Halaman login admin
│   │   ├── profile/page.js          # Editor Profile, Hero, About prose, Contact copy
│   │   ├── focus/page.js            # CRUD Focus Areas
│   │   ├── skills/page.js           # CRUD Skill Categories & Skills
│   │   ├── projects/page.js         # CRUD Projects + publish toggle
│   │   └── socials/page.js          # CRUD Social Links
└── components/
    └── admin/
        ├── AdminSidebar.jsx         # Navigasi grup, active marker, mobile drawer (Escape)
        ├── StatusBanner.jsx         # Feedback sukses/error (role="status" / role="alert")
        └── ...                      # Form editor per section
supabase/
└── schema.sql                       # DDL tabel, index, RLS policies, dan seed data awal
```

---

## 5. Design System Dashboard (Selaras `DESIGN.md` & Anti-Slop)

* **Prinsip Utama**: Dashboard dirancang khusus untuk **pekerjaan manajemen konten**, bukan *Default Dashboard Shell* (`antislop-ui`):
  * **Tanpa fake stat cards / chart**: Halaman `/admin` tidak menampilkan angka kunjungan palsu atau grafik dekoratif. Halaman utama menampilkan ringkasan status nyata (status availability aktif/nonaktif, jumlah proyek *published* vs *draft*, jumlah kategori skill) dan tautan langsung ke tiap editor.
* **Token & Estetika**:
  * Menggunakan token `--sidebar-*`, `--border`, `--primary`, `--background`, `--card` yang sudah ada di [globals.css](file:///E:/LIST%20PROJECT/portofolio/src/app/globals.css).
  * Kartu dan panel datar (`shadow-none`, `1px solid var(--border)`), aksen `--primary` hanya pada item navigasi aktif, tombol simpan utama, dan *focus ring*.
* **States & Aksesibilitas (`R-03`, `R-27`, `R-32`, `R-39`)**:
  * Semua daftar item memiliki **Empty State** (penjelasan + CTA tambah), **Loading State**, dan **Error State** (`role="alert"` + ikon).
  * Sidebar mobile menggunakan drawer yang dapat ditutup dengan `Escape` dan mengembalikan fokus ke tombol trigger.
  * Seluruh tombol dan input memenuhi target sentuh minimal `44px` di mobile dan memiliki `<label htmlFor>` yang eksplisit.
