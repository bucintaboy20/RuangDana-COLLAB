import { Hono } from 'hono'

const app = new Hono<{ Bindings: Env }>()

type RegisterBody = {
  name: string
  email: string
  password: string
}

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16))

  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )

  const hash = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 600000,
      hash: 'SHA-256'
    },
    key,
    256
  )

  const saltHex = Array.from(salt)
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')

  const hashHex = Array.from(new Uint8Array(hash))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')

  return `${saltHex}:${hashHex}`
}

app.post('/api/auth/register', async (c) => {
let body: unknown

try {
  body = await c.req.json()
} catch {
  return c.json({
    message: 'Format JSON tidak valid!',
    status: 'error'
  }, 400)
}

if (
  typeof body !== 'object' ||
  body === null ||
  Array.isArray(body)
) {
  return c.json({
    message: 'Data registrasi harus berupa objek JSON!',
    status: 'error'
  }, 400)
}

const data = body as Partial<RegisterBody>

if (
  typeof data.name !== 'string' ||
  typeof data.email !== 'string' ||
  typeof data.password !== 'string'
) {
  return c.json({
    message: 'Data registrasi tidak valid!',
    status: 'error'
  }, 400)
}

const name = data.name.trim()
const email = data.email.trim().toLowerCase()
const password = data.password

  if (!name || !email || !password) {
    return c.json({
      message: 'Nama, email, dan password wajib diisi!',
      status: 'error'
    }, 400)
  }

  if (name.length > 100) {
  return c.json({
    message: 'Nama maksimal 100 karakter!',
    status: 'error'
  }, 400)
}

if (email.length > 254) {
  return c.json({
    message: 'Email maksimal 254 karakter!',
    status: 'error'
  }, 400)
}

if (password.length > 128) {
  return c.json({
    message: 'Password maksimal 128 karakter!',
    status: 'error'
  }, 400)
}

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return c.json({
      message: 'Format email tidak valid!',
      status: 'error'
    }, 400)
  }

  if (password.length < 8) {
    return c.json({
      message: 'Password minimal 8 karakter!',
      status: 'error'
    }, 400)
  }

  const existingUser = await c.env.DB.prepare(
    'SELECT id FROM users WHERE email = ?'
  ).bind(email).first()

  if (existingUser) {
    return c.json({
      message: 'Email sudah terdaftar!',
      status: 'error'
    }, 409)
  }

  const userId = crypto.randomUUID()
  const walletId = crypto.randomUUID()

  const passwordHash = await hashPassword(password)

  try {
    await c.env.DB.batch([
      c.env.DB.prepare(
        'INSERT INTO users (id, name, email, password_hash) VALUES (?, ?, ?, ?)'
      ).bind(userId, name, email, passwordHash),

      c.env.DB.prepare(
        'INSERT INTO wallets (id, user_id) VALUES (?, ?)'
      ).bind(walletId, userId)
    ])

    return c.json({
      message: 'Registrasi berhasil!',
      status: 'success',
      data: {
        userId,
        name,
        email
      }
    }, 201)

  } catch (error) {
    console.error('Registrasi gagal:', error)

    return c.json({
      message: 'Terjadi kesalahan saat registrasi!',
      status: 'error'
    }, 500)
  }
})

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