// reactive membuat tampilan otomatis berubah saat isi keranjang berubah
import { reactive } from 'vue'

// Daftar barang di keranjang, awalnya kosong
export const keranjang = reactive([])

// Fungsi untuk memasukkan produk ke keranjang
export function tambahKeKeranjang(produk) {
  // Cek apakah produk sudah ada di keranjang
  const item = keranjang.find((barang) => barang.id === produk.id)

  if (item) {
    item.jumlah++ // sudah ada: jumlahnya ditambah 1
  } else {
    // belum ada: masukkan dengan jumlah 1 (...produk menyalin datanya)
    keranjang.push({ ...produk, jumlah: 1 })
  }
}
