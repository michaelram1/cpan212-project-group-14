import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function apiResponse(path) {
  const origin = process.env.EXPRESS_API_ORIGIN;

  if (!origin) {
    throw new Error('Missing EXPRESS_API_ORIGIN.');
  }

  const cookieHeader = (await cookies()).toString();

  let response;

  try {
    response = await fetch(
      `${origin.replace(/\/$/, '')}${path}`,
      {
        cache: 'no-store',
        headers: { cookie: cookieHeader }
      }
    );
  } catch {
    throw new Error('TripTally API is unavailable.');
  }

  return response;
}

export async function apiJson(path) {
  const response = await apiResponse(path);

  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }

  return response.json();
}

export async function currentUser() {
  const r = await apiResponse('/api/auth/me');

  if (r.status === 401) return null;
  if (!r.ok) throw new Error('Unable to check session');

  return r.json();
}

export async function requireUser() {
  const user = await currentUser();

  if (!user) redirect('/login');

  return user;
}