# Aruna Coffee Gunung Menir

> **"Where Coffee Meets Nature"** — *Gunung Menir, Kabupaten Bogor, Jawa Barat*

Aplikasi web untuk pelanggan dan kasir (POS) Aruna Coffee Gunung Menir dengan struktur file terpisah (**HTML**, **CSS**, dan **JavaScript**).

## Struktur Folder Proyek

```text
aruna-coffee-gunung-menir/
├── index.html                  # Halaman utama pelanggan (Menu, Keranjang, QRIS/Kasir, Reservasi)
├── kasir.html                  # Halaman khusus Kasir POS (Antrean pesanan masuk, Verifikasi pembayaran)
├── assets/
│   ├── css/
│   │   └── style.css           # Custom CSS, scrollbar, animasi halus & utilitas tambahan
│   └── js/
│       ├── tailwind-config.js  # Konfigurasi palet warna & tipografi Tailwind (dipakai kedua halaman)
│       ├── customer.js         # Logika halaman pelanggan (Menu, Varian, Keranjang, WhatsApp, Sync)
│       └── kasir.js            # Logika halaman kasir (POS, Statistik, Modal QRIS, Walk-in, Sync)
└── README.md                   # Dokumentasi panduan ini
```

## Cara Menjalankan di VS Code

1. Buka folder proyek `aruna-coffee-gunung-menir` di **Visual Studio Code**.
2. Klik kanan pada **`index.html`** lalu pilih **Open with Live Server**.
3. Pastikan dijalankan lewat **Live Server** (`http://127.0.0.1:5500/...`) agar jalur relatif `assets/css/...` dan `assets/js/...` serta sinkronisasi `localStorage` antara `index.html` dan `kasir.html` berjalan sempurna.
