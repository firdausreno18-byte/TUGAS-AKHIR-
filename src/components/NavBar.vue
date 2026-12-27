<script setup>
// Bagian logika navbar. Masih kosong karena belum dibutuhkan.
</script>

<template>
  <!-- nav adalah wadah menu navigasi -->
  <nav class="navbar">
    <!-- Nama sekaligus logo toko -->
    <div class="logo">ANGLER <span>SHOP</span></div>

    <!-- Daftar menu, belum bisa diklik -->
    <ul class="menu">
      <!-- RouterLink pindah halaman tanpa memuat ulang website -->
<li><RouterLink to="/">Beranda</RouterLink></li>
      <li><RouterLink to="/katalog">Katalog</RouterLink></li>
      <li><RouterLink to="/keranjang">Keranjang</RouterLink></li>
    </ul>
  </nav>
</template>

<style scoped>
/* Mengatur kotak navbar */
.navbar {
  display: flex; /* menyusun isi ke samping */
  justify-content: space-between; /* logo di kiri, menu di kanan */
  align-items: center; /* rata tengah secara tegak */
  flex-wrap: wrap; /* pindah baris kalau layar sempit */
  padding: 16px 32px; /* jarak di dalam kotak */
  background-color: #1a1a1a;
  color: #ffffff;
}

/* Mengatur tulisan logo */
.logo {
  font-size: 22px;
  font-weight: bold;
}

/* Kata SHOP berwarna oranye */
.logo span {
  color: #ff6a00;
}

/* Menyusun menu ke samping tanpa titik daftar */
.menu {
  display: flex;
  gap: 24px; /* jarak antarmenu */
  list-style: none;
}

/* Warna link putih dan tanpa garis bawah */
.menu a {
  color: #ffffff;
  text-decoration: none;
}

/* Warna oranye saat kursor di atas link */
.menu a:hover {
  color: #ff6a00;

}
</style>