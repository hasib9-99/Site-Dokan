import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
} from 'lucide-react'
import { motion } from 'motion/react'

type Tab = 'overview' | 'messages' | 'content'
type Lang = 'bn' | 'en'
type Lead = {
  id: string
  createdAt: string
  read: boolean
  name: string
  phone: string
  email: string
  service: string
  message: string
}
type SiteContent = Record<string, any>

function getPath(obj: SiteContent, path: string): string {
  const value = path.split('.').reduce<any>((acc, key) => (acc == null ? acc : acc[key]), obj)
  return value == null ? '' : String(value)
}

function setPath(obj: SiteContent, path: string, value: string) {
  const keys = path.split('.')
  const last = keys.pop()!
  let ref = obj
  for (const key of keys) {
    if (!ref[key] || typeof ref[key] !== 'object') ref[key] = {}
    ref = ref[key]
  }
  ref[last] = value
}

const contentFields: Array<{ label: string; path: string; multiline?: boolean }> = [
  { label: 'Hero title', path: 'hero.title' },
  { label: 'Hero subtitle', path: 'hero.sub', multiline: true },
  { label: 'Section heading', path: 'services.title' },
  { label: 'Why heading', path: 'why.title', multiline: true },
  { label: 'Pricing heading', path: 'pricing.title' },
  { label: 'Monthly note', path: 'pricing.noteMonthly', multiline: true },
  { label: 'Yearly note', path: 'pricing.noteYearly', multiline: true },
  { label: 'Contact heading', path: 'contact.title', multiline: true },
  { label: 'Contact subtitle', path: 'contact.sub', multiline: true },
  { label: 'Phone / WhatsApp', path: 'contact.phone' },
  { label: 'Email', path: 'contact.email' },
  { label: 'WhatsApp URL', path: 'contact.whatsappUrl' },
  { label: 'Footer description', path: 'footer.desc', multiline: true },
]

