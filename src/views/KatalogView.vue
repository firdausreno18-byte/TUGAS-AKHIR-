<script setup>
// ref menyimpan data yang bisa berubah, computed menghitung ulang otomatis
import { ref, computed } from 'vue'
import { products } from '../data/products.js'

// Menyimpan teks yang diketik di kotak pencarian
const kataKunci = ref('')

// Menyaring produk yang namanya mengandung kata kunci
const hasil = computed(() =>
  products.filter((produk) =>
    // toLowerCase membuat huruf besar dan kecil dianggap sama
    produk.name.toLowerCase().includes(kataKunci.value.toLowerCase()),
  ),
)
</script>

<template>
  <!-- Wadah halaman katalog -->
  <section class="katalog">
    <h1>Katalog Produk</h1>
<!-- v-model menghubungkan kotak input dengan kataKunci -->
<input v-model="kataKunci" class="cari" placeholder="Cari produk..." />
<!-- Muncul kalau tidak ada produk yang cocok -->
<p v-if="hasil.length === 0">Produk tidak ditemukan.</p>
    <div class="daftar">
      <!-- v-for membuat satu kartu untuk setiap produk -->
      <div v-for="produk in hasil" :key="produk.id" class="kartu">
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

  /* Tampilan kotak pencarian */
.cari {
  width: 100%;
  max-width: 320px;
  padding: 10px;
  margin-bottom: 16px;
  background-color: #1a1a1a;
  color: #ffffff;
  border: 1px solid #ff6a00; /* garis tepi oranye */
  border-radius: 8px;
}

</style>