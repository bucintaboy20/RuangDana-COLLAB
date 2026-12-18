
# RuangDana - Technology Stack

## 1. Teknologi Wajib

Proyek RuangDana wajib menggunakan empat teknologi berikut:

### Vue.js
Digunakan untuk membangun frontend atau antarmuka aplikasi.

### Hono
Digunakan untuk membangun backend dan API yang menghubungkan frontend dengan database.

### Cloudflare Workers
Digunakan sebagai lingkungan untuk menjalankan backend Hono.

### Cloudflare D1
Digunakan sebagai database untuk menyimpan data aplikasi.

## 2. Teknologi Pendukung

### Vite
Digunakan sebagai build tool dan development server untuk Vue.js.

### HTML
Digunakan untuk menyusun struktur halaman melalui template Vue dan index.html.

### CSS
Digunakan untuk mengatur desain dan tata letak aplikasi.

### JavaScript
Digunakan untuk logika dan interaksi aplikasi.

### SQL
Digunakan untuk membuat tabel, menyimpan, membaca, dan mengelola data di Cloudflare D1.

## 3. Batasan Teknologi

- Mengutamakan empat teknologi wajib.
- Tidak menambahkan framework atau library yang belum diperlukan.
- Tidak menggunakan Supabase sebagai pengganti Cloudflare D1.
- Tidak menggunakan Drizzle ORM untuk tahap awal.
- Mengutamakan pemahaman dasar sebelum menggunakan abstraksi tambahan.

## 4. Gambaran Arsitektur

Vue.js (Frontend)
       |
       v
Hono (API / Backend)
       |
       v
Cloudflare Workers
       |
       v
Cloudflare D1 (Database)

## 5. Status

Teknologi wajib sudah ditentukan.
Implementasi dan integrasi dilakukan secara bertahap.
