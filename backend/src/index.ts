import { Hono } from 'hono'

const app = new Hono<{ Bindings: Env }>()

app.get('/', (c) => {
  return c.json({
    message: 'Selamat datang di RuangDana API!',
    status: 'success'
  })
})

app.get('/api/health', (c) => {
  return c.json({
    message: 'Backend RuangDana berjalan dengan baik!',
    status: 'success'
  })
})

type TransactionBody = {
  description: string
  amount: number
  type: 'income' | 'expense'
}

app.post('/api/transactions', async (c) => {
  const body = await c.req.json<TransactionBody>()

if (
  typeof body.description !== 'string' ||
  body.description.trim() === ''
) {
  return c.json({
    message: 'Deskripsi transaksi tidak boleh kosong!',
    status: 'error'
  }, 400)
}

  if (typeof body.amount !== 'number' || body.amount <= 0) {
    return c.json({
      message: 'Jumlah transaksi harus lebih dari 0!',
      status: 'error'
    }, 400)
  }

  if (body.type !== 'income' && body.type !== 'expense') {
    return c.json({
      message: 'Jenis transaksi harus income atau expense!',
      status: 'error'
    }, 400)
  }

  return c.json({
    message: 'Data transaksi berhasil diterima!',
    status: 'success',
    data: body
  })
})

app.get('/api/db-test', async (c) => {
  const result = await c.env.DB.prepare(
    'SELECT 1 AS test'
  ).first()

  return c.json({
    message: 'Koneksi D1 berhasil!',
    data: result
  })
})

export default app