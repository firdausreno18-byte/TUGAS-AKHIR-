<script setup>
// ref menyimpan data yang bisa berubah
import { ref } from 'vue'
// useRoute membaca alamat halaman yang sedang dibuka
import { useRoute, RouterLink } from 'vue-router'
import { products } from '../data/products.js'
// Mengambil fungsi penambah barang dari keranjang.js
import { tambahKeKeranjang } from '../data/keranjang.js'

const route = useRoute()
// Mencari produk sesuai id di alamat
const produk = products.find((item) => item.id === Number(route.params.id))

const pesan = ref('') // pemberitahuan setelah tombol diklik

// Dijalankan saat tombol diklik
function tambah() {
  tambahKeKeranjang(produk)
  pesan.value = 'Produk ditambahkan ke keranjang.'
}
</script>

<template>
  <section class="detail">
    <RouterLink to="/katalog">← Kembali ke Katalog</RouterLink>

    <div v-if="produk" class="kotak">
      <h1>{{ produk.name }}</h1>
      <p>Kategori: {{ produk.category }}</p>
      <p class="harga">Rp {{ produk.price.toLocaleString('id-ID') }}</p>
      <!-- @click menjalankan fungsi tambah -->
      <button @click="tambah">Tambah ke Keranjang</button>
      <p>{{ pesan }}</p>
    </div>

    <p v-else>Produk tidak ditemukan.</p>
  </section>
</template>

<style scoped>
.detail { padding: 32px; }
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
/* Tombol oranye */
button {
  padding: 10px 16px;
  background-color: #ff6a00;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>