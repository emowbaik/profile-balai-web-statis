/**
 * ============================================================================
 *  DATA PORTAL BPKD-WIL 1 — SATU-SATUNYA BERKAS YANG PERLU DIEDIT
 * ============================================================================
 *  Web ini statis: seluruh konten dibaca dari objek `SITE_DATA` di bawah.
 *  Panduan singkat (lihat README.md untuk detail):
 *    1. Fitur SOP           -> ubah `fitur.tampilkanSop` (`false` = sembunyikan sementara).
 *    2. Profil balai        -> ubah teks pada `instansi`.
 *    3. Struktur organisasi -> perbarui `strukturOrganisasi` / ganti gambar di /assets/img/.
 *    4. SOP (bila aktif)    -> simpan PDF di /berkas-sop/, lalu perbarui `daftarSop`.
 *
 *  Keterangan sumber data:
 *    - Nama induk, kedudukan, wilayah kerja, dan tupoksi disusun dari informasi
 *      publik Disnakertrans Provinsi Kalimantan Selatan (perlu verifikasi ulang
 *      oleh instansi sebelum dipublikasikan).
 *    - Struktur organisasi & data pejabat bersumber dari dokumen resmi Tahun 2026.
 *    - Draf daftar SOP masih bersifat contoh (dummy).
 * ============================================================================
 */
