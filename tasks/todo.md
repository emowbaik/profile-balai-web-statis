# Rencana Implementasi — Portal BPKD-WIL 1 (Web Statis)

Sumber: PRD v1.0. Stack: **HTML5 + Tailwind CSS (dikompilasi) + Alpine.js (vendor lokal)**.
Target: bisa dibuka langsung di cPanel / GitHub Pages tanpa server khusus & tanpa build saat hosting.

## Struktur Berkas
```
index.html                    # satu halaman, 4 section + 2 modal
assets/js/data.js             # SATU-SATUNYA tempat edit data (instansi, strukturOrganisasi, daftarSop)
assets/js/app.js              # logika Alpine: filter SOP, modal PDF, lightbox zoom/pan
assets/css/input.css          # sumber Tailwind
assets/css/style.css          # hasil kompilasi (di-commit, siap hosting)
assets/vendor/alpine.min.js   # Alpine lokal (tidak bergantung CDN)
assets/fonts/*.woff2          # Font Plus Jakarta Sans lokal
assets/img/logo.png                   # logo resmi BINWASNAKER / WASNAKER I BANJARMASIN
assets/img/logo-emblem.png            # varian lambang perisai tanpa teks
assets/img/favicon.png                # ikon peramban (128x128)
assets/img/pegawai/*.jpg              # 9 foto pejabat/pegawai (7 dari dokumen struktur 2026 + Arie Setiawan, S.Kom + Rahma Dewi, S.ST., M.Kes)
assets/img/struktur-organisasi.png    # bagan struktur organisasi 2026 resolusi tinggi (2400x1650)
berkas-sop/*.pdf                      # 5 PDF SOP contoh lokal (aktif saat fitur.tampilkanSop = true)
tools/generate-assets.mjs             # generator bagan struktur dari data.js (+ --with-sop untuk PDF contoh)
README.md                     # panduan pembaruan data (PRD §7)
package.json                  # skrip dev (`build:css`, `dev:css`, `assets`, `serve`)
```

## Checklist
- [x] 1. Scaffold proyek + Tailwind (npm dev) + vendor Alpine
- [x] 2. `data.js` — data PRD §5 diperkaya hasil riset (lihat catatan data)
- [x] 3. Header sticky + nav smooth-scroll + menu mobile + penanda section aktif
- [x] 4. Modul 1: Hero (CTA ke SOP), Tentang & Wilayah Kerja, Visi/Misi (kartu berdampingan), Tupoksi
- [x] 5. Modul 2: Bagan utuh + lightbox (zoom tombol/scroll/pinch, geser/pan, reset, Esc) + tombol unduh
- [x] 6. Modul 3: pencarian instan (judul/nomor/deskripsi) + filter kategori + kartu/tabel SOP + empty state
- [x] 7. Modal Pratinjau PDF (`<iframe>`), tombol X / buka tab baru / unduh; fallback untuk HP yang tidak bisa render PDF inline
- [x] 8. Modul 4: Kontak, jam layanan, wilayah, footer
- [x] 9. Generate aset dummy: bagan PNG (render HTML→PNG via Edge headless), 5 PDF SOP (HTML→PDF)
- [x] 10. README panduan pembaruan data
- [x] 11. Verifikasi di browser (desktop + mobile 375px): nav, filter, modal PDF, lightbox, unduh, konsol bebas error, aksesibilitas dasar (fokus, Esc, aria)

## Checklist Pembaruan v1.1 (Logo Resmi, Struktur 2026, & Nonaktif Sementara SOP)
- [x] 12. Tambahkan *feature flag* `fitur.tampilkanSop: false` di `data.js`, sembunyikan sementara nav/CTA/seksi/modal SOP serta panel statistik/aksi cepat terkait tanpa menghapus kode SOP agar mudah diaktifkan kembali
- [x] 13. Proses dan pasang logo resmi (`logo.png`, `logo-emblem.png`, `favicon.png`), hapus `logo.svg` dummy, serta sesuaikan kontras wadah logo di *footer* gelap
- [x] 14. Ekstrak susunan Struktur Organisasi BALAI I Tahun 2026 (1 Kepala Balai, 3 kepala subbagian/seksi, 11 pelaksana/fungsional — total 15 personel beserta NIP & 7 foto) ke `data.js` dan perbarui `tools/generate-assets.mjs` untuk merender `struktur-organisasi.png` (`2400×1650`)
- [x] 15. Kompilasi ulang Tailwind CSS (`npm run build:css`), generate bagan (`npm run assets`), dan perbarui `README.md`
- [x] 16. Verifikasi ulang di browser Headless Edge (desktop `1440×900` & mobile `375×812`) serta inspeksi visual *screenshot*

