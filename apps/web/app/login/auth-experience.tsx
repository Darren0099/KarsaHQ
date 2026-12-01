'use client'

import {createAuthClient} from 'better-auth/react'
import {twoFactorClient} from 'better-auth/client/plugins'
import {ArrowRight, Eye, EyeOff, KeyRound, ShieldCheck} from 'lucide-react'
import QRCode from 'qrcode'
import {useEffect, useState} from 'react'
import type {FormEvent, PointerEvent} from 'react'
import './auth-redesign.css'

const auth = createAuthClient({plugins:[twoFactorClient()]})
type Step = 'login'|'otp'|'enroll'|'setup'|'invite'

export default function AuthExperience({initial='login'}:{initial?:'login'|'invite'}) {
  const [step,setStep] = useState<Step>(initial)
  const [showPassword,setShowPassword]=useState(false)
  const [inviteToken,setInviteToken] = useState('')
  const [qr,setQr] = useState('')
  const [uri,setUri] = useState('')
  const [codes,setCodes] = useState<string[]>([])
  const [recovery,setRecovery] = useState(false)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const [info,setInfo] = useState('')

  useEffect(()=>{
    function syncLocation() {
      const invite = new URLSearchParams(window.location.hash.slice(1)).get('invite')
      if (invite) {
        setInviteToken(invite)
        setStep('invite')
        window.history.replaceState(null,'','/register')
        return
      }
      setStep(window.location.pathname==='/register'?'invite':new URLSearchParams(window.location.search).has('setup')?'setup':'login')
    }
    syncLocation()
    window.addEventListener('popstate',syncLocation)
    let active = true
    if (window.location.pathname==='/login' && !window.location.search) {
      void auth.getSession().then(({data})=>{
        if (active && window.location.pathname==='/login' && data?.user && !data.user.twoFactorEnabled) setStep(current=>current==='login'?'enroll':current)
      }).catch(()=>undefined)
    }
    return ()=>{active=false;window.removeEventListener('popstate',syncLocation)}
  },[])

  function switchMode(next:'login'|'invite', replace=false) {
    setError('')
    setInfo('')
    setShowPassword(false)
    if (next==='login') setInviteToken('')
    setStep(next)
    const path=next==='invite'?'/register':'/login'
    if (replace) window.history.replaceState(null,'',path)
    else window.history.pushState(null,'',path)
  }

  async function beginEnrollment(password:string) {
    const {data,error} = await auth.twoFactor.enable({password})
    if (error || !data || data.method!=='totp') throw new Error('Aktivasi 2FA gagal. Periksa kata sandi.')
    setUri(data.totpURI)
    setQr(await QRCode.toDataURL(data.totpURI,{width:200,margin:2}))
    setCodes(data.backupCodes)
    setStep('enroll')
  }
  function readInvitation(input:string) {
    const trimmed=input.trim()
    if (/^[a-zA-Z0-9_-]{43}$/.test(trimmed)) return trimmed
    const url=new URL(trimmed,window.location.origin)
    const token=new URLSearchParams(url.hash.slice(1)).get('invite')
    if (url.origin!==window.location.origin || !token) throw new Error('Masukkan tautan undangan KarsaHQ yang valid.')
    return token
  }
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setInfo('')
    const fields = new FormData(event.currentTarget)
    const value = (field:string) => String(fields.get(field)??'')
    try {
      if (step==='invite') {
        const response = await fetch('/api/v1/invitations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:inviteToken||readInvitation(value('invitation')),email:value('email'),password:value('password')})})
        const result = await response.json().catch(()=>null)
        if (!response.ok) throw new Error(result?.error??'Undangan belum dapat digunakan.')
        setInviteToken('')
        switchMode('login',true)
        setInfo('Akun berhasil dibuat. Masuk untuk mengaktifkan 2FA.')
      } else if (step==='setup') {
        const response = await fetch('/api/v1/setup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(fields))})
        const result = await response.json().catch(()=>null)
        if (!response.ok) throw new Error(result?.error??'Pengaturan awal tidak tersedia.')
        switchMode('login',true)
        setInfo('Workspace berhasil dibuat. Masuk untuk mengaktifkan 2FA.')
      } else if (step==='login') {
        const {data,error} = await auth.signIn.email({email:value('email'),password:value('password')})
        if (error || !data) throw new Error('Gagal masuk. Periksa email dan kata sandi, atau coba lagi beberapa saat.')
        if ('twoFactorRedirect' in data && data.twoFactorRedirect) setStep('otp')
        else if ('user' in data && data.user.twoFactorEnabled) window.location.assign('/dashboard')
        else {setStep('enroll');await beginEnrollment(value('password'))}
      } else if (step==='enroll' && !qr) {
        await beginEnrollment(value('password'))
      } else {
        const code = value('code').trim()
        const result = recovery ? await auth.twoFactor.verifyBackupCode({code}) : await auth.twoFactor.verifyTotp({code})
        if (result.error) throw new Error('Kode tidak valid atau kedaluwarsa.')
        window.location.assign('/dashboard')
      }
    } catch (err) {setError(err instanceof Error ? err.message : 'Terjadi kesalahan. Coba lagi.')}
    finally {setBusy(false)}
  }
  const title = step==='invite'?'Aktifkan akun staf':step==='setup'?'Buat workspace':step==='enroll'?'Aktifkan 2FA':step==='otp'?'Verifikasi akses':'Masuk ke KarsaHQ'
  const registering = step==='invite' || step==='setup'
  return <div className="auth-page"><main className={registering?'login-shell auth-playful is-register':'login-shell auth-playful'}>
    <section className="login-aside">
      <a className="brand auth-brand" href="/"><span className="mark"><i/><i/><i/></span>Karsa<span>HQ</span></a>
      <CharacterStage registering={registering}/>
      <div className="auth-aside-copy"><span>PEOPLE / PROCESS / PROGRESS</span><h2>{registering?'Tim yang lebih terhubung.':'Kerja lebih manusiawi.'}</h2><p>{registering?'Mulai perjalanan bersama timmu.':'Satu ruang kerja untuk semua orang.'}</p></div>
    </section>
    <section className="login-content"><div className="login-box" key={step}>
      <span className="auth-form-emblem">{step==='login'?<KeyRound size={24}/>:<ShieldCheck size={24}/>}</span>
      <h1>{title}</h1>{step==='login' && <p className="auth-description">Selamat datang kembali. Silakan masuk ke workspace Anda.</p>}
      {step==='invite' && <p>Buat akun staf dengan undangan dari admin HR.</p>}
      {step==='otp' && <p>{recovery?'Masukkan salah satu kode pemulihan.':'Masukkan kode dari aplikasi autentikator.'}</p>}
      {step==='enroll' && <p>{qr?'Pindai QR dengan aplikasi autentikator, lalu simpan kode pemulihan di tempat aman.':'Konfirmasi kata sandi untuk membuat QR autentikator.'}</p>}
      {info && <p className="login-feedback" role="status">{info}</p>}
      {qr && step==='enroll' && <div className="enrollment"><img width="152" height="152" src={qr} alt="QR untuk aplikasi autentikator"/><details><summary>Kunci manual</summary><code>{new URL(uri).searchParams.get('secret')}</code></details><details><summary>Kode pemulihan</summary><ul>{codes.map(code=><li key={code}><code>{code}</code></li>)}</ul></details></div>}
      <form key={step+(qr?'qr':'')} onSubmit={submit}>
        {step==='invite' && !inviteToken && <label>Tautan atau kode undangan<input className="field" name="invitation" required maxLength={500} autoComplete="off"/></label>}
        {step==='setup' && <><label>Kunci pengaturan<input className="field" type="password" name="token" required autoComplete="off"/></label><label>Nama perusahaan<input className="field" name="company" required maxLength={100}/></label><label>Nama admin<input className="field" name="name" required maxLength={100}/></label></>}
        {(step==='login'||step==='setup'||step==='invite') && <label>Email<input className="field" type="email" name="email" required autoComplete="username"/></label>}
        {(step==='login'||step==='setup'||step==='invite'||(step==='enroll'&&!qr)) && <label>Kata sandi<span className="auth-password"><input className="field" type={showPassword?'text':'password'} name="password" required minLength={step==='setup'||step==='invite'?12:undefined} autoComplete={step==='setup'||step==='invite'?'new-password':'current-password'}/><button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Sembunyikan kata sandi':'Tampilkan kata sandi'}>{showPassword?<EyeOff size={19}/>:<Eye size={19}/>}</button></span></label>}
        {(step==='otp'||(step==='enroll'&&qr)) && <label>{recovery?'Kode pemulihan':'Kode verifikasi'}<input key={String(recovery)} className="field" name="code" inputMode={recovery?'text':'numeric'} pattern={recovery?undefined:'[0-9]{6}'} maxLength={recovery?32:6} required autoComplete="one-time-code"/></label>}
        {error && <p className="login-feedback" role="alert">{error}</p>}
        <button className="primary" disabled={busy}>{busy?'Memproses…':step==='login'?'Masuk':step==='setup'?'Buat workspace':step==='invite'?'Aktifkan akun':step==='enroll'&&!qr?'Buat QR':'Verifikasi'}<ArrowRight size={16}/></button>
      </form>
      {step==='login' && <div className="auth-social"><div className="auth-divider"><span>atau</span></div><button type="button" className="auth-google" disabled aria-describedby="google-note"><svg viewBox="0 0 48 48" width="21" height="21" aria-hidden="true"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.5l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44z"/><path fill="#FBBC05" d="M12.6 27.9a12 12 0 0 1 0-7.8v-5.3H5.8a20 20 0 0 0 0 18.4z"/><path fill="#EA4335" d="M24 11.7c3 0 5.7 1 7.8 3l5.8-5.8A19.3 19.3 0 0 0 24 4 20 20 0 0 0 5.8 14.8l6.8 5.3C14.2 15.3 18.7 11.7 24 11.7z"/></svg>Masuk dengan Google</button><small id="google-note">Google login belum diaktifkan.</small></div>}
      {step==='otp' && <button className="text-button" onClick={()=>{setRecovery(!recovery);setError('')}}>{recovery?'Pakai aplikasi autentikator':'Pakai kode pemulihan'}</button>}
      {step==='login' && <div className="auth-switch">Belum punya akun? <button className="text-button" disabled={busy} onClick={()=>switchMode('invite')}>Daftar dengan undangan</button></div>}
      {registering && <div className="auth-switch">Sudah punya akun? <button className="text-button" disabled={busy} onClick={()=>switchMode('login')}>Masuk</button></div>}
      {(step==='otp'||step==='enroll') && <button className="text-button" disabled={busy} onClick={async()=>{await auth.signOut();window.location.assign('/login')}}>Kembali ke masuk</button>}
    </div></section>
  </main></div>
}

function CharacterStage({registering}:{registering:boolean}){
  function track(event:PointerEvent<HTMLDivElement>){
    const bounds=event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--look-x',String(Math.max(-1,Math.min(1,(event.clientX-bounds.left)/bounds.width*2-1))))
    event.currentTarget.style.setProperty('--look-y',String(Math.max(-1,Math.min(1,(event.clientY-bounds.top)/bounds.height*2-1))))
  }
  return <div className={'character-stage'+(registering?' stage-register':'')} aria-hidden="true" onPointerMove={track} onPointerLeave={e=>{e.currentTarget.style.setProperty('--look-x','0');e.currentTarget.style.setProperty('--look-y','0')}}>
    {['violet','ink','yellow','orange'].map((name,i)=><div className={'character character-'+name} key={name} style={{animationDelay:i*120+'ms'}}><div className="character-body"><div className="character-face"><span className="character-eye"><i/></span><span className="character-eye"><i/></span><span className="character-mouth"/></div></div></div>)}
  </div>
}
