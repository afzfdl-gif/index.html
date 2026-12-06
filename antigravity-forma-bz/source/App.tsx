import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Instagram, MessageCircle, Youtube, AtSign } from 'lucide-react'
import logoBz from './assets/logo-bz.png'
import imgLumiere from './assets/demo-lumiere.jpg'
import imgArunika from './assets/demo-arunika.jpg'
import imgRindu from './assets/demo-rindu.jpg'
import imgSatuMeja from './assets/demo-satumeja.jpg'
import imgSalon from './assets/demo-salon.jpg'
import imgCrynx from './assets/demo-crynx.jpg'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260602_150901_c45b90ec-18d7-42ff-90e2-b95d7109e330.mp4'

const WA_NUMBER = '6282117488321'

const SERVICES = [
  'Website / Landing Page',
  'Aplikasi Web',
  'Bio-Link',
  'Company Profile',
  'Kasir Online',
  'Sistem Booking',
  'Katalog WhatsApp',
  'Video Konten AI',
  'Produk Digital',
  'Lainnya',
]

const DEMO_BASE = 'https://afzfdl-gif.github.io/index.html'
const DEMOS = [
  {
    title: 'Lumière Klinik',
    sub: 'Booking 24 jam',
    img: imgLumiere,
    href: `${DEMO_BASE}/klinik-kecantikan/`,
  },
  {
    title: 'Arunika Resto',
    sub: 'Kasir + QRIS',
    img: imgArunika,
    href: `${DEMO_BASE}/makanan-minuman/`,
  },
  {
    title: 'Rindu Café',
    sub: 'Order multi-cabang',
    img: imgRindu,
    href: `${DEMO_BASE}/cafe-bakery/`,
  },
  {
    title: 'Satu Meja',
    sub: 'Order 1 toko',
    img: imgSatuMeja,
    href: `${DEMO_BASE}/satu-meja/`,
  },
  {
    title: 'Salon RAPI',
    sub: 'Booking salon',
    img: imgSalon,
    href: `${DEMO_BASE}/salon-barbershop/`,
  },
  {
    title: 'Crynxpiee',
    sub: 'Fan page interaktif',
    img: imgCrynx,
    href: 'https://crynxpiee.github.io',
  },
]

const inputCls =
  'flex-1 min-w-0 text-sm px-3 py-2.5 rounded-xl border border-gray-200 bg-transparent placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition'

