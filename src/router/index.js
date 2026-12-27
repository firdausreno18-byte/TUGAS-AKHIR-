// Mengambil fungsi pembuat router dari Vue Router
import { createRouter, createWebHistory } from 'vue-router'
// Mengambil semua halaman
import HomeView from '../views/HomeView.vue'
import KatalogView from '../views/KatalogView.vue'
import DetailView from '../views/DetailView.vue'

const router = createRouter({
  // Membuat alamat halaman tampil bersih, tanpa tanda #
  history: createWebHistory(import.meta.env.BASE_URL),
  // Daftar alamat dan halaman yang ditampilkan
  routes: [
    { path: '/', name: 'beranda', component: HomeView },
    { path: '/katalog', name: 'katalog', component: KatalogView },
    // :id adalah bagian yang berubah sesuai nomor produk
    { path: '/produk/:id', name: 'detail', component: DetailView },
  ],
})

// Membagikan router supaya bisa dipakai di main.js
export default router