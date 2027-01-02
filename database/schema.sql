-- Membuat tabel products kalau belum ada
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY,  -- nomor unik produk
  name TEXT NOT NULL,      -- nama produk, wajib diisi
  category TEXT NOT NULL,  -- kategori
  price INTEGER NOT NULL   -- harga dalam rupiah
);

-- Memasukkan 6 produk awal (dilewati kalau id sudah ada)
INSERT OR IGNORE INTO products (id, name, category, price) VALUES
  (1, 'Joran Pancing', 'Joran', 350000),
  (2, 'Reel Daido Spinning', 'Reel', 250000),
  (3, 'Pelet Ikan Bandul Galatama', 'Umpan dan Pelet', 15000),
  (4, 'Kail Pancing Pack', 'Kail', 10000),
  (5, 'Essen Ikan Aroma Jambu', 'Essen Ikan', 70000),
  (6, 'Senar Pancing Sinory', 'Senar dan Aksesori', 35000);