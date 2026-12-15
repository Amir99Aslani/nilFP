'use client';

import DataTable, { type Column } from '../../_components/DataTable';
import s from '../../admin.module.scss';

export type AdminRow = { id: string; name: string; email: string; isActive: boolean; createdAt: string };

const columns: Column<AdminRow>[] = [
  { key: 'name', header: 'نام' },
  { key: 'email', header: 'ایمیل', render: (r) => <span dir="ltr">{r.email}</span> },
  {
    key: 'isActive',
    header: 'وضعیت',
    render: (r) => (
      <span className={`${s.badge} ${r.isActive ? s.badgeOn : s.badgeOff}`}>{r.isActive ? 'فعال' : 'غیرفعال'}</span>
    ),
  },
  { key: 'createdAt', header: 'تاریخ ایجاد' },
];

export default function AdminsTable({ rows }: { rows: AdminRow[] }) {
  return <DataTable columns={columns} rows={rows} rowKey={(r) => r.id} emptyText="هنوز مدیری ثبت نشده است." />;
}
