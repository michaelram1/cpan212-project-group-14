import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
// Called ONLY from Next.js server components.
// Client components use relative /api/... URLs through next.config.mjs rewrites.
export async function apiResponse(path) {
  const origin = process.env.EXPRESS_API_ORIGIN;
  if (!origin) throw new Error('Missing EXPRESS_API_ORIGIN. Create web/.env.local from web/.env.example.');
  let response;
  try {
    response = await fetch(`${origin.replace(/\/$/, '')}${path}`, { cache: 'no-store', headers: { cookie: (await cookies()).toString() } });
  } catch {
    throw new Error('TripTally API is unavailable. Start the Express server on port 4000.');
  }
  return response;
}

export async function apiJson(path) {
  const response = await apiResponse(path);
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  return response.json();
}

export async function currentUser(){const r=await apiResponse('/api/auth/me');if(r.status===401)return null;if(!r.ok)throw Error('Unable to check session');return r.json();}
export async function requireUser(){const user=await currentUser();if(!user)redirect('/login');return user;}
