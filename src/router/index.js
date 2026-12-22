// Mengambil fungsi pembuat router dari Vue Router
import { createRouter, createWebHistory } from 'vue-router'
// Mengambil halaman Beranda dan Katalog
import HomeView from '../views/HomeView.vue'
import KatalogView from '../views/KatalogView.vue'

const router = createRouter({
  // Membuat alamat halaman tampil bersih, tanpa tanda #
  history: createWebHistory(import.meta.env.BASE_URL),
  // Daftar alamat dan halaman yang ditampilkan
  routes: [
    {
      path: '/', // alamat utama website
      name: 'beranda',
      component: HomeView,
    },
    {
      path: '/katalog', // alamat halaman katalog
      name: 'katalog',
      component: KatalogView,
    },
  ],
})

// Membagikan router supaya bisa dipakai di main.js
export default router