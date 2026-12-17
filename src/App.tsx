import { useEffect, useMemo, useState } from 'react'
import type { FormEvent, MouseEvent as ReactMouseEvent, ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Code2,
  Globe,
  Headphones,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  User,
  X,
  Zap,
} from 'lucide-react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import { BlurText } from './components/ui/blur-text'
import defaultContent from './data/content.json'

const FacebookIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
  </svg>
)

const InstagramIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm4.25 4a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm4.88-2.44a1.12 1.12 0 1 1 0 2.24 1.12 1.12 0 0 1 0-2.24Z" />
  </svg>
)

const WhatsAppIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M20.52 3.48A11.8 11.8 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.35 11.9-11.91 0-3.18-1.24-6.17-3.45-8.43Zm-8.46 18.32h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.38a9.86 9.86 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.9-9.88 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
  </svg>
)

type Lang = 'bn' | 'en'
type SiteContent = typeof defaultContent

const serviceIcons = {
  shop: ShoppingBag,
  store: Globe,
  landing: Rocket,
  mobile: Smartphone,
  speed: Zap,
  support: Headphones,
}
const whyIcons = { trust: ShieldCheck, design: Sparkles, easy: BadgeCheck, growth: ArrowUpRight }

function useTheme() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    const saved = localStorage.getItem('ft-theme')
    if (saved) return saved === 'dark'
    return false
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('ft-theme', dark ? 'dark' : 'light')
  }, [dark])
  return { dark, toggle: () => setDark((v) => !v) }
}

function useLang() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'bn'
    return (localStorage.getItem('ft-lang') as Lang) || 'bn'
  })
  useEffect(() => { localStorage.setItem('ft-lang', lang) }, [lang])
  return { lang, setLang }
}

function Reveal({ children, className = '', delay = 0, y = 18 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  )
}

function SectionTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0866FF] dark:text-[#7CB8FF]">
      <span className="h-px w-6 bg-current" />
      {children}
    </span>
  )
}

function Photo({ src, alt, className = '', fallbackText }: { src?: string; alt: string; className?: string; fallbackText?: string }) {
  const [failed, setFailed] = useState(false)
  const fallback = fallbackText ?? alt.charAt(0) ?? '?'
  if (!src || failed) {
    return <div className={`${className} flex items-center justify-center bg-[#E7F3FF] text-[13px] font-bold text-[#0866FF] dark:bg-[#16233B] dark:text-[#7CB8FF]`}>{fallback}</div>
  }
  return <img src={src} alt={alt} loading="lazy" className={className} onError={() => setFailed(true)} />
}

