
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['simpan'])

const transaksi = ref({
  nama: '',
  jenis: 'Pemasukan',
  jumlah: '',
  kategori: '',
  tanggal: new Date().toISOString().slice(0, 10),
  keterangan: ''
})

const simpanTransaksi = () => {
  if (
    !transaksi.value.nama ||
    !transaksi.value.jumlah ||
    !transaksi.value.kategori ||
    !transaksi.value.tanggal
  ) {
    alert('Mohon lengkapi data transaksi terlebih dahulu.')
    return
  }

  emit('simpan', {
    ...transaksi.value,
    jumlah: Number(transaksi.value.jumlah)
  })

  transaksi.value = {
    nama: '',
    jenis: 'Pemasukan',
    jumlah: '',
    kategori: '',
    tanggal: new Date().toISOString().slice(0, 10),
    keterangan: ''
  }
}
</script>

<template>
  <form class="transaction-form" @submit.prevent="simpanTransaksi">
    <div class="form-group">
      <label>Jenis Transaksi</label>
      <select v-model="transaksi.jenis">
        <option value="Pemasukan">Pemasukan</option>
        <option value="Pengeluaran">Pengeluaran</option>
      </select>
    </div>

    <div class="form-group">
      <label>Nama Transaksi</label>
      <input
        v-model="transaksi.nama"
        type="text"
        placeholder="Contoh: Uang saku"
      />
    </div>

    <div class="form-group">
      <label>Jumlah Uang (Rp)</label>
      <input
        v-model="transaksi.jumlah"
        type="number"
        min="1"
        placeholder="Contoh: 500000"
      />
    </div>

    <div class="form-group">
      <label>Kategori</label>
      <select v-model="transaksi.kategori">
        <option value="" disabled>Pilih kategori</option>
        <option>Pendidikan</option>
        <option>Makanan</option>
        <option>Transportasi</option>
        <option>Belanja</option>
        <option>Kesehatan</option>
        <option>Gaji</option>
        <option>Hadiah</option>
        <option>Lainnya</option>
      </select>
    </div>

    <div class="form-group">
      <label>Tanggal Transaksi</label>
      <input v-model="transaksi.tanggal" type="date" />
    </div>

    <div class="form-group">
      <label>Keterangan (Opsional)</label>
      <textarea
        v-model="transaksi.keterangan"
        placeholder="Tambahkan keterangan jika diperlukan"
        rows="3"
      ></textarea>
    </div>

    <button type="submit" class="save-button">
      Simpan Transaksi
    </button>
  </form>
</template>

<style scoped>
.transaction-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: #26352F;
  font-weight: 600;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #DCE5DF;
  border-radius: 8px;
  font-family: inherit;
  font-size: 14px;
  box-sizing: border-box;
  background: white;
  color: #26352F;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #214C40;
}

.save-button {
  background: #214C40;
  color: white;
  border: none;
  padding: 13px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.save-button:hover {
  background: #183A30;
}
</style>
