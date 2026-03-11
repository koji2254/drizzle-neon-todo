// lib/resend.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
const FROM_EMAIL = process.env.FROM_EMAIL || 'koji@mailing.arqademy.com.ng';

/**
 * Send email verification link
 */
export async function sendVerificationEmail(to: string, token: string) {
  const verificationLink = `${APP_URL}/auth/verify-email?token=${token}`;

  const { data, error } = await resend.emails.send({
    from: `Your App <${FROM_EMAIL}>`,
    to,
    subject: 'Verify your email address',
    html: `
      <div style="font-family: system-ui, sans-serif; max-width: 500px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="font-size: 28px; color: #111;">Welcome to Your App! 👋</h1>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Please verify your email address by clicking the button below:
        </p>
        
        <a href="${verificationLink}"
           style="display: inline-block; background: #000; color: #fff; padding: 14px 32px; 
                  font-size: 16px; font-weight: 600; text-decoration: none; border-radius: 8px; margin: 20px 0;">
          Verify Email Address
        </a>
        
        <p style="font-size: 14px; color: #777;">
          This link will expire in 7 days.<br>
          If you didn't create an account, you can safely ignore this email.
        </p>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 12px; color: #999;">
          © ${new Date().getFullYear()} Your App • Built with Next.js + Resend
        </p>
      </div>
    `,
  });

  if (error) throw error;
  return data;
}

/**
 * Send password reset link
 */
export async function sendPasswordResetEmail(to: string, token: string) {
  const resetLink = `${APP_URL}/auth/reset-password?token=${token}`;

  const { data, error } = await resend.emails.send({
    from: `Your App <${FROM_EMAIL}>`,
    to,
    subject: 'Reset your password',
    html: `
      <div style="font-family: system-ui, sans-serif; max-width: 500px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="font-size: 28px; color: #111;">Reset your password 🔑</h1>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Someone requested a password reset for your account.<br>
          Click the button below to set a new password:
        </p>
        
        <a href="${resetLink}"
           style="display: inline-block; background: #000; color: #fff; padding: 14px 32px; 
                  font-size: 16px; font-weight: 600; text-decoration: none; border-radius: 8px; margin: 20px 0;">
          Reset Password
        </a>
        
        <p style="font-size: 14px; color: #777;">
          This link expires in 7 days.<br>
          If you didn't request this, you can safely ignore this email.
        </p>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="font-size: 12px; color: #999;">
          © ${new Date().getFullYear()} Your App
        </p>
      </div>
    `,
  });

  if (error) throw error;
  return data;
}