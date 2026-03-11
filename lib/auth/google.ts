// 'use server'
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { eq, or } from 'drizzle-orm';

// ⚠️ CHECK THESE IMPORTS: Ensure these match your actual folder structure
// In previous messages you used '@/lib/db', now you have '@/app/db/...'
import { db } from '@/app/db/drizzle';       // or '@/app/db/drizzle'
import { users } from '@/app/db/schema'; // or '@/app/db/schema'

import { signToken } from './jwt';

// ⚠️ FIX: Ensure this matches the function name in lib/auth/auth.ts
// (You previously called it 'setAuthCookie' singular)
import { setAuthCookies } from './auth'; 

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID!;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET!;

// ⚠️ CRITICAL URI CHECK
// If your folder is "app/auth/google/..." (No parentheses) -> Keep '/auth'
// If your folder is "app/(auth)/google/..." (With parentheses) -> REMOVE '/auth'
const REDIRECT_URI = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/google/callback`;

export async function startGoogleOAuth() {
  const state = crypto.randomUUID();
  const cookieStore = await cookies(); 

  cookieStore.set('oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 10, 
    path: '/',
  });

  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    access_type: 'offline',
    prompt: 'consent',
  });

  redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
}

export async function handleGoogleCallback(code: string, state: string) {
  const cookieStore = await cookies();
  const storedState = cookieStore.get('oauth_state')?.value;

  if (!storedState || storedState !== state) {
    throw new Error('Invalid state parameter');
  }
  cookieStore.delete('oauth_state');

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      redirect_uri: REDIRECT_URI,
      grant_type: 'authorization_code',
    }),
  });

  if (!tokenRes.ok) throw new Error('Failed to fetch Google token');
  const { access_token } = await tokenRes.json();

  const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${access_token}` },
  });
  const googleUser = await userRes.json();

  let [user] = await db.select().from(users).where(
      or(
        eq(users.googleId, googleUser.sub),
        eq(users.email, googleUser.email)
      )
    ).limit(1);

  if (!user) {
    const [newUser] = await db.insert(users).values({
      email: googleUser.email,
      googleId: googleUser.sub,
      role: 'user',
      emailVerified: true,
      password: crypto.randomUUID(), 
    }).returning();
    
    user = newUser;
  } else {
    if (!user.googleId) {
      await db.update(users)
        .set({ googleId: googleUser.sub, emailVerified: true })
        .where(eq(users.id, user.id));
    }
  }

  const token = await signToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });
  
  // ⚠️ FIX: Ensure function name matches import
  await setAuthCookies(token);

//   redirect('/dashboard');
}
