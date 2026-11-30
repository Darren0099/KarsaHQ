import Link from 'next/link'
import { ArrowDown, ArrowUpRight, CalendarDays, ChartNoAxesCombined, ClipboardCheck, FolderOpen, LockKeyhole, MapPin, ScanLine, UsersRound } from 'lucide-react'
import Reveal from './reveal'
import FeatureCard from './feature-card'
import TechnologyStrip from './technology-strip'
import LandingFaq from './landing-faq'
import './landing-pitch.css'

const modules=[
  {icon:UsersRound,title:'Direktori karyawan',description:'Temukan profil, riwayat jabatan, kontrak, dan dokumen di tempat yang sama.'},
  {icon:MapPin,title:'Kehadiran dengan GPS',description:'Catat jam masuk dan pulang, lalu tinjau apakah lokasi sesuai area kerja.'},
  {icon:ClipboardCheck,title:'Cuti dan lembur',description:'Tinjau pengajuan dan lihat status persetujuan setiap permintaan.'},
  {icon:ChartNoAxesCombined,title:'Analitik SDM',description:'Pantau jumlah karyawan aktif, turnover, dan kontrak yang mendekati tanggal akhir.'},
  {icon:LockKeyhole,title:'Akses dan audit',description:'Gunakan 2FA dan tinjau catatan perubahan untuk aktivitas administratif.'}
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
    <header id="atas" className="landing-nav">
      <Brand/>
      <nav aria-label="Navigasi situs"><a href="#fitur">Fitur</a><a href="#manfaat">Manfaat</a><a href="#alur">Cara kerja</a><a href="#faq">FAQ</a></nav>
      <div className="landing-actions"><Link href="/login">Masuk</Link><Link className="landing-cta" href="/register">Daftar <ArrowUpRight size={16}/></Link></div>
    </header>
    <main className="landing-main">
      <section className="landing-hero">
        <div className="landing-copy">
          <span className="pitch-index">01 / PEOPLE OPERATIONS — EST. 2026</span><h1>Lebih manusia.<br/><em>Lebih terarah.</em></h1>
          <p>Satu ruang kerja untuk data karyawan, kehadiran, pengajuan, dan keputusan HR yang lebih terarah.</p>
          <div className="landing-actions"><Link className="landing-cta" href="/login">Masuk ke KarsaHQ <ArrowUpRight size={17}/></Link><a href="#fitur">Jelajahi fitur <ArrowDown size={15}/></a></div>
        </div>
        <div className="pitch-cover" aria-label="Alur operasional HR">
          <div className="pitch-cover-title"><span>KarsaHQ</span><ArrowUpRight size={24} strokeWidth={1.5}/></div>
          <ol>
            <li><FolderOpen size={19}/> Profil karyawan</li>
            <li><MapPin size={19}/> Kehadiran GPS</li>
            <li><ClipboardCheck size={19}/> Persetujuan HR</li>
            <li><ChartNoAxesCombined size={19}/> Analitik SDM <ArrowUpRight size={16}/></li>
          </ol>
        </div>
      </section>
      <TechnologyStrip/>
      <section id="fitur" className="landing-section capabilities">
        <div className="landing-section-head" data-reveal><span className="pitch-index">02 / THE SYSTEM</span><h2>Lebih sedikit admin.<br/>Lebih banyak ruang.</h2><p>Satukan operasional SDM tanpa kehilangan fokus pada manusia.</p></div>
        <ol className="capabilities-list">{modules.map(({icon:Icon,title,description},index)=><li className="capability-row" key={title} data-reveal><span className="capability-number">[{String(index+1).padStart(2,"0")}]</span><div className="capability-copy"><h3>{title}</h3><p>{description}</p></div><Icon className="capability-icon" size={26} strokeWidth={1.5} aria-hidden="true"/></li>)}</ol>
      </section>
      <section id="manfaat" className="landing-section landing-benefits">
        <div className="benefits-heading" data-reveal><span className="pitch-index">03 / THE DIFFERENCE</span><h2>Data bukan sekadar angka.</h2><p>Temukan informasi yang dibutuhkan sebelum menentukan tindak lanjut.</p></div>
        <div className="benefits-grid">{[
          {Icon:FolderOpen,title:'Satu profil per karyawan',label:'Riwayat kerja dan kontrak',text:'Temukan dokumen dan riwayat kerja dari profil yang sama.'},
          {Icon:CalendarDays,title:'Prioritas kontrak terlihat',label:'Kontrak berakhir',text:'Pantau tanggal akhir kontrak dan tentukan yang perlu ditinjau.'},
          {Icon:ScanLine,title:'Perubahan bisa ditelusuri',label:'Aktivitas HR',text:'Lihat siapa yang mengubah data dan kapan perubahan terjadi.'}
        ].map(({Icon,title,label,text})=><article className="benefits-card" key={title} data-reveal>
          <div className="benefits-art" aria-hidden="true"><Icon size={58} strokeWidth={1.35}/><span>{label}</span></div>
          <div className="benefits-caption"><h3>{title}</h3><p>{text}</p></div>
        </article>)}</div>
      </section>
      <section id="alur" className="landing-section landing-split landing-workflow">
        <div data-reveal>
          <span className="pitch-index">04 / HOW IT WORKS</span><h2>Satu hari. Banyak keputusan.</h2><p>Ikuti bagaimana informasi harian membantu HR menentukan langkah berikutnya.</p>
          <ol className="landing-steps">{[
            ['Siapkan profil','Lengkapi nama, jabatan, tanggal mulai, dan kontrak.'],
            ['Catat dan tinjau','Kehadiran tercatat lewat absensi GPS. HR meninjau pengajuan lembur.'],
            ['Tinjau dan putuskan','Gunakan data dan status pengajuan untuk menentukan tindak lanjut.']
          ].map(([title,copy],index)=><li key={title} data-reveal><span>{index+1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol>
        </div>
        <div id="dashboard-preview" className="landing-workflow-visual" data-reveal>
          <div className="pitch-workflow-panel"><span className="pitch-index">KARSAHQ / PRODUCT ACCESS</span><ChartNoAxesCombined size={72} strokeWidth={1}/><h3>Ruang kerja yang terhubung.</h3><p>Masuk untuk melihat antarmuka KarsaHQ secara langsung.</p></div>
          <Link className="landing-cta" href="/dashboard">Buka dashboard <ArrowUpRight size={16}/></Link>
        </div>
      </section>
      <section id="akses" className="landing-section landing-access">
        <div className="access-hero" data-reveal>
          <div><h2>Akses sesuai peran.</h2><p>Masuk dengan verifikasi dua langkah. Setiap pengguna melihat data yang sesuai dengan aksesnya.</p><Link className="landing-cta" href="/login">Masuk ke KarsaHQ <ArrowUpRight size={16}/></Link></div>
          <div className="access-art" aria-hidden="true"><LockKeyhole size={75} strokeWidth={1.3}/></div>
        </div>
        <div className="landing-feature-grid">{[
          ['Admin HR','Kelola profil, dokumen, dan pengajuan.'],
          ['Karyawan','Catat absensi dan pantau pengajuan.'],
          ['Data perusahaan','Data operasional dipisahkan berdasarkan perusahaan.']
        ].map(([title,copy])=><FeatureCard key={title} title={title} description={copy} icon={<LockKeyhole size={24}/>}/>)}</div>
      </section>
      <section id="faq" className="landing-section landing-split landing-faq">
        <div data-reveal><h2>Pertanyaan yang sering muncul.</h2></div>
        <LandingFaq questions={questions}/>
      </section>
      <section className="landing-section landing-flow" data-reveal>
        <div><h2>Siap merapikan<br/><em>alur kerja tim?</em></h2><p>Masuk dengan akunmu atau daftar dengan undangan dari HR.</p></div>
        <div className="landing-actions"><Link href="/login">Masuk</Link><Link className="landing-cta" href="/register">Daftar <ArrowUpRight size={17}/></Link></div>
      </section>
    </main>
    <footer className="landing-footer pitch-footer" data-reveal>
      <div className="pitch-footer-intro"><div><span className="pitch-index">05 / KEEP IN TOUCH</span><h2>Better systems.<br/>Better teams.</h2><p>Ruang kerja yang dirancang untuk manusia.</p></div><Link className="landing-cta" href="/register">Mulai <ArrowUpRight size={18}/></Link></div>
      <div className="pitch-footer-grid">
        <nav aria-label="Navigasi footer"><h3>01 / Explore</h3><a href="#atas">Beranda</a><a href="#fitur">Fitur</a><a href="#alur">Cara kerja</a><a href="#faq">FAQ</a></nav>
        <div><h3>02 / Socials</h3><span>Instagram — belum tersedia</span><span>Facebook — belum tersedia</span><span>LinkedIn — belum tersedia</span><a href="https://github.com/Darren0099/KarsaHQ">GitHub <ArrowUpRight size={13}/></a></div>
        <div><h3>03 / Built with</h3>{['Next.js','React','TypeScript','Neon','PostgreSQL','Better Auth','Vercel'].map(name=><span key={name}>{name}</span>)}</div>
        <div><h3>04 / Information</h3><Link href="/login">Masuk</Link><Link href="/register">Daftar</Link><a href="https://rafflidev.my.id">Developer portfolio <ArrowUpRight size={13}/></a></div>
      </div>
      <div className="pitch-footer-label"><span>DESIGNED FOR HUMAN POTENTIAL</span><span>EST. 2026 / INDONESIA</span></div>
      <a className="footer-wordmark" href="/" aria-label="KarsaHQ, kembali ke beranda">{'KarsaHQ'.split('').map((letter,index)=><span key={index} style={{animationDelay:`${index*65}ms`}}>{letter}</span>)}</a>
      <div className="footer-meta"><span>© 2026 KarsaHQ</span><a href="#atas">Kembali ke atas ↑</a></div>
    </footer>
  </div>
}