export default function AdminApp() {
  const [key, setKey] = useState(() => sessionStorage.getItem('ft-admin-key') || '')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [tab, setTab] = useState<Tab>('overview')
  const [leads, setLeads] = useState<Lead[]>([])
  const [content, setContent] = useState<SiteContent | null>(null)
  const [raw, setRaw] = useState('')
  const [lang, setLang] = useState<Lang>('en')
  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const loadLeads = async (adminKey = key) => {
    const res = await fetch('/api/messages', { headers: { 'x-admin-key': adminKey } })
    if (res.ok) setLeads(await res.json())
  }

  const loadContent = async () => {
    const res = await fetch('/api/content')
    if (res.ok) setContent(await res.json())
  }

  useEffect(() => {
    if (!key) return
    loadLeads(key)
    loadContent()
  }, [key])

  useEffect(() => {
    if (content) setRaw(JSON.stringify(content, null, 2))
  }, [content])

  const login = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoginError('')
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setLoginError((data as { error?: string }).error || 'Login failed')
        return
      }
      sessionStorage.setItem('ft-admin-key', (data as { key: string }).key)
      setKey((data as { key: string }).key)
      setPassword('')
    } catch {
      setLoginError('Cannot reach the API. Run: npm run dev:full (API must be running).')
    }
  }

  const logout = () => {
    sessionStorage.removeItem('ft-admin-key')
    setKey('')
    setLeads([])
    setContent(null)
  }

  const notify = (text: string) => {
    setMessage(text)
    window.setTimeout(() => setMessage(''), 2600)
  }

  const markRead = async (lead: Lead, read: boolean) => {
    const res = await fetch(`/api/messages/${lead.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
      body: JSON.stringify({ read }),
    })
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, read } : l)))
      notify(read ? 'Marked as read' : 'Marked as unread')
    }
  }

  const removeLead = async (lead: Lead) => {
    if (!window.confirm(`Delete message from ${lead.name}?`)) return
    const res = await fetch(`/api/messages/${lead.id}`, { method: 'DELETE', headers: { 'x-admin-key': key } })
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== lead.id))
      notify('Message deleted')
    }
  }

  const exportCsv = () => {
    const header = 'createdAt,name,phone,email,service,message,read'
    const rows = leads.map((l) => [l.createdAt, l.name, l.phone, l.email, l.service, l.message, l.read ? 'yes' : 'no']
      .map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'sitedokan-leads.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const saveContent = async () => {
    let parsed: SiteContent
    try {
      parsed = JSON.parse(raw)
      if (!parsed.bn || !parsed.en) throw new Error()
    } catch {
      notify('Invalid JSON — please check the editor')
      return
    }
    setBusy(true)
    const res = await fetch('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': key },
      body: JSON.stringify(parsed),
    })
    setBusy(false)
    if (res.ok) {
      setContent(parsed)
      notify('Content saved — refresh the website to see changes')
    } else {
      notify('Could not save content')
    }
  }

  const updateField = (path: string, value: string) => {
    setContent((prev) => {
      if (!prev) return prev
      const next = JSON.parse(JSON.stringify(prev))
      setPath(next[lang], path, value)
      return next
    })
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return leads
    return leads.filter((l) => [l.name, l.phone, l.email, l.service, l.message].some((v) => v.toLowerCase().includes(q)))
  }, [leads, search])

  const unread = leads.filter((l) => !l.read).length
  const today = leads.filter((l) => new Date(l.createdAt).toDateString() === new Date().toDateString()).length

  const formatDate = (value: string) => new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))

  if (!key) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#060D1A] px-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(8,102,255,0.22),transparent_55%)]" />
        <motion.form onSubmit={login} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="relative w-full max-w-md rounded-[28px] border border-white/10 bg-white/[0.05] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0866FF] text-lg font-extrabold text-white"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
            <div>
              <p className="text-lg font-bold text-white">SiteDokan Admin</p>
              <p className="text-[12px] text-[#8FA8C7]">Dashboard login</p>
            </div>
          </div>
          <label className="mt-8 block">
            <span className="text-[13px] font-semibold text-[#D7E8FF]">Admin password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="mt-2 w-full rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-white outline-none placeholder:text-[#7F97B8] focus:border-[#4D9AFF] focus:ring-2 focus:ring-[#0866FF]/25" />
          </label>
          {loginError && <p role="alert" className="mt-3 text-[13px] text-[#FFB4B4]">{loginError}</p>}
          <button type="submit" className="mt-6 w-full rounded-2xl bg-[#0866FF] py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#1A74FF]">Log in</button>
          <a href="/" className="mt-5 inline-flex items-center gap-2 text-[13px] text-[#8FA8C7] hover:text-white"><ArrowLeft className="h-4 w-4" /> Back to website</a>
        </motion.form>
      </div>
    )
  }

  const tabs: Array<{ id: Tab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'messages', label: 'Messages', icon: Inbox },
    { id: 'content', label: 'Content', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-[#060D1A] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(8,102,255,0.12),transparent_40%)]" />
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 flex-col border-r border-white/8 bg-[#081120]/90 p-6 backdrop-blur-xl lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0866FF] text-lg font-extrabold text-white shadow-[0_8px_20px_rgba(8,102,255,0.3)]"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
          <div>
            <p className="text-[17px] font-bold">SiteDokan</p>
            <p className="text-[11px] text-[#7F97B8]">Admin dashboard</p>
          </div>
        </div>
        <nav className="mt-10 space-y-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-semibold transition ${tab === id ? 'bg-[#0866FF] text-white shadow-[0_8px_20px_rgba(8,102,255,0.25)]' : 'text-[#9FB1CA] hover:bg-white/6 hover:text-white'}`}>
              <Icon className="h-4.5 w-4.5" />{label}
              {id === 'messages' && unread > 0 && <span className="ml-auto rounded-full bg-white/20 px-2 py-0.5 text-[10px]">{unread}</span>}
            </button>
          ))}
        </nav>
        <div className="mt-auto space-y-2">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[13px] text-[#9FB1CA] transition hover:bg-white/6 hover:text-white"><ExternalLink className="h-4 w-4" /> View website</a>
          <button onClick={logout} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[13px] text-[#9FB1CA] transition hover:bg-white/6 hover:text-white"><LogOut className="h-4 w-4" /> Log out</button>
        </div>
      </aside>

      <main className="relative lg:pl-72">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 px-5 py-5 sm:px-8">
          <div>
            <p className="text-[12px] font-semibold tracking-wide text-[#7CC4FF] uppercase">SiteDokan / {tab}</p>
            <h1 className="mt-1 text-[24px] font-bold tracking-tight">{tabs.find((x) => x.id === tab)?.label}</h1>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 px-4 py-2 text-[13px] text-[#B5C9E2] hover:bg-white/6 lg:hidden"><ExternalLink className="h-4 w-4" /></a>
            <button onClick={logout} className="rounded-xl border border-white/10 px-4 py-2 text-[13px] text-[#B5C9E2] hover:bg-white/6 lg:hidden"><LogOut className="h-4 w-4" /></button>
            <div className="flex rounded-xl border border-white/10 bg-white/5 p-1 lg:hidden">
              {tabs.map(({ id, icon: Icon }) => <button key={id} onClick={() => setTab(id)} className={`rounded-lg p-2 ${tab === id ? 'bg-[#0866FF]' : 'text-[#9FB1CA]'}`}><Icon className="h-4 w-4" /></button>)}
            </div>
          </div>
        </header>

        <div className="px-5 py-8 sm:px-8">
          {message && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-5 flex items-center gap-2 rounded-2xl border border-[#4ADE80]/25 bg-[#16A34A]/12 px-4 py-3 text-[13px] text-[#A7F3C6]"><CheckCircle2 className="h-4 w-4" />{message}</motion.div>}

          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Total messages', value: leads.length, icon: MessageSquare },
                  { label: 'Unread', value: unread, icon: Inbox },
                  { label: 'Today', value: today, icon: CheckCircle2 },
                ].map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="rounded-[24px] border border-white/8 bg-white/[0.04] p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[12px] font-semibold text-[#8FA8C7]">{s.label}</p>
                        <p className="mt-3 text-[34px] font-extrabold tracking-tight">{s.value}</p>
                      </div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0866FF]/18 text-[#7CC4FF]"><s.icon className="h-5 w-5" /></div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-[16px] font-bold">Recent messages</h2>
                  <button onClick={() => setTab('messages')} className="text-[13px] font-semibold text-[#7CC4FF]">View all →</button>
                </div>
                {leads.length === 0 ? (
                  <div className="mt-8 flex flex-col items-center gap-2 py-10 text-center text-[#8FA8C7]"><Inbox className="h-8 w-8" /><p className="text-[14px]">No messages yet. Submit the contact form to see one here.</p></div>
                ) : (
                  <div className="mt-5 space-y-3">
                    {leads.slice(0, 5).map((l) => (
                      <button key={l.id} onClick={() => setTab('messages')} className="flex w-full items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4 text-left transition hover:bg-white/[0.06]">
                        <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${l.read ? 'bg-[#4ADE80]/50' : 'bg-[#4D9AFF]'}`} />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <p className="text-[14px] font-semibold">{l.name}</p>
                            <p className="text-[12px] text-[#7F97B8]">{l.service}</p>
                          </div>
                          <p className="mt-1 truncate text-[13px] text-[#A8B9D2]">{l.message}</p>
                        </div>
                        <p className="hidden shrink-0 text-[11px] text-[#6F86A6] sm:block">{formatDate(l.createdAt)}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'messages' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label className="relative flex-1 sm:max-w-md">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7F97B8]" />
                  <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, phone, message..." className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-[14px] text-white outline-none placeholder:text-[#7F97B8] focus:border-[#4D9AFF]" />
                </label>
                <div className="flex gap-2">
                  <button onClick={() => loadLeads()} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-[13px] text-[#B5C9E2] hover:bg-white/6"><RefreshCw className="h-4 w-4" /> Refresh</button>
                  <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-xl bg-[#0866FF] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1A74FF]"><Download className="h-4 w-4" /> Export CSV</button>
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="rounded-[24px] border border-white/8 bg-white/[0.04] py-20 text-center text-[#8FA8C7]"><Inbox className="mx-auto h-9 w-9" /><p className="mt-3 text-[14px]">{leads.length === 0 ? 'No submissions yet.' : 'No messages match your search.'}</p></div>
              ) : (
                <div className="grid gap-4 xl:grid-cols-2">
                  {filtered.map((l, i) => (
                    <motion.article key={l.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className={`rounded-[24px] border p-6 ${l.read ? 'border-white/8 bg-white/[0.03]' : 'border-[#0866FF]/30 bg-[#0866FF]/[0.06]'}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0866FF]/20 text-[14px] font-bold text-[#7CC4FF]">{l.name.charAt(0).toUpperCase()}</div>
                          <div>
                            <p className="text-[15px] font-semibold">{l.name}</p>
                            <p className="text-[11px] text-[#7F97B8]">{formatDate(l.createdAt)}</p>
                          </div>
                        </div>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${l.read ? 'bg-white/8 text-[#8FA8C7]' : 'bg-[#0866FF] text-white'}`}>{l.read ? 'Read' : 'New'}</span>
                      </div>
                      <div className="mt-5 grid gap-2 text-[12px]">
                        <p className="flex items-center gap-2 text-[#A8B9D2]"><ShieldCheck className="h-3.5 w-3.5 text-[#7CC4FF]" />{l.phone}</p>
                        {l.email && <p className="text-[#8FA8C7]">{l.email}</p>}
                        <p className="text-[#8FA8C7]">Service: <span className="text-[#C5D3E6]">{l.service}</span></p>
                      </div>
                      <p className="mt-4 rounded-2xl border border-white/8 bg-[#060D1A]/60 p-4 text-[13px] leading-6 text-[#C5D3E6]">{l.message}</p>
                      <div className="mt-4 flex gap-2">
                        <button onClick={() => markRead(l, !l.read)} className="rounded-xl border border-white/10 px-3 py-2 text-[12px] text-[#B5C9E2] hover:bg-white/6">{l.read ? 'Mark unread' : 'Mark read'}</button>
                        <a href={`https://wa.me/${l.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 px-3 py-2 text-[12px] text-[#7CC4FF] hover:bg-white/6">Reply on WhatsApp</a>
                        <button onClick={() => removeLead(l)} className="ml-auto rounded-xl border border-[#FF8A8A]/20 px-3 py-2 text-[#FFB4B4] hover:bg-[#FF8A8A]/10"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'content' && content && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-white/8 bg-white/[0.04] p-5">
                <div>
                  <p className="text-[15px] font-semibold">Edit website content</p>
                  <p className="mt-1 text-[12px] text-[#8FA8C7]">Friendly fields below, or edit the full JSON for advanced changes.</p>
                </div>
                <div className="flex rounded-xl border border-white/10 bg-white/5 p-1">
                  {(['en', 'bn'] as Lang[]).map((l) => (
                    <button key={l} onClick={() => setLang(l)} className={`rounded-lg px-4 py-2 text-[12px] font-semibold ${lang === l ? 'bg-[#0866FF] text-white' : 'text-[#9FB1CA]'}`}>{l === 'en' ? 'English' : 'বাংলা'}</button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {contentFields.map((field) => (
                  <label key={field.path} className={`block rounded-[20px] border border-white/8 bg-white/[0.03] p-4 ${field.multiline ? 'md:col-span-2' : ''}`}>
                    <span className="text-[12px] font-semibold text-[#8FA8C7]">{field.label}</span>
                    {field.multiline ? (
                      <textarea rows={3} value={getPath(content[lang], field.path) ?? ''} onChange={(e) => updateField(field.path, e.target.value)} className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-[#060D1A]/70 px-3 py-2.5 text-[13px] text-white outline-none focus:border-[#4D9AFF]" />
                    ) : (
                      <input value={getPath(content[lang], field.path) ?? ''} onChange={(e) => updateField(field.path, e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#060D1A]/70 px-3 py-2.5 text-[13px] text-white outline-none focus:border-[#4D9AFF]" />
                    )}
                  </label>
                ))}
              </div>

              <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2"><Database className="h-4 w-4 text-[#7CC4FF]" /><p className="text-[14px] font-semibold">Full content JSON</p></div>
                  <div className="flex gap-2">
                    <button onClick={loadContent} className="rounded-xl border border-white/10 px-4 py-2 text-[12px] text-[#B5C9E2] hover:bg-white/6">Reset</button>
                    <button onClick={saveContent} disabled={busy} className="rounded-xl bg-[#0866FF] px-5 py-2 text-[12px] font-semibold text-white hover:bg-[#1A74FF] disabled:opacity-60">{busy ? 'Saving...' : 'Save changes'}</button>
                  </div>
                </div>
                <textarea value={raw} onChange={(e) => setRaw(e.target.value)} spellCheck={false} className="mt-4 h-80 w-full rounded-2xl border border-white/10 bg-[#040A14] p-4 font-mono text-[11px] leading-5 text-[#B9D8FF] outline-none focus:border-[#4D9AFF]" />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
