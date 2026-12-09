'use client';
import Link from 'next/link';
import {useRouter,usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
export default function AuthNav(){const router=useRouter();const pathname=usePathname();const [user,setUser]=useState(null);const [error,setError]=useState('');useEffect(()=>{let active=true;fetch('/api/auth/me',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(u=>{if(active)setUser(u);}).catch(()=>{if(active)setUser(null);});return()=>{active=false;};},[pathname]);async function logout(){try{const r=await fetch('/api/auth/logout',{method:'POST'});if(!r.ok)throw Error();setUser(null);router.replace('/login');router.refresh();}catch{setError('Logout failed');}}return user?<><span>{user.email}</span><button className="text-button" onClick={logout}>Logout</button>{error&&<span role="alert">{error}</span>}</>:<><Link href="/login">Login</Link><Link href="/register">Register</Link></>;}
