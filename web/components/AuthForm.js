'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
export default function AuthForm({register=false}){
 const router=useRouter();const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setBusy(true);setError('');try{const r=await fetch('/api/auth/'+(register?'register':'login'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});const data=await r.json();if(!r.ok){setError([data.error?.message,...Object.values(data.error?.details||{})].filter(Boolean).join(' — '));return;}router.replace('/trips');router.refresh();}catch{setError('Unable to contact the API');}finally{setBusy(false);}}
 return <section className="panel"><h1>{register?'Create account':'Sign in'}</h1><form onSubmit={submit}><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete={register?'new-password':'current-password'}/></label>{error&&<p role="alert" className="field-error">{error}</p>}<button className="button" disabled={busy}>{busy?'Please wait…':register?'Register':'Login'}</button></form><p><Link href={register?'/login':'/register'}>{register?'Already registered? Sign in':'Need an account? Register'}</Link></p></section>;
}