## Checklist Pembaruan v1.2 (Bingkai Foto Resmi / Twibbon pada Bagan Struktur Organisasi)
- [x] 17. Tambahkan bingkai foto resmi (*twibbon* navy + garis tepi emas) dengan pita bawah terpadu `(Logo) BPKD-WIL 1` (emblem `logo-emblem.png` berdampingan dengan teks `BPKD-WIL 1`, tanpa logo menimpa foto) pada seluruh 15 kartu personel di `tools/generate-assets.mjs`
- [x] 18. Perkuat penulisan hasil *screenshot* via berkas sementara `.tmp/bagan.png` serta pembersihan `.tmp` dengan retry di `tools/generate-assets.mjs`
- [x] 19. Generate ulang `assets/img/struktur-organisasi.png` (`375 KB`, `2400×1650`) menggunakan `npm run assets`
- [x] 20. Inspeksi visual `assets/img/struktur-organisasi.png` untuk memastikan 15 bingkai tampil seragam, logo & teks berada dalam satu pita bawah bingkai, tanpa terpotong atau menutupi foto

## Checklist Pembaruan v1.3 (Penambahan Foto Arie Setiawan, S.Kom)
- [x] 21. Proses foto unggahan `ARIE SETIAWAN, S.Kom` dengan latar belakang biru pas foto seragam ASN dan simpan ke `assets/img/pegawai/arie-setiawan.jpg` (`340×375`)
- [x] 22. Tautkan `assets/img/pegawai/arie-setiawan.jpg` pada entri `ARIE SETIAWAN, S.Kom` di `assets/js/data.js` (kini 8 foto pegawai terpasang)
- [x] 23. Generate ulang `assets/img/struktur-organisasi.png` (`391 KB`, `2400×1650`) dan verifikasi visual tampilan foto di bingkai bagan

## Checklist Pembaruan v1.4 (Penambahan Foto Rahma Dewi, S.ST., M.Kes)
- [x] 24. Proses foto unggahan `RAHMA DEWI, S.ST., M.Kes` dengan segmentasi model dinding polinomial + Lab/GrabCut (menjaga jilbab krem utuh, menghapus bayangan dinding & watermark bawah), latar belakang biru pas foto ASN, dan simpan ke `assets/img/pegawai/rahma-dewi.jpg` (`340×375`)
- [x] 25. Tautkan `assets/img/pegawai/rahma-dewi.jpg` pada entri `RAHMA DEWI, S.ST., M.Kes` di `assets/js/data.js` (kini 9 foto pegawai terpasang)
- [x] 26. Generate ulang `assets/img/struktur-organisasi.png` (`404 KB`, `2400×1650`) dan verifikasi visual tampilan foto di bingkai bagan

## Checklist Pembaruan v1.5 (Penghapusan Tombol Layar Penuh & Unduh Bagan)
- [x] 27. Hapus tombol `Layar Penuh` dan `Unduh Bagan` di bawah bagan struktur serta ikon `Unduh bagan` pada toolbar lightbox di `index.html` (interaksi klik gambar untuk memperbesar & kontrol zoom/tutup lightbox tetap dipertahankan)
- [x] 28. Kompilasi ulang Tailwind CSS (`npm run build:css`) dan verifikasi markup `index.html`

## Catatan Data
- Induk: Disnakertrans Provinsi Kalimantan Selatan (UPTD Balai Pengawasan Ketenagakerjaan Daerah Wilayah I, berkedudukan di Banjarmasin).
- Wilayah kerja: **Kota Banjarmasin** dan **Kabupaten Barito Kuala**.
- Dasar hukum pembentukan UPTD: Pergub Kalsel tentang Pembentukan, Organisasi, dan Tata Kerja UPTD pada Disnakertrans Prov. Kalsel.
- Tupoksi: pembinaan, pemeriksaan, pengujian, penyidikan; norma kerja, norma K3, perlindungan pekerja perempuan & anak, penegakan hukum.
- Logo resmi & data **Struktur Organisasi 2026** (beserta nama, NIP sesuai sumber dokumen, jabatan, dan 7 foto) berasal dari lampiran pengguna (`Struktur Organisasi BALAI I 2026.docx`).
- Alamat rinci, telepon, email, serta 5 contoh PDF SOP **tetap dummy** dan bagian SOP disembunyikan sementara sampai dokumen resmi selesai dibuat.

