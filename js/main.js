// ===== Project data =====
const projects = [
  {
    img: "assets/proj-apotek.jpg",
    tag: "Web App \u00b7 2025",
    title: "Sistem Informasi Apotek Hewan",
    desc: "Sistem informasi berbasis web untuk operasional apotek hewan: data obat, kategori, pemasok, transaksi penjualan & pembelian, peringatan stok/kedaluwarsa, dan laporan dengan ekspor data.",
    stack: ["PHP", "MySQL", "Bootstrap", "jQuery"],
    links: [
      { label: "GitHub", url: "https://github.com/mandaaditama/sistem-informasi-apotek-hewan" },
      { label: "Demo YouTube", url: "https://youtu.be/xPyEq1B-J_w" }
    ]
  },
  {
    img: "assets/proj-inventaris.jpg",
    tag: "Web App \u00b7 2025",
    title: "Manajemen Inventaris Gudang Komputer",
    desc: "Aplikasi web manajemen stok & inventaris barang: CRUD lengkap, autentikasi pengguna (Flask-Login) dengan hashing password, dashboard statistik, dan tampilan responsif.",
    stack: ["Python", "Flask", "SQLAlchemy", "SQLite"],
    links: []
  },
  {
    img: "assets/proj-edupredict.jpg",
    tag: "Machine Learning \u00b7 2026",
    title: "EduPredict \u2014 Klasifikasi Prestasi Siswa",
    desc: "Aplikasi web prediksi prestasi akademik siswa dengan algoritma Random Forest yang dibangun dari nol: training model, prediksi interaktif, halaman performa (akurasi, F1, cross-validation), dan riwayat prediksi.",
    stack: ["Python", "Flask", "Random Forest", "SQLite"],
    links: []
  },
  {
    img: "assets/proj-ruangkita.jpg",
    tag: "Mobile App \u00b7 2025",
    title: "Ruang Kita \u2014 Aplikasi Mobile",
    desc: "Aplikasi mobile peminjaman & reservasi ruangan kampus: login/registrasi, pengajuan peminjaman, persetujuan admin, dan sinkronisasi data real-time lewat Firebase.",
    stack: ["Flutter", "Dart", "Firebase"],
    links: [{ label: "GitHub", url: "https://github.com/alfnnn" }]
  },
  {
    img: "assets/proj-ekstra.jpg",
    tag: "Desktop App \u00b7 2025",
    title: "Pendaftaran Ekstrakurikuler Sekolah",
    desc: "Aplikasi desktop untuk pendataan & pendaftaran ekstrakurikuler siswa, menggantikan pencatatan manual. Operasi CRUD dengan basis data MySQL.",
    stack: ["Java", "MySQL", "NetBeans"],
    links: []
  }
];

// ===== Certificate data =====
const certificates = [
  {
    img: "assets/cert-seminar.jpg",
    title: "Seminar Nasional Hybrid \u2014 Keamanan Cyber",
    issuer: "Universitas Duta Bangsa Surakarta",
    date: "27 April 2024",
    role: "Peserta"
  },
  {
    img: "assets/cert-webinar.jpg",
    title: "Webinar Informatika \u2014 AI Untuk Programmer",
    issuer: "Universitas Duta Bangsa Surakarta",
    date: "21 Juni 2025",
    role: "Peserta"
  },
  {
    img: "assets/cert-senatib.jpg",
    title: "Seminar Nasional (SENATIB) \u2014 Transformasi Bisnis IoT & AI",
    issuer: "Universitas Duta Bangsa Surakarta",
    date: "18 Juli 2024",
    role: "Peserta"
  },
  {
    img: "assets/cert-workshop.jpg",
    title: "Workshop Kepenulisan Jurnal \u2014 Scientific Writing",
    issuer: "BEM & HMSI \u2014 Universitas Duta Bangsa Surakarta",
    date: "3 Mei 2025",
    role: "Peserta"
  }
];

// ===== Lightbox =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

