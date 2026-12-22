// Mengambil fungsi pembuat router dari Vue Router
import { createRouter, createWebHistory } from 'vue-router'
// Mengambil halaman Beranda
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  // Membuat alamat halaman tampil bersih, tanpa tanda #
  history: createWebHistory(import.meta.env.BASE_URL),
  // Daftar alamat dan halaman yang ditampilkan
  routes: [
    {
      path: '/', // alamat utama website
      name: 'beranda', // nama panggilan halaman
      component: HomeView, // halaman yang ditampilkan
    },
  ],
})

// Membagikan router supaya bisa dipakai di main.js
export default router