import 'server-only';
import { redirect } from 'next/navigation';
import { isValidObjectId } from 'mongoose';
import { connectDB } from './db';
import { AdminUser } from './models/AdminUser';
import { readSession } from './session';

export type CurrentAdmin = { id: string; name: string; email: string };

/**
 * The signed-in admin, or null. Checks the database every time, so deleting or deactivating
 * an admin locks them out at once, even with a cookie that has not expired yet.
 */
export async function getAdmin(): Promise<CurrentAdmin | null> {
  const session = await readSession();
  if (!session || !isValidObjectId(session.adminId)) return null;

  await connectDB();
  const admin = await AdminUser.findById(session.adminId).select('name email isActive').lean();
  if (!admin || !admin.isActive) return null;

  return { id: String(admin._id), name: admin.name, email: admin.email };
}

/**
 * Call at the top of every admin page, Server Action and Route Handler.
 * A layout check alone is not enough: pages and actions can be reached without the layout running.
 */
export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/login');
  return admin;
}
