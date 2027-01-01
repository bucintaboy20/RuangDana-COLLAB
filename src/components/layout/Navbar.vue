<script setup>
const menu = [
  { nama: "Beranda", tujuan: "#beranda" },
  { nama: "Tentang", tujuan: "#tentang" },
  { nama: "Fitur", tujuan: "#fitur" }
];
</script>

<template>
  <header class="navbar">
    <h2 class="logo">RuangDana</h2>

    <nav>
      <a
        v-for="item in menu"
        :key="item.nama"
        :href="item.tujuan"
      >
        {{ item.nama }}
      </a>
    </nav>

   <div class="auth">
    <RouterLink to="/login">Masuk</RouterLink>
    <RouterLink to="/register" class="register">Daftar</RouterLink>
  </div>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 7%;
}

.logo {
  color: #214c40;
}

nav,
.auth {
  display: flex;
  gap: 24px;
}

a {
  color: #26352f;
  text-decoration: none;
}

.register {
  background: #214c40;
  color: white;
  padding: 10px 18px;
  border-radius: 8px;
}
</style>
