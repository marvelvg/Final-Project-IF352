## Pengembang

- Nama: Marvel Valenxius Gunawan
- NIM: 00000137145
- Mata kuliah: IF352


# Kedai Kopi Nusantara

Website pemesanan makanan dan minuman untuk final project mata kuliah IF352. Aplikasi dibangun dengan React dan Vite sebagai tampilan satu halaman untuk menampilkan menu, mengelola keranjang, mengisi data pemesan, dan menampilkan ringkasan pesanan.

## Fitur

- Menampilkan menu dari data `public/menu.json`
- Filter menu berdasarkan kategori:
  - Semua
  - Coffee-Based
  - Non-Coffee
  - Snacks
- Menandai item yang tidak tersedia
- Menambah dan mengurangi jumlah item pada keranjang
- Menampilkan jumlah item dan total belanja
- Memilih metode pemesanan: Dine In, Take away, atau Delivery
- Mengisi nama, nomor WhatsApp, dan catatan pemesan
- Menampilkan ringkasan pesanan sebelum diselesaikan
- Memutar video latar pada halaman utama
- Menampilkan informasi dan tautan media sosial pada footer

## Teknologi

- React 19
- Vite 8
- Bootstrap 5
- Tailwind CSS 4
- JavaScript (ES Modules)

## Cara Menjalankan

### Prasyarat

- Node.js versi terbaru yang direkomendasikan
- npm

Periksa versi Node.js dan npm:

```bash
node --version
npm --version
```

### Instalasi dan Development

Di terminal, masuk ke folder proyek lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite, biasanya:

```text
http://localhost:5173
```

### Perintah Lain

```bash
npm run build
npm run preview
npm run lint
```

- `npm run build` membuat versi produksi di folder `dist`
- `npm run preview` menjalankan build produksi secara lokal
- `npm run lint` memeriksa kode dengan ESLint

## Struktur Utama

```text
public/
  menu.json          # Data produk yang ditampilkan pada menu
  asset/             # Video latar halaman
src/
  App.jsx            # State dan alur utama aplikasi
  components/
    HeaderKopi.jsx   # Header dan tombol keranjang
    Menu.jsx         # Filter dan daftar menu
    OrderForm.jsx    # Keranjang dan form pemesanan
    OrderSummary.jsx # Ringkasan pesanan
    FooterKopi.jsx   # Informasi dan tautan footer
  assets/            # Ikon media sosial
```


