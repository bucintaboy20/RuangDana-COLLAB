# Progress RuangDana

Dokumen ini berisi catatan perkembangan pengerjaan proyek RuangDana, mulai dari perencanaan, pengembangan frontend, backend, hingga integrasi sistem.

Terakhir diperbarui: 27 Desember 2026.

## 1. Perencanaan Proyek

- [x] Menentukan nama aplikasi: RuangDana.
- [x] Menentukan slogan: "Atur bersama, tumbuh bersama."
- [x] Menentukan tujuan dan gambaran umum aplikasi.
- [x] Menentukan target pengguna aplikasi.
- [x] Menentukan fitur utama aplikasi.
- [x] Menentukan pembagian tugas antara Fifi dan Erwin.
- [x] Menentukan teknologi yang digunakan.
- [x] Memperbarui dokumentasi proyek sesuai kebutuhan fitur terbaru.

## 2. Progress Frontend (Fifi)

### Persiapan dan Konfigurasi
- [x] Menyiapkan Node.js dan npm.
- [x] Membuat proyek Vue.js menggunakan Vite.
- [x] Menginstal dependency proyek.
- [x] Menjalankan aplikasi melalui development server Vite.
- [x] Menyiapkan struktur folder frontend.

### Pengembangan Tampilan
- [x] Membuat kerangka awal halaman beranda.
- [x] Membuat komponen Navbar.
- [x] Memindahkan Navbar ke folder `components/layout`.
- [x] Membuat halaman HomeView.
- [x] Membuat bagian Hero pada halaman beranda.
- [x] Membuat komponen AboutSection.
- [x] Menghubungkan komponen AboutSection dengan HomeView menggunakan props.
- [x] Menampilkan bagian Hero dan Tentang RuangDana di browser.

### Pekerjaan Selanjutnya
- [ ] Membuat bagian FeaturesSection.
- [ ] Menyelesaikan tampilan halaman beranda.
- [ ] Mengembangkan halaman Login dan Register.
- [ ] Mengembangkan Dashboard.
- [ ] Mengembangkan tampilan Dompet Pribadi.
- [ ] Mengembangkan form dan riwayat transaksi.
- [ ] Mengembangkan laporan keuangan.
- [ ] Mengembangkan halaman Ruang Kolaborasi.
- [ ] Mengembangkan halaman anggota ruang.
- [ ] Mengembangkan halaman pengaturan akun.
- [ ] Mengintegrasikan frontend dengan API backend.

## 3. Progress Backend (Erwin)

### Persiapan dan Konfigurasi
- [x] Memulai persiapan backend menggunakan Hono.
- [x] Menyiapkan backend agar dapat dijalankan pada Cloudflare Workers.
- [x] Membuat endpoint dasar `GET /`.
- [x] Membuat endpoint pemeriksaan kesehatan API `GET /api/health`.

### Pengembangan API
- [x] Membuat endpoint awal `POST /api/transactions`.
- [x] Menambahkan validasi data transaksi.
- [x] Melakukan pengujian endpoint menggunakan PowerShell.
- [x] Melakukan commit dan push untuk progres backend yang telah dibuat.

### Pekerjaan Selanjutnya
- [ ] Menyiapkan dan mengintegrasikan database Cloudflare D1.
- [ ] Mengembangkan sistem registrasi dan login.
- [ ] Mengembangkan pengelolaan Dompet Pribadi.
- [ ] Mengembangkan sistem Ruang Kolaborasi.
- [ ] Mengembangkan kode unik untuk bergabung ke ruang.
- [ ] Mengembangkan pengelolaan anggota dan hak akses.
- [ ] Mengembangkan API pemasukan dan pengeluaran.
- [ ] Mengembangkan perhitungan saldo.
- [ ] Mengembangkan laporan keuangan pribadi dan kolaborasi.
- [ ] Memastikan data pribadi dan data kolaborasi terpisah.

## 4. Progress Git dan Dokumentasi

- [x] Menyiapkan repository GitHub.
- [x] Menyiapkan branch untuk pengembangan frontend dan backend.
- [x] Menentukan `develop` sebagai branch integrasi.
- [x] Menentukan `main` sebagai branch stabil.
- [x] Memperbarui alamat remote repository.
- [x] Memperbarui dokumentasi `PROJECT.md`.
- [x] Memperbarui dokumentasi `TECH_STACK.md`.
- [x] Memperbarui dokumentasi `TASK_BOARD.md`.
- [x] Memperbarui dokumentasi `PROGRESS.md`.
- [x] Memperbarui dokumentasi `DECISIONS.md`.

Catatan: Pembaruan lima dokumen di atas sudah dilakukan dan disimpan secara lokal oleh Fifi. Penerapannya ke branch `develop` masih menunggu koordinasi dan pemeriksaan bersama Erwin.

## 5. Status Umum Proyek

Proyek RuangDana masih dalam tahap pengembangan.

Persiapan proyek, penentuan teknologi, dokumentasi, serta dasar pengembangan frontend dan backend telah dilakukan. Pengembangan fitur utama, integrasi database, integrasi API, dan pengujian keseluruhan sistem masih perlu dilanjutkan.

Pengembangan frontend dan backend dilakukan secara terpisah sesuai pembagian tugas, kemudian akan diintegrasikan melalui branch `develop`.
