<script setup>
import { ref, computed } from 'vue'
import TransactionForm from '../components/transactions/TransactionForm.vue'
import TransactionList from '../components/transactions/TransactionList.vue'

const tampilForm = ref(false)

const transaksi = ref([
  {
    nama: 'Uang Saku',
    kategori: 'Pendidikan',
    tanggal: '2026-12-30',
    jenis: 'Pemasukan',
    jumlah: 500000
  },
  {
    nama: 'Makan',
    kategori: 'Makanan',
    tanggal: '2026-12-29',
    jenis: 'Pengeluaran',
    jumlah: 50000
  },
  {
    nama: 'Transportasi',
    kategori: 'Transportasi',
    tanggal: '2026-12-28',
    jenis: 'Pengeluaran',
    jumlah: 30000
  },
  {
    nama: 'Beasiswa',
    kategori: 'Pendidikan',
    tanggal: '2026-12-27',
    jenis: 'Pemasukan',
    jumlah: 1000000
  }
])

const totalPemasukan = computed(() => {
  return transaksi.value
    .filter(item => item.jenis === 'Pemasukan')
    .reduce((total, item) => total + item.jumlah, 0)
})

const totalPengeluaran = computed(() => {
  return transaksi.value
    .filter(item => item.jenis === 'Pengeluaran')
    .reduce((total, item) => total + item.jumlah, 0)
})

const totalSaldo = computed(() => {
  return totalPemasukan.value - totalPengeluaran.value
})

const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(angka)

const formatTanggal = (tanggal) => {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(`${tanggal}T00:00:00`))
}

const tambahTransaksi = (data) => {
  transaksi.value.unshift(data)
  tampilForm.value = false
}
const hapusTransaksi = (index) => {
  transaksi.value.splice(index, 1)
}
</script>

<template>
  <main class="wallet">
    <header class="wallet-header">
      <div>
        <h1>Dompet Pribadi</h1>
        <p>Kelola keuangan pribadimu dengan mudah.</p>
      </div>

      <RouterLink to="/dashboard" class="back-button">
        Kembali ke Dashboard
      </RouterLink>
    </header>

    <section class="balance-card">
      <p>Total Saldo</p>
      <h2>{{ formatRupiah(totalSaldo) }}</h2>
      <span>Saldo keuangan pribadimu</span>
    </section>

    <section class="summary-grid">
      <div class="summary-card income">
        <p>Total Pemasukan</p>
        <h3>{{ formatRupiah(totalPemasukan) }}</h3>
      </div>

      <div class="summary-card expense">
        <p>Total Pengeluaran</p>
        <h3>{{ formatRupiah(totalPengeluaran) }}</h3>
      </div>
    </section>

    <section class="transaction-section">
      <div class="section-header">
        <h2>Riwayat Transaksi</h2>

        <button
          class="add-button"
          @click="tampilForm = true"
        >
          + Tambah Transaksi
        </button>
        </div>
     <TransactionList
  :transaksi="transaksi"
  @hapus="hapusTransaksi"
  />
    </section>

    <!-- Popup Form Transaksi -->
    <div
      v-if="tampilForm"
      class="modal-overlay"
      @click.self="tampilForm = false"
    >
      <div class="modal-content">
        <div class="modal-header">
          <h2>Tambah Transaksi</h2>

          <button
            class="close-button"
            type="button"
            @click="tampilForm = false"
          >
            ×
          </button>
        </div>

        <TransactionForm @simpan="tambahTransaksi" />
      </div>
    </div>
  </main>
</template>

<style scoped>
.wallet {
  min-height: 100vh;
  padding: 35px 7%;
  background: #F5F7F3;
}

.wallet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.wallet-header h1 {
  color: #214C40;
  margin-bottom: 8px;
}

.wallet-header p,
.transaction-info p {
  color: #718078;
}

.back-button {
  text-decoration: none;
  color: #214C40;
  background: white;
  padding: 11px 18px;
  border-radius: 8px;
}

.balance-card {
  margin-top: 35px;
  padding: 28px;
  border-radius: 15px;
  background: #214C40;
  color: white;
}

.balance-card h2 {
  font-size: 30px;
  margin: 12px 0;
}

.balance-card span {
  color: #D7E9DF;
  font-size: 13px;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin-top: 20px;
}

.summary-card {
  padding: 23px;
  border-radius: 14px;
}

.summary-card p {
  margin-bottom: 12px;
  font-size: 14px;
}

.summary-card h3 {
  font-size: 22px;
}

.income {
  background: #E5F3E9;
  color: #286C49;
}

.expense {
  background: #FCECE9;
  color: #A7473D;
}

.transaction-section {
  margin-top: 40px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
}

.section-header h2 {
  color: #26352F;
}

.add-button {
  background: #214C40;
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 8px;
  cursor: pointer;
}

.transaction-list {
  background: white;
  border-radius: 14px;
  padding: 5px 22px;
}

.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(20, 35, 28, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  z-index: 100;
}

.modal-content {
  background: white;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 25px;
  border-radius: 15px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 22px;
}

.modal-header h2 {
  color: #214C40;
  font-size: 20px;
}

.close-button {
  border: none;
  background: transparent;
  font-size: 28px;
  cursor: pointer;
  color: #718078;
}

@media (max-width: 768px) {
  .wallet-header,
  .section-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .summary-grid {
    grid-template-columns: 1fr;
  }

  .transaction-item {
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
