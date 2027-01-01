
<script setup>
import { ref } from 'vue'

const nama = ref('')
const email = ref('')
const password = ref('')
const konfirmasiPassword = ref('')
</script>

<template>
  <main class="register-page">
    <div class="register-card">
      <h1>RuangDana</h1>
      <h2>Buat Akun Baru</h2>
      <p>Mulai kelola keuangan pribadi dan bersama.</p>

      <form @submit.prevent>
        <label>Nama Lengkap</label>
        <input
          v-model="nama"
          type="text"
          placeholder="Masukkan nama lengkap"
          required
        />

        <label>Email</label>
        <input
          v-model="email"
          type="email"
          placeholder="contoh: nama@gmail.com"
          required
        />

        <label>Password</label>
        <input
          v-model="password"
          type="password"
          placeholder="Buat password"
          required
        />

        <label>Konfirmasi Password</label>
        <input
          v-model="konfirmasiPassword"
          type="password"
          placeholder="Ulangi password"
          required
        />

        <button type="submit">Daftar Sekarang</button>
      </form>

      <p class="login-link">
        Sudah punya akun?
        <RouterLink to="/login">Masuk di sini</RouterLink>
      </p>
    </div>
  </main>
</template>

<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f7f3;
  padding: 30px 20px;
}

.register-card {
  width: 100%;
  max-width: 440px;
  padding: 35px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

h1 {
  color: #214c40;
  text-align: center;
  margin-bottom: 25px;
}

h2 {
  color: #26352f;
  font-size: 23px;
}

.register-card > p {
  color: #718078;
  margin: 10px 0 22px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

label {
  color: #26352f;
  font-weight: 600;
  text-align: left;
}

input {
  padding: 12px;
  border: 1px solid #d5ddd8;
  border-radius: 8px;
  margin-bottom: 8px;
}

button {
  padding: 13px;
  background: #214c40;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-top: 8px;
}

.login-link {
  text-align: center;
  font-size: 14px;
  margin-top: 22px;
}

.login-link a {
  color: #214c40;
  font-weight: bold;
}
</style>
