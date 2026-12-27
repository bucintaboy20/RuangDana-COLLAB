# DECISIONS

Dokumen ini mencatat keputusan penting yang telah disepakati dalam pengembangan RuangDana.

## 1. Identitas Proyek
- Nama aplikasi: RuangDana.
- Slogan: Atur bersama, tumbuh bersama.
- Bahasa aplikasi: Indonesia.
- Mata uang: Rupiah (IDR).
- Karakter desain: Modern dan ramah.
- Fokus ruang kolaborasi: membantu pasangan, khususnya pasangan yang sedang mempersiapkan pernikahan, mencatat dan memantau tabungan serta pengeluaran bersama.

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
- Fitur realtime direncanakan menggunakan WebSocket dengan Cloudflare Durable Objects, sementara Cloudflare D1 tetap menjadi penyimpanan data utama.

## 3. Fitur Utama

### A. Autentikasi Pengguna
- Pengguna dapat melakukan registrasi dan login.
- Setiap akun yang berhasil didaftarkan otomatis memiliki satu dompet pribadi.

### B. Dompet Pribadi
- Setiap pengguna memiliki buku kas pribadi yang terpisah dari ruang kolaborasi.
- Pengguna dapat mencatat pemasukan dan pengeluaran pribadi.
- Setiap transaksi memiliki nominal, kategori, tanggal, dan keterangan.
- Pemilik dapat melihat, mengedit, dan menghapus transaksi pribadi.
- Pengguna dapat melihat riwayat dan laporan keuangan pribadi.
- Data dompet pribadi hanya dapat diakses oleh pemilik akun.

### C. Ruang Kolaborasi
- Pengguna dapat membuat beberapa ruang keuangan bersama.
- Ruang kolaborasi terutama ditujukan untuk pasangan yang mempersiapkan pernikahan dan ingin mengelola tabungan nikah bersama.
- Setiap ruang memiliki kode undangan unik untuk bergabung.
- Pengguna harus memasukkan kode yang sesuai untuk bergabung ke ruang.
- Pengguna dapat melihat daftar ruang yang diikuti.
- Setiap ruang memiliki satu atau lebih admin.
- Admin dapat mengelola anggota, mengangkat admin lain, dan menghapus ruang.
- Anggota biasa tidak memiliki hak untuk mengelola anggota atau menghapus ruang.
- Semua anggota aktif dapat melihat saldo dan riwayat transaksi ruang.
- Anggota boleh keluar dari ruang.
- Anggota yang keluar tidak lagi dapat mengakses ruang, tetapi transaksi yang pernah dibuatnya tetap menjadi bagian dari riwayat ruang.
- Admin terakhir harus mengangkat anggota aktif lain menjadi admin sebelum keluar dari ruang.

### D. Transaksi Ruang Kolaborasi
- Semua anggota aktif dapat melihat seluruh transaksi bersama.
- Semua anggota aktif dapat menambahkan pemasukan dan pengeluaran.
- Pembuat transaksi dapat mengedit dan menghapus transaksi yang dibuatnya sendiri.
- Admin dapat mengedit dan menghapus seluruh transaksi dalam ruang.
- Anggota biasa tidak dapat mengedit atau menghapus transaksi yang dibuat anggota lain.
- Setiap transaksi memiliki nominal, kategori, tanggal, dan keterangan.
- Setiap transaksi mencatat identitas pembuat, pengubah terakhir, waktu pembuatan, dan waktu perubahan.
- Backend wajib memeriksa keanggotaan aktif serta hak akses sebelum mengizinkan perubahan atau penghapusan transaksi.
- Ruang memiliki riwayat transaksi dan saldo bersama.

### E. Sinkronisasi Realtime
- Perubahan transaksi ruang, termasuk penambahan, pengeditan, dan penghapusan, harus diberitahukan kepada anggota lain yang sedang membuka ruang.
- Tampilan saldo dan riwayat transaksi anggota lain diperbarui setelah perubahan berhasil disimpan.
- Cloudflare D1 menjadi sumber data utama.
- WebSocket digunakan untuk menyampaikan pemberitahuan perubahan. Jika koneksi terputus, aplikasi dapat mengambil ulang data terbaru melalui API.

### F. Laporan Keuangan
- Menampilkan laporan pemasukan dan pengeluaran dompet pribadi.
- Menampilkan laporan pemasukan dan pengeluaran setiap ruang kolaborasi.
- Menampilkan ringkasan saldo dan riwayat transaksi berdasarkan periode.
- Laporan pribadi dan laporan kolaborasi ditampilkan secara terpisah.

### G. Aturan Perhitungan Keuangan
- Saldo awal dompet pribadi adalah Rp0.
- Saldo awal setiap ruang kolaborasi adalah Rp0.
- Saldo dihitung dari total pemasukan dikurangi total pengeluaran.
- Data dompet pribadi dan ruang kolaborasi tidak boleh tercampur.

### H. Penghapusan Ruang
- Hanya admin aktif yang dapat menghapus ruang.
- Sistem harus meminta konfirmasi sebelum penghapusan.
- Penghapusan ruang bersifat permanen.
- Penghapusan ruang menghapus data anggota dan transaksi yang terkait dengan ruang tersebut.
- Penghapusan ruang tidak boleh menghapus dompet pribadi maupun transaksi pribadi anggota.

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
