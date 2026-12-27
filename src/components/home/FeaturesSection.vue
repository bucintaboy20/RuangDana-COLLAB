
<script setup>
const features = [
  {
    judul: 'Dompet Pribadi',
    deskripsi: 'Catat pemasukan dan pengeluaran pribadi secara mandiri, lengkap dengan riwayat dan laporan keuangan.'
  },
  {
    judul: 'Ruang Kolaborasi',
    deskripsi: 'Buat ruang keuangan bersama dan undang anggota menggunakan kode ruang khusus.'
  },
  {
    judul: 'Manajemen Anggota',
    deskripsi: 'Kelola anggota dan hak akses dalam ruang kolaborasi sesuai peran masing-masing.'
  },
  {
    judul: 'Pencatatan Transaksi',
    deskripsi: 'Catat pemasukan dan pengeluaran, lengkap dengan nominal, kategori, tanggal, dan keterangan.'
  },
  {
    judul: 'Laporan Keuangan',
    deskripsi: 'Pantau total pemasukan, pengeluaran, dan saldo secara terpisah untuk dompet pribadi maupun ruang kolaborasi.'
  }
]
</script>

<template>
  <section class="features" id="fitur">
    <div class="features-content">
      <h2>Fitur RuangDana</h2>
      <p class="subtitle">
        Kelola keuangan pribadi dan bersama dengan lebih mudah, transparan, dan terorganisir.
      </p>

      <div class="feature-list">
        <div
          v-for="(feature, index) in features"
          :key="index"
          class="feature-card"
        >
          <h3>{{ feature.judul }}</h3>
          <p>{{ feature.deskripsi }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features {
  padding: 80px 7%;
  background: #f5f7f3;
  text-align: center;
}

.features-content {
  max-width: 1100px;
  margin: auto;
}

h2 {
  color: #214c40;
  font-size: 32px;
  margin-bottom: 12px;
}

.subtitle {
  color: #26352f;
  margin-bottom: 40px;
  line-height: 1.7;
}

.feature-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}

.feature-card {
  background: white;
  padding: 28px 22px;
  border-radius: 12px;
  text-align: left;
}

.feature-card h3 {
  color: #214c40;
  margin-bottom: 12px;
}

.feature-card p {
  color: #26352f;
  line-height: 1.6;
}
</style>
