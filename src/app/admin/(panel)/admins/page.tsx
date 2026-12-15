import { Suspense } from 'react';
import { requireAdmin } from '@/lib/server/auth';
import { connectDB } from '@/lib/server/db';
import { AdminUser } from '@/lib/server/models/AdminUser';
import PageHeader from '../../_components/PageHeader';
import AdminsTable, { type AdminRow } from './AdminsTable';
import s from '../../admin.module.scss';

const dateFormat = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }); // Persian (Jalali) calendar

export default function AdminsPage() {
  return (
    <Suspense fallback={<p className={s.loading}>در حال بارگذاری…</p>}>
      <AdminsList />
    </Suspense>
  );
}

async function AdminsList() {
  await requireAdmin();
  await connectDB();

  const admins = await AdminUser.find().sort({ createdAt: -1 }).select('name email isActive createdAt').lean();

  // Plain values only: the table is a client component. Dates are formatted here, on the server.
  const rows: AdminRow[] = admins.map((a) => {
    const createdAt = (a as { createdAt?: Date }).createdAt;
    return {
      id: String(a._id),
      name: a.name,
      email: a.email,
      isActive: a.isActive,
      createdAt: createdAt ? dateFormat.format(createdAt) : '-',
    };
  });

  return (
    <>
      <PageHeader title="مدیران" lead="کسانی که به این پنل دسترسی دارند." />
      <AdminsTable rows={rows} />
    </>
  );
}
