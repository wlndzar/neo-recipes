# Dapur Neo — Buku Resep (Neobrutalism)

Redesign dari proyek contoh [Buku Resep](https://github.com/andynur/coders-club/tree/main/react-journey/sample-buku-resep) (React Journey · Coders Club) dengan UI/UX ala aplikasi sungguhan dan tema **neobrutalism**: border tebal, bayangan keras, warna solid, tipografi Space Grotesk.

## Menjalankan

Butuh Node.js 22+.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
npm run preview
```

## Fitur

- **Layout app**: sidebar di desktop, top bar + bottom navigation dengan tombol tambah di ponsel
- **Beranda**: sapaan sesuai waktu, tombol "Kocok ide", statistik, bar kategori, favorit, inspirasi dari API (simpan ke koleksi dengan satu klik)
- **Koleksi**: cari nama/bahan (tekan `/`), filter kategori & favorit, urutkan, tampilan kartu/daftar. Filter tersimpan di URL
- **Detail**: checklist bahan dengan progress, langkah bisa dicentang, salin tautan
- **Mode masak**: layar penuh step-by-step, timer durasi resep, navigasi tombol panah/Esc
- **Tambah/Edit**: form dengan validasi per kolom, pilihan kategori, stepper durasi, pratinjau kartu langsung
- **Kelola**: hapus dengan dialog konfirmasi + toast **Urungkan**
- **Setelan**: mode terang/gelap, ekspor/impor JSON, reset data contoh
- Aksesibel: skip link, fokus jelas, label ARIA, `prefers-reduced-motion`

## Struktur

```
src/
  App.jsx            state koleksi, tema, rute
  index.css          token & komponen neobrutalism
  components/        Layout, RecipeCard, CookingMode, Toast, ...
  pages/             Dashboard, Explore, RecipeDetail, RecipeFormPage, ManageRecipes, SettingsPage
  lib/utils.js       helper & normalisasi data impor
  data/recipes.js    6 resep contoh
```

Stack: React 19, Vite, Tailwind CSS 4, React Router (hash routing), Lucide, localStorage. Rute hash membuat build statis bisa dibuka dari subfolder/GitHub Pages tanpa konfigurasi.

Kredit: konsep & data contoh dari repo andynur/coders-club. Foto contoh dari repo tersebut.
