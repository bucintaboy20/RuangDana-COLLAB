<script setup>
import AboutSection from '../components/home/Aboutsection.vue'
import FeaturesSection from '../components/home/FeaturesSection.vue'
import Navbar from '../components/layout/Navbar.vue'
const judul = 'Atur Bersama, Tumbuh Bersama'
const deskripsi =
  'Kelola keuangan bersama pasangan, keluarga, dan teman dalam satu ruang yang lebih mudah dan transparan.'

</script>
<template>
  <Navbar />
  <main class="hero" id="beranda">
    <div class="hero-content">
      <h1>{{ judul }}</h1>

      <p>{{ deskripsi }}</p>

      <div class="hero-actions">
        <a href="#fitur" class="btn-primary">
          Pelajari Fitur
        </a>

        <RouterLink to="/register" class="btn-secondary">
          Mulai Sekarang
        </RouterLink>
      </div>
    </div>
  </main>

  <AboutSection
    judul="Tentang RuangDana"
    deskripsi="RuangDana merupakan aplikasi pengelolaan keuangan yang membantu pengguna mencatat dan memantau keuangan pribadi maupun bersama dalam satu platform.
Melalui fitur Dompet Pribadi dan Ruang Kolaborasi, pengguna dapat mengelola pemasukan, pengeluaran, serta laporan keuangan secara lebih mudah, terorganisir, dan transparan.
Atur bersama, tumbuh bersama."
  />
  <FeaturesSection />
</template>

<style scoped>
.hero {
  min-height: 75vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 7%;
  text-align: center;
  background: #f5f7f3;
}

.hero-content {
  max-width: 750px;
}

h1 {
  color: #214c40;
  font-size: 48px;
  margin-bottom: 20px;
}

p {
  color: #26352f;
  font-size: 18px;
  line-height: 1.7;
  margin-bottom: 30px;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

a {
  text-decoration: none;
  padding: 12px 24px;
  border-radius: 8px;
}

.btn-primary {
  background: #214c40;
  color: white;
}

.btn-secondary {
  border: 1px solid #214c40;
  color: #214c40;
}
</style>
