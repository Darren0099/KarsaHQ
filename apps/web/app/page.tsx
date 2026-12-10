import Link from 'next/link'
import { ArrowUpRight, CalendarDays, ChartNoAxesCombined, ClipboardCheck, FolderOpen, LockKeyhole, MapPin, ScanLine, ShieldCheck, Star, UsersRound, Zap } from 'lucide-react'
import Reveal from './reveal'
import TechnologyStrip from './technology-strip'
import LandingFaq from './landing-faq'
import PixelEdge from './pixel-edge'
import CapabilitiesList from './capabilities-list'
import HeroFeatureMarquee from './hero-feature-marquee'
import './landing-pitch.css'

const modules=[
  {icon:UsersRound,title:'Direktori karyawan',description:'Temukan profil, riwayat jabatan, kontrak, dan dokumen di tempat yang sama.'},
  {icon:MapPin,title:'Kehadiran dengan GPS',description:'Catat jam masuk dan pulang, lalu tinjau apakah lokasi sesuai area kerja.'},
  {icon:ClipboardCheck,title:'Cuti dan lembur',description:'Tinjau pengajuan dan lihat status persetujuan setiap permintaan.'},
  {icon:ChartNoAxesCombined,title:'Analitik SDM',description:'Pantau jumlah karyawan aktif, turnover, dan kontrak yang mendekati tanggal akhir.'},
  {icon:LockKeyhole,title:'Akses dan audit',description:'Kelola akses berbasis peran dan tinjau catatan perubahan untuk aktivitas administratif.'}
]

const questions=[
  ['Siapa yang bisa membuat akun staf?','Admin HR dapat membuat undangan sekali pakai dari profil karyawan. Staf menggunakan undangan itu saat mendaftar.'],
  ['Bagaimana absensi dicatat?','Karyawan mencatat jam masuk dan pulang melalui fitur kehadiran GPS.'],
  ['Bagaimana pengajuan ditinjau?','HR meninjau pengajuan dan status persetujuannya melalui ruang kerja.'],
  ['Apakah ada penggajian?','Penggajian bukan bagian dari fitur yang dipromosikan pada versi ini.']
]

function Brand() {
  return <Link className="landing-brand" href="/"><span className="mark"><i/><i/><i/></span>Karsa<strong>HQ</strong></Link>
}



