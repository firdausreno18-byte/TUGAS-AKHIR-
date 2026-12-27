<script setup>
// RouterLink untuk pindah ke halaman detail
import { RouterLink } from 'vue-router'
// ref menyimpan data yang bisa berubah, computed menghitung ulang otomatis
import { ref, computed } from 'vue'
import { products } from '../data/products.js'

const kataKunci = ref('') // teks pencarian
const kategoriDipilih = ref('Semua') // kategori yang sedang aktif

// Daftar tombol kategori
const daftarKategori = [
  'Semua', 'Joran', 'Reel', 'Umpan dan Pelet',
  'Kail', 'Essen Ikan', 'Senar dan Aksesori',
]

// Produk harus cocok dengan kategori DAN kata kunci
const hasil = computed(() =>
  products.filter((produk) => {
    const cocokKategori =
      kategoriDipilih.value === 'Semua' || produk.category === kategoriDipilih.value
    const cocokNama = produk.name.toLowerCase().includes(kataKunci.value.toLowerCase())
    return cocokKategori && cocokNama
  }),
)
</script>

<template>
  <section class="katalog">
    <h1>Katalog Produk</h1>

    <!-- Kotak pencarian -->
    <input v-model="kataKunci" class="cari" placeholder="Cari produk..." />

    <!-- Tombol kategori; @click dijalankan saat tombol diklik -->
    <div class="kategori">
      <button
        v-for="kategori in daftarKategori"
        :key="kategori"
        :class="{ aktif: kategori === kategoriDipilih }"
        @click="kategoriDipilih = kategori"
      >
        {{ kategori }}
      </button>
    </div>

    <p v-if="hasil.length === 0">Produk tidak ditemukan.</p>

    <!-- Kartu produk -->
    <div class="daftar">
  <!-- Seluruh kartu menjadi link ke halaman detail sesuai id -->
  <RouterLink
    v-for="produk in hasil"
    :key="produk.id"
    :to="`/produk/${produk.id}`"
    class="kartu"
  >
    <h3>{{ produk.name }}</h3>
    <p>{{ produk.category }}</p>
    <p class="harga">Rp {{ produk.price.toLocaleString('id-ID') }}</p>
  </RouterLink>
</div>
  </section>
</template>

<style scoped>
.katalog { padding: 32px; }

/* Kotak pencarian */
.cari {
  width: 100%;
  max-width: 320px;
  padding: 10px;
  background-color: #1a1a1a;
  color: #ffffff;
  border: 1px solid #ff6a00;
  border-radius: 8px;
}

/* Barisan tombol kategori */
.kategori {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0;
}
.kategori button {
  padding: 8px 14px;
  background-color: #1a1a1a;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
/* Tombol yang sedang dipilih berwarna oranye */
.kategori button.aktif { background-color: #ff6a00; }

/* Susunan dan tampilan kartu */
.daftar {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}
.kartu {
  background-color: #1a1a1a;
  padding: 16px;
  border-radius: 8px;
}
.harga {
  color: #ff6a00;
  font-weight: bold;
}
/* Teks kartu tetap putih dan tanpa garis bawah */
a.kartu {
  color: #ffffff;
  text-decoration: none;
}
</style>