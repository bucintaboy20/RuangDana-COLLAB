<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
</script>

<template>
  <main class="login-page">
    <div class="login-card">
      <h1>RuangDana</h1>
      <h2>Selamat Datang Kembali!</h2>
      <p>Masuk untuk mengelola keuanganmu.</p>

      <form @submit.prevent>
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
          placeholder="Masukkan password"
          required
        />

        <button type="submit">Masuk</button>
      </form>

      <p class="register-link">
        Belum punya akun?
        <RouterLink to="/register">Daftar sekarang</RouterLink>
      </p>
    </div>
  </main>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f7f3;
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 40px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

h1 {
  color: #214c40;
  text-align: center;
  margin-bottom: 30px;
}

h2 {
  color: #26352f;
  font-size: 23px;
}

.login-card > p {
  color: #718078;
  margin: 10px 0 25px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

label {
  color: #26352f;
  font-weight: 600;
  text-align: left;
}

input {
  padding: 13px;
  border: 1px solid #d5ddd8;
  border-radius: 8px;
  margin-bottom: 10px;
}

button {
  padding: 13px;
  background: #214c40;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.register-link {
  text-align: center;
  font-size: 14px;
  margin-top: 25px;
}

.register-link a {
  color: #214c40;
  font-weight: bold;
}
</style>