function SocialBtn({
  className,
  href,
  children,
}: {
  className: string
  href: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-8 h-8 rounded-xl flex items-center justify-center hover:opacity-80 transition-opacity ${className}`}
    >
      {children}
    </a>
  )
}

export default function App() {
  const [selected, setSelected] = useState<string[]>([])
  const [name, setName] = useState('')
  const [wa, setWa] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [view, setView] = useState<'home' | 'tentang' | 'layanan'>('home')

  // Single choice only — picking one replaces the previous pick
  const toggle = (s: string) => setSelected((prev) => (prev.includes(s) ? [] : [s]))

  const [sendError, setSendError] = useState(false)

  // All fields are required before Kirim activates
  const missing = [
    name.trim().length < 2 ? 'nama' : '',
    wa.replace(/\D/g, '').length < 9 ? 'no. WhatsApp' : '',
    selected.length === 0 ? 'satu pilihan rencana' : '',
    message.trim().length < 5 ? 'detail rencana' : '',
  ].filter(Boolean)
  const canSend = missing.length === 0

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!canSend) return
    setSending(true)
    setSendError(false)
    try {
      // Delivered straight to the B&Z inbox that Z-Muse reads — no WhatsApp, no new tab.
      const res = await fetch('https://formsubmit.co/ajax/zruldek@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Rencana web baru dari ${name || 'pengunjung forma-bz'}`,
          _template: 'table',
          Nama: name,
          'No. WhatsApp': wa,
          Rencana: selected.join(', '),
          Detail: message,
        }),
      })
      if (!res.ok) throw new Error('send failed')
      setSent(true)
    } catch {
      setSendError(true)
    }
    setSending(false)
  }

  return (
    <div className="min-h-screen bg-white p-3 sm:p-4 md:p-6">
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-32px)] md:min-h-[calc(100vh-48px)] bg-black">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src={VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="relative z-10 flex flex-col min-h-[calc(100vh-24px)] sm:min-h-[calc(100vh-32px)] md:min-h-[calc(100vh-48px)] p-4 sm:p-6 md:p-8 pb-24 lg:pb-8 gap-6">
          {/* Navbar */}
          <div>
            <nav className="bg-white/60 backdrop-blur-md rounded-2xl shadow-sm pl-3 sm:pl-4 pr-2 py-2 w-full sm:w-auto flex items-center gap-3 sm:gap-6 sm:inline-flex">
              <button
                type="button"
                onClick={() => setView('home')}
                className="flex items-center gap-2 shrink-0"
              >
                <img
                  src={logoBz}
                  alt="Logo B&Z Web Studio"
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <span className="text-gray-900 text-xs sm:text-sm font-bold whitespace-nowrap max-[430px]:hidden">
                  B&amp;Z Web Studio
                </span>
              </button>
              <div className="flex items-center gap-3 sm:gap-6">
                {(
                  [
                    ['Tentang', 'tentang'],
                    ['Layanan', 'layanan'],
                  ] as const
                ).map(([l, v]) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setView(view === v ? 'home' : v)}
                    className={`text-[13px] sm:text-sm whitespace-nowrap transition-opacity hover:opacity-60 ${
                      view === v
                        ? 'text-black font-bold underline underline-offset-4'
                        : 'text-gray-800 font-medium'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <a
                href="#form-kirim"
                className="bg-black text-white text-[13px] sm:text-sm font-medium px-3 sm:px-5 py-2 rounded-xl hover:bg-gray-800 transition-colors ml-auto whitespace-nowrap"
              >
                Kirim Rencana
              </a>
            </nav>
          </div>

          {/* Spacer */}
          <div className="flex-1 min-h-[2rem]" />

          {/* Bottom row */}
          <div
            className={`flex flex-col lg:flex-row lg:justify-between gap-6 ${
              view === 'home' ? 'lg:items-end' : 'lg:items-start'
            }`}
          >
            <div className="flex flex-col gap-5 lg:max-w-lg xl:max-w-2xl shrink-0">
              {view === 'home' && (
                <div key="home" className="view-in flex flex-col gap-5">
              <p className="text-white text-3xl sm:text-4xl xl:text-5xl font-medium leading-tight drop-shadow-lg">
                Kami bangun website
                <br />
                yang mengubah pengunjung jadi{' '}
                <span
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontStyle: 'italic',
                    fontWeight: 400,
                  }}
                >
                  pelanggan
                </span>
              </p>

              {/* Live demo showcase — cards rise from below, one by one */}
              <div>
                <p
                  className="fade-in text-white/85 text-[11px] font-semibold tracking-[0.18em] uppercase drop-shadow mb-2.5"
                  style={{ animationDelay: '0.4s' }}
                >
                  Demo live — klik buat coba sendiri
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-xl">
                  {DEMOS.map((d, i) => (
                    <div key={d.title} className="overflow-hidden rounded-xl">
                      <a
                        href={d.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="demo-rise group relative block aspect-[16/10] rounded-xl overflow-hidden shadow-lg ring-1 ring-white/25"
                        style={{ animationDelay: `${0.7 + i * 0.5}s` }}
                      >
                        <img
                          src={d.img}
                          alt={d.title}
                          loading="lazy"
                          className="demo-img absolute inset-0 w-full h-full object-cover"
                          style={{ animationDelay: `${0.7 + i * 0.5}s` }}
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                        <span className="absolute top-1.5 right-1.5 text-[9px] font-bold tracking-wider bg-white/90 text-black px-1.5 py-0.5 rounded-md">
                          LIVE ↗
                        </span>
                        <span className="absolute bottom-1.5 left-2 right-2 group-hover:-translate-y-0.5 transition-transform">
                          <span className="block text-white text-xs font-semibold leading-tight">
                            {d.title}
                          </span>
                          <span className="block text-white/70 text-[10px] leading-tight">
                            {d.sub}
                          </span>
                        </span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
                </div>
              )}

              {view === 'tentang' && (
                <section key="tentang" className="view-in bg-white/85 backdrop-blur-md rounded-3xl shadow-xl p-5 sm:p-6 flex flex-col gap-3">
                  <h3 className="text-xl font-semibold text-black tracking-tight">Tentang B&amp;Z</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    B&amp;Z Web Studio adalah studio web dari Serang, Banten. Kami bantu UMKM, café,
                    klinik, dan bisnis jasa punya website yang bukan sekadar pajangan — pengunjung bisa
                    langsung pesan, bayar, dan chat via WhatsApp.
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Dikerjakan langsung oleh Fazrul (founder &amp; developer) — tanpa birokrasi, revisi
                    dibicarakan langsung, dan website pertamamu bisa tayang dalam 48 jam.
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {['16+ demo live', 'Jadi 48 jam', 'Mulai Rp 200rb', 'DP 50%'].map((c) => (
                      <span key={c} className="text-[11px] font-semibold bg-black text-white px-2.5 py-1 rounded-lg">
                        {c}
                      </span>
                    ))}
                  </div>
                  <button type="button" onClick={() => setView('home')} className="self-start text-sm font-semibold text-black underline underline-offset-4 hover:opacity-60 mt-1">
                    ← Kembali
                  </button>
                </section>
              )}

              {view === 'layanan' && (
                <section key="layanan" className="view-in bg-white/85 backdrop-blur-md rounded-3xl shadow-xl p-5 sm:p-6 flex flex-col gap-3">
                  <h3 className="text-xl font-semibold text-black tracking-tight">Layanan &amp; Harga</h3>
                  <div className="grid sm:grid-cols-3 gap-2.5">
                    {[
                      ['Bio-Link & Mini Storefront', 'Rp 200rb', 'Satu link untuk semua: katalog, harga, tombol order ke WhatsApp.'],
                      ['Landing Page', 'Rp 500rb', 'Halaman penawaran satu produk/jasa yang fokus mengubah pengunjung jadi pembeli.'],
                      ['Company Profile', 'Rp 1jt', 'Website profil usaha lengkap: layanan, galeri, testimoni, kontak.'],
                    ].map(([t, price, desc]) => (
                      <div key={t} className="bg-white rounded-2xl p-3.5 flex flex-col gap-1 ring-1 ring-gray-200">
                        <p className="text-[13px] font-semibold text-black leading-snug">{t}</p>
                        <p className="text-base font-bold text-black">
                          {price}
                          <span className="text-[11px] font-medium text-gray-400"> /project</span>
                        </p>
                        <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Tambahan yang bisa digabung: Kasir Online, Sistem Booking, Katalog WhatsApp, Video
                    Konten AI, Produk Digital. Harga bisa nego tipis — yang penting cocok, kirim dulu
                    rencanamu lewat form di samping.
                  </p>
                  <button type="button" onClick={() => setView('home')} className="self-start text-sm font-semibold text-black underline underline-offset-4 hover:opacity-60 mt-1">
                    ← Kembali
                  </button>
                </section>
              )}
            </div>

            {/* Contact form card */}
            <div id="form-kirim" className="w-full lg:w-[min(480px,45%)] shrink-0 scroll-mt-6">
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
                <div className="p-4 sm:p-6 flex flex-col gap-4">
                  <h2 className="text-xl sm:text-2xl font-semibold text-black tracking-tight">
                    Kirim rencanamu! 👋
                  </h2>

                  <div className="flex flex-row items-center justify-between gap-3 bg-gray-50 rounded-2xl px-4 py-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="hidden sm:inline text-gray-400 text-xs whitespace-nowrap">Email B&amp;Z</span>
                      <a
                        href="mailto:zruldek@gmail.com"
                        className="text-blue-600 font-semibold hover:underline truncate text-sm"
                      >
                        zruldek@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <SocialBtn className="bg-pink-100 text-pink-500" href="https://instagram.com/bz_devweb">
                        <Instagram size={13} />
                      </SocialBtn>
                      <SocialBtn className="bg-gray-200 text-gray-800" href="https://www.threads.net/@bz_devweb">
                        <AtSign size={13} />
                      </SocialBtn>
                      <SocialBtn className="bg-red-100 text-red-500" href="https://youtube.com/@bzdevweb">
                        <Youtube size={13} />
                      </SocialBtn>
                      <SocialBtn className="bg-green-100 text-green-600" href={`https://wa.me/${WA_NUMBER}`}>
                        <MessageCircle size={13} />
                      </SocialBtn>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-gray-400 font-medium text-sm">ATAU</span>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>

                  {sent ? (
                    <div className="flex flex-col items-center text-center py-6 gap-3">
                      <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-xl">
                        ✓
                      </div>
                      <p className="text-base font-semibold text-gray-900">Rencanamu terkirim!</p>
                      <p className="text-sm text-gray-500">
                        Pesanmu sudah masuk langsung ke B&amp;Z — dibalas kurang dari 24 jam.
                      </p>
                    </div>
                  ) : (
                    <form id="plan-form" onSubmit={handleSubmit} className="flex flex-col gap-4">
                      <label className="text-sm font-medium text-black">
                        Ceritakan rencana web &amp; aplikasimu
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          className={inputCls}
                          placeholder="Nama lengkap"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                        <input
                          className={inputCls}
                          type="tel"
                          placeholder="No. WhatsApp (08...)"
                          value={wa}
                          onChange={(e) => setWa(e.target.value)}
                        />
                      </div>
                      <textarea
                        className={`${inputCls} resize-none`}
                        rows={4}
                        placeholder="Contoh: usaha saya kopi, mau web katalog + kasir online dan order masuk ke WhatsApp..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-black">Rencana saya untuk...</label>
                        <div className="flex flex-wrap gap-1.5">
                          {SERVICES.map((s) => {
                            const active = selected.includes(s)
                            return (
                              <button
                                key={s}
                                type="button"
                                onClick={() => toggle(s)}
                                className={`text-xs font-medium px-3 py-2 rounded-lg border transition-all ${
                                  active
                                    ? 'bg-gray-100 text-black border-black'
                                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                                }`}
                              >
                                {s}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                      {sendError && (
                        <p className="text-sm text-red-600">
                          Gagal terkirim — cek koneksimu lalu tekan Kirim sekali lagi.
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={sending || !canSend}
                        className="hidden lg:block w-full bg-black text-white text-sm font-semibold py-3 rounded-2xl hover:bg-gray-800 transition-colors disabled:opacity-60"
                      >
                        {sending ? 'Mengirim...' : 'Kirim'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile fixed submit — always visible, never below the fold */}
          {!sent && (
            <button
              type="submit"
              form="plan-form"
              disabled={sending || !canSend}
              className="lg:hidden fixed bottom-4 left-4 right-4 z-50 bg-black text-white text-sm font-semibold py-3.5 rounded-2xl shadow-2xl ring-1 ring-white/40 active:bg-gray-800 disabled:opacity-60"
            >
              {sending ? 'Mengirim...' : 'Kirim'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
