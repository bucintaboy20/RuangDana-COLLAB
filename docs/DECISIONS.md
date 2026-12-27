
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

### A. Autentikasi Pengguna
- Pengguna dapat melakukan registrasi dan login.
- Setiap akun yang berhasil didaftarkan otomatis memiliki satu dompet pribadi.

### B. Dompet Pribadi
- Setiap pengguna memiliki buku kas pribadi yang terpisah dari ruang kolaborasi.
- Pengguna dapat mencatat pemasukan dan pengeluaran pribadi.
- Setiap transaksi memiliki nominal, kategori, tanggal, dan keterangan.
- Pengguna dapat melihat, mengedit, dan menghapus transaksi pribadi.
- Pengguna dapat melihat riwayat dan laporan keuangan pribadi.
- Data dompet pribadi hanya dapat diakses oleh pemilik akun.

### C. Ruang Kolaborasi
- Pengguna dapat membuat beberapa ruang keuangan bersama.
- Setiap ruang memiliki kode unik untuk bergabung.
- Pengguna harus memasukkan kode yang sesuai untuk bergabung ke ruang.
- Pengguna dapat melihat daftar ruang yang diikuti.
- Setiap ruang memiliki pembuat atau admin.
- Admin dapat mengelola anggota dan menghapus ruang.
- Anggota biasa tidak memiliki hak untuk mengelola anggota atau menghapus ruang.

### D. Transaksi Ruang Kolaborasi
- Semua anggota ruang dapat melihat transaksi bersama.
- Semua anggota dapat menambahkan pemasukan dan pengeluaran.
- Setiap transaksi memiliki nominal, kategori, tanggal, dan keterangan.
- Ruang memiliki riwayat transaksi dan saldo bersama.
- Hak edit dan hapus transaksi bersama mengikuti aturan akses yang akan ditetapkan lebih lanjut.

### E. Laporan Keuangan
- Menampilkan laporan pemasukan dan pengeluaran dompet pribadi.
- Menampilkan laporan pemasukan dan pengeluaran setiap ruang kolaborasi.
- Menampilkan ringkasan saldo dan riwayat transaksi berdasarkan periode.
- Laporan pribadi dan laporan kolaborasi ditampilkan secara terpisah.

### F. Aturan Perhitungan Keuangan
- Saldo awal dompet pribadi adalah Rp0.
- Saldo awal setiap ruang kolaborasi adalah Rp0.
- Saldo dihitung dari total pemasukan dikurangi total pengeluaran.
- Data dompet pribadi dan ruang kolaborasi tidak boleh tercampur.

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
