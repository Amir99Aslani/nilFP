'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { logout } from './actions';
import s from './admin.module.scss';

export default function LogoutButton() {
  const router = useRouter();
  const [pending, start] = useTransition();

  const onClick = () =>
    start(async () => {
      try {
        await logout();
        toast.success('از پنل خارج شدید.');
        router.replace('/admin/login');
      } catch {
        toast.error('خروج انجام نشد. دوباره امتحان کنید.');
      }
    });

  return (
    <button type="button" className={s.logoutBtn} onClick={onClick} disabled={pending}>
      {pending ? 'در حال خروج…' : 'خروج'}
    </button>
  );
}
