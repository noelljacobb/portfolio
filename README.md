# Noel Jacob Ottley — Portfolio

React + Vite + Tailwind, deploy ke GitHub Pages, backend Supabase (Google login, hanya noelljacobb@gmail.com).

## Langkah dari nol
1. Install **Node.js LTS** (nodejs.org) dan buat akun **GitHub** + **Supabase** (gratis).
2. Di folder project, buka terminal: `npm install` lalu `npm run dev` → buka http://localhost:5173 (sudah jalan dengan data contoh).
3. **Supabase**: New project → SQL Editor → tempel isi `supabase/schema.sql` → Run.
4. **Google OAuth**: Google Cloud Console → APIs & Services → Credentials → Create OAuth client ID (Web).
   Authorized redirect URI: `https://<PROJECT-REF>.supabase.co/auth/v1/callback`.
   Salin Client ID & Secret ke Supabase → Authentication → Providers → Google → Enable.
5. Supabase → Authentication → URL Configuration: Site URL = `https://USERNAME.github.io/NAMA-REPO/`; Redirect URLs tambahkan URL itu dan `http://localhost:5173/`. Matikan sign-ups publik: Authentication → Sign In / Providers → "Allow new users to sign up" off boleh dicoba setelah login pertamamu berhasil.
6. Supabase → Project Settings → API: salin **Project URL** dan **anon public key** (BUKAN service_role).
7. Lokal: salin `.env.example` jadi `.env`, isi dua nilai tadi.
8. GitHub: buat repo baru, upload semua isi folder ini (jangan upload `node_modules`/`.env`). Pastikan folder `.github` ikut.
9. Repo → Settings → Secrets and variables → Actions → New secret: `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
10. Repo → Settings → Pages → Source: **GitHub Actions**. Push ke `main` → situs live di `https://USERNAME.github.io/NAMA-REPO/`.
11. Buka `#/admin` → Sign in with Google → Maintenance Mode bisa dinyalakan/dimatikan.

## Menambah acara
Supabase → Table Editor → `events` → Insert row (isi slug, title, role, category, level, event_date, dll). Urutan otomatis menurut tanggal.

## Keamanan
Tulis data dikunci di database (RLS) ke email admin. Jangan pernah taruh service_role key di repo.