window.SITE_DATA = {
  fitur: {
    /**
     * Set ke `false` untuk menyembunyikan/menonaktifkan bagian Dokumen SOP sementara
     * selama dokumen SOP resmi masih dalam penyusunan. Ubah ke `true` saat sudah siap.
     */
    tampilkanSop: false,
  },

  instansi: {
    namaResmi: "Balai Pengawas Ketenagakerjaan Daerah Wilayah 1",
    singkatan: "BPKD-WIL 1",
    indukInstansi: "Dinas Tenaga Kerja dan Transmigrasi Provinsi Kalimantan Selatan",
    kedudukan: "Banjarmasin",
    logo: "assets/img/logo.png",
    tagline:
      "Mewujudkan Lingkungan Kerja yang Patuh Norma, Selamat, Sehat, dan Produktif di Wilayah 1.",
    tentang:
      "Balai Pengawas Ketenagakerjaan Daerah Wilayah 1 merupakan Unit Pelaksana Teknis Daerah (UPTD) pada Dinas Tenaga Kerja dan Transmigrasi Provinsi Kalimantan Selatan yang berkedudukan di Banjarmasin. Balai bertugas melaksanakan kegiatan teknis operasional pengawasan norma kerja, norma Keselamatan dan Kesehatan Kerja (K3), serta penegakan hukum ketenagakerjaan di wilayah kerja regional 1.",
    dasarHukum:
      "Peraturan Gubernur Kalimantan Selatan tentang Pembentukan, Organisasi, dan Tata Kerja UPTD pada Dinas Tenaga Kerja dan Transmigrasi Provinsi Kalimantan Selatan.",
    wilayahKerja: [
      {
        nama: "Kota Banjarmasin",
        jenis: "Kota",
        keterangan: "Pusat perdagangan, jasa, dan industri pengolahan di Provinsi Kalimantan Selatan.",
      },
      {
        nama: "Kabupaten Barito Kuala",
        jenis: "Kabupaten",
        keterangan: "Kawasan perkebunan, pertanian, dan industri berbasis sumber daya alam.",
      },
    ],
    visi:
      "Terwujudnya kepatuhan hukum ketenagakerjaan dan budaya Keselamatan serta Kesehatan Kerja (K3) yang berkeadilan dan transparan.",
    misi: [
      "Meningkatkan pembinaan dan pengawasan pelaksanaan norma kerja di perusahaan.",
      "Memperkuat pengawasan penerapan standar Keselamatan dan Kesehatan Kerja (K3).",
      "Menyelenggarakan pelayanan pengaduan ketenagakerjaan yang cepat, transparan, dan akuntabel.",
      "Mengoptimalkan tata kelola administrasi balai berbasis standar operasional prosedur yang terukur.",
    ],
    tugasPokok:
      "Melaksanakan kegiatan teknis operasional Dinas Tenaga Kerja dan Transmigrasi di bidang pengawasan norma kerja, norma Keselamatan dan Kesehatan Kerja (K3), serta penegakan hukum ketenagakerjaan.",
    fungsi: [
      {
        ikon: "clipboard",
        judul: "Pembinaan & Pemeriksaan",
        uraian:
          "Pelaksanaan pengawasan ketenagakerjaan melalui pembinaan, pemeriksaan, dan pengujian di perusahaan atau tempat kerja.",
      },
      {
        ikon: "scale",
        judul: "Pengawasan Norma Kerja",
        uraian:
          "Pengawasan pelaksanaan norma upah, waktu kerja dan istirahat, hubungan kerja, serta jaminan sosial tenaga kerja.",
      },
      {
        ikon: "shield",
        judul: "Pengawasan Norma K3",
        uraian:
          "Pengawasan penerapan K3, pemeriksaan dan pengujian (riksa uji) peralatan, serta investigasi kecelakaan kerja dan PAK.",
      },
      {
        ikon: "users",
        judul: "Perlindungan Pekerja Khusus",
        uraian:
          "Perlindungan tenaga kerja perempuan dan anak, penghapusan bentuk pekerjaan terburuk bagi anak, serta pekerja penyandang disabilitas.",
      },
      {
        ikon: "gavel",
        judul: "Penegakan Hukum",
        uraian:
          "Penerbitan nota pemeriksaan dan penyidikan tindak pidana ketenagakerjaan sesuai ketentuan peraturan perundang-undangan.",
      },
      {
        ikon: "chat",
        judul: "Layanan Pengaduan",
        uraian:
          "Penerimaan dan tindak lanjut pengaduan pekerja, serikat pekerja, maupun masyarakat terkait pelanggaran norma ketenagakerjaan.",
      },
    ],
    kontak: {
      // Data kontak resmi BPKD Wilayah 1 (alamat, telepon, email, dan lokasi peta).
      alamat: "Jl. Jend. A. Yani Km. 1.5 No. 01 Banjarmasin",
      telepon: "+62 851-5120-7306",
      email: "bpkdwilayah1@gmail.com",
      jamLayanan: [
        { hari: "Senin – Jumat", jam: "08.00 – 16.00 WITA" },
        { hari: "Sabtu, Minggu & Libur Nasional", jam: "Tutup" },
      ],
      urlPeta: "https://maps.app.goo.gl/yeJYQQ9hkBFSsYwEA",
      // URL "Sematkan peta" dari Google Maps (atribut src iframe).
      urlEmbedPeta:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d761.9353334742565!2d114.59794087067391!3d-3.32249776088557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2de423b6feec1f57%3A0x5aed2f8b9efe7c13!2sBalai%20Pengawasan%20Ketenagakerjaan%20Daerah%20Wilayah%20I%20Prov%20Kalsel!5e0!3m2!1sid!2sid!4v1796267102893!5m2!1sid!2sid",
    },
  },

  strukturOrganisasi: {
    judulBagan: "Bagan Struktur Organisasi BPKD Wilayah 1 Tahun 2026",
    subjudulBagan: "Balai Pengawasan Ketenagakerjaan Daerah Wilayah I Provinsi Kalimantan Selatan",
    tahun: "2026",
    urlGambarBagan: "assets/img/struktur-organisasi.png",
    namaBerkasUnduh: "bagan-struktur-organisasi-bpkd-wil1-2026.png",
    keteranganSingkat:
      "Klik pada gambar bagan untuk memperbesar tampilan susunan organisasi Tahun 2026: Kepala Balai, Sub Bagian Tata Usaha, Seksi Pengawas Norma Kerja, dan Seksi Pengawas Norma K3 beserta jajaran pelaksana dan pejabat fungsional.",
    bagan: {
      kepalaBalai: {
        nama: "JUM'AH, S.KEP., M.KEP",
        nip: "19740315 199803 2 007",
        jabatan: "Kepala Balai",
        foto: "assets/img/pegawai/jumah.jpg",
      },
      unitKerja: [
        {
          namaUnit: "Sub Bagian Tata Usaha",
          kepala: {
            nama: "BENNY MUHAMMAD ASWARI, S.TP",
            nip: "1900613 201406 1 001",
            jabatan: "Kepala Sub Bagian Tata Usaha",
            foto: null,
          },
          anggota: [
            {
              nama: "NISA RAHMA FARAHATNI, SE",
              nip: "19780520 201001 2 003",
              jabatan: "Penelaah Teknis Kebijakan",
              foto: "assets/img/pegawai/nisa-rahma.jpg",
            },
            {
              nama: "RINA HERIANI",
              nip: "19811207 202521 2 015",
              jabatan: "Administrasi Perkantoran",
              foto: null,
            },
          ],
        },
        {
          namaUnit: "Seksi Pengawas Norma Kerja",
          kepala: {
            nama: "FAREZA BAYDR ARIFFIN, SE",
            nip: "19820701 200803 1 002",
            jabatan: "Kepala Seksi Pengawas Norma Kerja",
            foto: "assets/img/pegawai/fareza-baydr.jpg",
          },
          anggota: [
            {
              nama: "MUHAMMAD SALEH, SE",
              nip: "19771001 200604 1 007",
              jabatan: "Jabatan Fungsional",
              foto: null,
            },
            {
              nama: "NGADIYONO, SH",
              nip: "19750707 201001 1 011",
              jabatan: "Jabatan Fungsional",
              foto: null,
            },
            {
              nama: "ALISTA SINDAYANTI, ST",
              nip: "19870602 201101 2 007",
              jabatan: "Jabatan Fungsional",
              foto: null,
            },
            {
              nama: "ARIE SETIAWAN, S.Kom",
              nip: "19871122 201001 1 004",
              jabatan: "Jabatan Fungsional",
              foto: "assets/img/pegawai/arie-setiawan.jpg",
            },
          ],
        },
        {
          namaUnit: "Seksi Pengawas Norma K3",
          kepala: {
            nama: "RAHMA DEWI, S.ST., M.Kes",
            nip: "19791105 200312 2 008",
            jabatan: "Kepala Seksi Pengawas Norma K3",
            foto: "assets/img/pegawai/rahma-dewi.jpg",
          },
          anggota: [
            {
              nama: "ANDY RIADY LUTFI, ST",
              nip: "19721020 200604 1 007",
              jabatan: "Jabatan Fungsional",
              foto: "assets/img/pegawai/andy-riady.jpg",
            },
            {
              nama: "PAULINA GUNAWAN, SE",
              nip: "19780927 200604 2 008",
              jabatan: "Jabatan Fungsional",
              foto: "assets/img/pegawai/paulina-gunawan.jpg",
            },
            {
              nama: "ACHMAD ZAKI SUBHAN, ST",
              nip: "19780104 200904 1 002",
              jabatan: "Jabatan Fungsional",
              foto: "assets/img/pegawai/achmad-zaki.jpg",
            },
            {
              nama: "ENDANG WIDYANI, SH",
              nip: "19840218 200903 2 002",
              jabatan: "Jabatan Fungsional",
              foto: null,
            },
            {
              nama: "NURRAHMAD HENDRA WIJAYA, ST",
              nip: "19751213 200701 1 008",
              jabatan: "Jabatan Fungsional",
              foto: "assets/img/pegawai/nurrahmad-hendra.jpg",
            },
          ],
        },
      ],
    },
  },

  /**
   * Daftar kategori & contoh SOP (dinonaktifkan sementara saat `fitur.tampilkanSop = false`).
   * Saat SOP resmi siap, simpan PDF ke `/berkas-sop/`, perbarui array di bawah,
   * lalu ubah `fitur.tampilkanSop` menjadi `true`.
   */
  kategoriSop: ["Tata Usaha", "Norma Kerja", "Norma K3", "Penegakan Hukum"],

  daftarSop: [
    {
      id: "sop-01",
      nomorSop: "SOP/BPKD1/NK/001/2026",
      judul: "Prosedur Penerimaan dan Penanganan Pengaduan Pelanggaran Norma Kerja",
      kategori: "Norma Kerja",
      tanggalEfektif: "15 Januari 2026",
      ukuranBerkas: "195 KB",
      deskripsi:
        "Alur penerimaan laporan pekerja/serikat pekerja terkait upah, jam kerja, dan hubungan kerja hingga tahap pemanggilan klarifikasi.",
      urlPdf: "berkas-sop/sop-01-pengaduan-norma-kerja.pdf",
    },
    {
      id: "sop-02",
      nomorSop: "SOP/BPKD1/K3/002/2026",
      judul: "Prosedur Pemeriksaan dan Pengujian Peralatan Keselamatan Kerja (Riksa Uji K3)",
      kategori: "Norma K3",
      tanggalEfektif: "02 Februari 2026",
      ukuranBerkas: "199 KB",
      deskripsi:
        "Standar tahapan permohonan, penjadwalan pengawas spesialis K3, hingga penerbitan surat keterangan layak pakai peralatan kerja.",
      urlPdf: "berkas-sop/sop-02-riksa-uji-k3.pdf",
    },
    {
      id: "sop-03",
      nomorSop: "SOP/BPKD1/K3/003/2026",
      judul: "Prosedur Pelaporan dan Investigasi Kecelakaan Kerja maupun Penyakit Akibat Kerja (PAK)",
      kategori: "Norma K3",
      tanggalEfektif: "18 Februari 2026",
      ukuranBerkas: "203 KB",
      deskripsi:
        "Tata cara pelaporan insiden kecelakaan kerja 2 × 24 jam oleh perusahaan dan mekanisme pemeriksaan lapangan oleh Pengawas Ketenagakerjaan.",
      urlPdf: "berkas-sop/sop-03-kecelakaan-kerja-pak.pdf",
    },
    {
      id: "sop-04",
      nomorSop: "SOP/BPKD1/TU/004/2026",
      judul: "Standar Pelayanan Administrasi Persuratan dan Legalisasi Dokumen Balai",
      kategori: "Tata Usaha",
      tanggalEfektif: "01 Maret 2026",
      ukuranBerkas: "202 KB",
      deskripsi:
        "Prosedur pengelolaan surat masuk, disposisi elektronik/manual, serta penerbitan surat tugas pengawasan.",
      urlPdf: "berkas-sop/sop-04-persuratan-legalisasi.pdf",
    },
    {
      id: "sop-05",
      nomorSop: "SOP/BPKD1/NK/005/2026",
      judul: "Prosedur Penerbitan Nota Pemeriksaan I dan Nota Pemeriksaan II",
      kategori: "Penegakan Hukum",
      tanggalEfektif: "12 Maret 2026",
      ukuranBerkas: "195 KB",
      deskripsi:
        "Tahapan administrasi penerbitan nota pemeriksaan atas temuan ketidakpatuhan norma ketenagakerjaan di tempat kerja.",
      urlPdf: "berkas-sop/sop-05-nota-pemeriksaan.pdf",
    },
  ],
};
