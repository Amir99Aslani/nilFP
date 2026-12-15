import { Suspense } from 'react';
import { requireAdmin } from '@/lib/server/auth';
import LogoutButton from '../LogoutButton';
import AdminNav from '../_components/AdminNav';
import s from '../admin.module.scss';

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.shell}>
      <aside className={s.sidebar}>
        <div className={s.brand}>NFP پنل</div>
        <AdminNav />
        {/* Reads the session, so it streams in behind its own boundary */}
        <Suspense fallback={<div className={s.account} />}>
          <Account />
        </Suspense>
      </aside>

      <main className={s.main}>
        <Suspense fallback={<p className={s.loading}>در حال بارگذاری…</p>}>{children}</Suspense>
      </main>
    </div>
  );
}

async function Account() {
  const admin = await requireAdmin();
  return (
    <div className={s.account}>
      <span>{admin.name}</span>
      <span dir="ltr">{admin.email}</span>
      <LogoutButton />
    </div>
  );
}
