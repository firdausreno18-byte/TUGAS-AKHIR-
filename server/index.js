// Mengambil Hono untuk membuat API
import { Hono } from 'hono'

// Membuat aplikasi backend
const app = new Hono()

// Kalau alamat /api/products diminta, ambil data dari database
app.get('/api/products', async (c) => {
  // c.env.DB = database D1 (nama binding di wrangler.jsonc)
  // SELECT * artinya ambil semua kolom, ORDER BY id artinya urut nomor
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM products ORDER BY id',
  ).all()

  return c.json(results) // kirim hasilnya dalam format JSON
})

// Supaya bisa dijalankan oleh Cloudflare Workers
export default app