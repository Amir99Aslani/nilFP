import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/server/auth';
import LoginForm from './LoginForm';
import s from '../admin.module.scss';

type Props = { searchParams: Promise<{ next?: string }> };

export default function LoginPage({ searchParams }: Props) {
  return (
    <main className={s.loginPage}>
      {/* Reads cookies and the URL, so it renders at request time behind a boundary */}
      <Suspense fallback={<div className={s.loginCard} />}>
        <LoginGate searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function LoginGate({ searchParams }: Props) {
  // Already signed in: go straight to the panel
  if (await getAdmin()) redirect('/admin');
  const { next } = await searchParams;
  return <LoginForm next={next} />;
}
