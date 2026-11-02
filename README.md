# Website Portofolio (biru & putih)

## Struktur file
```
portofolio/
├── index.html        <- isi halaman (teks, struktur)
├── css/
│   └── style.css     <- semua tampilan & warna
├── js/
│   └── main.js       <- menu, navigasi aktif, formulir kontak
└── assets/
    ├── favicon.svg
    ├── foto-profil.svg   <- ganti dengan foto Anda
    └── proyek-1..3.svg   <- ganti dengan tangkapan layar proyek
```

## Cara memakai
Buka `index.html` di browser. Tidak perlu instalasi apa pun.

## Yang perlu Anda ganti
1. Nama: cari "Nama Anda" di `index.html` (judul, logo, hero, footer).
2. Foto: simpan foto di `assets/` (mis. `foto-profil.jpg`), lalu ubah `src` di bagian hero.
3. Proyek: ubah judul, deskripsi, tag, dan tautan di bagian `#proyek`.
4. Pengalaman: ubah isi bagian `#pengalaman`.
5. Email: ganti `email@contoh.com` di bagian kontak dan pada atribut `data-email` di formulir.
6. CV: taruh PDF di `assets/cv-anda.pdf`, atau hapus tombol "Unduh CV".

## Mengubah warna
Buka `css/style.css`, ubah nilai di bagian `:root` paling atas (mis. `--cobalt` untuk biru utama).

## Catatan
Formulir kontak membuka aplikasi email pengunjung (mailto). Agar pesan masuk langsung tanpa
aplikasi email, sambungkan ke layanan formulir seperti Formspree atau Netlify Forms.
