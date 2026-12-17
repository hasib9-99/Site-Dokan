import express from 'express'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const contentPath = path.join(root, 'src', 'data', 'content.json')
const messagesPath = path.join(root, 'data', 'messages.json')
const distPath = path.join(root, 'dist')
const port = Number(process.env.PORT || 3002)
const adminKey = process.env.ADMIN_PASSWORD || 'sitedokan2026'

const app = express()
app.use(express.json({ limit: '1mb' }))
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Content-Type, x-admin-key')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

async function readJson(file, fallback) {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'))
  } catch {
    return fallback
  }
}

async function writeJson(file, data) {
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, JSON.stringify(data, null, 2) + '\n', 'utf8')
}

function requireAdmin(req, res, next) {
  if (req.headers['x-admin-key'] !== adminKey) {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

app.post('/api/login', (req, res) => {
  if (req.body?.password !== adminKey) return res.status(401).json({ error: 'Wrong password' })
  res.json({ ok: true, key: adminKey })
})

app.get('/api/content', async (_req, res) => {
  res.json(await readJson(contentPath, {}))
})

app.put('/api/content', requireAdmin, async (req, res) => {
  const data = req.body
  if (!data?.bn || !data?.en) return res.status(400).json({ error: 'Invalid content' })
  await writeJson(contentPath, data)
  res.json({ ok: true })
})

app.get('/api/messages', requireAdmin, async (_req, res) => {
  const messages = await readJson(messagesPath, [])
  res.json(messages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
})

app.post('/api/messages', async (req, res) => {
  const fields = ['name', 'phone', 'email', 'service', 'message']
  const clean = {}
  for (const field of fields) clean[field] = String(req.body?.[field] ?? '').trim().slice(0, 2000)
  if (!clean.name || !clean.phone || !clean.message) {
    return res.status(400).json({ error: 'Name, phone and message are required' })
  }
  const messages = await readJson(messagesPath, [])
  const item = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    read: false,
    ...clean,
  }
  await writeJson(messagesPath, [item, ...messages])
  res.status(201).json({ ok: true, id: item.id })
})

app.patch('/api/messages/:id', requireAdmin, async (req, res) => {
  const messages = await readJson(messagesPath, [])
  const item = messages.find((m) => m.id === req.params.id)
  if (!item) return res.status(404).json({ error: 'Not found' })
  item.read = Boolean(req.body?.read)
  await writeJson(messagesPath, messages)
  res.json({ ok: true })
})

app.delete('/api/messages/:id', requireAdmin, async (req, res) => {
  const messages = await readJson(messagesPath, [])
  const next = messages.filter((m) => m.id !== req.params.id)
  if (next.length === messages.length) return res.status(404).json({ error: 'Not found' })
  await writeJson(messagesPath, next)
  res.json({ ok: true })
})

app.use(express.static(distPath))
app.use((req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Not found' })
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) res.status(404).send('Run npm run build first, or use npm run dev:full.')
  })
})

app.listen(port, () => {
  console.log(`SiteDokan API running at http://localhost:${port}`)
})
