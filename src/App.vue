<script setup>
// Mengambil komponen navbar dari folder components
import NavBar from './components/NavBar.vue'
// RouterView adalah tempat halaman ditampilkan sesuai alamat
import { RouterView } from 'vue-router'
</script>

<template>
  <!-- Navbar muncul di semua halaman -->
  <NavBar />

  <!-- Isi halaman akan muncul di sini (belum ada halamannya) -->
  <RouterView />
</template>

<style>
/* Tanpa "scoped", jadi berlaku untuk seluruh website */
body {
  margin: 0; /* menghilangkan jarak di tepi layar */
  background-color: #0d0d0d; /* latar gelap */
  color: #ffffff; /* teks putih */
  font-family: Arial, sans-serif; /* jenis huruf */
}
</style>