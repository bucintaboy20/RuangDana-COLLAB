
# RuangDana - Project Decisions

## 1. Identitas Proyek

- Nama aplikasi: RuangDana.
- Slogan: Atur bersama, tumbuh bersama.
- Karakter desain: Modern dan ramah.
- Bahasa aplikasi: Indonesia.
- Mata uang: Rupiah (IDR).

## 2. Keputusan Teknologi

Teknologi wajib:

- Vue.js untuk frontend.
- Hono untuk backend.
- Cloudflare Workers untuk menjalankan backend.
- Cloudflare D1 untuk database.

Teknologi pendukung:

- Vite sebagai build tool.
- HTML, CSS, dan JavaScript untuk pengembangan frontend.
- SQL untuk pengelolaan database.

Drizzle ORM dan library tambahan lainnya tidak digunakan pada tahap awal kecuali ada kebutuhan yang jelas.

## 3. Keputusan Fitur

- Pengguna dapat mendaftar dan login.
- Pengguna dapat membuat beberapa ruang keuangan.
- Setiap ruang memiliki anggota dan hak akses.
- Terdapat peran admin dan anggota.
- Pengguna dapat mencatat pemasukan dan pengeluaran.
- Saldo awal setiap ruang adalah Rp0.
- Saldo dihitung dari total pemasukan dikurangi total pengeluaran.
- Riwayat transaksi dapat dilihat oleh anggota sesuai hak aksesnya.

## 4. Keputusan Kolaborasi

- Erwin bertanggung jawab utama pada frontend.
- Fifi bertanggung jawab utama pada backend dan database.
- Keduanya wajib memahami keseluruhan aplikasi.
- Pekerjaan dilakukan pada branch masing-masing.
- develop menjadi branch integrasi.
- main menjadi branch versi stabil.
- Perubahan penting dicatat dalam dokumentasi.

## 5. Prinsip Pengembangan

- Mengutamakan kesederhanaan.
- Tidak menambahkan teknologi tanpa kebutuhan yang jelas.
- Mempelajari kode sebelum menggunakannya.
- Menguji setiap fitur sebelum melanjutkan.
- Menjaga komunikasi dan konsistensi dokumentasi.

## 6. Status Keputusan

Keputusan di atas merupakan kesepakatan awal tim dan dapat diperbarui melalui diskusi bersama.
