import 'server-only';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

// Signed (HS256) admin session in an httpOnly cookie. The cookie name is also read by src/proxy.ts.
export const SESSION_COOKIE = 'nfp_admin';
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secretKey() {
  const secret = process.env.JWT_SECRET;
  // No fallback value: a known default secret would let anyone forge an admin cookie.
  if (!secret || secret.length < 32) throw new Error('JWT_SECRET must be set (at least 32 characters)');
  return new TextEncoder().encode(secret);
}

export async function createSession(adminId: string) {
  const token = await new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(adminId)
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secretKey());

  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  });
}

/** The admin id from a valid cookie, or null. Does not check the database: see getAdmin(). */
export async function readSession(): Promise<{ adminId: string } | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ['HS256'] });
    if (payload.role !== 'admin' || !payload.sub) return null;
    return { adminId: payload.sub };
  } catch {
    return null; // expired, tampered or signed with an old secret
  }
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
