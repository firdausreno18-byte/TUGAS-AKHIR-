// Mengambil Hono untuk membuat API
import { Hono } from 'hono'
// Data produk contoh, nanti diganti dengan data dari database D1
import { products } from '../src/data/products.js'

// Membuat aplikasi backend
const app = new Hono()

// Kalau alamat /api/products diminta, kirim daftar produk
app.get('/api/products', (c) => {
  return c.json(products) // json = format data yang dikirim
})

// Supaya bisa dijalankan oleh Cloudflare Workers
export default app