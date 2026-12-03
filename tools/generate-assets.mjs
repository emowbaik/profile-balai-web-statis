/**
 * Generator aset visual untuk Portal BPKD-WIL 1.
 *   - assets/img/struktur-organisasi.png  (bagan resmi 2026 2400×1650, render HTML -> PNG)
 *   - berkas-sop/*.pdf                    (opsional: sertakan flag `--with-sop` untuk membuat PDF contoh)
 *
 * Jalankan: `npm run assets` (membutuhkan Microsoft Edge atau Google Chrome).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, statSync, readFileSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import vm from "node:vm";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TMP = join(ROOT, ".tmp");
mkdirSync(TMP, { recursive: true });

// --- Baca data situs agar isi aset konsisten dengan data.js -------------------
const ctx = { window: {} };
vm.runInNewContext(readFileSync(join(ROOT, "assets/js/data.js"), "utf8"), ctx);
const { instansi, strukturOrganisasi: so, daftarSop } = ctx.window.SITE_DATA;

const BROWSERS = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const BROWSER = BROWSERS.find((p) => existsSync(p));
if (!BROWSER) throw new Error("Edge/Chrome tidak ditemukan. Set BROWSER_PATH.");

const run = (args) =>
  execFileSync(
    BROWSER,
    ["--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars", `--user-data-dir=${join(TMP, "profile")}`, ...args],
    { stdio: "ignore" }
  );

const fontUrl = pathToFileURL(join(ROOT, "assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2")).href;
const toDataUri = (relPath) => {
  const abs = join(ROOT, relPath);
  const ext = relPath.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${ext};base64,${readFileSync(abs).toString("base64")}`;
};

const logoDataUri = toDataUri(instansi.logo);
const emblemDataUri = toDataUri("assets/img/logo-emblem.png");
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const BASE_CSS = `
  @font-face { font-family: PJS; src: url("${fontUrl}") format("woff2"); font-weight: 200 800; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: PJS, "Segoe UI", Arial, sans-serif; color: #0f2444; }
`;

const AVATAR_SVG = `<svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="76" fill="#e2ebf7"/>
  <circle cx="32" cy="27" r="12.5" fill="#9fb6d8"/>
  <path d="M11 72c1.5-13.5 9.8-21 21-21s19.5 7.5 21 21" fill="#9fb6d8"/>
</svg>`;

// =============================================================== BAGAN PNG
function buildBagan() {
  const W = 2400;
  const H = 1650;
  const bagan = so.bagan;
  const units = bagan.unitKerja;

  const colWidth = 680;
  const colXs = [110, 860, 1610];
  const headTop = 240;
  const headW = 720;
  const headH = 148;
  const unitTop = 472;
  const unitH = 148;
  const staffStartTop = 668;
  const staffH = 146;
  const staffPitch = 172;
  const spineOffset = 36;
  const staffIndent = 86;

  const totalPersonel = 1 + units.reduce((acc, u) => acc + 1 + u.anggota.length, 0);

  const cardHtml = (person, x, y, w, h, variant = "staff") => {
    const avatar = person.foto
      ? `<img src="${toDataUri(person.foto)}" alt="${esc(person.nama)}" />`
      : AVATAR_SVG;
    return `
      <div class="card ${variant}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
        <div class="avatar">
          <div class="photo">${avatar}</div>
          <div class="frame-bar">
            <img class="frame-logo" src="${emblemDataUri}" alt="" />
            <span class="frame-text">${esc(instansi.singkatan)}</span>
          </div>
        </div>
        <div class="meta">
          <div class="role">${esc(person.jabatan)}</div>
          <div class="nama">${esc(person.nama)}</div>
          <div class="nip">NIP. ${esc(person.nip)}</div>
        </div>
      </div>`;
  };

  // Kumpulan garis konektor SVG
  const paths = [];
  const headBottom = headTop + headH; // 388
  const trunkY = 432;
  const colCenters = colXs.map((cx) => cx + colWidth / 2); // [450, 1200, 1950]

  // Garis dari Kepala Balai ke 3 Kepala Seksi/Sub Bagian
  paths.push(`<path d="M1200 ${headBottom} V${trunkY} M${colCenters[0]} ${trunkY} H${colCenters[2]}" />`);
  colCenters.forEach((cc) => {
    paths.push(`<path d="M${cc} ${trunkY} V${unitTop}" />`);
  });

  // Garis tulang samping dari tiap Kepala Unit ke daftar anggotanya
  const unitBottom = unitTop + unitH; // 620
  const cards = [cardHtml(bagan.kepalaBalai, (W - headW) / 2, headTop, headW, headH, "kepala")];

  units.forEach((u, ui) => {
    const cx = colXs[ui];
    cards.push(cardHtml(u.kepala, cx, unitTop, colWidth, unitH, "unit"));

    if (u.anggota.length > 0) {
      const spineX = cx + spineOffset;
      const staffX = cx + staffIndent;
      const staffW = colWidth - staffIndent;
      const lastCenterY = staffStartTop + (u.anggota.length - 1) * staffPitch + staffH / 2;

      paths.push(`<path d="M${spineX} ${unitBottom} V${lastCenterY}" />`);
      u.anggota.forEach((p, pi) => {
        const py = staffStartTop + pi * staffPitch;
        const midY = py + staffH / 2;
        paths.push(`<path d="M${spineX} ${midY} H${staffX}" />`);
        cards.push(cardHtml(p, staffX, py, staffW, staffH, "staff"));
      });
    }
  });

  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
    html,body { width:${W}px; height:${H}px; overflow:hidden; background:#fff; }
    .page { position:relative; width:${W}px; height:${H}px; background:
      linear-gradient(#f3f6fb 1px, transparent 1px) 0 0/40px 40px,
      linear-gradient(90deg, #f3f6fb 1px, transparent 1px) 0 0/40px 40px, #ffffff; }
    header { position:absolute; inset:0 0 auto 0; height:195px; padding:0 72px; display:flex; align-items:center; gap:30px;
      background:#0f2444; color:#fff; border-bottom:8px solid #fbbf24; }
    .logo-wrap { width:136px; height:136px; border-radius:20px; background:#fff; padding:10px; display:grid; place-items:center; flex:none;
      box-shadow:0 6px 20px rgba(0,0,0,.22); }
    .logo-wrap img { width:100%; height:100%; object-fit:contain; }
    header h1 { font-size:46px; font-weight:800; letter-spacing:.6px; }
    header p { font-size:23px; color:#d6e3f4; margin-top:4px; font-weight:600; }
    header .sub2 { font-size:19px; color:#9db8dd; font-weight:500; margin-top:3px; }
    header .badge-info { margin-left:auto; text-align:right; display:flex; flex-direction:column; gap:8px; align-items:flex-end; }
    header .pill-year { background:#fbbf24; color:#09162b; font-size:22px; font-weight:800; padding:7px 20px; border-radius:999px; letter-spacing:.5px; }
    header .pill-count { font-size:19px; color:#d6e3f4; font-weight:600; }
    svg.lines { position:absolute; inset:0; }
    svg.lines path { stroke:#2c528c; stroke-width:4.5; fill:none; stroke-linecap:round; stroke-linejoin:round; }

    .card { position:absolute; display:flex; align-items:center; gap:18px; background:#fff; border:2.5px solid #1b3c70;
      border-radius:18px; padding:10px 20px; box-shadow:0 7px 0 #d6e3f4; }
    .card .avatar { display:flex; flex-direction:column; width:108px; height:124px; flex:none; border-radius:11px; overflow:hidden;
      background:#0f2444; border:2px solid #fbbf24; box-shadow:0 0 0 1.5px #1b3c70, 0 3px 8px rgba(15,36,68,.22); }
    .card .avatar .photo { flex:1; min-height:0; width:100%; overflow:hidden; background:#e2ebf7; }
    .card .avatar .photo img, .card .avatar .photo svg { width:100%; height:100%; object-fit:cover; object-position:top center; display:block; }
    .card .avatar .frame-bar { flex:none; height:24px; padding:0 5px; display:flex; align-items:center; justify-content:center; gap:4px;
      background:#fbbf24; border-top:1.5px solid #0f2444; }
    .card .avatar .frame-logo { width:16px; height:18px; object-fit:contain; flex:none; display:block; }
    .card .avatar .frame-text { font-size:10.5px; font-weight:800; letter-spacing:.35px; color:#09162b; line-height:1; white-space:nowrap; }
    .card .meta { min-width:0; flex:1; }
    .card .role { display:inline-block; font-size:15.5px; font-weight:800; text-transform:uppercase; letter-spacing:.45px;
      color:#1b3c70; background:#eef4fb; padding:4px 11px; border-radius:8px; margin-bottom:7px; }
    .card .nama { font-size:21px; font-weight:800; color:#0f2444; line-height:1.2; }
    .card .nip { font-size:17px; font-weight:600; color:#475569; margin-top:5px; letter-spacing:.2px; }

    .card.kepala { background:#0f2444; border-color:#0f2444; box-shadow:0 9px 0 #fbbf24; padding:10px 24px; }
    .card.kepala .avatar { width:110px; height:126px; box-shadow:0 3px 10px rgba(0,0,0,.3); }
    .card.kepala .role { background:#fbbf24; color:#09162b; font-size:16px; }
    .card.kepala .nama { color:#ffffff; font-size:24px; }
    .card.kepala .nip { color:#adc6e8; font-size:18px; }

    .card.unit { background:#1b3c70; border-color:#15305a; box-shadow:0 8px 0 #9bb8e2; }
    .card.unit .avatar { box-shadow:0 3px 8px rgba(9,22,43,.28); }
    .card.unit .role { background:rgba(251,191,36,.18); color:#fde68a; font-size:15px; }
    .card.unit .nama { color:#ffffff; font-size:21.5px; }
    .card.unit .nip { color:#c9daf0; }

    footer { position:absolute; left:72px; right:72px; bottom:36px; display:flex; justify-content:space-between; align-items:center;
      border-top:2px solid #e2e8f0; padding-top:16px; font-size:18px; color:#475569; font-weight:500; }
    .legend { display:flex; align-items:center; gap:28px; }
    .legend span { display:inline-flex; align-items:center; gap:10px; }
    .legend i { display:inline-block; width:18px; height:18px; border-radius:5px; }
  </style></head><body><div class="page">
    <header>
      <div class="logo-wrap"><img src="${logoDataUri}" alt="Logo" /></div>
      <div>
        <h1>BAGAN STRUKTUR ORGANISASI</h1>
        <p>${esc(so.subjudulBagan || instansi.namaResmi)}</p>
        <p class="sub2">${esc(instansi.indukInstansi)}</p>
      </div>
      <div class="badge-info">
        <span class="pill-year">TAHUN ${esc(so.tahun)}</span>
        <span class="pill-count">Total Personel: ${totalPersonel} Pegawai</span>
      </div>
    </header>
    <svg class="lines" viewBox="0 0 ${W} ${H}">${paths.join("")}</svg>
    ${cards.join("")}
    <footer>
      <div class="legend">
        <span><i style="background:#0f2444;border:2px solid #fbbf24"></i> Kepala Balai</span>
        <span><i style="background:#1b3c70"></i> Kepala Sub Bagian / Kepala Seksi</span>
        <span><i style="background:#fff;border:2px solid #1b3c70"></i> Pelaksana &amp; Jabatan Fungsional</span>
      </div>
      <div>${esc(instansi.namaResmi)} (${esc(instansi.singkatan)}) · Kedudukan: ${esc(instansi.kedudukan)}</div>
    </footer>
  </div></body></html>`;

  const src = join(TMP, "bagan.html");
  writeFileSync(src, html);
  const tmpOut = join(TMP, "bagan.png");
  const out = join(ROOT, so.urlGambarBagan);
  run([`--window-size=${W},${H}`, "--virtual-time-budget=4000", `--screenshot=${tmpOut}`, pathToFileURL(src).href]);
  if (!existsSync(tmpOut)) throw new Error(`Gagal merender ${so.urlGambarBagan}`);
  writeFileSync(out, readFileSync(tmpOut));
  console.log(`✔ ${so.urlGambarBagan} (${(statSync(out).size / 1024).toFixed(0)} KB)`);
}

// ================================================================ SOP PDF (Opsional)
const DASAR_UMUM = [
  "Undang-Undang Nomor 3 Tahun 1951 tentang Pernyataan Berlakunya Undang-Undang Pengawasan Perburuhan Tahun 1948;",
  "Undang-Undang Nomor 13 Tahun 2003 tentang Ketenagakerjaan sebagaimana telah diubah dengan Undang-Undang Nomor 6 Tahun 2023;",
  "Peraturan Menteri Ketenagakerjaan Nomor 33 Tahun 2016 tentang Tata Cara Pengawasan Ketenagakerjaan beserta perubahannya;",
  "Peraturan Menteri PAN-RB Nomor 35 Tahun 2012 tentang Pedoman Penyusunan SOP Administrasi Pemerintahan.",
];

const SOP_DETAIL = {
  "sop-01": {
    dasar: [],
    langkah: [
      ["Menerima pengaduan (langsung, surat, atau email) dan memeriksa kelengkapan berkas pengadu.", "Petugas Layanan Pengaduan", "1 hari", "Formulir pengaduan"],
      ["Mencatat pengaduan pada buku register dan memberikan tanda terima kepada pengadu.", "Subbagian Tata Usaha", "1 hari", "Nomor registrasi"],
      ["Menelaah pengaduan dan memberikan disposisi penanganan.", "Kepala Balai", "1 hari", "Lembar disposisi"],
      ["Menerbitkan surat tugas Pengawas Ketenagakerjaan.", "Kasubbag TU / Kepala Balai", "1 hari", "Surat tugas"],
      ["Memanggil pihak perusahaan untuk klarifikasi dan/atau pemeriksaan ke tempat kerja.", "Pengawas Ketenagakerjaan", "7 hari", "Berita acara klarifikasi"],
      ["Menyusun laporan hasil pemeriksaan beserta rekomendasi tindak lanjut.", "Pengawas Ketenagakerjaan", "3 hari", "Laporan hasil pemeriksaan"],
      ["Menyampaikan informasi hasil penanganan kepada pengadu.", "Seksi Pengawasan Norma Kerja", "2 hari", "Surat jawaban"],
    ],
  },
  "sop-02": {
    dasar: ["Undang-Undang Nomor 1 Tahun 1970 tentang Keselamatan Kerja;", "Peraturan Menteri Ketenagakerjaan terkait K3 pesawat uap, bejana tekanan, pesawat angkat & angkut, serta listrik."],
    langkah: [
      ["Menerima permohonan riksa uji beserta dokumen teknis obyek K3 dari perusahaan.", "Petugas Layanan", "1 hari", "Berkas permohonan"],
      ["Memverifikasi kelengkapan dokumen dan kesesuaian obyek K3.", "Seksi Pengawasan Norma K3", "2 hari", "Hasil verifikasi"],
      ["Menetapkan jadwal dan menerbitkan surat tugas Pengawas Spesialis K3.", "Kepala Balai", "1 hari", "Surat tugas"],
      ["Melaksanakan pemeriksaan dan pengujian obyek K3 di lokasi.", "Pengawas Spesialis K3", "1–3 hari", "Data hasil riksa uji"],
      ["Menyusun laporan dan evaluasi teknis hasil riksa uji.", "Pengawas Spesialis K3", "3 hari", "Laporan riksa uji"],
      ["Menerbitkan Surat Keterangan Memenuhi Persyaratan K3 atau nota perbaikan.", "Kepala Balai", "2 hari", "Surat keterangan layak pakai"],
      ["Menyerahkan dokumen kepada pemohon dan mengarsipkan berkas.", "Subbagian Tata Usaha", "1 hari", "Tanda terima"],
    ],
  },
  "sop-03": {
    dasar: ["Undang-Undang Nomor 1 Tahun 1970 tentang Keselamatan Kerja;", "Peraturan Menteri Tenaga Kerja Nomor PER.03/MEN/1998 tentang Tata Cara Pelaporan dan Pemeriksaan Kecelakaan."],
    langkah: [
      ["Perusahaan melaporkan kecelakaan kerja/PAK menggunakan formulir laporan resmi.", "Pengusaha / Pengurus", "maks. 2×24 jam", "Laporan kecelakaan"],
      ["Menerima, memeriksa, dan mencatat laporan pada register kecelakaan.", "Petugas Layanan", "1 hari", "Register kecelakaan"],
      ["Menugaskan Pengawas Ketenagakerjaan untuk pemeriksaan lapangan.", "Kepala Balai", "1 hari", "Surat tugas"],
      ["Melakukan investigasi di lokasi: olah tempat kejadian, wawancara saksi, dan pengumpulan bukti.", "Pengawas K3", "3 hari", "Berita acara pemeriksaan"],
      ["Menganalisis penyebab kecelakaan/PAK dan menyusun rekomendasi pencegahan.", "Pengawas K3", "3 hari", "Laporan analisis"],
      ["Menerbitkan nota pemeriksaan/rekomendasi perbaikan dan memantau pelaksanaannya.", "Kepala Balai", "2 hari", "Nota pemeriksaan"],
      ["Melaporkan hasil kepada Kepala Dinas dan mengarsipkan berkas.", "Subbagian Tata Usaha", "1 hari", "Laporan berkala"],
    ],
  },
  "sop-04": {
    dasar: ["Peraturan Gubernur tentang Tata Naskah Dinas di Lingkungan Pemerintah Provinsi."],
    langkah: [
      ["Menerima surat masuk, memeriksa kelengkapan, dan mencatat pada agenda surat.", "Pengadministrasi Umum", "30 menit", "Agenda surat masuk"],
      ["Meneruskan surat kepada Kepala Subbagian Tata Usaha.", "Pengadministrasi Umum", "1 jam", "Lembar kendali"],
      ["Memberikan disposisi secara elektronik atau manual.", "Kepala Balai", "1 hari", "Lembar disposisi"],
      ["Mendistribusikan surat kepada seksi/pejabat fungsional terkait.", "Pengadministrasi Umum", "1 jam", "Tanda terima distribusi"],
      ["Menyusun konsep surat keluar atau surat tugas pengawasan.", "Seksi / Pejabat Fungsional", "1 hari", "Konsep surat"],
      ["Melakukan paraf koordinasi dan penandatanganan naskah dinas.", "Kasubbag TU / Kepala Balai", "1 hari", "Naskah ditandatangani"],
      ["Memberi nomor, legalisasi (cap dinas), dan mengirimkan surat.", "Pengadministrasi Umum", "1 jam", "Surat keluar"],
      ["Mengarsipkan salinan surat sesuai klasifikasi arsip.", "Arsiparis", "30 menit", "Arsip dinamis"],
    ],
  },
  "sop-05": {
    dasar: ["Peraturan Pemerintah terkait sanksi administratif ketenagakerjaan."],
    langkah: [
      ["Menginventarisasi temuan ketidakpatuhan berdasarkan laporan hasil pemeriksaan.", "Pengawas Ketenagakerjaan", "1 hari", "Daftar temuan"],
      ["Menyusun konsep Nota Pemeriksaan I beserta batas waktu pemenuhan.", "Pengawas Ketenagakerjaan", "2 hari", "Konsep Nota I"],
      ["Menelaah dan menyetujui konsep nota pemeriksaan.", "Kepala Seksi / Kepala Balai", "1 hari", "Nota I disetujui"],
      ["Menyampaikan Nota Pemeriksaan I kepada pengusaha.", "Subbagian Tata Usaha", "1 hari", "Tanda terima nota"],
      ["Melakukan pemeriksaan ulang setelah batas waktu pemenuhan berakhir.", "Pengawas Ketenagakerjaan", "sesuai batas waktu", "Berita acara pemeriksaan ulang"],
      ["Menerbitkan Nota Pemeriksaan II apabila Nota I belum dipenuhi.", "Kepala Balai", "2 hari", "Nota Pemeriksaan II"],
      ["Meneruskan ke proses sanksi administratif atau penyidikan bila tetap tidak dipatuhi.", "PPNS Ketenagakerjaan", "sesuai ketentuan", "Rekomendasi tindak lanjut"],
    ],
  },
};

function buildSop(sop) {
  const d = SOP_DETAIL[sop.id];
  const dasar = [...DASAR_UMUM, ...d.dasar];
  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(sop.nomorSop)} — ${esc(sop.judul)}</title><style>${BASE_CSS}
    @page { size: A4; margin: 16mm 16mm 18mm; }
    body { font-size: 10.5pt; line-height: 1.5; color:#1e293b; }
    .kop { display:flex; align-items:center; gap:14px; padding-bottom:10px; border-bottom:3px double #0f2444; }
    .kop img { width:64px; height:64px; object-fit:contain; flex:none; }
    .kop .t1 { font-size:10pt; font-weight:600; color:#334155; }
    .kop .t2 { font-size:14pt; font-weight:800; color:#0f2444; }
    .kop .t3 { font-size:8.5pt; color:#64748b; }
    h1 { text-align:center; font-size:15pt; margin:18px 0 2px; letter-spacing:1px; color:#0f2444; }
    h2 { text-align:center; font-size:11.5pt; font-weight:700; margin-bottom:14px; color:#1b3c70; }
    h3 { font-size:10.5pt; margin:16px 0 6px; color:#0f2444; text-transform:uppercase; letter-spacing:.5px; }
    table { width:100%; border-collapse:collapse; }
    td, th { border:1px solid #94a3b8; padding:6px 8px; vertical-align:top; text-align:left; }
    .id td:first-child { width:34%; background:#eef4fb; font-weight:600; }
    .langkah th { background:#0f2444; color:#fff; font-size:9.5pt; }
    .langkah td { font-size:9.5pt; } .langkah td:first-child { text-align:center; width:5%; }
    .langkah tr:nth-child(even) td { background:#f8fafc; }
    ol { padding-left:18px; } li { margin:2px 0; }
    .ket { margin-top:8px; padding:8px 10px; background:#fffbeb; border:1px solid #fcd34d; font-size:9pt; }
    .ttd { margin-top:24px; margin-left:auto; width:46%; text-align:center; }
    .ttd b { display:block; margin-top:58px; text-decoration:underline; }
    .wm { position:fixed; top:42%; left:50%; transform:translate(-50%,-50%) rotate(-28deg); font-size:110pt; font-weight:800;
      color:rgba(15,36,68,.05); letter-spacing:10px; z-index:-1; }
  </style></head><body>
    <div class="wm">DRAFT</div>
    <div class="kop"><img src="${logoDataUri}" alt="Logo" /><div>
      <div class="t1">${esc(instansi.indukInstansi.toUpperCase())}</div>
      <div class="t2">${esc(instansi.namaResmi.toUpperCase())}</div>
      <div class="t3">${esc(instansi.kontak.alamat)} · Telp. ${esc(instansi.kontak.telepon)} · ${esc(instansi.kontak.email)}</div>
    </div></div>
    <h1>STANDAR OPERASIONAL PROSEDUR</h1>
    <h2>${esc(sop.judul)}</h2>
    <table class="id">
      <tr><td>Nomor SOP</td><td>${esc(sop.nomorSop)}</td></tr>
      <tr><td>Kategori / Unit</td><td>${esc(sop.kategori)}</td></tr>
      <tr><td>Tanggal Pembuatan</td><td>10 Januari 2026</td></tr>
      <tr><td>Tanggal Efektif</td><td>${esc(sop.tanggalEfektif)}</td></tr>
      <tr><td>Disahkan oleh</td><td>Kepala ${esc(instansi.namaResmi)}</td></tr>
      <tr><td>Ruang Lingkup</td><td>${esc(sop.deskripsi)}</td></tr>
    </table>
    <h3>Dasar Hukum</h3>
    <ol>${dasar.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
    <h3>Uraian Prosedur</h3>
    <table class="langkah">
      <thead><tr><th>No</th><th>Kegiatan</th><th>Pelaksana</th><th>Waktu</th><th>Output</th></tr></thead>
      <tbody>${d.langkah.map((l, i) => `<tr><td>${i + 1}</td><td>${esc(l[0])}</td><td>${esc(l[1])}</td><td>${esc(l[2])}</td><td>${esc(l[3])}</td></tr>`).join("")}</tbody>
    </table>
    <div class="ket"><b>Catatan:</b> Dokumen ini merupakan <b>contoh/draf</b> untuk keperluan pengembangan portal sebelum SOP resmi diterbitkan.</div>
    <div class="ttd">${esc(instansi.kedudukan)}, ${esc(sop.tanggalEfektif)}<br>Kepala ${esc(instansi.singkatan)},<b>${esc(so.bagan.kepalaBalai.nama)}</b>NIP. ${esc(so.bagan.kepalaBalai.nip)}</div>
  </body></html>`;

  const src = join(TMP, `${sop.id}.html`);
  writeFileSync(src, html);
  const out = join(ROOT, sop.urlPdf);
  run(["--no-pdf-header-footer", "--virtual-time-budget=4000", `--print-to-pdf=${out}`, pathToFileURL(src).href]);
  const kb = Math.max(1, Math.round(statSync(out).size / 1024));
  console.log(`✔ ${sop.urlPdf} (${kb} KB)`);
}

buildBagan();
if (process.argv.includes("--with-sop")) {
  mkdirSync(join(ROOT, "berkas-sop"), { recursive: true });
  daftarSop.forEach(buildSop);
}
try {
  rmSync(TMP, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 });
} catch {
  // Abaikan sisa lock singkat proses browser Windows pada .tmp
}