// ===== Render projects =====
const grid = document.getElementById("projectsGrid");
if (grid) {
  projects.forEach((p) => {
    const linksHtml = p.links
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} \u2197</a>`)
      .join("");
    const stackHtml = p.stack.map((s) => `<span>${s}</span>`).join("");
    const shotHtml = p.img
      ? `<button class="project__shot" data-full="${p.img}" aria-label="Lihat tampilan ${p.title}"><img src="${p.img}" alt="Tampilan ${p.title}" loading="lazy" /></button>`
      : `<div class="project__shot project__shot--ph">Screenshot menyusul</div>`;
    const el = document.createElement("article");
    el.className = "project reveal";
    el.innerHTML = `
      ${shotHtml}
      <div class="project__body">
        <div class="project__top"><span class="project__tag">${p.tag}</span></div>
        <h3 class="project__title">${p.title}</h3>
        <p class="project__desc">${p.desc}</p>
        <div class="project__stack">${stackHtml}</div>
        ${linksHtml ? `<div class="project__links">${linksHtml}</div>` : ""}
      </div>
    `;
    grid.appendChild(el);
  });
  grid.querySelectorAll(".project__shot[data-full]").forEach((btn) =>
    btn.addEventListener("click", () => openLightbox(btn.dataset.full, btn.querySelector("img").alt))
  );
}

// ===== Render certificates =====
const certsGrid = document.getElementById("certsGrid");
if (certsGrid) {
  if (certificates.length === 0) {
    certsGrid.innerHTML = `<div class="cert-card cert-card--empty reveal"><span>\u2014</span><p>Sertifikat akan ditambahkan menyusul.</p></div>`;
  } else {
    certificates.forEach((c) => {
      const el = document.createElement("article");
      el.className = "cert-card reveal";
      el.innerHTML = `
        <button class="cert-card__shot" data-full="${c.img}" aria-label="Lihat ${c.title}"><img src="${c.img}" alt="${c.title}" loading="lazy" /></button>
        <div class="cert-card__body">
          <h3 class="cert-card__title">${c.title}</h3>
          <p class="cert-card__meta">${c.issuer}<br>${c.date} \u00b7 <span>${c.role}</span></p>
        </div>
      `;
      certsGrid.appendChild(el);
    });
    certsGrid.querySelectorAll(".cert-card__shot[data-full]").forEach((btn) =>
      btn.addEventListener("click", () => openLightbox(btn.dataset.full, btn.querySelector("img").alt))
    );
  }
}

// ===== ID card wobble (on hover/click) =====
const idCard = document.getElementById("idCard");
if (idCard) {
  const wobble = () => {
    idCard.classList.remove("wobble");
    void idCard.offsetWidth; // reflow so the animation can replay
    idCard.classList.add("wobble");
  };
  idCard.addEventListener("mouseenter", wobble);
  idCard.addEventListener("click", wobble);
  idCard.addEventListener("animationend", (e) => {
    if (e.animationName === "wobble") idCard.classList.remove("wobble");
  });
}

// ===== Navbar scroll state =====
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

// ===== Mobile menu =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  nav.classList.toggle("menu-open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    nav.classList.remove("menu-open");
  })
);

// ===== Active link on scroll =====
const sections = document.querySelectorAll("main section[id]");
const linkMap = {};
navLinks.querySelectorAll("a").forEach((a) => (linkMap[a.getAttribute("href").slice(1)] = a));
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
        if (linkMap[e.target.id]) linkMap[e.target.id].classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// ===== Reveal on scroll =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
function observeReveals() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
}
observeReveals();

// ===== Animated counters =====
const counters = document.querySelectorAll(".stat__num");
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.target;
      let cur = 0;
      const step = Math.max(1, Math.round(target / 30));
      const tick = () => {
        cur += step;
        if (cur >= target) {
          el.textContent = target + "+";
        } else {
          el.textContent = cur;
          requestAnimationFrame(tick);
        }
      };
      tick();
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
counters.forEach((c) => counterObserver.observe(c));

// ===== Typing effect =====
const roles = ["Web Developer", "Software Engineer", "Mobile App Developer"];
const typed = document.getElementById("typed");
let rIdx = 0, cIdx = 0, deleting = false;
function type() {
  if (!typed) return;
  const word = roles[rIdx];
  typed.textContent = word.slice(0, cIdx) + "\u2588";
  if (!deleting) {
    cIdx++;
    if (cIdx > word.length) {
      deleting = true;
      setTimeout(type, 1400);
      return;
    }
  } else {
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      rIdx = (rIdx + 1) % roles.length;
    }
  }
  setTimeout(type, deleting ? 45 : 90);
}
type();

// ===== Year =====
document.getElementById("year").textContent = new Date().getFullYear();
