<script setup>
defineProps({
  transaksi: {
    type: Array,
    default: () => []
  }
})
const emit = defineEmits(['hapus'])

const hapusTransaksi = (index) => {
  const yakin = confirm('Yakin ingin menghapus transaksi ini?')

  if (yakin) {
    emit('hapus', index)}
}
const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(angka)
}

const formatTanggal = (tanggal) => {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(`${tanggal}T00:00:00`))
}
</script>

<template>
  <div v-if="transaksi.length === 0" class="empty-state">
    Belum ada transaksi. Yuk, catat transaksi pertamamu!
  </div>

  <div v-else class="transaction-list">
    <div
      v-for="(item, index) in transaksi"
      :key="index"
      class="transaction-item"
    >
      <div class="transaction-info">
        <h3>{{ item.nama }}</h3>
        <p>{{ formatTanggal(item.tanggal) }}</p>
      </div>

      <div class="transaction-actions">
  <div class="transaction-amount" :class="item.jenis">
    <strong>
      {{ item.jenis === 'Pemasukan' ? '+' : '-' }}
      {{ formatRupiah(item.jumlah) }}
    </strong>
  </div>

  <button
    class="delete-button"
    @click="hapusTransaksi(index)"
  >
    Hapus
  </button>
</div>
    </div>
  </div>
</template>

<style scoped>
.transaction-list {
  background: white;
  border-radius: 14px;
  padding: 5px 22px;
}

.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid #E5EBE7;
}

.transaction-item:last-child {
  border-bottom: none;
}

.transaction-info h3 {
  color: #26352F;
  margin-bottom: 7px;
}

.transaction-info p {
  color: #718078;
  font-size: 13px;
}

.transaction-amount {
  font-size: 14px;
}

.Pemasukan {
  color: #286C49;
}

.Pengeluaran {
  color: #A7473D;
}

.empty-state {
  background: white;
  padding: 30px;
  border-radius: 14px;
  text-align: center;
  color: #718078;
}

.transaction-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.delete-button {
  border: none;
  background: #FCECE9;
  color: #A7473D;
  padding: 7px 12px;
  border-radius: 7px;
  cursor: pointer;
}

.delete-button:hover {
  background: #F5DAD5;
}
</style>
