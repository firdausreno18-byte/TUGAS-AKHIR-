<script setup>
// computed menghitung ulang otomatis saat data berubah
import { computed } from 'vue'
import { keranjang } from '../data/keranjang.js'

// Total harga = jumlah dari (harga x jumlah) setiap barang
const total = computed(() =>
  keranjang.reduce((hasil, item) => hasil + item.price * item.jumlah, 0),
)

// Mengurangi jumlah; kalau tinggal 1, barang dihapus
function kurang(item) {
  if (item.jumlah > 1) {
    item.jumlah--
  } else {
    // splice menghapus 1 barang pada posisi tersebut
    keranjang.splice(keranjang.indexOf(item), 1)
  }
}
</script>

<template>
  <section class="halaman">
    <h1>Keranjang Belanja</h1>

    <p v-if="keranjang.length === 0">Keranjang masih kosong.</p>

    <!-- Satu baris untuk setiap barang -->
    <div v-for="item in keranjang" :key="item.id" class="baris">
      <span>{{ item.name }}</span>
      <span>
        <button @click="kurang(item)">-</button>
        {{ item.jumlah }}
        <button @click="item.jumlah++">+</button>
      </span>
      <span>Rp {{ (item.price * item.jumlah).toLocaleString('id-ID') }}</span>
    </div>

    <h2>Total: Rp {{ total.toLocaleString('id-ID') }}</h2>
  </section>
</template>

<style scoped>
.halaman { padding: 32px; }

/* Baris barang: nama, jumlah, dan harga */
.baris {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px;
  margin-bottom: 8px;
  background-color: #1a1a1a;
  border-radius: 8px;
}
/* Tombol tambah dan kurang */
button {
  width: 32px;
  height: 32px;
  background-color: #ff6a00;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
h2 { color: #ff6a00; }
</style>