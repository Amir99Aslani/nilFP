'use client';

import { useMemo, useState, type ReactNode } from 'react';
import s from './DataTable.module.scss';

export type Column<T> = {
  key: string;
  header: string;
  width?: number | string;
  /** Desktop alignment of header and cells. Default center; use start for long text (a description). */
  align?: 'start' | 'center' | 'end';
  /** Cell content. Without it, row[key] is shown as text. */
  render?: (row: T, index: number) => ReactNode;
};

type Props<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  emptyText?: string;
  pageSize?: number;
};

// Page numbers with gaps: 1 … 4 5 6 … 12
function pageList(current: number, total: number): (number | 'gap')[] {
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  const list: (number | 'gap')[] = [];
  for (let p = 1; p <= total; p++) {
    if (!wanted.has(p)) continue;
    const prev = list[list.length - 1];
    if (typeof prev === 'number' && p - prev > 1) list.push('gap');
    list.push(p);
  }
  return list;
}

/**
 * Responsive table. Desktop: a normal table. Phones (<= 900px): every row becomes a card and every
 * cell shows its column header as a label (data-label), so nothing scrolls sideways.
 * Render functions run on the client, so build the columns in a client component and pass rows from
 * the server page as plain values (strings, numbers, booleans).
 */
export default function DataTable<T>({ columns, rows, rowKey, emptyText = 'موردی برای نمایش وجود ندارد.', pageSize = 10 }: Props<T>) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, totalPages); // rows can shrink after a delete or a filter

  const visible = useMemo(() => rows.slice((current - 1) * pageSize, current * pageSize), [rows, current, pageSize]);

  return (
    <div className={s.wrap}>
      <table className={s.table}>
        <thead className={s.thead}>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col" className={s.th} style={{ width: c.width, textAlign: c.align }}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className={s.tbody}>
          {visible.length ? (
            visible.map((row, i) => {
              const index = (current - 1) * pageSize + i;
              return (
                <tr key={rowKey(row, index)} className={s.row}>
                  {columns.map((c) => (
                    <td key={c.key} data-label={c.header} className={s.td} style={c.align ? { textAlign: c.align } : undefined}>
                      <span className={s.value}>
                        {c.render ? c.render(row, index) : String((row as Record<string, unknown>)[c.key] ?? '')}
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })
          ) : (
            <tr className={s.row}>
              <td colSpan={columns.length} className={s.empty}>{emptyText}</td>
            </tr>
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <nav className={s.pagination} aria-label="صفحه‌بندی">
          <button type="button" className={s.pageBtn} disabled={current === 1} onClick={() => setPage(current - 1)}>
            قبلی
          </button>
          {pageList(current, totalPages).map((p, i) =>
            p === 'gap' ? (
              <span key={`gap-${i}`} className={s.gap}>…</span>
            ) : (
              <button
                key={p}
                type="button"
                className={`${s.pageBtn} ${p === current ? s.pageActive : ''}`}
                aria-current={p === current ? 'page' : undefined}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            )
          )}
          <button type="button" className={s.pageBtn} disabled={current === totalPages} onClick={() => setPage(current + 1)}>
            بعدی
          </button>
        </nav>
      )}
    </div>
  );
}
