/**
 * Logika antarmuka Portal BPKD-WIL 1 (Alpine.js).
 * Data konten dibaca dari `window.SITE_DATA` (assets/js/data.js) — berkas ini
 * tidak perlu diubah saat memperbarui profil, bagan, atau daftar SOP.
 */
document.addEventListener("alpine:init", () => {
  const DATA = window.SITE_DATA;
  const FITUR = DATA.fitur ?? { tampilkanSop: false };
  const SEMUA = "Semua";
  const ZOOM_MIN = 1;
  const ZOOM_MAX = 6;
  const ZOOM_STEP = 1.25;

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
  const normalize = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  /** Kelas warna lencana per kategori (string utuh agar terdeteksi Tailwind). */
  const KATEGORI_STYLE = {
    "Tata Usaha": "bg-sky-50 text-sky-800 ring-sky-600/20",
    "Norma Kerja": "bg-indigo-50 text-indigo-800 ring-indigo-600/20",
    "Norma K3": "bg-emerald-50 text-emerald-800 ring-emerald-600/20",
    "Penegakan Hukum": "bg-rose-50 text-rose-800 ring-rose-600/20",
  };

  /** Ikon fungsi (path SVG statis milik proyek, aman untuk x-html). */
  const IKON = {
    clipboard: '<path d="M9 5h6M9 3h6a1 1 0 0 1 1 1v2H8V4a1 1 0 0 1 1-1Z"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0L5 7Zm14 0-3 6a3 3 0 0 0 6 0l-3-6Z"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="M12 9v6M9 12h6"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21 19"/>',
    gavel: '<path d="m14 4 6 6M11.5 6.5l6 6M13 5l-6 6 3 3 6-6M8.5 12.5 3 18l3 3 5.5-5.5"/><path d="M13 21h8"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/><path d="M8.5 11h7M8.5 14h4"/>',
  };

  const isIOS = () =>
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  const hitungPersonel = (bagan) => {
    if (!bagan) return 0;
    const unit = bagan.unitKerja ?? [];
    return 1 + unit.reduce((sum, u) => sum + 1 + (u.anggota?.length ?? 0), 0);
  };

  Alpine.data("portal", () => ({
    // ---------------------------------------------------------------- data
    fitur: FITUR,
    instansi: DATA.instansi,
    struktur: DATA.strukturOrganisasi,
    daftarSop: DATA.daftarSop ?? [],
    kategoriList: [SEMUA, ...(DATA.kategoriSop ?? [])],
    totalPersonel: hitungPersonel(DATA.strukturOrganisasi?.bagan),
    tahun: new Date().getFullYear(),

    // ----------------------------------------------------------- navigasi
    navItems: [
      { id: "beranda", label: "Beranda & Profil" },
      { id: "struktur", label: "Struktur Organisasi" },
      ...(FITUR.tampilkanSop ? [{ id: "sop", label: "Dokumen SOP" }] : []),
      { id: "kontak", label: "Kontak & Wilayah" },
    ],
    activeNav: "beranda",
    mobileMenu: false,
    scrolled: false,
    showTop: false,

    // ---------------------------------------------------------------- SOP
    query: "",
    kategori: SEMUA,

    // ---------------------------------------------------------- modal PDF
    pdf: { open: false, sop: null, loading: true },
    pdfInline: navigator.pdfViewerEnabled !== false && !isIOS(),

    // ----------------------------------------------------------- lightbox
    lb: { open: false, scale: 1, x: 0, y: 0, dragging: false },
    _pointers: new Map(),
    _pinchDist: null,
    _lastFocus: null,

    init() {
      this.$nextTick(() => this.observeSections());
      const onScroll = () => {
        this.scrolled = window.scrollY > 8;
        this.showTop = window.scrollY > 640;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", () => this.lb.open && this.clampPan());
    },

    observeSections() {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) this.activeNav = e.target.dataset.nav;
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      document.querySelectorAll("[data-nav]").forEach((el) => io.observe(el));
    },

    goTo(id) {
      this.mobileMenu = false;
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    },

    bukaLayanan(kat, q, fallbackId) {
      if (this.fitur.tampilkanSop) {
        this.kategori = kat;
        this.query = q;
        this.goTo("sop");
      } else {
        this.goTo(fallbackId);
      }
    },

    // ---------------------------------------------------------------- SOP
    get sopTersaring() {
      const tokens = normalize(this.query).split(/\s+/).filter(Boolean);
      return this.daftarSop.filter((s) => {
        if (this.kategori !== SEMUA && s.kategori !== this.kategori) return false;
        if (!tokens.length) return true;
        const hay = normalize([s.nomorSop, s.judul, s.kategori, s.deskripsi].join(" "));
        return tokens.every((t) => hay.includes(t));
      });
    },

    jumlahPerKategori(k) {
      return k === SEMUA ? this.daftarSop.length : this.daftarSop.filter((s) => s.kategori === k).length;
    },

    resetFilter() {
      this.query = "";
      this.kategori = SEMUA;
      this.$refs.searchInput?.focus();
    },

    kategoriClass(k) {
      return KATEGORI_STYLE[k] ?? "bg-slate-50 text-slate-700 ring-slate-500/20";
    },

    ikon(nama) {
      return IKON[nama] ?? IKON.clipboard;
    },

    namaBerkas(url) {
      return String(url).split("/").pop();
    },

    // ---------------------------------------------------------- modal PDF
    bukaPdf(sop) {
      if (!this.fitur.tampilkanSop) return;
      this._lastFocus = document.activeElement;
      this.pdf = { open: true, sop, loading: this.pdfInline };
      this.lockScroll(true);
      this.$nextTick(() => this.$refs.pdfClose?.focus());
    },

    tutupPdf() {
      if (!this.pdf.open) return;
      this.pdf.open = false;
      this.lockScroll(false);
      this._lastFocus?.focus?.();
      // Kosongkan sumber setelah animasi agar PDF berhenti dimuat.
      setTimeout(() => !this.pdf.open && (this.pdf.sop = null), 200);
    },

    // ----------------------------------------------------------- lightbox
    bukaLightbox() {
      this._lastFocus = document.activeElement;
      this.lb.open = true;
      this.resetZoom();
      this.lockScroll(true);
      this.$nextTick(() => this.$refs.lbClose?.focus());
    },

    tutupLightbox() {
      if (!this.lb.open) return;
      this.lb.open = false;
      this._pointers.clear();
      this._pinchDist = null;
      this.lockScroll(false);
      this._lastFocus?.focus?.();
    },

    resetZoom() {
      Object.assign(this.lb, { scale: 1, x: 0, y: 0 });
    },

    get lbTransform() {
      const { x, y, scale } = this.lb;
      return `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    },

    /** Titik relatif terhadap pusat panggung lightbox. */
    stagePoint(clientX, clientY) {
      const r = this.$refs.lbStage.getBoundingClientRect();
      return { cx: clientX - r.left - r.width / 2, cy: clientY - r.top - r.height / 2 };
    },

    /** Zoom dengan titik jangkar (cx, cy) tetap di bawah kursor/jari. */
    zoomAt(factor, cx = 0, cy = 0) {
      const old = this.lb.scale;
      const next = clamp(old * factor, ZOOM_MIN, ZOOM_MAX);
      const ratio = next / old;
      this.lb.x = cx - (cx - this.lb.x) * ratio;
      this.lb.y = cy - (cy - this.lb.y) * ratio;
      this.lb.scale = next;
      this.clampPan();
    },

    zoomIn() {
      this.zoomAt(ZOOM_STEP);
    },
    zoomOut() {
      this.zoomAt(1 / ZOOM_STEP);
    },

    clampPan() {
      const img = this.$refs.lbImg;
      const stage = this.$refs.lbStage;
      if (!img || !stage) return;
      const maxX = Math.max(0, (img.offsetWidth * this.lb.scale - stage.clientWidth) / 2);
      const maxY = Math.max(0, (img.offsetHeight * this.lb.scale - stage.clientHeight) / 2);
      this.lb.x = clamp(this.lb.x, -maxX, maxX);
      this.lb.y = clamp(this.lb.y, -maxY, maxY);
    },

    onWheel(e) {
      const { cx, cy } = this.stagePoint(e.clientX, e.clientY);
      this.zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, cx, cy);
    },

    onDblClick(e) {
      if (this.lb.scale > 1) return this.resetZoom();
      const { cx, cy } = this.stagePoint(e.clientX, e.clientY);
      this.zoomAt(2.5, cx, cy);
    },

    onPointerDown(e) {
      e.currentTarget.setPointerCapture(e.pointerId);
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.lb.dragging = true;
    },

    onPointerMove(e) {
      const prev = this._pointers.get(e.pointerId);
      if (!prev) return;
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this._pointers.size === 2) {
        const [a, b] = [...this._pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (this._pinchDist) {
          const { cx, cy } = this.stagePoint((a.x + b.x) / 2, (a.y + b.y) / 2);
          this.zoomAt(dist / this._pinchDist, cx, cy);
        }
        this._pinchDist = dist;
      } else if (this._pointers.size === 1 && this.lb.scale > 1) {
        this.lb.x += e.clientX - prev.x;
        this.lb.y += e.clientY - prev.y;
        this.clampPan();
      }
    },

    onPointerUp(e) {
      this._pointers.delete(e.pointerId);
      if (this._pointers.size < 2) this._pinchDist = null;
      if (this._pointers.size === 0) this.lb.dragging = false;
    },

    // ------------------------------------------------------------ umum
    onKeydown(e) {
      if (this.lb.open) {
        if (e.key === "Escape") this.tutupLightbox();
        else if (e.key === "+" || e.key === "=") this.zoomIn();
        else if (e.key === "-") this.zoomOut();
        else if (e.key === "0") this.resetZoom();
      } else if (this.pdf.open && e.key === "Escape") {
        this.tutupPdf();
      } else if (this.mobileMenu && e.key === "Escape") {
        this.mobileMenu = false;
      }
    },

    lockScroll(lock) {
      document.documentElement.style.overflow = lock ? "hidden" : "";
    },
  }));
});
