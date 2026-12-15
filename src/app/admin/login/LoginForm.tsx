'use client';

import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { login, type LoginState } from './actions';
import s from '../admin.module.scss';

export default function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  // Every answer from the server ends in a toast
  useEffect(() => {
    if (state.ok) {
      toast.success('خوش آمدید.');
      router.replace(state.next ?? '/admin');
    } else if (state.error) {
      toast.error(state.error);
    }
  }, [state, router]);

  return (
    <form action={action} className={s.loginCard}>
      <div>
        <h1 className={s.loginTitle}>ورود به پنل مدیریت</h1>
        <p className={s.loginSub}>نیل فراسوی پارس</p>
      </div>

      <input type="hidden" name="next" value={next ?? ''} />

      <div className={s.field}>
        <label htmlFor="email" className={s.label}>ایمیل</label>
        <input id="email" name="email" type="email" dir="ltr" autoComplete="username" defaultValue={state.email} required className={s.input} />
      </div>

      <div className={s.field}>
        <label htmlFor="password" className={s.label}>رمز عبور</label>
        <input id="password" name="password" type="password" dir="ltr" autoComplete="current-password" required className={s.input} />
      </div>

      <button type="submit" className={s.primaryBtn} disabled={pending || state.ok}>
        {pending || state.ok ? 'در حال ورود…' : 'ورود'}
      </button>
    </form>
  );
}
