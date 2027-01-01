<script setup>
defineProps({
  judul: String,
  deskripsi: String
})
</script>

<template>
  <section class="about" id="tentang">
    <div class="about-content">
      <h2>{{ judul }}</h2>
      <p>{{ deskripsi }}</p>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding: 80px 7%;
  background: white;
  text-align: center;
}

.about-content {
  max-width: 750px;
  margin: auto;
}

h2 {
  color: #214c40;
  font-size: 32px;
  margin-bottom: 20px;
}

p {
  color: #26352f;
  font-size: 17px;
  line-height: 1.7;
}
</style>
