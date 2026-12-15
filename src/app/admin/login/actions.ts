'use server';

import bcrypt from 'bcryptjs';
import { headers } from 'next/headers';
import { z } from 'zod';
import { connectDB } from '@/lib/server/db';
import { AdminUser } from '@/lib/server/models/AdminUser';
import { createSession } from '@/lib/server/session';
import { clearFailures, isLimited, recordFailure } from '@/lib/server/rate-limit';

// ok: the client shows the toast and moves to `next` (see LoginForm)
// email: sent back so the form keeps it after a failed attempt (React clears the form after an action)
export type LoginState = { ok?: boolean; next?: string; error?: string; email?: string };

const schema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(1).max(200),
});

// Compared against when the e-mail is unknown, so a wrong e-mail takes as long as a wrong password.
let dummyHash: string | undefined;
const getDummyHash = async () => (dummyHash ??= await bcrypt.hash('not-a-real-password', 10));

// Only send people back to a page inside the panel (never to another site).
function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === 'string' ? value : '';
  return next.startsWith('/admin') && !next.startsWith('/admin/login') ? next : '/admin';
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = schema.safeParse({ email: formData.get('email'), password: formData.get('password') });
  if (!parsed.success) return { error: 'ایمیل یا رمز عبور معتبر نیست.', email: String(formData.get('email') ?? '') };
  const { email, password } = parsed.data;

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  const key = `${ip}|${email}`;
  if (isLimited(key)) return { error: 'تعداد تلاش‌ها زیاد بود. ۱۵ دقیقه‌ی دیگر دوباره امتحان کنید.', email };

  await connectDB();
  const admin = await AdminUser.findOne({ email }).select('+passwordHash').lean();
  const ok = await bcrypt.compare(password, admin?.passwordHash ?? (await getDummyHash()));

  if (!admin || !admin.isActive || !ok) {
    recordFailure(key);
    return { error: 'ایمیل یا رمز عبور اشتباه است.', email };
  }

  clearFailures(key);
  await createSession(String(admin._id));
  return { ok: true, next: safeNext(formData.get('next')) };
}
