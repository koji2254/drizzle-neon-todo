// // lib/auth/google.ts
// import { cookies } from 'next/headers';
// import { redirect } from 'next/navigation';
// import { signToken } from './jwt';
// import { setAuthCookies } from './auth';

// const CLIENT_ID = process.env.GOOGLE_CLIENT_ID!;
// const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET!;
// const REDIRECT_URI = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/google/callback`;

// export async function startGoogleOAuth() {
//   const state = crypto.randomUUID();

//   cookies().set('oauth_state', state, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === 'production',
//     sameSite: 'lax',
//     maxAge: 60 * 5, // 5 minutes
//     path: '/',
//   });

//   const params = new URLSearchParams({
//     client_id: CLIENT_ID,
//     redirect_uri: REDIRECT_URI,
//     response_type: 'code',
//     scope: 'openid email profile',
//     state,
//     access_type: 'offline',
//   });

//   redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
// }

// export async function handleGoogleCallback(code: string, state: string) {
//   const cookieStore = cookies();
//   const storedState = cookieStore.get('oauth_state')?.value;

//   if (!storedState || storedState !== state) {
//     throw new Error('Security check failed (invalid state)');
//   }
//   cookieStore.delete('oauth_state');

//   // 1. Exchange code for access token
//   const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
//     body: new URLSearchParams({
//       code,
//       client_id: CLIENT_ID,
//       client_secret: CLIENT_SECRET,
//       redirect_uri: REDIRECT_URI,
//       grant_type: 'authorization_code',
//     }),
//   });

//   const { access_token } = await tokenResponse.json();
//   if (!access_token) throw new Error('Failed to get Google token');

//   // 2. Get user info
//   const userResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
//     headers: { Authorization: `Bearer ${access_token}` },
//   });

//   const googleUser = (await userResponse.json()) as {
//     sub: string;
//     email: string;
//     name?: string;
//   };

//   // 3. Your Drizzle logic (replace this part)
//   // Example:
//   // let user = await db.user.findByEmail(googleUser.email);
//   // if (!user) {
//   //   user = await db.user.create({
//   //     email: googleUser.email,
//   //     googleId: googleUser.sub,
//   //     role: 'user',
//   //     verified: true,           // Google users are auto-verified
//   //   });
//   // }

//   // For now (replace with your real DB call):
//   const user = {
//     id: 'google-' + googleUser.sub,
//     email: googleUser.email,
//     role: 'user' as const,
//   };

//   // 4. Create JWT + set HTTP-only cookie (exactly like email login)
//   const token = await signToken({
//     userId: user.id,
//     email: user.email,
//     role: user.role,
//   });
//   setAuthCookie(token);

//   // 5. Role-based redirect (same as your loginAction)
//   const redirectPath = user.role === 'admin' ? '/admin' : '/dashboard';
//   redirect(redirectPath);
// }