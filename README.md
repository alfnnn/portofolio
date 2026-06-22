# Portofolio — Abdul Fuad Nurdiansah

Website portofolio pribadi (single-page) bertema gelap, modern, dan interaktif.
Dibangun dengan **HTML + CSS + JavaScript murni** (tanpa framework, tanpa proses build).

## 📂 Struktur Folder

```
portfolio-web/
├─ index.html        # Struktur halaman
├─ css/
│  └─ style.css      # Semua styling & animasi
├─ js/
│  └─ main.js        # Interaktivitas (data proyek, animasi, menu)
├─ assets/
│  └─ profile.png    # Foto profil (kartu ID)
└─ README.md
```

## ▶️ Menjalankan secara lokal

Karena ini situs statis, cukup buka `index.html` di browser.
Untuk pengalaman terbaik (path & font), jalankan lewat server lokal:

```bash
# Opsi 1: pakai Python
python3 -m http.server 5500
# lalu buka http://localhost:5500

# Opsi 2: pakai ekstensi "Live Server" di VS Code
# klik kanan index.html -> "Open with Live Server"
```

## 🚀 Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Buka https://vercel.com -> **Add New Project** -> import repo-nya.
3. Framework Preset: pilih **Other** (situs statis, tanpa build command).
4. Klik **Deploy**. Selesai — langsung dapat URL `.vercel.app`.

> Alternatif cepat: install Vercel CLI (`npm i -g vercel`), lalu jalankan `vercel`
> di dalam folder ini dan ikuti instruksinya.

## ✏️ Cara mengedit

- **Data proyek** ada di array `projects` di `js/main.js` — tambah/ubah di sana.
- **Warna & tema** ada di bagian `:root` (variabel CSS) di `css/style.css`.
- **Sertifikat**: lihat section `#certificates` di `index.html` (saat ini placeholder).
- **Foto**: ganti file `assets/profile.png` dengan foto baru (rasio 3:4 paling pas).

## 📝 Yang masih bisa ditambahkan (menyusul)

- Screenshot tampilan tiap aplikasi (Apotek, Inventaris, dll).
- Sertifikat & pelatihan.
- Link repository untuk Inventaris, EduPredict, & Ekstrakurikuler.
- Tombol Download CV (arahkan ke file PDF CV).

---
© Abdul Fuad Nurdiansah
