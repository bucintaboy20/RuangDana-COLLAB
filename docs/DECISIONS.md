
# DECISIONS

Dokumen ini mencatat keputusan penting yang telah disepakati dalam pengembangan RuangDana.

## 1. Identitas Proyek
- Nama aplikasi: RuangDana.
- Slogan: Atur bersama, tumbuh bersama.
- Bahasa aplikasi: Indonesia.
- Mata uang: Rupiah (IDR).
- Karakter desain: Modern dan ramah.

## 2. Teknologi
Teknologi wajib:
- Vue.js sebagai frontend.
- Hono sebagai backend.
- Cloudflare Workers sebagai runtime backend.
- Cloudflare D1 sebagai database.

Teknologi pendukung:
- Vite.
- HTML, CSS, JavaScript, dan SQL.

Keputusan tambahan:
- Tidak menggunakan Drizzle ORM pada tahap awal.
- Tidak menambahkan library atau framework yang tidak diperlukan.
- Mengutamakan teknologi wajib dari dosen.

## 3. Fitur Utama
- Registrasi dan login pengguna.
- Membuat beberapa ruang keuangan.
- Mengundang dan mengelola anggota.
- Hak akses admin dan anggota.
- Mencatat pemasukan dan pengeluaran.
- Menampilkan saldo dan riwayat transaksi.
- Saldo awal setiap ruang adalah Rp0.
- Saldo dihitung dari total pemasukan dikurangi total pengeluaran.

## 4. Pembagian Tanggung Jawab

### Erwin: Backend dan Database
- Mengembangkan backend menggunakan Hono.
- Mengelola Cloudflare Workers.
- Merancang dan mengelola Cloudflare D1.
- Membuat API dan logika aplikasi.
- Mengelola autentikasi, otorisasi, ruang keuangan, dan transaksi.

### Fifi: Frontend
- Mengembangkan frontend menggunakan Vue.js.
- Membuat tampilan dan komponen antarmuka.
- Mengembangkan halaman, formulir, dan interaksi pengguna.
- Menghubungkan frontend dengan API.
- Menampilkan data dari backend.

## 5. Prinsip Kolaborasi
- Erwin dan Fifi memiliki fokus pekerjaan utama masing-masing.
- Keduanya tetap saling menjelaskan hasil pekerjaan.
- Keduanya saling membantu ketika mengalami kesulitan.
- Keduanya harus memahami keseluruhan sistem RuangDana.
- Pengembangan dilakukan secara bertahap.
- Perubahan keputusan penting harus diperbarui dalam dokumentasi.

## 6. Strategi Git
- main digunakan untuk versi stabil.
- develop digunakan untuk integrasi pekerjaan.
- feature branches digunakan untuk pengembangan fitur.
- Perubahan diintegrasikan melalui develop sebelum masuk ke main.

## 7. Prinsip Pengembangan
- Mengutamakan kesederhanaan dan kemudahan pemahaman.
- Menghindari teknologi tambahan yang tidak diperlukan.
- Memahami kode, bukan sekadar menyalin.
- Menguji fitur sebelum integrasi.
- Menjaga komunikasi dan dokumentasi bersama.
