
# RuangDana - Technology Stack

## 1. Teknologi Wajib

Proyek RuangDana menggunakan empat teknologi utama berikut:

### Vue.js
Digunakan untuk membangun frontend atau antarmuka aplikasi, termasuk halaman, komponen, navigasi, formulir, dan interaksi pengguna.

### Hono
Digunakan untuk membangun backend dan API yang menangani permintaan dari frontend, menjalankan logika aplikasi, serta berkomunikasi dengan database.

### Cloudflare Workers
Digunakan sebagai runtime atau lingkungan untuk menjalankan backend Hono.

### Cloudflare D1
Digunakan sebagai database relasional berbasis SQL untuk menyimpan dan mengelola data aplikasi, seperti akun pengguna, dompet pribadi, ruang kolaborasi, anggota, dan transaksi.

## 2. Teknologi Pendukung

### Vite
Digunakan sebagai build tool dan development server untuk proyek Vue.js.

### HTML
Digunakan untuk menyusun struktur halaman melalui template Vue dan file index.html.

### CSS
Digunakan untuk mengatur desain, tampilan, dan tata letak aplikasi.

### JavaScript
Digunakan untuk menjalankan logika dan interaksi aplikasi, baik pada frontend maupun backend.

### SQL
Digunakan untuk membuat tabel, menyimpan, membaca, memperbarui, dan menghapus data pada Cloudflare D1.

### Node.js
Digunakan sebagai lingkungan untuk menjalankan JavaScript pada proses pengembangan dan menjalankan tools proyek.

### npm
Digunakan untuk mengelola package, menginstal dependency, dan menjalankan script proyek.

### Git dan GitHub
Digunakan untuk mengelola versi kode, menyimpan repository, bekerja menggunakan branch, dan mengintegrasikan pekerjaan Fifi dan Erwin.

### Visual Studio Code
Digunakan sebagai code editor untuk menulis dan mengelola kode proyek.

## 3. Batasan Teknologi

- Mengutamakan empat teknologi wajib yang telah ditentukan.
- Tidak menambahkan framework atau library yang belum diperlukan.
- Tidak menggunakan Supabase sebagai pengganti Cloudflare D1.
- Tidak menggunakan Drizzle ORM untuk tahap awal.
- Mengutamakan pemahaman dasar sebelum menggunakan abstraksi tambahan.
- Menggunakan JavaScript sebagai bahasa pemrograman utama pada tahap awal pengembangan.

## 4. Gambaran Arsitektur

Alur komunikasi aplikasi RuangDana:

Vue.js (Frontend)
       |
       | HTTP Request / Response
       v
Hono (Backend / API)
       |
       | Berjalan di atas
       v
Cloudflare Workers (Runtime)
       |
       | Query SQL
       v
Cloudflare D1 (Database)

Frontend Vue.js mengirimkan permintaan melalui API yang dibuat menggunakan Hono. Hono berjalan di lingkungan Cloudflare Workers dan mengelola proses permintaan serta komunikasi dengan Cloudflare D1.

Database D1 menyimpan data aplikasi dan mengirimkan hasil query kembali melalui backend untuk ditampilkan pada frontend.

## 5. Pembagian Penggunaan Teknologi

### Frontend
- Vue.js
- Vite
- HTML
- CSS
- JavaScript

### Backend dan Database
- Hono
- Cloudflare Workers
- Cloudflare D1
- JavaScript
- SQL

### Pengembangan dan Kolaborasi
- Node.js
- npm
- Visual Studio Code
- Git
- GitHub

## 6. Status

Teknologi wajib telah ditentukan.

Vue.js dan Vite telah digunakan untuk memulai pengembangan frontend.

Hono telah digunakan untuk memulai pengembangan backend pada lingkungan Cloudflare Workers.

Cloudflare D1 dan integrasi seluruh teknologi akan dikembangkan secara bertahap.
