# Portal Informasi Resmi BPKD Wilayah 1

Web statis untuk **Balai Pengawas Ketenagakerjaan Daerah Wilayah 1 (BPKD-WIL 1)** — profil balai, struktur organisasi 2026 (gambar + zoom), kontak & wilayah kerja, serta modul direktori SOP dengan pratinjau PDF di layar (dapat diaktifkan/nonaktifkan lewat satu baris konfigurasi).

- **Tanpa database, tanpa login, tanpa server khusus.** Cukup unggah folder ini ke cPanel / GitHub Pages / hosting statis apa pun.
- **Stack:** HTML5 · Tailwind CSS v4 (sudah dikompilasi ke `assets/css/style.css`) · Alpine.js (disimpan lokal di `assets/vendor/`).
- **Tidak bergantung CDN** — font, CSS, dan JS semuanya lokal.

## Struktur Folder

```
index.html                     Halaman utama (profil, struktur organisasi, SOP opsional, kontak + lightbox bagan)
assets/js/data.js              ⭐ SEMUA DATA KONTEN & TOGGLE FITUR — cukup edit berkas ini
assets/js/app.js               Logika (navigasi dinamis, pencarian/filter SOP, modal PDF, zoom bagan)
assets/css/input.css           Sumber Tailwind (hanya untuk pengembang)
assets/css/style.css           CSS hasil kompilasi (yang dipakai situs)
assets/img/                    Logo resmi, favicon, foto pegawai (`pegawai/`), & bagan struktur organisasi
assets/fonts/                  Font Plus Jakarta Sans (lokal)
assets/vendor/alpine.min.js    Alpine.js lokal
berkas-sop/                    Berkas PDF SOP (digunakan saat modul SOP diaktifkan)
tools/generate-assets.mjs      Generator bagan struktur dari `data.js` (`--with-sop` untuk PDF contoh) — tidak perlu diunggah
```

## Menjalankan Secara Lokal

Buka `index.html` langsung di peramban, **atau** (disarankan, agar perilaku sama seperti di hosting):

```bash
npm run serve        # http://localhost:5173
```

## Panduan Pembaruan Data

Semua perubahan konten dilakukan di **`assets/js/data.js`** — tidak perlu menyentuh HTML.

### 1. Mengaktifkan / Menonaktifkan Modul SOP
Saat dokumen SOP masih disusun, modul SOP disembunyikan sementara melalui objek `fitur` di `assets/js/data.js`:
```js
fitur: {
  tampilkanSop: false, // ubah menjadi true jika dokumen SOP resmi sudah siap
}
```
Mengubah nilainya menjadi `true` otomatis memunculkan menu navigasi **Dokumen SOP**, tombol pintasan di beranda, seksi direktori SOP, serta pratinjau PDF tanpa perlu mengubah `index.html`.

### 2. Mengganti Struktur Organisasi
1. **Cara cepat (gambar jadi):** Simpan gambar bagan baru (`.png` / `.jpg` / `.webp`, disarankan lebar ≥ 2000 px agar terbaca saat di-zoom) ke `assets/img/`, lalu arahkan `strukturOrganisasi.urlGambarBagan` di `assets/js/data.js`.
2. **Cara terstruktur (generate otomatis):** Perbarui data `strukturOrganisasi.bagan` di `assets/js/data.js` (Kepala Balai, daftar unit kerja, nama, NIP, dan foto di `assets/img/pegawai/`), lalu jalankan `npm run assets` (butuh Microsoft Edge atau Google Chrome).

### 3. Menambah / Mengubah SOP
1. Simpan PDF ke folder `berkas-sop/`, mis. `berkas-sop/sop-06-wajib-lapor.pdf`.
2. Tambahkan satu objek pada array `daftarSop`:
   ```js
   {
     id: "sop-06",                                 // unik
     nomorSop: "SOP/BPKD1/NK/006/2026",
     judul: "Prosedur Wajib Lapor Ketenagakerjaan di Perusahaan",
     kategori: "Norma Kerja",                      // harus sama dengan salah satu isi `kategoriSop`
     tanggalEfektif: "01 April 2026",
     ukuranBerkas: "380 KB",
     deskripsi: "Ringkasan singkat isi SOP.",
     urlPdf: "berkas-sop/sop-06-wajib-lapor.pdf",
   },
   ```
3. Kategori baru? Tambahkan namanya ke array `kategoriSop` (tombol filter akan muncul otomatis). Warna lencana kategori baru dapat ditambahkan di `KATEGORI_STYLE` dalam `assets/js/app.js`.

### 4. Mengubah Profil & Logo
Edit teks langsung pada objek `instansi` (nama, logo, tagline, tentang, visi, misi, tugas pokok, fungsi, wilayah kerja, kontak, jam layanan).

> Perubahan pada `data.js` **tidak memerlukan build ulang**. Build CSS hanya diperlukan jika Anda menambah kelas Tailwind baru di `index.html` / `app.js`:
> ```bash
> npm install
> npm run build:css     # atau: npm run dev:css (mode pantau)
> ```

## Catatan

- **Pratinjau PDF** memakai `<iframe>`. Pada peramban seluler yang tidak memiliki penampil PDF bawaan (mis. Chrome Android, Safari iOS), modal otomatis menampilkan tombol **Buka Dokumen** dan **Unduh PDF** sebagai gantinya.
- **Unduh** memakai atribut `download`, yang hanya berlaku untuk berkas di domain yang sama — simpan PDF & bagan di dalam folder proyek, bukan di URL eksternal.
- **Sumber data:**
  - Logo resmi `WASNAKER I BANJARMASIN` dan data **Struktur Organisasi Tahun 2026** (jabatan, nama pejabat/pegawai, NIP, serta foto yang tersedia) bersumber dari dokumen internal balai (`Struktur Organisasi BALAI I 2026.docx`).
  - Nama induk instansi, kedudukan (Banjarmasin), wilayah kerja (Kota Banjarmasin & Kab. Barito Kuala), dan tupoksi disusun dari informasi publik Disnakertrans Provinsi Kalimantan Selatan.
  - Alamat rinci kantor, nomor telepon, email, jam layanan spesifik, serta contoh dokumen SOP di `berkas-sop/` masih berupa data awal (*placeholder*) yang perlu dilengkapi oleh instansi.
- `npm run assets` membuat ulang `assets/img/struktur-organisasi.png` dari data di `data.js` (butuh Edge/Chrome). Tambahkan `--with-sop` (`node tools/generate-assets.mjs --with-sop`) jika ingin sekaligus membuat ulang PDF contoh di `berkas-sop/`. Jangan jalankan perintah ini apabila Anda sudah mengganti `struktur-organisasi.png` secara manual.