## Review
- **Arsitektur Tanpa Database & Tanpa CDN**: Seluruh aset (`style.css`, `alpine.min.js`, font `Plus Jakarta Sans`, logo SVG, gambar bagan `2400×1500` PNG, dan 5 berkas PDF SOP) disimpan secara lokal sehingga portal dapat langsung diunggah ke *hosting* cPanel atau GitHub Pages dan berjalan cepat tanpa ketergantungan eksternal.
- **Pemisahan Data & Tampilan**: Seluruh konten portal dikelola terpusat di `assets/js/data.js` (`window.SITE_DATA`). Pembaruan profil, penggantian bagan, maupun penambahan SOP tidak memerlukan kompilasi ulang.
- **Verifikasi End-to-End v1.1 (Headless Edge)**:
  - **CSS & Aset**: `npm run build:css` berhasil (`Done in 303ms`); `npm run assets` merender `assets/img/struktur-organisasi.png` (`362 KB`, `2400×1650`) bebas watermark dummy dengan logo resmi dan seluruh 15 personel tahun 2026.
  - **Modul SOP Nonaktif Sementara**: Dengan `fitur.tampilkanSop = false`, `#sop` dan modal PDF tidak dirender di DOM (`sopSectionExists: false`, `pdfModalExists: false`), tautan nav menjadi 3 item (`Beranda & Profil`, `Struktur Organisasi`, `Kontak & Wilayah`), statistik hero menampilkan `15 Personel`, dan tombol aksi cepat layanan mengarah ke `#tupoksi` / `#kontak`. Untuk mengaktifkan kembali cukup ubah `fitur.tampilkanSop: true` di `assets/js/data.js`.
  - **Browser Check (`1440×900` & `375×812`)**: Seluruh 15 asersi lolos (`consoleErrors: []`, `pageErrors: []`, `failedNetworkCount: 0`, `non200Requests: []`, `horizontalOverflow: false` desktop & mobile), logo header & footer terpasang bersih, latar `#kontak` bergantian mulus menjadi `bg-slate-50` dengan kartu `bg-white`, dan lightbox zoom (`100%` → `156%`) + `Escape` berjalan normal.
- **Pembaruan v1.2 (Bingkai Foto Resmi pada Bagan Struktur)**: `npm run assets` menghasilkan `assets/img/struktur-organisasi.png` (`375 KB`, `384000` byte) dengan bingkai terpadu yang menempatkan emblem `BINWASNAKER` dan label `BPKD-WIL 1` berdampingan pada pita emas di bagian bawah bingkai (terpisah dari foto) untuk seluruh 15 kartu personel (7 foto + 8 *placeholder*); inspeksi visual memastikan wajah, logo, teks, dan tata letak bagan rapi tanpa *overflow*.
- **Pembaruan v1.3 (Foto Arie Setiawan, S.Kom)**: Foto `assets/img/pegawai/arie-setiawan.jpg` (`340×375`) diproses dengan latar biru studio tanpa *halo* putih, ditautkan di `assets/js/data.js`, dan dirender ulang ke `assets/img/struktur-organisasi.png` (`391 KB`, `399911` byte) — total 8 foto pegawai dan 7 *placeholder* terverifikasi secara visual.
- **Pembaruan v1.4 (Foto Rahma Dewi, S.ST., M.Kes)**: Foto `assets/img/pegawai/rahma-dewi.jpg` (`340×375`) diproses menggunakan model dinding 2D + `Lab` + `GrabCut` sehingga jilbab krem utuh tanpa bayangan dinding/watermark dan menyatu dengan latar biru studio ASN, ditautkan di `assets/js/data.js`, dan dirender ulang ke `assets/img/struktur-organisasi.png` (`404 KB`, `413815` byte) — total 9 foto pegawai dan 6 *placeholder* terverifikasi secara visual.
- **Pembaruan v1.5 (Penghapusan Tombol Layar Penuh & Unduh Bagan)**: Tombol `Layar Penuh`, `Unduh Bagan`, dan ikon `Unduh bagan` di toolbar *lightbox* dihapus dari `index.html`; fitur klik gambar bagan untuk memperbesar serta kontrol zoom/tutup *lightbox* tetap aktif, dan `npm run build:css` berjalan bersih.
