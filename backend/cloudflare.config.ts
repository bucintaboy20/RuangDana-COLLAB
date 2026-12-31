
import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'backend',
    compatibilityDate: '2026-12-16',
    entrypoint,
    env: {
      DB: bindings.d1({
        id: 'd4b66eff-b587-4a66-b1a6-1f4967a05a70',
        name: 'ruangdana-db',
      }),
    }
  }
})
