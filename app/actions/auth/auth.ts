"use server"

import { redirect } from 'next/navigation'
import { db } from "@/app/db/drizzle"
import { users } from "@/app/db/schema"
import { signToken } from '@/lib/auth/jwt'
import {  deleteAuthCookie, getCurrentUser, setAuthCookies  } from "@/lib/auth/auth"
import { hashPassword, comparePassword } from '@/lib/password-utils'
import { eq } from 'drizzle-orm'

// Register
export async function registerAction(formData: FormData) {
    const name = formData.get('name') as string;              
    const email = formData.get('email') as string;              
    const password = formData.get('password') as string;
    
    // Fix Enum Type: Cast string to the specific union type
    const role = (formData.get('role') as "user" | "admin") || 'user';

    // ✅ FIX: Hash the password before using it
    const hashed = await hashPassword(password);

     const [user] = await db.insert(users).values({ 
        email, 
        password: hashed, 
        role, 
        emailVerified: false 
    }).returning();

    const verifyTokenStr = await signToken({ userId: user.id, email, role });
    
    // TODO: Actually send the email
    // await sendVerificationEmail(email, verifyTokenStr);

    // redirect('/login?message=check-email');
    redirect('/login');
}


// Login
export async function loginAction(formData: FormData){
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // FETCH: Standard Drizzle Select
    // "Select all columns from 'users' where email equals the input, limit to 1"
    const [user] = await db.select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1) 

    // 2. VERIFY: Check existence and password
    // Note: We check 'user' first to avoid crashing on 'user.password'
    if (!user) {
        // Return a generic error for security (don't reveal email exists)
        throw new Error('Invalid credentials');
    }

    const isPasswordValid = await comparePassword(password, user.password);

    // 3. VALIDATE: Check Password & Email Verification
    // Note: Your schema uses 'emailVerified'
    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }

    if( !user.emailVerified) {
         throw new Error('Email not verified');
    }

    // 4. SESSION: Sign Token & Set Cookie
    const token = await signToken({ 
        userId: user.id, 
        email: user.email, 
        role: user.role 
    });

    await setAuthCookies(token); // 👈 MUST await in Next.js 15

    // 5. REDIRECT
    const redirectPath = user.role === 'admin' ? '/admin' : '/dashboard';
    redirect(redirectPath)

}


// LOGOUT
export async function logoutAction() {
  await deleteAuthCookie();
  redirect('/auth/login');
}


