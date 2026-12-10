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
    variant: 'azure',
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
    caption: 'Pantau tren kehadiran & kontrak mendekati akhir',
    Icon: ChartNoAxesCombined
  },
  {
    id: 'glass',
    variant: 'glass',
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
  return (
    <div className="sky-marquee-shell" aria-label="Fitur utama KarsaHQ">
      <div className="sky-marquee-viewport">
        <div className="sky-marquee-track">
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
                if (card.variant === 'azure') {
                  return (
                    <article className="sky-card sky-card-azure" key={card.id}>
                      <span className="sky-card-orb">
                        <Icon size={20} strokeWidth={2} />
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
                          <linearGradient id={`skyArea-${copy}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#1b84e7" stopOpacity="0.34" />
                            <stop offset="100%" stopColor="#1b84e7" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <path d="M4 46 L36 38 L68 41 L102 24 L138 28 L176 8 L176 54 L4 54 Z" fill={`url(#skyArea-${copy})`} />
                        <path d="M4 46 L36 38 L68 41 L102 24 L138 28 L176 8" stroke="#1b84e7" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </article>
                  )
                }
                if (card.variant === 'glass') {
                  return (
                    <article className="sky-card sky-card-glass" key={card.id}>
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
