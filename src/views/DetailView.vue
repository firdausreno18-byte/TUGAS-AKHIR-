<script setup>
// useRoute dipakai untuk membaca alamat halaman yang sedang dibuka
import { useRoute, RouterLink } from 'vue-router'
import { products } from '../data/products.js'

const route = useRoute()

// Mencari produk yang id-nya sama dengan angka di alamat
// Number mengubah teks "2" menjadi angka 2
const produk = products.find((item) => item.id === Number(route.params.id))
</script>

<template>
  <section class="detail">
    <!-- Tombol kembali ke katalog -->
    <RouterLink to="/katalog">← Kembali ke Katalog</RouterLink>

    <!-- Tampil kalau produknya ada -->
    <div v-if="produk" class="kotak">
      <h1>{{ produk.name }}</h1>
      <p>Kategori: {{ produk.category }}</p>
      <p class="harga">Rp {{ produk.price.toLocaleString('id-ID') }}</p>
    </div>

    <!-- Tampil kalau id tidak ditemukan -->
    <p v-else>Produk tidak ditemukan.</p>
  </section>
</template>

<style scoped>
/* Jarak isi halaman */
.detail { padding: 32px; }

/* Link kembali berwarna oranye */
.detail a { color: #ff6a00; }

/* Kotak informasi produk */
.kotak {
  max-width: 480px;
  margin-top: 16px;
  padding: 24px;
  background-color: #1a1a1a;
  border-radius: 8px;
}

.harga {
  color: #ff6a00;
  font-weight: bold;
}
</style>