'use server';

import { deleteSession } from '@/lib/server/session';

// The client shows the toast and moves to the login page (see LogoutButton).
export async function logout() {
  await deleteSession();
}
