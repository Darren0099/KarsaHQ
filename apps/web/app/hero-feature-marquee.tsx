'use client'

import { useEffect, useRef } from 'react'
import { Activity, ArrowUpRight, Building2, CalendarCheck2, ChartNoAxesCombined, FileCheck2, MapPin, ShieldCheck, UsersRound } from 'lucide-react'

const featureCards = [
  {
    id: 'gps',
    variant: 'light',
    badge: 'Kehadiran GPS',
    metric: '98.4%',
    unit: 'tepat waktu',
    tags: ['Geofence Kantor', 'Check-in Real-time', 'Validasi Jarak'],
    Icon: MapPin
  },
  {
    id: 'directory',
    variant: 'orange',
    title: 'Direktori Karyawan',
    subtitle: 'Profil, riwayat jabatan, dan arsip kontrak terpusat',
    Icon: UsersRound
  },
  {
    id: 'approvals',
    variant: 'dark',
    accent: 'Persetujuan HR',
    title: 'Kelola cuti, lembur, dan izin kerja dalam satu alur tinjauan.',
    Icon: CalendarCheck2
  },
  {
    id: 'analytics',
    variant: 'chart',
    badge: 'Analitik SDM',
    metric: '100%',
    unit: 'visibilitas tim',
    Icon: ChartNoAxesCombined
  },
  {
    id: 'glass',
    variant: 'paper',
    title: 'Struktur Organisasi',
    pills: ['Divisi & Tim', 'Kontrak Kerja', 'Undangan Staf'],
    Icon: Building2
  },
  {
    id: 'audit',
    variant: 'charcoal',
    accent: 'Audit & Akses',
    title: 'Kontrol berbasis peran dengan riwayat perubahan yang dapat ditelusuri.',
    Icon: ShieldCheck
  }
] as const

export default function HeroFeatureMarquee() {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cards = Array.from(track.querySelectorAll<HTMLElement>('.sky-card'))
    let offset = 0
    let lastTime = performance.now()
    let rafId = 0

    const applyArc = () => {
      const vpRect = viewport.getBoundingClientRect()
      const center = vpRect.left + vpRect.width / 2
      const halfSpan = Math.max(vpRect.width * 0.52, 260)

      for (const card of cards) {
        const rect = card.getBoundingClientRect()
        const cardCenter = rect.left + rect.width / 2
        const norm = Math.max(-1.45, Math.min(1.45, (cardCenter - center) / halfSpan))
        const absNorm = Math.abs(norm)

        // Concave cylindrical arc: outer cards rotate inward and recede in Z-space
        const rotateY = -norm * 36
        const translateZ = -Math.pow(absNorm, 1.65) * 145
        const translateY = Math.pow(absNorm, 1.85) * 14
        const scale = Math.max(0.84, 1 - absNorm * 0.08)
        const opacity = Math.max(0.18, 1 - Math.pow(absNorm, 2.35) * 0.62)

        card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        card.style.opacity = opacity.toFixed(3)
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (!media.matches && !pausedRef.current) {
        const singleGroupWidth = track.scrollWidth / 2
        if (singleGroupWidth > 0) {
          offset += 44 * dt
          if (offset >= singleGroupWidth) {
            offset -= singleGroupWidth
          }
          track.style.transform = `translate3d(${-offset.toFixed(2)}px, 0, 0)`
        }
      }

      applyArc()
      rafId = requestAnimationFrame(tick)
    }

    applyArc()
    rafId = requestAnimationFrame(tick)
    window.addEventListener('resize', applyArc)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', applyArc)
    }
  }, [])

  return (
    <div className="sky-marquee-shell" aria-label="Fitur utama KarsaHQ">
      <div
        ref={viewportRef}
        className="sky-marquee-viewport"
        onMouseEnter={() => { pausedRef.current = true }}
        onMouseLeave={() => { pausedRef.current = false }}
        onFocusCapture={() => { pausedRef.current = true }}
        onBlurCapture={() => { pausedRef.current = false }}
      >
        <div ref={trackRef} className="sky-marquee-track">
          {[0, 1].map((copy) => (
            <div className="sky-marquee-group" key={copy} aria-hidden={copy === 1 || undefined}>
              {featureCards.map((card) => {
                const Icon = card.Icon
                if (card.variant === 'light') {
                  return (
                    <article className="sky-card sky-card-light" key={card.id}>
                      <div className="sky-card-banner">
                        <span>{card.badge}</span>
                        <Activity size={14} />
                      </div>
                      <div className="sky-card-metric">
                        <strong>{card.metric}</strong>
                        <span>{card.unit}</span>
                      </div>
                      <div className="sky-card-tags">
                        {card.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </article>
                  )
                }
                if (card.variant === 'orange') {
                  return (
                    <article className="sky-card sky-card-orange" key={card.id}>
                      <span className="sky-card-orb">
                        <Icon size={20} strokeWidth={2.2} />
                      </span>
                      <h3>{card.title}</h3>
                      <p>{card.subtitle}</p>
                    </article>
                  )
                }
                if (card.variant === 'dark') {
                  return (
                    <article className="sky-card sky-card-dark" key={card.id}>
                      <div className="sky-card-kicker">
                        <span>{card.accent}</span>
                        <i />
                      </div>
                      <p>{card.title}</p>
                      <span className="sky-card-foot">
                        <FileCheck2 size={14} /> Status instan
                      </span>
                    </article>
                  )
                }
                if (card.variant === 'chart') {
                  return (
                    <article className="sky-card sky-card-chart" key={card.id}>
                      <div className="sky-card-head">
                        <span>{card.badge}</span>
                        <ArrowUpRight size={14} />
                      </div>
                      <div className="sky-card-metric compact">
                        <strong>{card.metric}</strong>
                        <span>{card.unit}</span>
                      </div>
                      <svg className="sky-sparkline" viewBox="0 0 180 56" fill="none" aria-hidden="true">
                        <defs>
                          <linearGradient id={`karsaArea-${copy}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f36b21" stopOpacity="0.34" />
                            <stop offset="100%" stopColor="#f36b21" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <path d="M4 46 L36 38 L68 41 L102 24 L138 28 L176 8 L176 54 L4 54 Z" fill={`url(#karsaArea-${copy})`} />
                        <path d="M4 46 L36 38 L68 41 L102 24 L138 28 L176 8" stroke="#f36b21" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </article>
                  )
                }
                if (card.variant === 'paper') {
                  return (
                    <article className="sky-card sky-card-paper" key={card.id}>
                      <div className="sky-card-head">
                        <span>{card.title}</span>
                        <Icon size={15} />
                      </div>
                      <div className="sky-glass-stack">
                        {card.pills.map((pill, idx) => (
                          <div className="sky-glass-row" key={pill}>
                            <i data-tone={idx} />
                            <span>{pill}</span>
                          </div>
                        ))}
                      </div>
                    </article>
                  )
                }
                return (
                  <article className="sky-card sky-card-charcoal" key={card.id}>
                    <div className="sky-card-kicker">
                      <span>{card.accent}</span>
                      <Icon size={15} />
                    </div>
                    <p>{card.title}</p>
                    <div className="sky-pill-row">
                      <span>Admin HR</span>
                      <span>Karyawan</span>
                    </div>
                  </article>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
