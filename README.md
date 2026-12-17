# Dapur Nusantara — Katalog Kuliner UMKM

Website katalog makanan, minuman, dan camilan UMKM menggunakan **HTML, CSS, dan Vanilla JavaScript (ES Modules)**.

## Masalah Klien
UMKM kuliner sebelumnya mengirim foto produk satu per satu lewat WhatsApp. Pelanggan kesulitan mencari menu, dan admin menjawab pertanyaan yang sama setiap hari.

## Solusi
Membangun katalog digital interaktif yang memungkinkan pelanggan:
- Melihat seluruh menu dengan rapi
- Mencari nama produk secara real-time
- Memfilter kategori (Makanan, Minuman, Camilan)
- Memesan langsung via WhatsApp dengan nama produk otomatis masuk ke pesan

## Jenis Usaha & Target Pelanggan
- **Jenis usaha:** UMKM kuliner rumahan ("Dapur Nusantara")
- **Kategori produk:** Makanan, Minuman, Camilan
- **Target pelanggan:** Pembeli harian yang ingin melihat menu, harga, dan ketersediaan stok sebelum memesan

## Fitur Utama
- Mengambil data produk melalui **Fetch API** (DummyJSON Recipes).
- **Loading state**, **error state** (dengan tombol coba lagi), dan **empty state** saat hasil kosong.
- Pencarian nama produk real-time + shortcut `Cmd/Ctrl + K`.
- Filter kategori: Semua, Makanan, Minuman, Camilan.
- Tombol **Pesan via WhatsApp** — nama produk otomatis masuk ke pesan.
- Produk dengan stok habis tetap ditampilkan, tombol pesan di-disable.
- Gambar produk rasio 1:1 dengan fallback image.
- Layout responsif untuk desktop & mobile.

---

## Hasil Output / Screenshot

### 1. Homepage — Buka Katalog
![Homepage Dapur Nusantara](screenshots/01-homepage.png)
*Tampilan beranda Dapur Nusantara dengan hero section "Hangat dari dapur, istimewa di meja." dan tombol Jelajahi Menu.*

### 2. Filter Kategori — Makanan
![Filter Makanan](screenshots/02-filter-makanan.png)
*Filter kategori Makanan menampilkan Classic Margherita Pizza, Vegetarian Stir-Fry, dan Chicken Alfredo Pasta.*

### 3. Filter Kategori — Minuman
![Filter Minuman](screenshots/03-filter-minuman.png)
*Filter kategori Minuman menampilkan Mango Lassi, Blueberry Banana Smoothie, dan Brazilian Caipirinha.*

### 4. Filter Kategori — Camilan
![Filter Camilan](screenshots/04-filter-camilan.png)
*Filter kategori Camilan menampilkan Chocolate Chip Cookies dan Italian Tiramisu.*

### 5. Pesan via WhatsApp — Nama Produk Otomatis
![Pesan WhatsApp](screenshots/05-whatsapp-pesan.png)
*Tombol "Pesan via WhatsApp" membuka WhatsApp dengan teks otomatis: "Halo Dapur Nusantara, saya ingin memesan Chicken Alfredo Pasta."*

### 6. Keputusan Bisnis — Stok Habis Tetap Tampil
![Stok Habis](screenshots/06-stok-habis.png)
*Produk Tomato Basil Bruschetta tetap tampil dengan badge merah "Stok habis" dan tombol "Stok sedang habis" yang di-disable (tidak bisa diklik).*

### 7. Pencarian Real-time — Cari "chicken"
![Pencarian Chicken](screenshots/07-search-chicken.png)
*Pencarian real-time: mengetik "chicken" langsung memfilter produk yang relevan.*

---

## Keputusan Bisnis: Stok Habis Tetap Ditampilkan

**Keputusan:** Produk dengan stok = 0 **tetap ditampilkan** di katalog,
namun tombol "Pesan via WhatsApp" diubah menjadi "Stok sedang habis"
dan di-disable (tidak bisa diklik).

**Alasan:**
1. **Menghindari pertanyaan berulang.** Admin UMKM tidak perlu lagi
   menjawab "menu A ada tidak?" setiap hari — pelanggan langsung lihat
   statusnya di katalog.
2. **Menjaga kepercayaan pelanggan.** Katalog yang "menghilangkan" produk
   secara tiba-tiba membingungkan; pelanggan mengira menu ditarik permanen.
3. **Mendorong pelanggan menunggu/bertanya.** Jika produk favorit habis,
   pelanggan bisa menghubungi admin untuk restock — peluang repeat order.

**Alternatif yang dipertimbangkan:** menyembunyikan produk stok 0.
Ditolak karena pelanggan yang pernah lihat produk itu akan bingung saat
tidak menemukannya lagi.

---

## Penjelasan Bug & Perbaikan
**Gejala:** Produk seperti *Classic Margherita Pizza* dan *Chocolate Chip Cookies* salah masuk kategori **Minuman**.

**Penyebab:** Regex deteksi minuman mengandung kata `milk` dan `water`, serta urutan pengecekan kategori tidak tepat — makanan/camilan terdeteksi sebagai minuman lebih dulu.

**Perbaikan:** Mengutamakan pengecekan Camilan dan Makanan, lalu membatasi deteksi Minuman hanya dari nama produk (bukan tag/bahan).

## Penggunaan AI
- **AI membantu:** menyusun struktur komponen kartu produk, logika filter, dan perbaikan regex kategori.
- **Diperiksa manual:** tampilan UI di Live Server, pengujian pencarian, filter, tombol WhatsApp, dan status stok habis.

---

## Menjalankan Secara Lokal
1. Buka folder proyek di Visual Studio Code.
2. Pastikan ekstensi **Live Server** terpasang.
3. Buka `index.html`, lalu pilih **Open with Live Server**.
4. Pastikan perangkat terhubung ke internet karena data dan foto demo berasal dari layanan eksternal.

> **Penting:** Jangan buka `index.html` langsung via `file://` — ES Modules dan Fetch API akan diblokir CORS. Gunakan Live Server atau hosting (GitHub Pages / Vercel).

## Penyesuaian Sebelum Publikasi
- Ganti `WHATSAPP_NUMBER` di `js/products.js` dengan nomor bisnis yang benar.
- Ganti sumber data demo di `js/api.js` dengan API atau data produk UMKM yang sesungguhnya.
- Periksa kembali harga karena harga demo API dikonversi dengan asumsi 1 unit = Rp1.000.
- Periksa lisensi foto dan gunakan foto produk sendiri atau foto yang diizinkan.

## Catatan Data
DummyJSON Recipes digunakan sebagai sumber data demonstrasi sehingga katalog mengambil resep makanan, bukan produk umum seperti kosmetik atau elektronik. Kategori Makanan/Camilan/Minuman ditentukan secara sederhana dari mealType, nama, dan tag resep. Harga serta stok adalah simulasi, bukan inventaris UMKM sungguhan.

## Struktur Proyek
├── index.html
├── css/
│ └── style.css
├── js/
│ ├── app.js
│ ├── api.js
│ └── products.js
├── screenshots/
│ ├── 01-homepage.png
│ ├── 02-filter-makanan.png
│ ├── 03-filter-minuman.png
│ ├── 04-filter-camilan.png
│ ├── 05-whatsapp-pesan.png
│ ├── 06-stok-habis.png
│ └── 07-search-chicken.png
└── README.md
