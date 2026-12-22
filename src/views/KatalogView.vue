<script setup>
// Mengambil data produk dari file products.js
import { products } from '../data/products.js'
</script>

<template>
  <!-- Wadah halaman katalog -->
  <section class="katalog">
    <h1>Katalog Produk</h1>

    <div class="daftar">
      <!-- v-for membuat satu kartu untuk setiap produk -->
      <div v-for="produk in products" :key="produk.id" class="kartu">
        <h3>{{ produk.name }}</h3>
        <p>{{ produk.category }}</p>
        <!-- toLocaleString memberi titik pemisah ribuan -->
        <p class="harga">Rp {{ produk.price.toLocaleString('id-ID') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Jarak isi halaman dari tepi layar */
.katalog {
  padding: 32px;
}

/* Menyusun kartu dalam kolom yang menyesuaikan lebar layar */
.daftar {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px; /* jarak antarkartu */
}

/* Tampilan kotak kartu produk */
.kartu {
  background-color: #1a1a1a;
  padding: 16px;
  border-radius: 8px; /* sudut membulat */
}

/* Harga berwarna oranye */
.harga {
  color: #ff6a00;
  font-weight: bold;
}
</style>