import type { ReactNode } from 'react';
import s from '../admin.module.scss';

// Title of an admin page, with room for actions (an "add" button, filters ...) on the other side.
export default function PageHeader({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className={s.pageHeader}>
      <div>
        <h1 className={s.pageTitle}>{title}</h1>
        {lead && <p className={s.pageLead}>{lead}</p>}
      </div>
      {children && <div className={s.pageActions}>{children}</div>}
    </div>
  );
}
