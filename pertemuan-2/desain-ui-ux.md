# Desain UI/UX ANGLER SHOP

## 1. Konsep Desain
Tampilan minimalis, modern, dan rapi dengan dominasi warna hitam, teks putih, dan aksen oranye.

## 2. Palet Warna
| Fungsi | Warna | Kode |
|---|---|---|
| Latar belakang utama | Hitam | #0D0D0D |
| Latar kartu produk | Abu gelap | #1A1A1A |
| Teks utama | Putih | #FFFFFF |
| Aksen (tombol, harga, link) | Oranye | #FF6A00 |

## 3. Tata Letak Umum
Semua halaman memakai navbar dan footer yang sama agar tampilan konsisten.

### Navbar (menu atas)
- Kiri: tulisan logo "ANGLER SHOP" berwarna oranye.
- Tengah: menu Beranda dan Katalog.
- Kanan: ikon Keranjang dengan angka jumlah barang.
- Latar hitam (#0D0D0D), teks putih, menu yang sedang dibuka berwarna oranye.

### Footer (bagian bawah)
- Berisi nama toko, nomor WhatsApp admin, dan link kecil "Login Admin".
- Latar abu gelap (#1A1A1A), teks putih.

## 4. Halaman Beranda
Halaman pertama yang dilihat pengguna. Tujuannya mengenalkan toko dan mengajak pengguna melihat produk.

Susunan dari atas ke bawah:
1. **Navbar** (menu atas, sama seperti bagian 3).
2. **Banner utama**: tulisan besar "Perlengkapan Memancing Terbaik", kalimat singkat di bawahnya, dan tombol oranye "Lihat Katalog".
3. **Kategori produk**: enam kotak kategori (Joran, Reel, Umpan dan Pelet, Kail, Essen Ikan, Senar dan Aksesori). Klik kotak untuk melihat produk kategori itu.
4. **Produk terbaru**: empat kartu produk berisi foto, nama, dan harga (harga berwarna oranye).
5. **Footer** (bagian bawah, sama seperti bagian 3).

## 5. Halaman Katalog Produk
Halaman untuk melihat semua produk, mencari produk, dan menyaring berdasarkan kategori.

Susunan dari atas ke bawah:
1. **Navbar** (sama seperti bagian 3).
2. **Judul halaman**: tulisan "Katalog Produk".
3. **Kolom pencarian**: kotak teks dengan tulisan "Cari produk..." dan tombol oranye "Cari".
4. **Tombol kategori**: Semua, Joran, Reel, Umpan dan Pelet, Kail, Essen Ikan, Senar dan Aksesori. Kategori yang sedang dipilih berwarna oranye.
5. **Daftar produk**: kartu-kartu produk tersusun dalam grid (4 kolom di laptop, 2 kolom di HP). Setiap kartu berisi foto, nama, harga berwarna oranye, dan tombol "Lihat Detail".
6. **Footer** (sama seperti bagian 3).

## 6. Halaman Detail Produk
Halaman untuk melihat informasi lengkap satu produk dan menambahkannya ke keranjang.

Susunan dari atas ke bawah:
1. **Navbar** (sama seperti bagian 3).
2. **Tombol kembali**: tulisan "← Kembali ke Katalog".
3. **Area produk** dibagi dua kolom:
   - Kiri: foto produk ukuran besar.
   - Kanan: nama produk, kategori, harga (oranye dan besar), stok tersedia, dan deskripsi singkat.
4. **Pilihan jumlah**: tombol "-", angka jumlah, dan tombol "+".
5. **Tombol "Tambah ke Keranjang"**: tombol oranye berukuran besar.
6. **Footer** (sama seperti bagian 3).

Catatan: jika stok habis, tombol berubah abu-abu dengan tulisan "Stok Habis".

## 7. Halaman Keranjang Belanja
Halaman untuk melihat barang yang dipilih, mengubah jumlah, menghapus barang, dan melihat total harga.

Susunan dari atas ke bawah:
1. **Navbar** (sama seperti bagian 3).
2. **Judul halaman**: tulisan "Keranjang Belanja".
3. **Daftar barang**: setiap barang berisi foto kecil, nama, harga satuan, pilihan jumlah (tombol "-", angka, tombol "+"), subtotal (harga x jumlah), dan tombol "Hapus".
4. **Ringkasan belanja** (kotak di bawah atau di samping daftar): total jumlah barang dan total harga berwarna oranye.
5. **Tombol "Lanjut ke Checkout"**: tombol oranye berukuran besar.
6. **Footer** (sama seperti bagian 3).

Catatan: jika keranjang kosong, tampil tulisan "Keranjang masih kosong" dan tombol "Lihat Katalog".

## 8. Halaman Checkout
Halaman untuk mengisi data pembeli, lalu mengirim pesanan ke WhatsApp admin.

Susunan dari atas ke bawah:
1. **Navbar** (sama seperti bagian 3).
2. **Judul halaman**: tulisan "Checkout".
3. **Formulir data pembeli**: kolom Nama, Nomor WhatsApp, Alamat Lengkap, dan Catatan (boleh dikosongkan).
4. **Ringkasan pesanan**: daftar barang (nama, jumlah, subtotal) dan total harga berwarna oranye.
5. **Tombol "Pesan via WhatsApp"**: tombol oranye berukuran besar. Saat ditekan, WhatsApp terbuka berisi pesan otomatis yang memuat data pembeli, daftar barang, dan total harga.
6. **Footer** (sama seperti bagian 3).

Contoh isi pesan WhatsApp:
Halo ANGLER SHOP, saya mau pesan:
- Joran x1 = Rp100.000
- Kail x3 = Rp30.000
Total: Rp130.000
Nama: (nama pembeli)
Alamat: (alamat pembeli)

Catatan: tombol tidak bisa ditekan jika Nama, Nomor WhatsApp, atau Alamat masih kosong.

## 9. Halaman Login dan Dashboard Admin
Halaman khusus admin untuk mengelola produk dan stok. Admin masuk lewat link "Login Admin" di footer.

### Login Admin
- Kotak di tengah layar berisi kolom Username, kolom Password, dan tombol oranye "Masuk".
- Jika username atau password salah, tampil tulisan merah "Username atau password salah".

### Dashboard Admin
Susunan halaman:
1. **Menu samping (sidebar)**: logo ANGLER SHOP, menu "Produk", dan tombol "Keluar".
2. **Ringkasan** di bagian atas, berisi tiga kotak: Jumlah Produk, Stok Menipis, dan Stok Habis.
3. **Tombol "Tambah Produk"**: tombol oranye di atas tabel.
4. **Tabel produk**: kolom Foto, Nama, Kategori, Harga, Stok, dan Aksi (tombol "Edit" dan "Hapus").
5. **Formulir tambah/ubah produk**: kolom Nama, Kategori (pilihan), Harga, Stok, Deskripsi, dan Foto, dengan tombol oranye "Simpan".

Catatan: stok yang tinggal sedikit ditandai warna oranye di tabel, dan stok 0 ditandai warna merah.