export default function Landing() {
  return <div className="landing landing-editorial landing-deck landing-pitch">
    <Reveal/>
    <div className="sky-stage">
      <div className="sky-clouds" aria-hidden="true">
        <span className="sky-cloud cloud-1" />
        <span className="sky-cloud cloud-2" />
        <span className="sky-cloud cloud-3" />
        <span className="sky-cloud cloud-4" />
        <span className="sky-cloud cloud-5" />
      </div>
      <header id="atas" className="landing-nav sky-nav">
        <Brand/>
        <nav aria-label="Navigasi situs"><a href="#fitur">Fitur</a><a href="#manfaat">Manfaat</a><a href="#alur">Cara kerja</a><a href="#faq">FAQ</a></nav>
        <div className="landing-actions">
          <Link className="sky-nav-login" href="/login">Masuk</Link>
          <Link className="landing-cta sky-pill-accent" href="/register"><span>Daftar</span><span className="sky-pill-icon"><ArrowUpRight size={14}/></span></Link>
        </div>
      </header>
      <section className="landing-hero sky-hero">
        <div className="landing-copy sky-hero-copy">
          <h1><span className="hero-line">Lebih manusia.</span><span className="hero-line"><em>Lebih terarah.</em></span></h1>
          <p>Satu ruang kerja untuk data karyawan, kehadiran GPS, pengajuan, dan keputusan HR yang lebih terarah.</p>
          <div className="landing-actions sky-hero-actions">
            <a className="sky-pill-ghost" href="#fitur">Jelajahi fitur</a>
            <Link className="landing-cta sky-pill-accent" href="/login"><span>Masuk ke KarsaHQ</span><span className="sky-pill-icon"><ArrowUpRight size={15}/></span></Link>
          </div>
        </div>
        <HeroFeatureMarquee/>
        <div className="sky-trust">
          <span>Operasional SDM terpadu untuk tim modern</span>
          <div className="sky-stars" aria-label="5 dari 5 bintang">
            {Array.from({length:5},(_,i)=><Star key={i} size={13} fill="#f36b21" color="#f36b21"/>)}
          </div>
        </div>
      </section>
    </div>
    <main className="landing-main">
      <TechnologyStrip/>
      <section id="fitur" className="landing-section capabilities">
        <PixelEdge/>
        <div className="landing-section-head" data-reveal><span className="pitch-index">02 / THE SYSTEM</span><h2>Lebih sedikit admin.<br/>Lebih banyak ruang.</h2><p>Satukan operasional SDM tanpa kehilangan fokus pada manusia.</p></div>
        <CapabilitiesList items={modules.map(({title,description})=>({title,description}))}/>
        <PixelEdge end/>
      </section>
      <section className="cappen-story" aria-label="Manfaat dan cara kerja KarsaHQ">
        <div className="cappen-stage">
          <div id="manfaat" className="cappen-intro">
            <span className="pitch-index">03 / THE DIFFERENCE</span>
            <h2>Data bukan<br/>sekadar angka.</h2>
            <p>Temukan informasi yang dibutuhkan sebelum menentukan tindak lanjut.</p>
          </div>
          <div className="cappen-gallery">
            {[
              {Icon:FolderOpen,title:'Satu profil per karyawan',label:'Riwayat kerja dan kontrak',text:'Temukan dokumen dan riwayat kerja dari profil yang sama.'},
              {Icon:CalendarDays,title:'Prioritas kontrak terlihat',label:'Kontrak berakhir',text:'Pantau tanggal akhir kontrak dan tentukan yang perlu ditinjau.'},
              {Icon:ScanLine,title:'Perubahan bisa ditelusuri',label:'Aktivitas HR',text:'Lihat siapa yang mengubah data dan kapan perubahan terjadi.'}
            ].map(({Icon,title,label,text},index)=><article className={'cappen-tile tile-'+index} key={title}>
              <div className="cappen-art"><span>0{index+1} / {label}</span><Icon size={72} strokeWidth={1.1}/><h3>{title}</h3></div><p>{text}</p>
            </article>)}
          </div>
          <div id="alur" className="cappen-workflow"><span className="workflow-corner" aria-hidden="true">✳</span>
            <div><span className="pitch-index">04 / HOW IT WORKS</span><h2>Satu hari.<br/>Banyak keputusan.</h2><p>Ikuti bagaimana informasi harian membantu HR menentukan langkah berikutnya.</p></div>
            <ol>{[
              ['Siapkan profil','Lengkapi nama, jabatan, tanggal mulai, dan kontrak.'],
              ['Catat dan tinjau','Kehadiran tercatat lewat absensi GPS. HR meninjau pengajuan lembur.'],
              ['Tinjau dan putuskan','Gunakan data dan status pengajuan untuk menentukan tindak lanjut.']
            ].map(([title,copy],i)=><li key={title}><span>[0{i+1}]</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
            <Link id="dashboard-preview" className="landing-cta" href="/dashboard">Buka dashboard <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>
      <section id="akses" className="landing-section landing-access role-mosaic-section">
        <div className="role-mosaic-head">
          <div>
            <span className="pitch-index">05 / ROLE-BASED ACCESS</span>
            <h2>Akses sesuai peran.</h2>
          </div>
          <p>Masuk dengan akun terverifikasi. Setiap pengguna melihat data yang sesuai dengan aksesnya.</p>
          <Link className="landing-cta role-mosaic-cta" href="/login">Masuk ke KarsaHQ <ArrowUpRight size={16}/></Link>
        </div>
        <div className="role-mosaic-board" aria-label="Kolase blok peran dan hak akses KarsaHQ">
          <div className="mosaic-tile m-t1"><span>HR_01</span></div>
          <div className="mosaic-tile m-t2"><strong>ADMIN HR</strong><small>Profil & Dokumen</small></div>
          <div className="mosaic-tile m-t3"><LockKeyhole size={28} strokeWidth={1.6}/><span>SCOPE / TENANT</span></div>
          <div className="mosaic-tile m-t4"><span>GPS_OK</span></div>
          <div className="mosaic-tile m-t5"><strong>KARYAWAN</strong><small>Absensi & Pengajuan</small></div>
          <div className="mosaic-tile m-t6"><span>RBAC</span></div>
          <div className="mosaic-tile m-t7"><ShieldCheck size={24} strokeWidth={1.6}/><strong>PERUSAHAAN</strong><small>Data Terisolasi</small></div>
          <div className="mosaic-tile m-t8"><span>03 / ROLES</span></div>
          <div className="mosaic-tile m-t9"><span>AUDIT_LOG</span></div>
          <div className="mosaic-tile m-t10"><strong>VERIFIED</strong><small>Sesi Aktif</small></div>
          <div className="mosaic-tile m-t11"><span>APPROVAL</span></div>
          <div className="mosaic-tile m-t12"><UsersRound size={22} strokeWidth={1.6}/><span>DIREKTORI</span></div>
        </div>
        <div className="role-mosaic-caption">
          <span>権</span>
          <small>Akses Terkendali</small>
        </div>
      </section>
      <section id="faq" className="landing-section landing-split landing-faq">
        <div data-reveal><h2>Pertanyaan yang sering muncul.</h2></div>
        <LandingFaq questions={questions}/>
      </section>
      <section className="landing-section flow-editorial-section" data-reveal>
        <div className="flow-editorial-frame">
          <div className="flow-ed-corner top-left">✳<small>Alur Tim</small></div>
          <div className="flow-ed-corner top-right">Masuk dengan akunmu atau daftar dengan undangan dari HR.</div>
          <div className="flow-ed-watermark" aria-hidden="true">KarsaHQ</div>
          <h2 className="flow-ed-title">
            <span className="flow-ed-line-a">Siap</span>
            <span className="flow-ed-line-b">merapikan</span>
            <span className="flow-ed-line-c">alur kerja</span>
            <span className="flow-ed-line-d">tim</span>
            <span className="flow-ed-line-e">sekarang?</span>
          </h2>
          <Link className="flow-ed-badge" href="/register" aria-label="Daftar dan mulai alur kerja tim">
            <span className="flow-ed-circle"><Zap size={20} strokeWidth={2.2}/></span>
            <span className="flow-ed-link">Mulai sekarang ↗</span>
          </Link>
          <div className="flow-ed-footer">
            <div><strong>Est. 2026 //</strong><span>KarsaHQ Workspace</span></div>
            <div><Link href="/login">Masuk akun</Link></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="landing-footer pitch-footer">
      <div className="pitch-footer-intro" data-reveal><div><span className="pitch-index">05 / KEEP IN TOUCH</span><h2>Better systems.<br/>Better teams.</h2><p>Ruang kerja yang dirancang untuk manusia.</p></div><Link className="landing-cta" href="/register">Mulai <ArrowUpRight size={18}/></Link></div>
      <div className="pitch-footer-grid" data-reveal>
        <nav aria-label="Navigasi footer"><h3>01 / Explore</h3><a href="#atas">Beranda</a><a href="#fitur">Fitur</a><a href="#alur">Cara kerja</a><a href="#faq">FAQ</a></nav>
        <div><h3>02 / Socials</h3><span>Instagram — belum tersedia</span><span>Facebook — belum tersedia</span><span>LinkedIn — belum tersedia</span><a href="https://github.com/Darren0099/KarsaHQ">GitHub <ArrowUpRight size={13}/></a></div>
        <div><h3>03 / Built with</h3>{['Next.js','React','TypeScript','Neon','PostgreSQL','Better Auth','Vercel'].map(name=><span key={name}>{name}</span>)}</div>
        <div><h3>04 / Information</h3><Link href="/login">Masuk</Link><Link href="/register">Daftar</Link><a href="https://rafflidev.my.id">Developer portfolio <ArrowUpRight size={13}/></a></div>
      </div>
      <div className="pitch-footer-label" data-reveal><span>DESIGNED FOR HUMAN POTENTIAL</span><span>EST. 2026 / INDONESIA</span></div>
      <a className="footer-wordmark" data-reveal href="/" aria-label="KarsaHQ, kembali ke beranda">{'KarsaHQ'.split('').map((letter,index)=><span key={index} style={{animationDelay:`${index*85}ms`,translate:undefined}}>{letter}</span>)}</a>
      <div className="footer-meta"><span>© 2026 KarsaHQ</span><a href="#atas">Kembali ke atas ↑</a></div>
    </footer>
  </div>
}