export default function App() {
  const { dark, toggle: toggleTheme } = useTheme()
  const { lang, setLang } = useLang()
  const [siteContent, setSiteContent] = useState<SiteContent>(defaultContent)
  const t = siteContent[lang]
  const bn = lang === 'bn'
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')
  const [showAllReviews, setShowAllReviews] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })
  const [formError, setFormError] = useState('')
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    fetch('/api/content')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: SiteContent | null) => { if (data?.bn && data?.en) setSiteContent(data) })
      .catch(() => {})
  }, [])

  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.35)
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 24, mass: 0.45 })
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 24, mass: 0.45 })
  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${useTransform(smoothX, [0, 1], ['0%', '100%'])} ${useTransform(smoothY, [0, 1], ['0%', '100%'])}, rgba(8,102,255,0.14), rgba(77,181,255,0.05) 30%, transparent 65%)`
  const glowX = useTransform(smoothX, [0, 1], ['22%', '78%'])
  const glowY = useTransform(smoothY, [0, 1], ['18%', '62%'])
  const parallaxX = useTransform(smoothX, [0, 1], [-18, 18])
  const parallaxY = useTransform(smoothY, [0, 1], [-18, 18])
  const parallaxXRev = useTransform(smoothX, [0, 1], [16, -16])
  const parallaxYRev = useTransform(smoothY, [0, 1], [16, -16])
  const ringRotate = useTransform(smoothX, [0, 1], [-7, 7])
  const tiltY = useTransform(smoothX, [0, 1], [-5, 5])
  const tiltX = useTransform(smoothY, [0, 1], [5, -5])

  const handleHeroMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width)
    mouseY.set((e.clientY - rect.top) / rect.height)
  }
  const handleHeroMouseLeave = () => {
    mouseX.set(0.5)
    mouseY.set(0.35)
  }

  const visibleReviews = showAllReviews ? t.testimonials.items : t.testimonials.items.slice(0, 6)

  const navLinks = useMemo(() => [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.story, href: '#story' },
    { label: t.nav.social, href: '#social' },
    { label: t.nav.why, href: '#why' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.pricing, href: '#pricing' },
    { label: t.nav.faq, href: '#faq' },
  ], [t])

  const go = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const updateContactField = (field: keyof typeof contactForm, value: string) => {
    setContactForm((prev) => ({ ...prev, [field]: value }))
    setFormSent(false)
  }

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!contactForm.name.trim() || !contactForm.phone.trim() || !contactForm.service || !contactForm.message.trim()) {
      setFormError(t.contact.required)
      return
    }
    setFormError('')
    const lines = [
      `${bn ? 'নাম' : 'Name'}: ${contactForm.name.trim()}`,
      `${bn ? 'ফোন' : 'Phone'}: ${contactForm.phone.trim()}`,
      `${bn ? 'ইমেইল' : 'Email'}: ${contactForm.email.trim() || '-'}`,
      `${bn ? 'সার্ভিস' : 'Service'}: ${contactForm.service}`,
      `${bn ? 'মেসেজ' : 'Message'}: ${contactForm.message.trim()}`,
    ]
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          phone: contactForm.phone.trim(),
          email: contactForm.email.trim(),
          service: contactForm.service,
          message: contactForm.message.trim(),
        }),
      })
      if (!res.ok) throw new Error('save failed')
    } catch {
      setFormError(bn ? 'ড্যাশবোর্ডে সংরক্ষণ করা যায়নি, কিন্তু WhatsApp খোলা হয়েছে।' : 'Could not save to the dashboard, but WhatsApp is open.')
    }
    window.open(`${t.contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
    setFormSent(true)
  }

  return (
    <div className={bn ? 'font-bn' : ''}>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${scrolled ? 'border-b border-[#0F1728]/6 bg-white/90 shadow-[0_1px_2px_rgba(15,23,40,0.04)] dark:border-white/8 dark:bg-[#0B1220]/92' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <a href="#home" onClick={(e) => { e.preventDefault(); go('#home') }} className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0866FF] text-white shadow-[0_8px_18px_rgba(8,102,255,0.22)] transition-transform duration-300 group-active:scale-105">
              <ShoppingBag className="h-4.5 w-4.5" />
            </div>
            <span className="text-[20px] font-extrabold tracking-[-0.02em] text-[#0F1728] dark:text-white">Site-<span className="text-[#0866FF] dark:text-[#4D9AFF]">Dokan</span></span>
          </a>
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className="rounded-lg px-3 py-2 text-[13px] font-medium text-[#475467] transition-colors hover:bg-[#0866FF]/6 hover:text-[#0866FF] dark:text-[#C5D3E6] dark:hover:bg-white/6 dark:hover:text-white">{l.label}</a>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <button onClick={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))} className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-[#475467] transition-colors hover:bg-[#0866FF]/6 hover:text-[#0866FF] dark:text-[#C5D3E6] dark:hover:bg-white/6" aria-label="Switch language">
              <Globe className="h-4 w-4" /><span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
            </button>
            <button onClick={toggleTheme} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#475467] transition-colors hover:bg-[#0866FF]/6 hover:text-[#0866FF] dark:text-[#C5D3E6] dark:hover:bg-white/6" aria-label="Toggle theme">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact') }} className="ml-2 inline-flex items-center gap-2 rounded-xl bg-[#0866FF] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0A5BE0]">
              {t.nav.cta}<ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <button onClick={() => setLang((l) => (l === 'bn' ? 'en' : 'bn'))} className="flex h-9 items-center gap-1 rounded-lg px-2.5 text-[12px] font-semibold text-[#334155] dark:text-white"><Globe className="h-4 w-4" />{lang === 'bn' ? 'EN' : 'বাং'}</button>
            <button onClick={toggleTheme} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#334155] dark:text-white" aria-label="Toggle theme">{dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
            <button onClick={() => setMenuOpen((v) => !v)} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#334155] dark:text-white" aria-label="Menu">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-[#0F1728]/6 bg-white/96 px-5 py-4 dark:border-white/8 dark:bg-[#0B1220]/96 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-[#334155] hover:bg-[#0866FF]/6 hover:text-[#0866FF] dark:text-[#D7E3F5] dark:hover:bg-white/6">{l.label}</a>
              ))}
              <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact') }} className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0866FF] px-5 py-3 text-[15px] font-semibold text-white">{t.nav.cta}<ArrowRight className="h-4 w-4" /></a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" onMouseMove={handleHeroMouseMove} onMouseLeave={handleHeroMouseLeave} className="relative min-h-[100svh] overflow-hidden bg-[#F8FAFD] dark:bg-[#070E1B]">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-5%,rgba(8,102,255,0.09),transparent_68%)] dark:bg-[radial-gradient(ellipse_70%_45%_at_50%_-5%,rgba(8,102,255,0.22),transparent_68%)]" />
          <motion.div aria-hidden className="absolute inset-0 opacity-70 dark:opacity-90" style={{ background: spotlightBg }} />
          <motion.div aria-hidden className="absolute h-64 w-64 rounded-full bg-[#2F8CFF]/8 blur-[80px] dark:bg-[#2F8CFF]/10" style={{ left: glowX, top: glowY, x: '-50%', y: '-50%' }} />
          <div className="hero-grid absolute inset-0 opacity-[0.35] dark:opacity-[0.22]" style={{ maskImage: 'radial-gradient(ellipse 65% 60% at 50% 35%, black 25%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 65% 60% at 50% 35%, black 25%, transparent 100%)' }} />
          <motion.div aria-hidden className="absolute left-1/2 top-[43%] h-[520px] w-full max-w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0866FF]/[0.09] dark:border-[#4D9AFF]/[0.12]" animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.7, 0.4] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} style={{ rotate: ringRotate, x: parallaxX, y: parallaxY }} />
          <motion.div aria-hidden className="absolute left-1/2 top-[43%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#0866FF]/[0.10] dark:border-[#4D9AFF]/[0.14]" animate={{ scale: [1.03, 0.97, 1.03], opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} style={{ rotate: useTransform(smoothX, [0, 1], [6, -6]), x: parallaxXRev, y: parallaxYRev }} />
          <motion.div aria-hidden className="absolute h-24 w-24 rounded-full border border-[#0866FF]/14 dark:border-[#7CC4FF]/20" style={{ left: glowX, top: glowY, x: '-50%', y: '-50%' }} />
          <motion.div aria-hidden className="absolute left-[16%] top-[24%] h-1.5 w-1.5 rounded-full bg-[#0866FF]/55 dark:bg-[#8CC8FF]" animate={{ y: [0, -14, 0], opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div aria-hidden className="absolute right-[18%] top-[30%] h-1 w-1 rounded-full bg-[#3B82F6]/55 dark:bg-[#B8DEFF]" animate={{ y: [0, 12, 0], opacity: [0.2, 0.75, 0.2] }} transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }} />
          <motion.div aria-hidden className="absolute right-[30%] bottom-[25%] h-1.5 w-1.5 rounded-full bg-[#0866FF]/50 dark:bg-[#6BB6FF]" animate={{ y: [0, 10, 0], opacity: [0.15, 0.7, 0.15] }} transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }} />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F8FAFD] via-[#F8FAFD]/70 to-transparent dark:from-[#070E1B] dark:via-[#070E1B]/70" />
        </div>

        <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl items-center gap-14 px-5 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:pt-32">
          <div className="text-left">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#0866FF] dark:text-[#7CB8FF]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0866FF]/10 dark:bg-[#0866FF]/20"><Sparkles className="h-3 w-3" /></span>
              {t.hero.badge}
            </motion.div>

            <div className="max-w-3xl">
              <BlurText as="h1" trigger="mount" text={t.hero.title} delay={0.08} stagger={0.055} duration={0.72} className={`text-[clamp(2.35rem,5.8vw,4.35rem)] leading-[1.06] font-extrabold tracking-[-0.04em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`} />
            </div>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.45 }} className="mt-6 max-w-xl text-[16px] leading-[1.9] text-[#526278] dark:text-[#B0C2DA] sm:text-[17px]">
              {t.hero.sub}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.58 }} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact') }} className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0866FF] px-7 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#0A5BE0]">
                {t.hero.cta1}<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a href="#process" onClick={(e) => { e.preventDefault(); go('#process') }} className="inline-flex items-center justify-center rounded-xl border border-[#D7E3F3] bg-white/70 px-7 py-4 text-[15px] font-semibold text-[#27364B] transition-colors hover:bg-white dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]">
                {t.hero.cta2}
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.72 }} className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#DFE7F2] pt-6 dark:border-white/10">
              {t.hero.stats.map((s, i) => (
                <div key={i}>
                  <p className="text-[19px] font-extrabold tracking-tight text-[#0F1728] dark:text-white sm:text-[22px]">{s.value}</p>
                  <p className="mt-0.5 text-[12px] font-medium text-[#718299] dark:text-[#95A9C4]">{s.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.85 }} className="mt-7 flex items-center gap-4">
              <div className="flex -space-x-2">
                {t.hero.avatars.map((src, i) => (
                  <Photo key={i} src={src} alt="" fallbackText={String.fromCharCode(65 + i)} className="h-9 w-9 rounded-full border-2 border-white object-cover dark:border-[#0B1326]" />
                ))}
              </div>
              <p className="text-[12px] leading-5 text-[#64748B] dark:text-[#9FB2CC]">
                <span className="font-semibold text-[#0F1728] dark:text-white">{bn ? 'সোশ্যাল সেলারদের জন্য তৈরি' : 'Built for social sellers'}</span>
                <span className="mx-2 text-[#B8C5D6] dark:text-white/20">•</span>
                {bn ? 'বিশ্বাসযোগ্য ওয়েবসাইট' : 'Websites people trust'}
              </p>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 24, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, delay: 0.3 }} className="relative mx-auto w-full max-w-[560px]" style={{ perspective: 1200 }}>
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }} className="relative overflow-hidden rounded-[24px] border border-[#E0E8F3] bg-white shadow-[0_18px_50px_rgba(15,23,40,0.08)] dark:border-white/10 dark:bg-[#0F1A2E] dark:shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
              <div className="flex items-center justify-between border-b border-[#E8EEF6] px-5 py-4 dark:border-white/8">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-[#E7ECF3]" /><span className="h-2 w-2 rounded-full bg-[#E7ECF3]" /><span className="h-2 w-2 rounded-full bg-[#E7ECF3]" /></div>
                  <span className="hidden text-[11px] text-[#7D8CA1] dark:text-[#8197B4] sm:block">sitedokan.com/your-shop</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7EF] px-2.5 py-1 text-[11px] font-semibold text-[#207A43] dark:bg-[#16A34A]/15 dark:text-[#7DDDA2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />{t.hero.mock.live}
                </span>
              </div>

              <Photo src={t.story.insetImage} alt={bn ? 'অনলাইন শপের কর্মক্ষেত্র' : 'A small online shop at work'} fallbackText="SiteDokan" className="h-52 w-full object-cover sm:h-60" />

              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0866FF] dark:text-[#7CB8FF]">{t.hero.mock.top}</p>
                <h3 className={`mt-2 text-[22px] font-bold leading-[1.25] tracking-tight text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.hero.mock.title}</h3>
                <p className={`mt-2 text-[13px] leading-6 text-[#64748B] dark:text-[#A4B6D0] ${bn ? 'font-bn' : ''}`}>{t.hero.mock.subtitle}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-xl bg-[#0866FF] px-4 py-2.5 text-[12px] font-semibold text-white">{bn ? 'অর্ডার করুন' : 'Order now'}</span>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-[#DCE8F8] px-4 py-2.5 text-[12px] font-semibold text-[#0866FF] dark:border-white/12 dark:text-[#7CB8FF]"><MessageSquare className="h-3.5 w-3.5" />WhatsApp</span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E8EEF6] bg-[#FAFCFF] px-5 py-4 dark:border-white/8 dark:bg-white/[0.02]">
                <div>
                  <p className="text-[11px] text-[#7D8CA1] dark:text-[#8197B4]">{t.hero.mock.orders}</p>
                  <p className="mt-0.5 text-[18px] font-extrabold text-[#0F1728] dark:text-white">{t.hero.mock.ordersV}</p>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-[#DCE8F8] bg-white px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0866FF] text-white"><FacebookIcon className="h-3 w-3" /></div>
                  <span className="text-[11px] font-medium text-[#42556D] dark:text-[#C8D7EA]">{t.hero.mock.msg}</span>
                </div>
              </div>
            </motion.div>
            <motion.div aria-hidden className="absolute -right-2 top-24 hidden rounded-xl border border-[#E0E8F3] bg-white px-4 py-3 shadow-[0_10px_30px_rgba(15,23,40,0.08)] dark:border-white/10 dark:bg-[#13203A] sm:block" animate={{ y: [0, -6, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} style={{ transform: 'translateZ(28px)' }}>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                <div>
                  <p className="text-[11px] font-semibold text-[#0F1728] dark:text-white">{bn ? 'অর্ডার কনফার্মড' : 'Order confirmed'}</p>
                  <p className="text-[10px] text-[#8FA1B9] dark:text-[#8FA6C6]">{bn ? '১ মিনিট আগে' : '1 min ago'}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-[#E5EBF3] bg-white py-7 dark:border-white/8 dark:bg-[#0B1220]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="mb-4 text-center text-[11px] font-bold uppercase tracking-[0.16em] text-[#7D8CA1] dark:text-[#8298B6]">{t.strip.title}</p>
          <div className="relative overflow-hidden">
            <div className="animate-marquee flex w-max gap-3">
              {[...t.strip.items, ...t.strip.items].map((item, i) => (
                <div key={i} className="flex items-center gap-2 rounded-full border border-[#E3EAF3] px-4 py-2 text-[13px] font-medium text-[#44566E] dark:border-white/10 dark:text-[#C4D3E6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0866FF]" />{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section id="story" className="border-b border-[#E5DFD5] bg-[#F6F3ED] py-20 dark:border-white/8 dark:bg-[#0B1424] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
            <Reveal>
              <div className="relative mx-auto max-w-lg">
                <Photo src={t.story.image} alt={bn ? 'SiteDokan প্রতিষ্ঠাতার কর্মক্ষেত্র' : 'The founder at work'} fallbackText="SiteDokan" className="aspect-[4/5] w-full rounded-[26px] object-cover shadow-[0_16px_40px_rgba(15,23,40,0.08)]" />
                <div className="absolute -bottom-6 -right-3 hidden h-36 w-36 overflow-hidden rounded-2xl border-4 border-[#F6F3ED] shadow-[0_10px_30px_rgba(15,23,40,0.1)] dark:border-[#0B1424] sm:block lg:-right-6 lg:h-44 lg:w-44">
                  <Photo src={t.story.insetImage} alt={bn ? 'ছোট ব্যবসার কাজের একটি দৃশ্য' : 'A small business at work'} fallbackText="Shop" className="h-full w-full object-cover" />
                </div>
                <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-semibold text-[#0F1728] shadow-sm">{t.story.tag}</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <SectionTag>{t.story.tag}</SectionTag>
              <h2 className={`mt-5 text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.story.title}</h2>
              <div className="mt-7 space-y-5 border-l-2 border-[#0866FF]/25 pl-5">
                {t.story.paragraphs.map((p, i) => (
                  <p key={i} className={`text-[15px] leading-[1.95] text-[#586A7F] dark:text-[#AEC0D8] sm:text-[16px] ${bn ? 'font-bn' : ''}`}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-[#0866FF]" />
                <div>
                  <p className="font-serif text-[19px] italic text-[#0F1728] dark:text-white">{t.story.signature}</p>
                  <p className={`mt-0.5 text-[12px] text-[#7D8CA1] dark:text-[#8FA6C6] ${bn ? 'font-bn' : ''}`}>{t.story.role}</p>
                </div>
              </div>
              <p className={`mt-3 text-[11px] text-[#94A0AF] dark:text-[#7288A6] ${bn ? 'font-bn' : ''}`}>{t.story.caption}</p>
              <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact') }} className="mt-7 inline-flex items-center gap-2 rounded-xl border border-[#D8D2C6] bg-white/80 px-5 py-3 text-[13px] font-semibold text-[#0F1728] transition-colors hover:bg-white dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]">
                {t.story.cta}<ArrowRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SOCIAL + CLIENT SATISFACTION */}
      <section id="social" className="bg-white py-20 dark:bg-[#0B1220] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <Reveal>
              <SectionTag>{t.social.tag}</SectionTag>
              <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.social.title}</h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:pb-2">
              <p className="max-w-xl text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#A8B9D2] lg:ml-auto">{t.social.sub}</p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {t.social.items.map((item, i) => {
              const Icon = item.platform === 'facebook' ? FacebookIcon : item.platform === 'instagram' ? InstagramIcon : WhatsAppIcon
              const tone = item.platform === 'facebook' ? 'bg-[#1877F2] text-white' : item.platform === 'instagram' ? 'bg-[#E4405F] text-white' : 'bg-[#25D366] text-white'
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.25 }} className="group overflow-hidden rounded-[22px] border border-[#E5EBF3] bg-[#FCFDFE] dark:border-[#1F2E47] dark:bg-[#111A2E]">
                    <div className="relative overflow-hidden">
                      <Photo src={item.image} alt={item.title} fallbackText="BD" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                      <div className={`absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl shadow-sm ${tone}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="p-6">
                      <p className={`text-[17px] font-bold tracking-tight text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{item.title}</p>
                      <p className={`mt-2 text-[14px] leading-[1.8] text-[#5F7086] dark:text-[#9FB1CA] ${bn ? 'font-bn' : ''}`}>{item.desc}</p>
                    </div>
                  </motion.div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1} className="mt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionTag>{t.satisfaction.tag}</SectionTag>
                <h3 className={`mt-4 text-[clamp(1.7rem,4vw,2.6rem)] leading-[1.15] font-extrabold tracking-[-0.03em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.satisfaction.title}</h3>
                <p className={`mt-3 max-w-2xl text-[15px] leading-[1.85] text-[#5B6B80] dark:text-[#A8B9D2] ${bn ? 'font-bn' : ''}`}>{t.satisfaction.sub}</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#DCE8F8] bg-[#F7FAFF] px-4 py-2 text-[12px] font-semibold text-[#0866FF] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#7CB8FF]">
                <CheckCircle2 className="h-4 w-4" />
                {bn ? 'বাংলাদেশি ব্যবসার আসল ছবি' : 'Real Bangladeshi business photos'}
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {t.satisfaction.items.map((item, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div className="group overflow-hidden rounded-[20px] border border-[#E5EBF3] bg-white dark:border-[#1F2E47] dark:bg-[#111A2E]">
                  <div className="relative overflow-hidden">
                    <Photo src={item.image} alt={item.name} fallbackText="BD" className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent p-4 pt-16">
                      <p className="inline-flex rounded-full bg-white/18 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">{item.label}</p>
                      <p className={`mt-2 text-[14px] font-semibold text-white ${bn ? 'font-bn' : ''}`}>{item.name}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white py-20 dark:bg-[#0B1220] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <Reveal>
              <SectionTag>{t.services.tag}</SectionTag>
              <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.services.title}</h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:pb-2">
              <p className="max-w-xl text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#A8B9D2] lg:ml-auto">{t.services.sub}</p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-12">
            {t.services.items.map((item, i) => {
              const Icon = serviceIcons[item.icon as keyof typeof serviceIcons] || Code2
              const featured = i === 0
              const spans = ['xl:col-span-7', 'xl:col-span-5', 'xl:col-span-4', 'xl:col-span-4', 'xl:col-span-4', 'xl:col-span-12'][i] || 'xl:col-span-4'
              return (
                <Reveal key={i} delay={i * 0.04} className={spans}>
                  <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.25 }} className={`group flex h-full flex-col rounded-[22px] border p-7 transition-colors sm:p-8 ${featured ? 'border-[#0866FF]/25 bg-[#F4F9FF] dark:border-[#2E4F86] dark:bg-[#101C32]' : 'border-[#E5EBF3] bg-[#FCFDFE] hover:border-[#BFD6FF] dark:border-[#1F2E47] dark:bg-[#111A2E] dark:hover:border-[#2E4F86]'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${featured ? 'bg-[#0866FF] text-white' : 'bg-[#EAF3FF] text-[#0866FF] dark:bg-[#0866FF]/15 dark:text-[#6CAEFF]'}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[12px] font-bold tracking-[0.14em] text-[#B6C4D6] dark:text-[#344A6B]">0{i + 1}</span>
                    </div>
                    <div className={`mt-7 ${featured ? 'max-w-md' : ''}`}>
                      <h3 className={`text-[20px] font-bold tracking-[-0.02em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{item.title}</h3>
                      <p className={`mt-3 text-[14px] leading-[1.9] text-[#5F6F84] dark:text-[#A4B6D0] ${bn ? 'font-bn' : ''}`}>{item.desc}</p>
                    </div>
                    <div className="mt-7 flex items-center gap-2 text-[12px] font-semibold text-[#0866FF] dark:text-[#7CB8FF]">
                      {bn ? 'বিস্তারিত' : 'Learn more'}<ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </motion.div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="bg-[#F7FAFF] py-20 dark:bg-[#0C162B] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionTag>{t.why.tag}</SectionTag>
            <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.why.title}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#A8B9D2]">{t.why.sub}</p>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-2 lg:items-stretch">
            <Reveal className="h-full">
              <div className="flex h-full min-h-[440px] flex-col rounded-[26px] border border-[#DCE8F8] bg-white p-7 dark:border-[#223555] dark:bg-[#111C32] sm:min-h-[500px] sm:p-9">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#0866FF] dark:text-[#7CB8FF]">{bn ? 'বিশ্বাস বাড়ান' : 'Build trust'}</p>
                    <p className={`mt-2 max-w-sm text-[23px] font-bold leading-[1.28] tracking-tight text-[#0F1728] dark:text-white sm:text-[27px] ${bn ? 'font-bn' : ''}`}>{bn ? 'আপনার ব্যবসা দেখাবে প্রফেশনাল' : 'Make your business look professional'}</p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0866FF] text-white">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-8 grid flex-1 grid-cols-2 gap-4 content-center">
                  {[
                    { v: '3x', l: bn ? 'বেশি বিশ্বাস' : 'More trust' },
                    { v: '24/7', l: bn ? 'অনলাইন উপস্থিতি' : 'Online presence' },
                    { v: 'Fast', l: bn ? 'দ্রুত লোডিং' : 'Fast loading' },
                    { v: 'Easy', l: bn ? 'সহজ ম্যানেজ' : 'Easy to manage' },
                  ].map((s, idx) => (
                    <div key={idx} className="rounded-2xl border border-[#E9F0F8] bg-[#FAFCFF] px-5 py-5 dark:border-[#233758] dark:bg-[#0D1729]">
                      <div className="text-[24px] font-extrabold tracking-tight text-[#0866FF] dark:text-[#7CB8FF]">{s.v}</div>
                      <div className={`mt-1 text-[12px] font-medium text-[#6A7C93] dark:text-[#93A6C2] ${bn ? 'font-bn' : ''}`}>{s.l}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#E6ECF5] bg-[#FBFCFE] p-4 dark:border-[#233758] dark:bg-[#0D1729] sm:flex-row sm:items-center">
                  <div className="flex-1 rounded-xl bg-white px-4 py-3 dark:bg-[#111C32]">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#8FA1B9] dark:text-[#6F86A6]">{bn ? 'আগে' : 'Before'}</p>
                    <p className={`mt-1 text-[13px] font-semibold text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{bn ? 'ইনবক্সে অর্ডার' : 'Orders in inbox'}</p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center self-center rounded-full bg-[#0866FF] text-white"><ArrowRight className="h-3.5 w-3.5" /></div>
                  <div className="flex-1 rounded-xl bg-[#0866FF]/8 px-4 py-3 dark:bg-[#0866FF]/15">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0866FF] dark:text-[#7CB8FF]">{bn ? 'এখন' : 'Now'}</p>
                    <p className={`mt-1 text-[13px] font-semibold text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{bn ? 'নিজের ওয়েবসাইট' : 'Your own website'}</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="h-full">
              <div className="grid h-full min-h-[440px] grid-cols-1 gap-4 sm:grid-cols-2 sm:min-h-[500px]">
                {t.why.points.map((p, i) => {
                  const Icon = whyIcons[p.icon as keyof typeof whyIcons] || BadgeCheck
                  return (
                    <motion.div key={i} whileHover={{ y: -3 }} transition={{ duration: 0.25 }} className="group flex h-full flex-col rounded-[22px] border border-[#E3EBF6] bg-white p-6 dark:border-[#223555] dark:bg-[#111C32] sm:p-7">
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#0866FF] dark:bg-[#0866FF]/15 dark:text-[#6CAEFF]"><Icon className="h-5 w-5" /></div>
                        <span className="text-[12px] font-bold tracking-[0.14em] text-[#9AB0CA] dark:text-[#55708F]">0{i + 1}</span>
                      </div>
                      <h3 className={`mt-6 text-[19px] font-bold tracking-[-0.01em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{p.title}</h3>
                      <p className={`mt-2 flex-1 text-[14px] leading-[1.85] text-[#5F6F84] dark:text-[#A4B6D0] ${bn ? 'font-bn' : ''}`}>{p.desc}</p>
                    </motion.div>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="mt-5 rounded-[24px] border border-[#CDE0FA] bg-[#EFF6FF] p-7 dark:border-[#2E4F86] dark:bg-[#101C32] sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div className="max-w-2xl">
                  <p className={`text-[16px] font-bold text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.why.cardTitle}</p>
                  <p className={`mt-2 text-[14px] leading-[1.9] text-[#526278] dark:text-[#A4B6D0] ${bn ? 'font-bn' : ''}`}>{t.why.cardDesc}</p>
                </div>
                <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact') }} className="inline-flex items-center gap-2 rounded-xl bg-[#0866FF] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#0A5BE0]">
                  {bn ? 'শুরু করুন' : 'Get started'}<ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {t.why.cardList.map((item, i) => (
                  <span key={i} className="inline-flex items-center gap-2 rounded-full border border-[#D7E5F8] bg-white px-3 py-2 text-[12px] font-medium text-[#42556D] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#C8D7EA]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0866FF] dark:text-[#7CB8FF]" />{item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-white py-20 dark:bg-[#0B1220] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <SectionTag>{t.process.tag}</SectionTag>
              <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.process.title}</h2>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#A8B9D2]">{t.process.sub}</p>
            </div>
            <div className="rounded-xl border border-[#E2E9F3] bg-[#FAFCFF] px-5 py-4 dark:border-[#223555] dark:bg-[#111C32] lg:block">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7D8CA1] dark:text-[#93A6C2]">{bn ? 'সময় লাগবে' : 'Timeline'}</p>
              <p className="mt-1 text-[22px] font-extrabold text-[#0866FF] dark:text-[#7CB8FF]">3-7 {bn ? 'দিন' : 'Days'}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {t.process.steps.map((step, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.25 }} className="relative h-full rounded-[24px] border border-[#E5EBF3] bg-[#FCFDFE] p-7 dark:border-[#1F2E47] dark:bg-[#111A2E]">
                  <div aria-hidden className="pointer-events-none absolute right-4 top-1 select-none text-[82px] font-black leading-none tracking-[-0.06em] text-[#0866FF]/[0.07] dark:text-[#4D9AFF]/[0.09]">{step.num}</div>
                  <div className="relative">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0866FF] text-[13px] font-extrabold text-white">{step.num}</div>
                    <h3 className={`mt-7 text-[22px] font-bold tracking-[-0.02em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{step.title}</h3>
                    <p className={`mt-3 text-[14px] leading-[1.9] text-[#5F6F84] dark:text-[#A4B6D0] ${bn ? 'font-bn' : ''}`}>{step.desc}</p>
                    <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#DCE8F8] bg-white px-3 py-1.5 text-[11px] font-medium text-[#50627A] dark:border-[#2A3D5E] dark:bg-[#0D1729] dark:text-[#A9BDD8]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                      {bn ? ['আলোচনা', 'ডিজাইন + ডেভ', 'লঞ্চ + সাপোর্ট'][i] : ['Discussion', 'Design + Build', 'Launch + Support'][i]}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-[#F5F8FC] py-20 dark:bg-[#0E1830] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionTag>{t.pricing.tag}</SectionTag>
            <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.12] font-extrabold tracking-[-0.03em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.pricing.title}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#A8B9D2]">{t.pricing.sub}</p>
          </Reveal>

          <Reveal delay={0.06} className="mt-9 flex flex-col items-center justify-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#E2E9F3] bg-white p-1.5 dark:border-[#223555] dark:bg-[#111C32]">
              {(['monthly', 'yearly'] as const).map((mode) => (
                <motion.button key={mode} onClick={() => setBilling(mode)} whileTap={{ scale: 0.97 }} className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-colors sm:px-6 ${billing === mode ? 'text-white' : 'text-[#64748B] hover:text-[#0866FF] dark:text-[#A8B9D2] dark:hover:text-white'}`}>
                  {billing === mode && <motion.span layoutId="billing-active" className="absolute inset-0 rounded-full bg-[#0866FF]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  <span className="relative z-10">{mode === 'monthly' ? t.pricing.monthly : t.pricing.yearly}</span>
                  {mode === 'yearly' && <span className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold ${billing === 'yearly' ? 'bg-white/20 text-white' : 'bg-[#0866FF]/10 text-[#0866FF] dark:bg-[#0866FF]/20 dark:text-[#7CB8FF]'}`}>{t.pricing.save}</span>}
                </motion.button>
              ))}
            </div>
            <motion.p key={billing} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className={`text-center text-[12px] text-[#70839A] dark:text-[#8FA3BE] ${bn ? 'font-bn' : ''}`}>
              {billing === 'monthly' ? t.pricing.noteMonthly : t.pricing.noteYearly}
            </motion.p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {t.pricing.plans.map((plan, i) => {
              const isYearly = billing === 'yearly'
              const price = isYearly ? plan.yearlyTotal : plan.monthly
              const period = isYearly ? t.pricing.perYear : t.pricing.perMonth
              const billNote = isYearly
                ? `${t.pricing.only} ${t.pricing.currency}${plan.yearlyMonthly}${t.pricing.perMonth} • ${t.pricing.save}`
                : t.pricing.billedMonthly
              return (
                <Reveal key={i} delay={i * 0.07} className="h-full">
                  <div className={`flex h-full flex-col rounded-[24px] border p-7 sm:p-8 ${plan.featured ? 'border-[#0866FF] bg-[#0866FF] text-white' : 'border-[#E2E9F3] bg-white dark:border-[#223555] dark:bg-[#111C32]'}`}>
                    {plan.featured && <div className="-top-3.5 left-7 mb-4 inline-flex items-center gap-1.5 self-start rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0866FF] lg:absolute"><Sparkles className="h-3 w-3" />{t.pricing.popular}</div>}
                    <div className="flex items-center justify-between gap-3">
                      <p className={`text-[13px] font-semibold ${plan.featured ? 'text-[#CFE4FF]' : 'text-[#0866FF] dark:text-[#6CAEFF]'}`}>{plan.name}</p>
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${plan.featured ? 'bg-white/15 text-[#D7E9FF]' : 'bg-[#0866FF]/8 text-[#0866FF] dark:bg-[#0866FF]/18 dark:text-[#7CB8FF]'}`}>{isYearly ? t.pricing.yearly : t.pricing.monthly}</span>
                    </div>
                    <motion.div key={billing} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mt-5 flex items-end gap-2">
                      <span className={`text-[42px] leading-none font-extrabold tracking-[-0.03em] ${plan.featured ? 'text-white' : 'text-[#0F1728] dark:text-white'}`}>
                        <span className="mr-1 align-top text-[26px]">{t.pricing.currency}</span>{price}
                      </span>
                      <span className={`mb-1.5 text-[13px] font-medium ${plan.featured ? 'text-[#CFE4FF]' : 'text-[#64748B] dark:text-[#9FB1CA]'}`}>{period}</span>
                    </motion.div>
                    <p className={`mt-2 text-[11px] ${plan.featured ? 'text-[#CFE4FF]' : 'text-[#70839A] dark:text-[#8FA3BE]'} ${bn ? 'font-bn' : ''}`}>{billNote}</p>
                    <p className={`mt-4 text-[14px] leading-[1.75] ${plan.featured ? 'text-[#D7E9FF]' : 'text-[#64748B] dark:text-[#9FB1CA]'} ${bn ? 'font-bn' : ''}`}>{plan.desc}</p>
                    <div className={`my-6 h-px ${plan.featured ? 'bg-white/18' : 'bg-[#E8EEF6] dark:bg-[#223555]'}`} />
                    <ul className="flex flex-1 flex-col gap-3.5">
                      {plan.features.map((f, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? 'text-[#A9D4FF]' : 'text-[#0866FF] dark:text-[#5CA2FF]'}`} />
                          <span className={`text-[13px] leading-[1.7] ${plan.featured ? 'text-[#ECF5FF]' : 'text-[#42556D] dark:text-[#C8D7EA]'} ${bn ? 'font-bn' : ''}`}>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact') }} className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[14px] font-semibold transition-colors ${plan.featured ? 'bg-white text-[#0866FF] hover:bg-[#F0F6FF]' : 'bg-[#0866FF] text-white hover:bg-[#0A5BE0]'}`}>
                      {t.pricing.cta}<ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#F7FAFF] py-20 dark:bg-[#0C162B] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="max-w-3xl">
              <SectionTag>{t.testimonials.tag}</SectionTag>
              <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.testimonials.title}</h2>
              <p className={`mt-5 max-w-2xl text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#A8B9D2] ${bn ? 'font-bn' : ''}`}>{t.testimonials.sub}</p>
            </Reveal>

            <Reveal delay={0.08} className="w-full lg:w-auto">
              <div className="flex items-center gap-5 rounded-[20px] border border-[#DCE8F8] bg-white p-5 dark:border-[#223555] dark:bg-[#111C32]">
                <div>
                  <p className="text-[32px] font-extrabold leading-none tracking-tight text-[#0866FF] dark:text-[#7CB8FF]">5.0</p>
                  <div className="mt-2 flex gap-0.5 text-[#F5A623]">{[...Array(5)].map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-current" />)}</div>
                </div>
                <div className="h-12 w-px bg-[#E6ECF5] dark:bg-[#223555]" />
                <div>
                  <p className={`text-[13px] font-semibold text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{bn ? 'ক্লায়েন্ট সন্তুষ্টি' : 'Client satisfaction'}</p>
                  <p className={`mt-1 text-[11px] text-[#64748B] dark:text-[#9FB1CA] ${bn ? 'font-bn' : ''}`}>{bn ? `${t.testimonials.items.length}+ রিভিউ` : `${t.testimonials.items.length}+ reviews`}</p>
                  <div className="mt-3 flex -space-x-2">
                    {t.testimonials.items.slice(0, 5).map((item, i) => (
                      <Photo key={i} src={item.avatar} alt={item.name} fallbackText={item.name.charAt(0)} className="h-7 w-7 rounded-full border-2 border-white object-cover dark:border-[#111C32]" />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 columns-1 gap-5 sm:columns-2 xl:columns-3">
            {visibleReviews.map((item, i) => (
              <Reveal key={`${item.name}-${i}`} delay={(i % 3) * 0.05} className="mb-5 break-inside-avoid">
                <motion.article whileHover={{ y: -3 }} transition={{ duration: 0.25 }} className="flex h-full flex-col rounded-[22px] border border-[#E5EBF3] bg-white p-6 dark:border-[#1F2E47] dark:bg-[#111A2E]">
                  <div className="flex items-center gap-3">
                    <Photo src={item.avatar} alt={item.name} fallbackText={item.name.charAt(0)} className="h-11 w-11 rounded-full object-cover" />
                    <div className="min-w-0">
                      <p className={`truncate text-[14px] font-semibold text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{item.name}</p>
                      <p className={`truncate text-[11px] text-[#7D8CA1] dark:text-[#93A6C2] ${bn ? 'font-bn' : ''}`}>{item.role}</p>
                    </div>
                  </div>
                  <p className={`mt-5 flex-1 text-[14px] leading-[1.95] text-[#4F6075] dark:text-[#AABBD2] ${bn ? 'font-bn' : ''}`}>“{item.text}”</p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E9EFF6] pt-4 dark:border-[#223555]">
                    <div className="flex gap-0.5 text-[#F5A623]">{[...Array(5)].map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-current" />)}</div>
                    <span className={`text-[11px] font-medium text-[#8FA1B9] dark:text-[#6F86A6] ${bn ? 'font-bn' : ''}`}>{bn ? 'কাস্টমার' : 'Customer'}</span>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>

          {t.testimonials.items.length > 6 && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <button onClick={() => setShowAllReviews((v) => !v)} className="inline-flex items-center gap-2 rounded-xl border border-[#CFE0FA] bg-white px-6 py-3 text-[13px] font-semibold text-[#0866FF] transition-colors hover:bg-[#F4F9FF] dark:border-[#2E4F86] dark:bg-[#111C32] dark:text-[#7CB8FF] dark:hover:bg-[#14203A]">
                {showAllReviews ? (bn ? 'কম দেখুন' : 'Show less') : `${bn ? 'আরও রিভিউ দেখুন' : 'Show more reviews'} (${t.testimonials.items.length - 6})`}
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${showAllReviews ? 'rotate-180' : ''}`} />
              </button>
              <p className={`text-[11px] text-[#8FA1B9] dark:text-[#6F86A6] ${bn ? 'font-bn' : ''}`}>
                {bn ? `${visibleReviews.length} / ${t.testimonials.items.length} রিভিউ দেখাচ্ছে` : `Showing ${visibleReviews.length} of ${t.testimonials.items.length} reviews`}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white py-20 dark:bg-[#0B1220] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <Reveal>
              <SectionTag>{t.faq.tag}</SectionTag>
              <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.1] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.faq.title}</h2>
              <p className={`mt-5 max-w-md text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#A8B9D2] ${bn ? 'font-bn' : ''}`}>
                {bn ? 'আপনার প্রশ্নের দ্রুত উত্তর এখানে আছে। দরকার হলে সরাসরি আমার সাথে কথা বলুন।' : 'Quick answers to common questions. If you need more help, talk to me directly.'}
              </p>

              <div className="mt-8 rounded-[22px] border border-[#DCE8F8] bg-[#F8FBFF] p-6 dark:border-[#223555] dark:bg-[#111C32]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0866FF] text-white"><Headphones className="h-5 w-5" /></div>
                <p className={`mt-5 text-[20px] font-bold tracking-tight text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{bn ? 'এখনও প্রশ্ন আছে?' : 'Still have questions?'}</p>
                <p className={`mt-2 text-[14px] leading-[1.8] text-[#64748B] dark:text-[#9FB1CA] ${bn ? 'font-bn' : ''}`}>
                  {bn ? 'WhatsApp-এ মেসেজ দিন, আপনার ব্যবসার জন্য সঠিক পরামর্শ দেব।' : 'Message me on WhatsApp and I will guide you with the right solution.'}
                </p>
                <a href={t.contact.whatsappUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0866FF] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#0A5BE0]">
                  {bn ? 'WhatsApp-এ কথা বলুন' : 'Chat on WhatsApp'}<ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <div className="space-y-4">
              {t.faq.items.map((item, i) => {
                const open = openFaq === i
                return (
                  <Reveal key={i} delay={i * 0.04}>
                    <div className={`rounded-[20px] border transition-colors ${open ? 'border-[#BFD6FF] bg-[#F8FBFF] dark:border-[#2E4F86] dark:bg-[#13203A]' : 'border-[#E2E9F3] bg-white hover:border-[#CFE0FA] dark:border-[#223555] dark:bg-[#111C32] dark:hover:border-[#2E4F86]'}`}>
                      <button onClick={() => setOpenFaq(open ? null : i)} className="flex w-full items-start gap-4 px-6 py-5 text-left sm:px-7" aria-expanded={open}>
                        <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold transition-colors ${open ? 'bg-[#0866FF] text-white' : 'bg-[#EEF4FF] text-[#0866FF] dark:bg-[#1A2C4A] dark:text-[#7CB8FF]'}`}>0{i + 1}</span>
                        <span className={`flex-1 pt-1 text-[15px] font-semibold leading-7 ${open ? 'text-[#0F1728] dark:text-white' : 'text-[#1F314B] dark:text-[#E6EEF9]'} ${bn ? 'font-bn' : ''}`}>{item.q}</span>
                        <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${open ? 'bg-[#0866FF] text-white' : 'bg-[#F3F7FC] text-[#5F7390] dark:bg-[#17253D] dark:text-[#9AB2D1]'}`}>
                          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                        </span>
                      </button>
                      <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                        <div className="overflow-hidden">
                          <p className={`px-6 pb-6 pl-[4.25rem] pr-8 text-[14px] leading-[1.9] text-[#5F6F84] dark:text-[#A4B6D0] sm:px-7 sm:pl-[4.75rem] ${bn ? 'font-bn' : ''}`}>{item.a}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* QUIET CTA */}
      <section className="border-y border-[#E5DFD5] bg-[#F6F3ED] py-14 dark:border-white/8 dark:bg-[#0B1424]">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <Reveal className="max-w-2xl">
            <SectionTag>{bn ? 'একটা ছোট শুরু' : 'A small beginning'}</SectionTag>
            <h2 className={`mt-4 text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.15] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.cta.title}</h2>
            <p className={`mt-3 text-[15px] leading-[1.85] text-[#586A7F] dark:text-[#AEC0D8] ${bn ? 'font-bn' : ''}`}>{t.cta.sub}</p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-wrap gap-3">
            <a href="#contact" onClick={(e) => { e.preventDefault(); go('#contact') }} className="inline-flex items-center gap-2 rounded-xl bg-[#0866FF] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A5BE0]">{t.cta.button}<ArrowRight className="h-4 w-4" /></a>
            <a href="#pricing" onClick={(e) => { e.preventDefault(); go('#pricing') }} className="inline-flex items-center rounded-xl border border-[#D8D2C6] bg-white/80 px-6 py-3.5 text-[14px] font-semibold text-[#0F1728] transition-colors hover:bg-white dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]">{t.cta.button2}</a>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#F7FAFF] py-20 dark:bg-[#060D1A] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0866FF] dark:text-[#7CB8FF]"><MessageSquare className="h-3.5 w-3.5" />{t.contact.tag}</span>
              <h2 className={`mt-5 text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.contact.title}</h2>
              <p className={`mt-5 max-w-xl text-[16px] leading-[1.9] text-[#5B6B80] dark:text-[#B5C9E2] ${bn ? 'font-bn' : ''}`}>{t.contact.sub}</p>

              <div className="mt-8 space-y-3">
                <a href={t.contact.whatsappUrl} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-[#DCE8F8] bg-white p-4 transition-colors hover:border-[#0866FF]/35 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0866FF] text-white"><Phone className="h-4.5 w-4.5" /></div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-[11px] font-semibold text-[#64748B] dark:text-[#8FA8C7] ${bn ? 'font-bn' : ''}`}>{t.contact.infoTitle}</p>
                    <p className="mt-0.5 truncate text-[14px] font-semibold text-[#0F1728] dark:text-white">{t.contact.phone}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0866FF] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#7CC4FF]" />
                </a>
                <a href={`mailto:${t.contact.email}`} className="group flex items-center gap-4 rounded-2xl border border-[#DCE8F8] bg-white p-4 transition-colors hover:border-[#0866FF]/35 dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FF] text-[#0866FF] dark:bg-white/10 dark:text-[#7CC4FF]"><Mail className="h-4.5 w-4.5" /></div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-[#64748B] dark:text-[#8FA8C7]">Email</p>
                    <p className="mt-0.5 truncate text-[14px] font-semibold text-[#0F1728] dark:text-white">{t.contact.email}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0866FF] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-[#7CC4FF]" />
                </a>
              </div>

              <div className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#64748B] dark:text-[#8FA8C7] ${bn ? 'font-bn' : ''}`}>
                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#0866FF] dark:text-[#5CA2FF]" />{t.contact.trustLabel}</span>
                <span className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#0866FF] dark:text-[#5CA2FF]" />{t.contact.response}</span>
                <span className="flex items-center gap-2"><Headphones className="h-4 w-4 text-[#0866FF] dark:text-[#5CA2FF]" />{t.contact.supportLabel}</span>
              </div>

              <a href="#pricing" onClick={(e) => { e.preventDefault(); go('#pricing') }} className="mt-8 inline-flex items-center gap-2 rounded-xl border border-[#D7E3F3] bg-white px-6 py-3.5 text-[13px] font-semibold text-[#0F1728] transition-colors hover:bg-[#F4F9FF] dark:border-white/18 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]">{t.cta.button2}<ArrowRight className="h-4 w-4" /></a>
            </Reveal>

            <Reveal delay={0.08}>
              <form noValidate onSubmit={handleContactSubmit} className="relative rounded-[24px] border border-[#DCE8F8] bg-white p-6 dark:border-white/10 dark:bg-white/[0.04] sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-[12px] font-bold uppercase tracking-[0.14em] text-[#0866FF] dark:text-[#7CC4FF] ${bn ? 'font-bn' : ''}`}>{t.contact.tag}</p>
                    <p className={`mt-2 text-[20px] font-bold tracking-tight text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.contact.infoTitle}</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0866FF] text-white"><MessageSquare className="h-5 w-5" /></div>
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={`mb-2 flex items-center gap-2 text-[12px] font-semibold text-[#344054] dark:text-[#D7E8FF] ${bn ? 'font-bn' : ''}`}><User className="h-4 w-4 text-[#0866FF] dark:text-[#7CC4FF]" />{t.contact.name}</span>
                    <input type="text" value={contactForm.name} onChange={(e) => updateContactField('name', e.target.value)} placeholder={t.contact.namePh} className="w-full rounded-xl border border-[#D7E3F3] bg-[#FAFCFF] px-4 py-3.5 text-[14px] text-[#0F1728] placeholder:text-[#8A98AA] outline-none transition focus:border-[#4D9AFF] focus:bg-white focus:ring-2 focus:ring-[#0866FF]/15 focus-visible:border-[#4D9AFF] focus-visible:ring-2 focus-visible:ring-[#0866FF]/40 dark:border-white/12 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-[#7F97B8] dark:focus:bg-white/[0.08]" />
                  </label>
                  <label className="block">
                    <span className={`mb-2 flex items-center gap-2 text-[12px] font-semibold text-[#344054] dark:text-[#D7E8FF] ${bn ? 'font-bn' : ''}`}><Phone className="h-4 w-4 text-[#0866FF] dark:text-[#7CC4FF]" />{bn ? 'ফোন নম্বর' : 'Phone number'}</span>
                    <input type="tel" value={contactForm.phone} onChange={(e) => updateContactField('phone', e.target.value)} placeholder={t.contact.phonePh} className="w-full rounded-xl border border-[#D7E3F3] bg-[#FAFCFF] px-4 py-3.5 text-[14px] text-[#0F1728] placeholder:text-[#8A98AA] outline-none transition focus:border-[#4D9AFF] focus:bg-white focus:ring-2 focus:ring-[#0866FF]/15 focus-visible:border-[#4D9AFF] focus-visible:ring-2 focus-visible:ring-[#0866FF]/40 dark:border-white/12 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-[#7F97B8] dark:focus:bg-white/[0.08]" />
                  </label>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className={`mb-2 flex items-center gap-2 text-[12px] font-semibold text-[#344054] dark:text-[#D7E8FF] ${bn ? 'font-bn' : ''}`}><Mail className="h-4 w-4 text-[#0866FF] dark:text-[#7CC4FF]" />{bn ? 'ইমেইল (ঐচ্ছিক)' : 'Email (optional)'}</span>
                    <input type="email" value={contactForm.email} onChange={(e) => updateContactField('email', e.target.value)} placeholder={t.contact.emailPh} className="w-full rounded-xl border border-[#D7E3F3] bg-[#FAFCFF] px-4 py-3.5 text-[14px] text-[#0F1728] placeholder:text-[#8A98AA] outline-none transition focus:border-[#4D9AFF] focus:bg-white focus:ring-2 focus:ring-[#0866FF]/15 focus-visible:border-[#4D9AFF] focus-visible:ring-2 focus-visible:ring-[#0866FF]/40 dark:border-white/12 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-[#7F97B8] dark:focus:bg-white/[0.08]" />
                  </label>
                  <label className="block">
                    <span className={`mb-2 flex items-center gap-2 text-[12px] font-semibold text-[#344054] dark:text-[#D7E8FF] ${bn ? 'font-bn' : ''}`}><Sparkles className="h-4 w-4 text-[#0866FF] dark:text-[#7CC4FF]" />{t.contact.service}</span>
                    <select value={contactForm.service} onChange={(e) => updateContactField('service', e.target.value)} className="w-full appearance-none rounded-xl border border-[#D7E3F3] bg-[#FAFCFF] px-4 py-3.5 text-[14px] text-[#0F1728] outline-none transition focus:border-[#4D9AFF] focus:bg-white focus:ring-2 focus:ring-[#0866FF]/15 focus-visible:border-[#4D9AFF] focus-visible:ring-2 focus-visible:ring-[#0866FF]/40 dark:border-white/12 dark:bg-white/[0.05] dark:text-white dark:focus:bg-white/[0.08]">
                      <option value="" disabled className="bg-white text-[#667085] dark:bg-[#0F1D35] dark:text-[#9FB1CA]">{t.contact.servicePh}</option>
                      {t.contact.services.map((service) => <option key={service} value={service} className="bg-white text-[#0F1728] dark:bg-[#0F1D35] dark:text-white">{service}</option>)}
                    </select>
                  </label>
                </div>

                <label className="mt-5 block">
                  <span className={`mb-2 flex items-center gap-2 text-[12px] font-semibold text-[#344054] dark:text-[#D7E8FF] ${bn ? 'font-bn' : ''}`}><MessageSquare className="h-4 w-4 text-[#0866FF] dark:text-[#7CC4FF]" />{t.contact.message}</span>
                  <textarea rows={5} value={contactForm.message} onChange={(e) => updateContactField('message', e.target.value)} placeholder={t.contact.messagePh} className="w-full resize-none rounded-xl border border-[#D7E3F3] bg-[#FAFCFF] px-4 py-3.5 text-[14px] leading-7 text-[#0F1728] placeholder:text-[#8A98AA] outline-none transition focus:border-[#4D9AFF] focus:bg-white focus:ring-2 focus:ring-[#0866FF]/15 focus-visible:border-[#4D9AFF] focus-visible:ring-2 focus-visible:ring-[#0866FF]/40 dark:border-white/12 dark:bg-white/[0.05] dark:text-white dark:placeholder:text-[#7F97B8] dark:focus:bg-white/[0.08]" />
                </label>

                {formError && <p role="alert" className={`mt-4 rounded-xl border border-[#FF8A8A]/25 bg-[#FF8A8A]/10 px-4 py-3 text-[12px] font-medium text-[#DC2626] dark:text-[#FFB4B4] ${bn ? 'font-bn' : ''}`}>{formError}</p>}

                {formSent ? (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-xl border border-[#4ADE80]/25 bg-[#16A34A]/10 p-5 dark:bg-[#16A34A]/12">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#16A34A]/15 text-[#16A34A] dark:bg-[#16A34A]/20 dark:text-[#6EE7A0]"><CheckCircle2 className="h-4.5 w-4.5" /></div>
                      <div>
                        <p className={`text-[14px] font-semibold text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{t.contact.successTitle}</p>
                        <p className={`mt-1 text-[12px] leading-6 text-[#4B6B5D] dark:text-[#B9D8C8] ${bn ? 'font-bn' : ''}`}>{t.contact.success}</p>
                        <button type="button" onClick={() => { setFormSent(false); setContactForm({ name: '', phone: '', email: '', service: '', message: '' }) }} className="mt-3 text-[12px] font-semibold text-[#0866FF] underline-offset-4 hover:underline dark:text-[#7CC4FF]">{t.contact.reset}</button>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.button whileTap={{ scale: 0.985 }} type="submit" className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0866FF] px-7 py-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A5BE0]">
                    {t.contact.submit}<Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.button>
                )}

                <p className={`mt-4 text-center text-[11px] text-[#667085] dark:text-[#8FA8C7] ${bn ? 'font-bn' : ''}`}>{t.contact.note}</p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E6ECF5] bg-white pt-16 pb-8 dark:border-[#1E2D45] dark:bg-[#0A1120]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.6fr_0.8fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0866FF] text-white shadow-[0_8px_18px_rgba(8,102,255,0.2)]"><ShoppingBag className="h-5 w-5" /></div>
                <span className="text-[22px] font-extrabold tracking-[-0.02em] text-[#0F1728] dark:text-white">Site-<span className="text-[#0866FF]">Dokan</span></span>
              </div>
              <p className={`mt-5 max-w-sm text-[14px] leading-[1.9] text-[#5F6F84] dark:text-[#9FB1CA] ${bn ? 'font-bn' : ''}`}>{t.footer.desc}</p>
              <div className="mt-6 flex items-center gap-3">
                <a href="https://facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F5FF] text-[#0866FF] transition-colors hover:bg-[#0866FF] hover:text-white dark:bg-[#15243D] dark:text-[#7CB8FF] dark:hover:bg-[#0866FF] dark:hover:text-white"><FacebookIcon className="h-4.5 w-4.5" /></a>
                <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F5FF] text-[#0866FF] transition-colors hover:bg-[#0866FF] hover:text-white dark:bg-[#15243D] dark:text-[#7CB8FF] dark:hover:bg-[#0866FF] dark:hover:text-white"><InstagramIcon className="h-4.5 w-4.5" /></a>
                <a href={t.contact.whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F5FF] text-[#0866FF] transition-colors hover:bg-[#0866FF] hover:text-white dark:bg-[#15243D] dark:text-[#7CB8FF] dark:hover:bg-[#0866FF] dark:hover:text-white"><WhatsAppIcon className="h-4.5 w-4.5" /></a>
                <a href={`mailto:${t.contact.email}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F5FF] text-[#0866FF] transition-colors hover:bg-[#0866FF] hover:text-white dark:bg-[#15243D] dark:text-[#7CB8FF] dark:hover:bg-[#0866FF] dark:hover:text-white"><svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 6l-10 7L2 6"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg></a>
              </div>
            </div>
            <div>
              <h4 className="text-[13px] font-bold text-[#0F1728] dark:text-white">{t.footer.links}</h4>
              <ul className="mt-4 space-y-3">
                {[{ label: t.nav.services, href: '#services' }, { label: t.nav.story, href: '#story' }, { label: t.nav.social, href: '#social' }, { label: t.nav.pricing, href: '#pricing' }, { label: t.nav.faq, href: '#faq' }].map((l) => (
                  <li key={l.href}><a href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className={`text-[13px] text-[#5F6F84] transition-colors hover:text-[#0866FF] dark:text-[#9FB1CA] dark:hover:text-[#7CB8FF] ${bn ? 'font-bn' : ''}`}>{l.label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[13px] font-bold text-[#0F1728] dark:text-white">{t.footer.contact}</h4>
              <ul className={`mt-4 space-y-3 text-[13px] text-[#5F6F84] dark:text-[#9FB1CA] ${bn ? 'font-bn' : ''}`}>
                <li><a href={`mailto:${t.contact.email}`} className="hover:text-[#0866FF] dark:hover:text-[#7CB8FF]">{t.contact.email}</a></li>
                <li><a href={t.contact.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-[#0866FF] dark:hover:text-[#7CB8FF]">{t.contact.phone} (WhatsApp)</a></li>
                <li>{bn ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh'}</li>
              </ul>
              <div className="mt-6 rounded-2xl border border-[#E6ECF5] bg-[#F7FAFF] p-4 dark:border-[#223555] dark:bg-[#111C32]">
                <p className={`text-[12px] font-semibold text-[#0F1728] dark:text-white ${bn ? 'font-bn' : ''}`}>{bn ? 'প্রজেক্ট শুরু করতে চান?' : 'Ready to start a project?'}</p>
                <p className={`mt-1 text-[11px] leading-6 text-[#6A7C93] dark:text-[#93A6C2] ${bn ? 'font-bn' : ''}`}>{bn ? 'মেসেজ দিন, আমরা দ্রুত রিপ্লাই দেব।' : "Send a message and I'll reply quickly."}</p>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-[#E6ECF5] pt-6 dark:border-[#1E2D45]">
            <p className={`text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#8FA8C7] ${bn ? 'font-bn' : ''}`}>{t.footer.creditTitle}</p>
            <p className={`mt-2 max-w-3xl text-[11px] leading-6 text-[#70839A] dark:text-[#8FA3BE] ${bn ? 'font-bn' : ''}`}>{t.footer.creditNote}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-[#70839A] dark:text-[#8FA3BE]">
              {(siteContent.credits ?? []).slice(0, 6).map((c, i) => (
                <a key={i} href={c.url} target="_blank" rel="noreferrer" className="underline-offset-4 hover:text-[#0866FF] hover:underline dark:hover:text-[#7CB8FF]">{c.title} ({c.license})</a>
              ))}
            </div>
          </div>

          <div className={`mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#E6ECF5] pt-6 text-[12px] text-[#70839A] dark:border-[#1E2D45] dark:text-[#8FA3BE] sm:flex-row ${bn ? 'font-bn' : ''}`}>
            <p>© {new Date().getFullYear()} SiteDokan. {t.footer.rights}</p>
            <div className="flex items-center gap-4">
              <p>{t.footer.made}</p>
              <a href="/admin" className="text-[11px] font-semibold text-[#94A8C2] transition-colors hover:text-[#0866FF] dark:hover:text-[#7CB8FF]">Admin</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
